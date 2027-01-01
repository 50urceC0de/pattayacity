(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Id="harpy",Dd="HARPY",Nd=[1.52,.009,.78,-.42],Fd=[2.18,-8.25],Od=5,zd={harpy:[["assets/aa38a955-543f-468d-85a6-46c63e0085d9/4b3b807e-6440-4df5-9d62-0db2326f0550.bin",7e5,"1f08f6c5935d"],["assets/aa38a955-543f-468d-85a6-46c63e0085d9/d75c22a7-eb91-4a0f-97a5-102cb04d2010.bin",392274,"019946ea4f8f"]]},fl={id:Id,title:Dd,spawn:Nd,goal:Fd,pause:Od,parts:zd};const dl="180",Bd=0,ih=1,kd=2,Du=1,Nu=2,ni=3,ui=0,rn=1,en=2,wi=0,Zi=1,ns=2,sh=3,rh=4,Vd=5,ji=100,Hd=101,Gd=102,Wd=103,qd=104,Xd=200,jd=201,Kd=202,Yd=203,fc=204,dc=205,Jd=206,Zd=207,Qd=208,$d=209,tp=210,ep=211,np=212,ip=213,sp=214,pc=0,mc=1,gc=2,Bs=3,vc=4,xc=5,Mc=6,_c=7,to=0,rp=1,eo=2,Ti=0,ap=1,Fu=2,op=3,cp=4,lp=5,hp=6,up=7,ah="attached",fp="detached",Ou=300,ks=301,Vs=302,Da=303,yc=304,no=306,Hs=1e3,Yi=1001,Na=1002,gn=1003,dp=1004,jr=1005,pn=1006,Mo=1007,Xn=1008,Bn=1009,zu=1010,Bu=1011,Rr=1012,pl=1013,is=1014,Fn=1015,as=1016,ml=1017,gl=1018,Cr=1020,ku=35902,Vu=35899,Hu=1021,Gu=1022,mn=1023,Pr=1026,Ur=1027,vl=1028,xl=1029,Wu=1030,Ml=1031,_l=1033,Aa=33776,Ea=33777,wa=33778,Ta=33779,Sc=35840,bc=35841,Ac=35842,Ec=35843,wc=36196,Tc=37492,Rc=37496,Cc=37808,Pc=37809,Uc=37810,Lc=37811,Ic=37812,Dc=37813,Nc=37814,Fc=37815,Oc=37816,zc=37817,Bc=37818,kc=37819,Vc=37820,Hc=37821,Gc=36492,Wc=36494,qc=36495,Xc=36283,jc=36284,Kc=36285,Yc=36286,pp=3200,mp=3201,io=0,gp=1,Ei="",we="srgb",Gs="srgb-linear",Fa="linear",oe="srgb",cs=7680,oh=519,vp=512,xp=513,Mp=514,qu=515,_p=516,yp=517,Sp=518,bp=519,Jc=35044,ch="300 es",jn=2e3,Oa=2001;class Zs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let lh=1234567;const Sr=Math.PI/180,Ws=180/Math.PI;function Kn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(je[i&255]+je[i>>8&255]+je[i>>16&255]+je[i>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]).toLowerCase()}function Gt(i,t,e){return Math.max(t,Math.min(e,i))}function yl(i,t){return(i%t+t)%t}function Ap(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Ep(i,t,e){return i!==t?(e-i)/(t-i):0}function br(i,t,e){return(1-e)*i+e*t}function wp(i,t,e,n){return br(i,t,1-Math.exp(-e*n))}function Tp(i,t=1){return t-Math.abs(yl(i,t*2)-t)}function Rp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Cp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Pp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Up(i,t){return i+Math.random()*(t-i)}function Lp(i){return i*(.5-Math.random())}function Ip(i){i!==void 0&&(lh=i);let t=lh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Dp(i){return i*Sr}function Np(i){return i*Ws}function Fp(i){return(i&i-1)===0&&i!==0}function Op(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function zp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Bp(i,t,e,n,s){const r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),f=a((t+n)/2),h=r((t-n)/2),u=a((t-n)/2),d=r((n-t)/2),m=a((n-t)/2);switch(s){case"XYX":i.set(o*f,c*h,c*u,o*l);break;case"YZY":i.set(c*u,o*f,c*h,o*l);break;case"ZXZ":i.set(c*h,c*u,o*f,o*l);break;case"XZX":i.set(o*f,c*m,c*d,o*l);break;case"YXY":i.set(c*d,o*f,c*m,o*l);break;case"ZYZ":i.set(c*m,c*d,o*f,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Dn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function se(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Xt={DEG2RAD:Sr,RAD2DEG:Ws,generateUUID:Kn,clamp:Gt,euclideanModulo:yl,mapLinear:Ap,inverseLerp:Ep,lerp:br,damp:wp,pingpong:Tp,smoothstep:Rp,smootherstep:Cp,randInt:Pp,randFloat:Up,randFloatSpread:Lp,seededRandom:Ip,degToRad:Dp,radToDeg:Np,isPowerOfTwo:Fp,ceilPowerOfTwo:Op,floorPowerOfTwo:zp,setQuaternionFromProperEuler:Bp,normalize:se,denormalize:Dn};class ut{constructor(t=0,e=0){ut.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Gt(this.x,t.x,e.x),this.y=Gt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Gt(this.x,t,e),this.y=Gt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Gt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Gt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Pi{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],f=n[s+2],h=n[s+3];const u=r[a+0],d=r[a+1],m=r[a+2],v=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=f,t[e+3]=h;return}if(o===1){t[e+0]=u,t[e+1]=d,t[e+2]=m,t[e+3]=v;return}if(h!==v||c!==u||l!==d||f!==m){let g=1-o;const p=c*u+l*d+f*m+h*v,S=p>=0?1:-1,A=1-p*p;if(A>Number.EPSILON){const b=Math.sqrt(A),w=Math.atan2(b,p*S);g=Math.sin(g*w)/b,o=Math.sin(o*w)/b}const x=o*S;if(c=c*g+u*x,l=l*g+d*x,f=f*g+m*x,h=h*g+v*x,g===1-o){const b=1/Math.sqrt(c*c+l*l+f*f+h*h);c*=b,l*=b,f*=b,h*=b}}t[e]=c,t[e+1]=l,t[e+2]=f,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],c=n[s+1],l=n[s+2],f=n[s+3],h=r[a],u=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+f*h+c*d-l*u,t[e+1]=c*m+f*u+l*h-o*d,t[e+2]=l*m+f*d+o*u-c*h,t[e+3]=f*m-o*h-c*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),f=o(s/2),h=o(r/2),u=c(n/2),d=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=u*f*h+l*d*m,this._y=l*d*h-u*f*m,this._z=l*f*m+u*d*h,this._w=l*f*h-u*d*m;break;case"YXZ":this._x=u*f*h+l*d*m,this._y=l*d*h-u*f*m,this._z=l*f*m-u*d*h,this._w=l*f*h+u*d*m;break;case"ZXY":this._x=u*f*h-l*d*m,this._y=l*d*h+u*f*m,this._z=l*f*m+u*d*h,this._w=l*f*h-u*d*m;break;case"ZYX":this._x=u*f*h-l*d*m,this._y=l*d*h+u*f*m,this._z=l*f*m-u*d*h,this._w=l*f*h+u*d*m;break;case"YZX":this._x=u*f*h+l*d*m,this._y=l*d*h+u*f*m,this._z=l*f*m-u*d*h,this._w=l*f*h-u*d*m;break;case"XZY":this._x=u*f*h-l*d*m,this._y=l*d*h-u*f*m,this._z=l*f*m+u*d*h,this._w=l*f*h+u*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],f=e[6],h=e[10],u=n+o+h;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>h){const d=2*Math.sqrt(1+n-o-h);this._w=(f-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>h){const d=2*Math.sqrt(1+o-n-h);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+f)/d}else{const d=2*Math.sqrt(1+h-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Gt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,f=e._w;return this._x=n*f+a*o+s*l-r*c,this._y=s*f+a*c+r*o-n*l,this._z=r*f+a*l+n*c-s*o,this._w=a*f-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),f=Math.atan2(l,o),h=Math.sin((1-e)*f)/l,u=Math.sin(e*f)/l;return this._w=a*h+this._w*u,this._x=n*h+this._x*u,this._y=s*h+this._y*u,this._z=r*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class C{constructor(t=0,e=0,n=0){C.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),f=2*(o*e-r*s),h=2*(r*n-a*e);return this.x=e+c*l+a*h-o*f,this.y=n+c*f+o*l-r*h,this.z=s+c*h+r*f-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Gt(this.x,t.x,e.x),this.y=Gt(this.y,t.y,e.y),this.z=Gt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Gt(this.x,t,e),this.y=Gt(this.y,t,e),this.z=Gt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Gt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return _o.copy(this).projectOnVector(t),this.sub(_o)}reflect(t){return this.sub(_o.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Gt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const _o=new C,hh=new Pi;class Ht{constructor(t,e,n,s,r,a,o,c,l){Ht.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){const f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=e,f[4]=r,f[5]=c,f[6]=n,f[7]=a,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],f=n[4],h=n[7],u=n[2],d=n[5],m=n[8],v=s[0],g=s[3],p=s[6],S=s[1],A=s[4],x=s[7],b=s[2],w=s[5],T=s[8];return r[0]=a*v+o*S+c*b,r[3]=a*g+o*A+c*w,r[6]=a*p+o*x+c*T,r[1]=l*v+f*S+h*b,r[4]=l*g+f*A+h*w,r[7]=l*p+f*x+h*T,r[2]=u*v+d*S+m*b,r[5]=u*g+d*A+m*w,r[8]=u*p+d*x+m*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],f=t[8];return e*a*f-e*o*l-n*r*f+n*o*c+s*r*l-s*a*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],f=t[8],h=f*a-o*l,u=o*c-f*r,d=l*r-a*c,m=e*h+n*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return t[0]=h*v,t[1]=(s*l-f*n)*v,t[2]=(o*n-s*a)*v,t[3]=u*v,t[4]=(f*e-s*c)*v,t[5]=(s*r-o*e)*v,t[6]=d*v,t[7]=(n*c-l*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(yo.makeScale(t,e)),this}rotate(t){return this.premultiply(yo.makeRotation(-t)),this}translate(t,e){return this.premultiply(yo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const yo=new Ht;function Xu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Lr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function kp(){const i=Lr("canvas");return i.style.display="block",i}const uh={};function Ir(i){i in uh||(uh[i]=!0,console.warn(i))}function Vp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const fh=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dh=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hp(){const i={enabled:!0,workingColorSpace:Gs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===oe&&(s.r=li(s.r),s.g=li(s.g),s.b=li(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===oe&&(s.r=Ns(s.r),s.g=Ns(s.g),s.b=Ns(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ei?Fa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ir("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ir("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Gs]:{primaries:t,whitePoint:n,transfer:Fa,toXYZ:fh,fromXYZ:dh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:we},outputColorSpaceConfig:{drawingBufferColorSpace:we}},[we]:{primaries:t,whitePoint:n,transfer:oe,toXYZ:fh,fromXYZ:dh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:we}}}),i}const ee=Hp();function li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ns(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ls;class Gp{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ls===void 0&&(ls=Lr("canvas")),ls.width=t.width,ls.height=t.height;const s=ls.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ls}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Lr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=li(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(li(e[n]/255)*255):e[n]=li(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Wp=0;class Sl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=Kn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(So(s[a].image)):r.push(So(s[a]))}else r=So(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function So(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Gp.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let qp=0;const bo=new C;class qe extends Zs{constructor(t=qe.DEFAULT_IMAGE,e=qe.DEFAULT_MAPPING,n=Yi,s=Yi,r=pn,a=Xn,o=mn,c=Bn,l=qe.DEFAULT_ANISOTROPY,f=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=Kn(),this.name="",this.source=new Sl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(bo).x}get height(){return this.source.getSize(bo).y}get depth(){return this.source.getSize(bo).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ou)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Hs:t.x=t.x-Math.floor(t.x);break;case Yi:t.x=t.x<0?0:1;break;case Na:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Hs:t.y=t.y-Math.floor(t.y);break;case Yi:t.y=t.y<0?0:1;break;case Na:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}qe.DEFAULT_IMAGE=null;qe.DEFAULT_MAPPING=Ou;qe.DEFAULT_ANISOTROPY=1;class $t{constructor(t=0,e=0,n=0,s=1){$t.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],f=c[4],h=c[8],u=c[1],d=c[5],m=c[9],v=c[2],g=c[6],p=c[10];if(Math.abs(f-u)<.01&&Math.abs(h-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+v)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const A=(l+1)/2,x=(d+1)/2,b=(p+1)/2,w=(f+u)/4,T=(h+v)/4,R=(m+g)/4;return A>x&&A>b?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=w/n,r=T/n):x>b?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=w/s,r=R/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=T/r,s=R/r),this.set(n,s,r,e),this}let S=Math.sqrt((g-m)*(g-m)+(h-v)*(h-v)+(u-f)*(u-f));return Math.abs(S)<.001&&(S=1),this.x=(g-m)/S,this.y=(h-v)/S,this.z=(u-f)/S,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Gt(this.x,t.x,e.x),this.y=Gt(this.y,t.y,e.y),this.z=Gt(this.z,t.z,e.z),this.w=Gt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Gt(this.x,t,e),this.y=Gt(this.y,t,e),this.z=Gt(this.z,t,e),this.w=Gt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Gt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Xp extends Zs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new $t(0,0,t,e),this.scissorTest=!1,this.viewport=new $t(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new qe(s);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:pn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Sl(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ui extends Xp{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class ju extends qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class jp extends qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Di{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Un):Un.fromBufferAttribute(r,a),Un.applyMatrix4(t.matrixWorld),this.expandByPoint(Un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Kr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Kr.copy(n.boundingBox)),Kr.applyMatrix4(t.matrixWorld),this.union(Kr)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Un),Un.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(sr),Yr.subVectors(this.max,sr),hs.subVectors(t.a,sr),us.subVectors(t.b,sr),fs.subVectors(t.c,sr),mi.subVectors(us,hs),gi.subVectors(fs,us),Bi.subVectors(hs,fs);let e=[0,-mi.z,mi.y,0,-gi.z,gi.y,0,-Bi.z,Bi.y,mi.z,0,-mi.x,gi.z,0,-gi.x,Bi.z,0,-Bi.x,-mi.y,mi.x,0,-gi.y,gi.x,0,-Bi.y,Bi.x,0];return!Ao(e,hs,us,fs,Yr)||(e=[1,0,0,0,1,0,0,0,1],!Ao(e,hs,us,fs,Yr))?!1:(Jr.crossVectors(mi,gi),e=[Jr.x,Jr.y,Jr.z],Ao(e,hs,us,fs,Yr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Zn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Zn=[new C,new C,new C,new C,new C,new C,new C,new C],Un=new C,Kr=new Di,hs=new C,us=new C,fs=new C,mi=new C,gi=new C,Bi=new C,sr=new C,Yr=new C,Jr=new C,ki=new C;function Ao(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ki.fromArray(i,r);const o=s.x*Math.abs(ki.x)+s.y*Math.abs(ki.y)+s.z*Math.abs(ki.z),c=t.dot(ki),l=e.dot(ki),f=n.dot(ki);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>o)return!1}return!0}const Kp=new Di,rr=new C,Eo=new C;class Ni{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Kp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;rr.subVectors(t,this.center);const e=rr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(rr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Eo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(rr.copy(t.center).add(Eo)),this.expandByPoint(rr.copy(t.center).sub(Eo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Qn=new C,wo=new C,Zr=new C,vi=new C,To=new C,Qr=new C,Ro=new C;class bl{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Qn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Qn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Qn.copy(this.origin).addScaledVector(this.direction,e),Qn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){wo.copy(t).add(e).multiplyScalar(.5),Zr.copy(e).sub(t).normalize(),vi.copy(this.origin).sub(wo);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Zr),o=vi.dot(this.direction),c=-vi.dot(Zr),l=vi.lengthSq(),f=Math.abs(1-a*a);let h,u,d,m;if(f>0)if(h=a*c-o,u=a*o-c,m=r*f,h>=0)if(u>=-m)if(u<=m){const v=1/f;h*=v,u*=v,d=h*(h+a*u+2*o)+u*(a*h+u+2*c)+l}else u=r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*c)+l;else u=-r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*c)+l;else u<=-m?(h=Math.max(0,-(-a*r+o)),u=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+u*(u+2*c)+l):u<=m?(h=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(h=Math.max(0,-(a*r+o)),u=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+u*(u+2*c)+l);else u=a>0?-r:r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(wo).addScaledVector(Zr,u),d}intersectSphere(t,e){Qn.subVectors(t.center,this.origin);const n=Qn.dot(this.direction),s=Qn.dot(Qn)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c;const l=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),f>=0?(r=(t.min.y-u.y)*f,a=(t.max.y-u.y)*f):(r=(t.max.y-u.y)*f,a=(t.min.y-u.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-u.z)*h,c=(t.max.z-u.z)*h):(o=(t.max.z-u.z)*h,c=(t.min.z-u.z)*h),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Qn)!==null}intersectTriangle(t,e,n,s,r){To.subVectors(e,t),Qr.subVectors(n,t),Ro.crossVectors(To,Qr);let a=this.direction.dot(Ro),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;vi.subVectors(this.origin,t);const c=o*this.direction.dot(Qr.crossVectors(vi,Qr));if(c<0)return null;const l=o*this.direction.dot(To.cross(vi));if(l<0||c+l>a)return null;const f=-o*vi.dot(Ro);return f<0?null:this.at(f/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class jt{constructor(t,e,n,s,r,a,o,c,l,f,h,u,d,m,v,g){jt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,f,h,u,d,m,v,g)}set(t,e,n,s,r,a,o,c,l,f,h,u,d,m,v,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=f,p[10]=h,p[14]=u,p[3]=d,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new jt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/ds.setFromMatrixColumn(t,0).length(),r=1/ds.setFromMatrixColumn(t,1).length(),a=1/ds.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const u=a*f,d=a*h,m=o*f,v=o*h;e[0]=c*f,e[4]=-c*h,e[8]=l,e[1]=d+m*l,e[5]=u-v*l,e[9]=-o*c,e[2]=v-u*l,e[6]=m+d*l,e[10]=a*c}else if(t.order==="YXZ"){const u=c*f,d=c*h,m=l*f,v=l*h;e[0]=u+v*o,e[4]=m*o-d,e[8]=a*l,e[1]=a*h,e[5]=a*f,e[9]=-o,e[2]=d*o-m,e[6]=v+u*o,e[10]=a*c}else if(t.order==="ZXY"){const u=c*f,d=c*h,m=l*f,v=l*h;e[0]=u-v*o,e[4]=-a*h,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*f,e[9]=v-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const u=a*f,d=a*h,m=o*f,v=o*h;e[0]=c*f,e[4]=m*l-d,e[8]=u*l+v,e[1]=c*h,e[5]=v*l+u,e[9]=d*l-m,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const u=a*c,d=a*l,m=o*c,v=o*l;e[0]=c*f,e[4]=v-u*h,e[8]=m*h+d,e[1]=h,e[5]=a*f,e[9]=-o*f,e[2]=-l*f,e[6]=d*h+m,e[10]=u-v*h}else if(t.order==="XZY"){const u=a*c,d=a*l,m=o*c,v=o*l;e[0]=c*f,e[4]=-h,e[8]=l*f,e[1]=u*h+v,e[5]=a*f,e[9]=d*h-m,e[2]=m*h-d,e[6]=o*f,e[10]=v*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Yp,t,Jp)}lookAt(t,e,n){const s=this.elements;return ln.subVectors(t,e),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),xi.crossVectors(n,ln),xi.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),xi.crossVectors(n,ln)),xi.normalize(),$r.crossVectors(ln,xi),s[0]=xi.x,s[4]=$r.x,s[8]=ln.x,s[1]=xi.y,s[5]=$r.y,s[9]=ln.y,s[2]=xi.z,s[6]=$r.z,s[10]=ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],f=n[1],h=n[5],u=n[9],d=n[13],m=n[2],v=n[6],g=n[10],p=n[14],S=n[3],A=n[7],x=n[11],b=n[15],w=s[0],T=s[4],R=s[8],M=s[12],_=s[1],U=s[5],I=s[9],N=s[13],k=s[2],V=s[6],W=s[10],Y=s[14],B=s[3],et=s[7],st=s[11],ft=s[15];return r[0]=a*w+o*_+c*k+l*B,r[4]=a*T+o*U+c*V+l*et,r[8]=a*R+o*I+c*W+l*st,r[12]=a*M+o*N+c*Y+l*ft,r[1]=f*w+h*_+u*k+d*B,r[5]=f*T+h*U+u*V+d*et,r[9]=f*R+h*I+u*W+d*st,r[13]=f*M+h*N+u*Y+d*ft,r[2]=m*w+v*_+g*k+p*B,r[6]=m*T+v*U+g*V+p*et,r[10]=m*R+v*I+g*W+p*st,r[14]=m*M+v*N+g*Y+p*ft,r[3]=S*w+A*_+x*k+b*B,r[7]=S*T+A*U+x*V+b*et,r[11]=S*R+A*I+x*W+b*st,r[15]=S*M+A*N+x*Y+b*ft,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],f=t[2],h=t[6],u=t[10],d=t[14],m=t[3],v=t[7],g=t[11],p=t[15];return m*(+r*c*h-s*l*h-r*o*u+n*l*u+s*o*d-n*c*d)+v*(+e*c*d-e*l*u+r*a*u-s*a*d+s*l*f-r*c*f)+g*(+e*l*h-e*o*d-r*a*h+n*a*d+r*o*f-n*l*f)+p*(-s*o*f-e*c*h+e*o*u+s*a*h-n*a*u+n*c*f)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],f=t[8],h=t[9],u=t[10],d=t[11],m=t[12],v=t[13],g=t[14],p=t[15],S=h*g*l-v*u*l+v*c*d-o*g*d-h*c*p+o*u*p,A=m*u*l-f*g*l-m*c*d+a*g*d+f*c*p-a*u*p,x=f*v*l-m*h*l+m*o*d-a*v*d-f*o*p+a*h*p,b=m*h*c-f*v*c-m*o*u+a*v*u+f*o*g-a*h*g,w=e*S+n*A+s*x+r*b;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/w;return t[0]=S*T,t[1]=(v*u*r-h*g*r-v*s*d+n*g*d+h*s*p-n*u*p)*T,t[2]=(o*g*r-v*c*r+v*s*l-n*g*l-o*s*p+n*c*p)*T,t[3]=(h*c*r-o*u*r-h*s*l+n*u*l+o*s*d-n*c*d)*T,t[4]=A*T,t[5]=(f*g*r-m*u*r+m*s*d-e*g*d-f*s*p+e*u*p)*T,t[6]=(m*c*r-a*g*r-m*s*l+e*g*l+a*s*p-e*c*p)*T,t[7]=(a*u*r-f*c*r+f*s*l-e*u*l-a*s*d+e*c*d)*T,t[8]=x*T,t[9]=(m*h*r-f*v*r-m*n*d+e*v*d+f*n*p-e*h*p)*T,t[10]=(a*v*r-m*o*r+m*n*l-e*v*l-a*n*p+e*o*p)*T,t[11]=(f*o*r-a*h*r-f*n*l+e*h*l+a*n*d-e*o*d)*T,t[12]=b*T,t[13]=(f*v*s-m*h*s+m*n*u-e*v*u-f*n*g+e*h*g)*T,t[14]=(m*o*s-a*v*s-m*n*c+e*v*c+a*n*g-e*o*g)*T,t[15]=(a*h*s-f*o*s+f*n*c-e*h*c-a*n*u+e*o*u)*T,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,f=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,f*o+n,f*c-s*a,0,l*c-s*o,f*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,f=a+a,h=o+o,u=r*l,d=r*f,m=r*h,v=a*f,g=a*h,p=o*h,S=c*l,A=c*f,x=c*h,b=n.x,w=n.y,T=n.z;return s[0]=(1-(v+p))*b,s[1]=(d+x)*b,s[2]=(m-A)*b,s[3]=0,s[4]=(d-x)*w,s[5]=(1-(u+p))*w,s[6]=(g+S)*w,s[7]=0,s[8]=(m+A)*T,s[9]=(g-S)*T,s[10]=(1-(u+v))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=ds.set(s[0],s[1],s[2]).length();const a=ds.set(s[4],s[5],s[6]).length(),o=ds.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ln.copy(this);const l=1/r,f=1/a,h=1/o;return Ln.elements[0]*=l,Ln.elements[1]*=l,Ln.elements[2]*=l,Ln.elements[4]*=f,Ln.elements[5]*=f,Ln.elements[6]*=f,Ln.elements[8]*=h,Ln.elements[9]*=h,Ln.elements[10]*=h,e.setFromRotationMatrix(Ln),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=jn,c=!1){const l=this.elements,f=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let m,v;if(c)m=r/(a-r),v=a*r/(a-r);else if(o===jn)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Oa)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=jn,c=!1){const l=this.elements,f=2/(e-t),h=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s);let m,v;if(c)m=1/(a-r),v=a/(a-r);else if(o===jn)m=-2/(a-r),v=-(a+r)/(a-r);else if(o===Oa)m=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ds=new C,Ln=new jt,Yp=new C(0,0,0),Jp=new C(1,1,1),xi=new C,$r=new C,ln=new C,ph=new jt,mh=new Pi;class an{constructor(t=0,e=0,n=0,s=an.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],f=s[9],h=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Gt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Gt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Gt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Gt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ph.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ph,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mh.setFromEuler(this),this.setFromQuaternion(mh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}an.DEFAULT_ORDER="XYZ";class Ku{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Zp=0;const gh=new C,ps=new Pi,$n=new jt,ta=new C,ar=new C,Qp=new C,$p=new Pi,vh=new C(1,0,0),xh=new C(0,1,0),Mh=new C(0,0,1),_h={type:"added"},t0={type:"removed"},ms={type:"childadded",child:null},Co={type:"childremoved",child:null};class ue extends Zs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=Kn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ue.DEFAULT_UP.clone();const t=new C,e=new an,n=new Pi,s=new C(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new jt},normalMatrix:{value:new Ht}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=ue.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ku,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ps.setFromAxisAngle(t,e),this.quaternion.multiply(ps),this}rotateOnWorldAxis(t,e){return ps.setFromAxisAngle(t,e),this.quaternion.premultiply(ps),this}rotateX(t){return this.rotateOnAxis(vh,t)}rotateY(t){return this.rotateOnAxis(xh,t)}rotateZ(t){return this.rotateOnAxis(Mh,t)}translateOnAxis(t,e){return gh.copy(t).applyQuaternion(this.quaternion),this.position.add(gh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(vh,t)}translateY(t){return this.translateOnAxis(xh,t)}translateZ(t){return this.translateOnAxis(Mh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($n.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ta.copy(t):ta.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$n.lookAt(ar,ta,this.up):$n.lookAt(ta,ar,this.up),this.quaternion.setFromRotationMatrix($n),s&&($n.extractRotation(s.matrixWorld),ps.setFromRotationMatrix($n),this.quaternion.premultiply(ps.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_h),ms.child=t,this.dispatchEvent(ms),ms.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(t0),Co.child=t,this.dispatchEvent(Co),Co.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),$n.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),$n.multiply(t.parent.matrixWorld)),t.applyMatrix4($n),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_h),ms.child=t,this.dispatchEvent(ms),ms.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,t,Qp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,$p,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){const h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),f=a(t.images),h=a(t.shapes),u=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),f.length>0&&(n.images=f),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){const c=[];for(const l in o){const f=o[l];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}ue.DEFAULT_UP=new C(0,1,0);ue.DEFAULT_MATRIX_AUTO_UPDATE=!0;ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const In=new C,ti=new C,Po=new C,ei=new C,gs=new C,vs=new C,yh=new C,Uo=new C,Lo=new C,Io=new C,Do=new $t,No=new $t,Fo=new $t;class wn{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),In.subVectors(t,e),s.cross(In);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){In.subVectors(s,e),ti.subVectors(n,e),Po.subVectors(t,e);const a=In.dot(In),o=In.dot(ti),c=In.dot(Po),l=ti.dot(ti),f=ti.dot(Po),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;const u=1/h,d=(l*c-o*f)*u,m=(a*f-o*c)*u;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ei)===null?!1:ei.x>=0&&ei.y>=0&&ei.x+ei.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,ei)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ei.x),c.addScaledVector(a,ei.y),c.addScaledVector(o,ei.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Do.setScalar(0),No.setScalar(0),Fo.setScalar(0),Do.fromBufferAttribute(t,e),No.fromBufferAttribute(t,n),Fo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Do,r.x),a.addScaledVector(No,r.y),a.addScaledVector(Fo,r.z),a}static isFrontFacing(t,e,n,s){return In.subVectors(n,e),ti.subVectors(t,e),In.cross(ti).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return In.subVectors(this.c,this.b),ti.subVectors(this.a,this.b),In.cross(ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return wn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return wn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return wn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return wn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return wn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;gs.subVectors(s,n),vs.subVectors(r,n),Uo.subVectors(t,n);const c=gs.dot(Uo),l=vs.dot(Uo);if(c<=0&&l<=0)return e.copy(n);Lo.subVectors(t,s);const f=gs.dot(Lo),h=vs.dot(Lo);if(f>=0&&h<=f)return e.copy(s);const u=c*h-f*l;if(u<=0&&c>=0&&f<=0)return a=c/(c-f),e.copy(n).addScaledVector(gs,a);Io.subVectors(t,r);const d=gs.dot(Io),m=vs.dot(Io);if(m>=0&&d<=m)return e.copy(r);const v=d*l-c*m;if(v<=0&&l>=0&&m<=0)return o=l/(l-m),e.copy(n).addScaledVector(vs,o);const g=f*m-d*h;if(g<=0&&h-f>=0&&d-m>=0)return yh.subVectors(r,s),o=(h-f)/(h-f+(d-m)),e.copy(s).addScaledVector(yh,o);const p=1/(g+v+u);return a=v*p,o=u*p,e.copy(n).addScaledVector(gs,a).addScaledVector(vs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Yu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},ea={h:0,s:0,l:0};function Oo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Rt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=we){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ee.workingColorSpace){if(t=yl(t,1),e=Gt(e,0,1),n=Gt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Oo(a,r,t+1/3),this.g=Oo(a,r,t),this.b=Oo(a,r,t-1/3)}return ee.colorSpaceToWorking(this,s),this}setStyle(t,e=we){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=we){const n=Yu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=li(t.r),this.g=li(t.g),this.b=li(t.b),this}copyLinearToSRGB(t){return this.r=Ns(t.r),this.g=Ns(t.g),this.b=Ns(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=we){return ee.workingToColorSpace(Ke.copy(this),t),Math.round(Gt(Ke.r*255,0,255))*65536+Math.round(Gt(Ke.g*255,0,255))*256+Math.round(Gt(Ke.b*255,0,255))}getHexString(t=we){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.workingToColorSpace(Ke.copy(this),e);const n=Ke.r,s=Ke.g,r=Ke.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,l;const f=(o+a)/2;if(o===a)c=0,l=0;else{const h=a-o;switch(l=f<=.5?h/(a+o):h/(2-a-o),a){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=f,t}getRGB(t,e=ee.workingColorSpace){return ee.workingToColorSpace(Ke.copy(this),e),t.r=Ke.r,t.g=Ke.g,t.b=Ke.b,t}getStyle(t=we){ee.workingToColorSpace(Ke.copy(this),t);const e=Ke.r,n=Ke.g,s=Ke.b;return t!==we?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Mi),this.setHSL(Mi.h+t,Mi.s+e,Mi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Mi),t.getHSL(ea);const n=br(Mi.h,ea.h,e),s=br(Mi.s,ea.s,e),r=br(Mi.l,ea.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ke=new Rt;Rt.NAMES=Yu;let e0=0;class di extends Zs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=Kn(),this.name="",this.type="Material",this.blending=Zi,this.side=ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fc,this.blendDst=dc,this.blendEquation=ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rt(0,0,0),this.blendAlpha=0,this.depthFunc=Bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=oh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cs,this.stencilZFail=cs,this.stencilZPass=cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Zi&&(n.blending=this.blending),this.side!==ui&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==fc&&(n.blendSrc=this.blendSrc),this.blendDst!==dc&&(n.blendDst=this.blendDst),this.blendEquation!==ji&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Bs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==oh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==cs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==cs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==cs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class ye extends di{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=to,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const si=n0();function n0(){const i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){const l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}const r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,f=0;for(;(l&8388608)===0;)l<<=1,f-=8388608;l&=-8388609,f+=947912704,r[c]=l|f}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function i0(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Gt(i,-65504,65504),si.floatView[0]=i;const t=si.uint32View[0],e=t>>23&511;return si.baseTable[e]+((t&8388607)>>si.shiftTable[e])}function s0(i){const t=i>>10;return si.uint32View[0]=si.mantissaTable[si.offsetTable[t]+(i&1023)]+si.exponentTable[t],si.floatView[0]}class r0{static toHalfFloat(t){return i0(t)}static fromHalfFloat(t){return s0(t)}}const Ce=new C,na=new ut;let a0=0;class ge{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:a0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Jc,this.updateRanges=[],this.gpuType=Fn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)na.fromBufferAttribute(this,e),na.applyMatrix3(t),this.setXY(e,na.x,na.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Dn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=se(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Dn(e,this.array)),e}setX(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Dn(e,this.array)),e}setY(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Dn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Dn(e,this.array)),e}setW(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=se(e,this.array),n=se(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=se(e,this.array),n=se(n,this.array),s=se(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=se(e,this.array),n=se(n,this.array),s=se(s,this.array),r=se(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Jc&&(t.usage=this.usage),t}}class Ju extends ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Zu extends ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class re extends ge{constructor(t,e,n){super(new Float32Array(t),e,n)}}let o0=0;const _n=new jt,zo=new ue,xs=new C,hn=new Di,or=new Di,ze=new C;class Le extends Zs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=Kn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Xu(t)?Zu:Ju)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ht().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return _n.makeRotationFromQuaternion(t),this.applyMatrix4(_n),this}rotateX(t){return _n.makeRotationX(t),this.applyMatrix4(_n),this}rotateY(t){return _n.makeRotationY(t),this.applyMatrix4(_n),this}rotateZ(t){return _n.makeRotationZ(t),this.applyMatrix4(_n),this}translate(t,e,n){return _n.makeTranslation(t,e,n),this.applyMatrix4(_n),this}scale(t,e,n){return _n.makeScale(t,e,n),this.applyMatrix4(_n),this}lookAt(t){return zo.lookAt(t),zo.updateMatrix(),this.applyMatrix4(zo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xs).negate(),this.translate(xs.x,xs.y,xs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new re(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Di);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(ze.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(ze),ze.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(ze)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ni);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){const n=this.boundingSphere.center;if(hn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];or.setFromBufferAttribute(o),this.morphTargetsRelative?(ze.addVectors(hn.min,or.min),hn.expandByPoint(ze),ze.addVectors(hn.max,or.max),hn.expandByPoint(ze)):(hn.expandByPoint(or.min),hn.expandByPoint(or.max))}hn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ze.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ze));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let l=0,f=o.count;l<f;l++)ze.fromBufferAttribute(o,l),c&&(xs.fromBufferAttribute(t,l),ze.add(xs)),s=Math.max(s,n.distanceToSquared(ze))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ge(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let R=0;R<n.count;R++)o[R]=new C,c[R]=new C;const l=new C,f=new C,h=new C,u=new ut,d=new ut,m=new ut,v=new C,g=new C;function p(R,M,_){l.fromBufferAttribute(n,R),f.fromBufferAttribute(n,M),h.fromBufferAttribute(n,_),u.fromBufferAttribute(r,R),d.fromBufferAttribute(r,M),m.fromBufferAttribute(r,_),f.sub(l),h.sub(l),d.sub(u),m.sub(u);const U=1/(d.x*m.y-m.x*d.y);isFinite(U)&&(v.copy(f).multiplyScalar(m.y).addScaledVector(h,-d.y).multiplyScalar(U),g.copy(h).multiplyScalar(d.x).addScaledVector(f,-m.x).multiplyScalar(U),o[R].add(v),o[M].add(v),o[_].add(v),c[R].add(g),c[M].add(g),c[_].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let R=0,M=S.length;R<M;++R){const _=S[R],U=_.start,I=_.count;for(let N=U,k=U+I;N<k;N+=3)p(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const A=new C,x=new C,b=new C,w=new C;function T(R){b.fromBufferAttribute(s,R),w.copy(b);const M=o[R];A.copy(M),A.sub(b.multiplyScalar(b.dot(M))).normalize(),x.crossVectors(w,M);const U=x.dot(c[R])<0?-1:1;a.setXYZW(R,A.x,A.y,A.z,U)}for(let R=0,M=S.length;R<M;++R){const _=S[R],U=_.start,I=_.count;for(let N=U,k=U+I;N<k;N+=3)T(t.getX(N+0)),T(t.getX(N+1)),T(t.getX(N+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);const s=new C,r=new C,a=new C,o=new C,c=new C,l=new C,f=new C,h=new C;if(t)for(let u=0,d=t.count;u<d;u+=3){const m=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),f.subVectors(a,r),h.subVectors(s,r),f.cross(h),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),o.add(f),c.add(f),l.add(f),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),f.subVectors(a,r),h.subVectors(s,r),f.cross(h),n.setXYZ(u+0,f.x,f.y,f.z),n.setXYZ(u+1,f.x,f.y,f.z),n.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ze.fromBufferAttribute(t,e),ze.normalize(),t.setXYZ(e,ze.x,ze.y,ze.z)}toNonIndexed(){function t(o,c){const l=o.array,f=o.itemSize,h=o.normalized,u=new l.constructor(c.length*f);let d=0,m=0;for(let v=0,g=c.length;v<g;v++){o.isInterleavedBufferAttribute?d=c[v]*o.data.stride+o.offset:d=c[v]*f;for(let p=0;p<f;p++)u[m++]=l[d++]}return new ge(u,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Le,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=t(c,n);e.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let f=0,h=l.length;f<h;f++){const u=l[f],d=t(u,n);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],f=[];for(let h=0,u=l.length;h<u;h++){const d=l[h];f.push(d.toJSON(t.data))}f.length>0&&(s[c]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const f=s[l];this.setAttribute(l,f.clone(e))}const r=t.morphAttributes;for(const l in r){const f=[],h=r[l];for(let u=0,d=h.length;u<d;u++)f.push(h[u].clone(e));this.morphAttributes[l]=f}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,f=a.length;l<f;l++){const h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Sh=new jt,Vi=new bl,ia=new Ni,bh=new C,sa=new C,ra=new C,aa=new C,Bo=new C,oa=new C,Ah=new C,ca=new C;class de extends ue{constructor(t=new Le,e=new ye){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){oa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const f=o[c],h=r[c];f!==0&&(Bo.fromBufferAttribute(h,t),a?oa.addScaledVector(Bo,f):oa.addScaledVector(Bo.sub(e),f))}e.add(oa)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ia.copy(n.boundingSphere),ia.applyMatrix4(r),Vi.copy(t.ray).recast(t.near),!(ia.containsPoint(Vi.origin)===!1&&(Vi.intersectSphere(ia,bh)===null||Vi.origin.distanceToSquared(bh)>(t.far-t.near)**2))&&(Sh.copy(r).invert(),Vi.copy(t.ray).applyMatrix4(Sh),!(n.boundingBox!==null&&Vi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Vi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=u.length;m<v;m++){const g=u[m],p=a[g.materialIndex],S=Math.max(g.start,d.start),A=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let x=S,b=A;x<b;x+=3){const w=o.getX(x),T=o.getX(x+1),R=o.getX(x+2);s=la(this,p,t,n,l,f,h,w,T,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){const S=o.getX(g),A=o.getX(g+1),x=o.getX(g+2);s=la(this,a,t,n,l,f,h,S,A,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,v=u.length;m<v;m++){const g=u[m],p=a[g.materialIndex],S=Math.max(g.start,d.start),A=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let x=S,b=A;x<b;x+=3){const w=x,T=x+1,R=x+2;s=la(this,p,t,n,l,f,h,w,T,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){const S=g,A=g+1,x=g+2;s=la(this,a,t,n,l,f,h,S,A,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function c0(i,t,e,n,s,r,a,o){let c;if(t.side===rn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===ui,o),c===null)return null;ca.copy(o),ca.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(ca);return l<e.near||l>e.far?null:{distance:l,point:ca.clone(),object:i}}function la(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,sa),i.getVertexPosition(c,ra),i.getVertexPosition(l,aa);const f=c0(i,t,e,n,sa,ra,aa,Ah);if(f){const h=new C;wn.getBarycoord(Ah,sa,ra,aa,h),s&&(f.uv=wn.getInterpolatedAttribute(s,o,c,l,h,new ut)),r&&(f.uv1=wn.getInterpolatedAttribute(r,o,c,l,h,new ut)),a&&(f.normal=wn.getInterpolatedAttribute(a,o,c,l,h,new C),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));const u={a:o,b:c,c:l,normal:new C,materialIndex:0};wn.getNormal(sa,ra,aa,u.normal),f.face=u,f.barycoord=h}return f}class Tn extends Le{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],f=[],h=[];let u=0,d=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new re(l,3)),this.setAttribute("normal",new re(f,3)),this.setAttribute("uv",new re(h,2));function m(v,g,p,S,A,x,b,w,T,R,M){const _=x/T,U=b/R,I=x/2,N=b/2,k=w/2,V=T+1,W=R+1;let Y=0,B=0;const et=new C;for(let st=0;st<W;st++){const ft=st*U-N;for(let wt=0;wt<V;wt++){const kt=wt*_-I;et[v]=kt*S,et[g]=ft*A,et[p]=k,l.push(et.x,et.y,et.z),et[v]=0,et[g]=0,et[p]=w>0?1:-1,f.push(et.x,et.y,et.z),h.push(wt/T),h.push(1-st/R),Y+=1}}for(let st=0;st<R;st++)for(let ft=0;ft<T;ft++){const wt=u+ft+V*st,kt=u+ft+V*(st+1),Ot=u+(ft+1)+V*(st+1),zt=u+(ft+1)+V*st;c.push(wt,kt,zt),c.push(kt,Ot,zt),B+=6}o.addGroup(d,B,M),d+=B,u+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function qs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function $e(i){const t={};for(let e=0;e<i.length;e++){const n=qs(i[e]);for(const s in n)t[s]=n[s]}return t}function l0(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Qu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}const $u={clone:qs,merge:$e};var h0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,u0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class fi extends di{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=h0,this.fragmentShader=u0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qs(t.uniforms),this.uniformsGroups=l0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class tf extends ue{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const _i=new C,Eh=new ut,wh=new ut;class tn extends tf{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ws*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Sr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ws*2*Math.atan(Math.tan(Sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){_i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(_i.x,_i.y).multiplyScalar(-t/_i.z),_i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_i.x,_i.y).multiplyScalar(-t/_i.z)}getViewSize(t,e){return this.getViewBounds(t,Eh,wh),e.subVectors(wh,Eh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Sr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ms=-90,_s=1;class f0 extends ue{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new tn(Ms,_s,t,e);s.layers=this.layers,this.add(s);const r=new tn(Ms,_s,t,e);r.layers=this.layers,this.add(r);const a=new tn(Ms,_s,t,e);a.layers=this.layers,this.add(a);const o=new tn(Ms,_s,t,e);o.layers=this.layers,this.add(o);const c=new tn(Ms,_s,t,e);c.layers=this.layers,this.add(c);const l=new tn(Ms,_s,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(const l of e)this.remove(l);if(t===jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Oa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,f]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,f),t.setRenderTarget(h,u,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Al extends qe{constructor(t=[],e=ks,n,s,r,a,o,c,l,f){super(t,e,n,s,r,a,o,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class d0 extends Ui{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Al(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Tn(5,5,5),r=new fi({name:"CubemapFromEquirect",uniforms:qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:wi});r.uniforms.tEquirect.value=e;const a=new de(s,r),o=e.minFilter;return e.minFilter===Xn&&(e.minFilter=pn),new f0(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}class We extends ue{constructor(){super(),this.isGroup=!0,this.type="Group"}}const p0={type:"move"};class ko{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new We,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new We,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new We,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,n),p=this._getHandJoint(l,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const f=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=f.position.distanceTo(h.position),d=.02,m=.005;l.inputState.pinching&&u>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(p0)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new We;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class ef extends ue{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new an,this.environmentIntensity=1,this.environmentRotation=new an,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class m0{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Jc,this.updateRanges=[],this.version=0,this.uuid=Kn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Qe=new C;class za{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Dn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=se(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=se(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=se(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=se(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=se(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Dn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Dn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Dn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Dn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=se(e,this.array),n=se(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=se(e,this.array),n=se(n,this.array),s=se(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=se(e,this.array),n=se(n,this.array),s=se(s,this.array),r=se(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ge(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new za(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class nf extends di{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Rt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ys;const cr=new C,Ss=new C,bs=new C,As=new ut,lr=new ut,sf=new jt,ha=new C,hr=new C,ua=new C,Th=new ut,Vo=new ut,Rh=new ut;class g0 extends ue{constructor(t=new nf){if(super(),this.isSprite=!0,this.type="Sprite",ys===void 0){ys=new Le;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new m0(e,5);ys.setIndex([0,1,2,0,2,3]),ys.setAttribute("position",new za(n,3,0,!1)),ys.setAttribute("uv",new za(n,2,3,!1))}this.geometry=ys,this.material=t,this.center=new ut(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ss.setFromMatrixScale(this.matrixWorld),sf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),bs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ss.multiplyScalar(-bs.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;fa(ha.set(-.5,-.5,0),bs,a,Ss,s,r),fa(hr.set(.5,-.5,0),bs,a,Ss,s,r),fa(ua.set(.5,.5,0),bs,a,Ss,s,r),Th.set(0,0),Vo.set(1,0),Rh.set(1,1);let o=t.ray.intersectTriangle(ha,hr,ua,!1,cr);if(o===null&&(fa(hr.set(-.5,.5,0),bs,a,Ss,s,r),Vo.set(0,1),o=t.ray.intersectTriangle(ha,ua,hr,!1,cr),o===null))return;const c=t.ray.origin.distanceTo(cr);c<t.near||c>t.far||e.push({distance:c,point:cr.clone(),uv:wn.getInterpolation(cr,ha,hr,ua,Th,Vo,Rh,new ut),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function fa(i,t,e,n,s,r){As.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(lr.x=r*As.x-s*As.y,lr.y=s*As.x+r*As.y):lr.copy(As),i.copy(t),i.x+=lr.x,i.y+=lr.y,i.applyMatrix4(sf)}const Ch=new C,Ph=new $t,Uh=new $t,v0=new C,Lh=new jt,da=new C,Ho=new Ni,Ih=new jt,Go=new bl;class Ri extends de{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ah,this.bindMatrix=new jt,this.bindMatrixInverse=new jt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Di),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,da),this.boundingBox.expandByPoint(da)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ni),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,da),this.boundingSphere.expandByPoint(da)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ho.copy(this.boundingSphere),Ho.applyMatrix4(s),t.ray.intersectsSphere(Ho)!==!1&&(Ih.copy(s).invert(),Go.copy(t.ray).applyMatrix4(Ih),!(this.boundingBox!==null&&Go.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Go)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new $t,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);const r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===ah?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===fp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,s=this.geometry;Ph.fromBufferAttribute(s.attributes.skinIndex,t),Uh.fromBufferAttribute(s.attributes.skinWeight,t),Ch.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){const a=Uh.getComponent(r);if(a!==0){const o=Ph.getComponent(r);Lh.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(v0.copy(Ch).applyMatrix4(Lh),a)}}return e.applyMatrix4(this.bindMatrixInverse)}}class Zc extends ue{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Qs extends qe{constructor(t=null,e=1,n=1,s,r,a,o,c,l=gn,f=gn,h,u){super(null,a,o,c,l,f,s,r,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Dh=new jt,x0=new jt;class Ba{constructor(t=[],e=[]){this.uuid=Kn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new jt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new jt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){const o=t[r]?t[r].matrixWorld:x0;Dh.multiplyMatrices(o,e[r]),Dh.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Ba(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new Qs(e,t,t,mn,Fn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){const r=t.bones[n];let a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Zc),this.bones.push(a),this.boneInverses.push(new jt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){const a=e[s];t.bones.push(a.uuid);const o=n[s];t.boneInverses.push(o.toArray())}return t}}class Nh extends ge{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Es=new jt,Fh=new jt,pa=[],Oh=new Di,M0=new jt,ur=new de,fr=new Ni;class ka extends de{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Nh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,M0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Di),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Es),Oh.copy(t.boundingBox).applyMatrix4(Es),this.boundingBox.union(Oh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ni),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Es),fr.copy(t.boundingSphere).applyMatrix4(Es),this.boundingSphere.union(fr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(ur.geometry=this.geometry,ur.material=this.material,ur.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fr.copy(this.boundingSphere),fr.applyMatrix4(n),t.ray.intersectsSphere(fr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Es),Fh.multiplyMatrices(n,Es),ur.matrixWorld=Fh,ur.raycast(t,pa);for(let a=0,o=pa.length;a<o;a++){const c=pa[a];c.instanceId=r,c.object=this,e.push(c)}pa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Nh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qs(new Float32Array(s*this.count),s,this.count,vl,Fn));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Wo=new C,_0=new C,y0=new Ht;class Ai{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Wo.subVectors(n,e).cross(_0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Wo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||y0.getNormalMatrix(t),s=this.coplanarPoint(Wo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Hi=new Ni,S0=new ut(.5,.5),ma=new C;class El{constructor(t=new Ai,e=new Ai,n=new Ai,s=new Ai,r=new Ai,a=new Ai){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=jn,n=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],f=r[4],h=r[5],u=r[6],d=r[7],m=r[8],v=r[9],g=r[10],p=r[11],S=r[12],A=r[13],x=r[14],b=r[15];if(s[0].setComponents(l-a,d-f,p-m,b-S).normalize(),s[1].setComponents(l+a,d+f,p+m,b+S).normalize(),s[2].setComponents(l+o,d+h,p+v,b+A).normalize(),s[3].setComponents(l-o,d-h,p-v,b-A).normalize(),n)s[4].setComponents(c,u,g,x).normalize(),s[5].setComponents(l-c,d-u,p-g,b-x).normalize();else if(s[4].setComponents(l-c,d-u,p-g,b-x).normalize(),e===jn)s[5].setComponents(l+c,d+u,p+g,b+x).normalize();else if(e===Oa)s[5].setComponents(c,u,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hi)}intersectsSprite(t){Hi.center.set(0,0,0);const e=S0.distanceTo(t.center);return Hi.radius=.7071067811865476+e,Hi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(ma.x=s.normal.x>0?t.max.x:t.min.x,ma.y=s.normal.y>0?t.max.y:t.min.y,ma.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ma)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class wl extends di{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Rt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Va=new C,Ha=new C,zh=new jt,dr=new bl,ga=new Ni,qo=new C,Bh=new C;class b0 extends ue{constructor(t=new Le,e=new wl){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Va.fromBufferAttribute(e,s-1),Ha.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Va.distanceTo(Ha);t.setAttribute("lineDistance",new re(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ga.copy(n.boundingSphere),ga.applyMatrix4(s),ga.radius+=r,t.ray.intersectsSphere(ga)===!1)return;zh.copy(s).invert(),dr.copy(t.ray).applyMatrix4(zh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,f=n.index,u=n.attributes.position;if(f!==null){const d=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let v=d,g=m-1;v<g;v+=l){const p=f.getX(v),S=f.getX(v+1),A=va(this,t,dr,c,p,S,v);A&&e.push(A)}if(this.isLineLoop){const v=f.getX(m-1),g=f.getX(d),p=va(this,t,dr,c,v,g,m-1);p&&e.push(p)}}else{const d=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let v=d,g=m-1;v<g;v+=l){const p=va(this,t,dr,c,v,v+1,v);p&&e.push(p)}if(this.isLineLoop){const v=va(this,t,dr,c,m-1,d,m-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function va(i,t,e,n,s,r,a){const o=i.geometry.attributes.position;if(Va.fromBufferAttribute(o,s),Ha.fromBufferAttribute(o,r),e.distanceSqToSegment(Va,Ha,qo,Bh)>n)return;qo.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(qo);if(!(l<t.near||l>t.far))return{distance:l,point:Bh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}class A0 extends qe{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class rf extends qe{constructor(t,e,n=is,s,r,a,o=gn,c=gn,l,f=Pr,h=1){if(f!==Pr&&f!==Ur)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:h};super(u,s,r,a,o,c,f,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Sl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class af extends qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class so extends Le{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],c=[],l=new C,f=new ut;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){const d=n+h/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),f.x=(a[u]/t+1)/2,f.y=(a[u+1]/t+1)/2,c.push(f.x,f.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new re(a,3)),this.setAttribute("normal",new re(o,3)),this.setAttribute("uv",new re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new so(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Fi extends Le{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const f=[],h=[],u=[],d=[];let m=0;const v=[],g=n/2;let p=0;S(),a===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(f),this.setAttribute("position",new re(h,3)),this.setAttribute("normal",new re(u,3)),this.setAttribute("uv",new re(d,2));function S(){const x=new C,b=new C;let w=0;const T=(e-t)/n;for(let R=0;R<=r;R++){const M=[],_=R/r,U=_*(e-t)+t;for(let I=0;I<=s;I++){const N=I/s,k=N*c+o,V=Math.sin(k),W=Math.cos(k);b.x=U*V,b.y=-_*n+g,b.z=U*W,h.push(b.x,b.y,b.z),x.set(V,T,W).normalize(),u.push(x.x,x.y,x.z),d.push(N,1-_),M.push(m++)}v.push(M)}for(let R=0;R<s;R++)for(let M=0;M<r;M++){const _=v[M][R],U=v[M+1][R],I=v[M+1][R+1],N=v[M][R+1];(t>0||M!==0)&&(f.push(_,U,N),w+=3),(e>0||M!==r-1)&&(f.push(U,I,N),w+=3)}l.addGroup(p,w,0),p+=w}function A(x){const b=m,w=new ut,T=new C;let R=0;const M=x===!0?t:e,_=x===!0?1:-1;for(let I=1;I<=s;I++)h.push(0,g*_,0),u.push(0,_,0),d.push(.5,.5),m++;const U=m;for(let I=0;I<=s;I++){const k=I/s*c+o,V=Math.cos(k),W=Math.sin(k);T.x=M*W,T.y=g*_,T.z=M*V,h.push(T.x,T.y,T.z),u.push(0,_,0),w.x=V*.5+.5,w.y=W*.5*_+.5,d.push(w.x,w.y),m++}for(let I=0;I<s;I++){const N=b+I,k=U+I;x===!0?f.push(k,k+1,N):f.push(k+1,k,N),R+=3}l.addGroup(p,R,x===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fi(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class pi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);const f=n[s],u=n[s+1]-f,d=(a-f)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new ut:new C);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new C,s=[],r=[],a=[],o=new C,c=new jt;for(let d=0;d<=t;d++){const m=d/t;s[d]=this.getTangentAt(m,new C)}r[0]=new C,a[0]=new C;let l=Number.MAX_VALUE;const f=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);f<=l&&(l=f,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(Gt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Gt(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class of extends pi{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new ut){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const f=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=c-this.aX,d=l-this.aY;c=u*f-d*h+this.aX,l=u*h+d*f+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class E0 extends of{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Tl(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,f,h){let u=(a-r)/l-(o-r)/(l+f)+(o-a)/f,d=(o-a)/f-(c-a)/(f+h)+(c-o)/h;u*=f,d*=f,s(a,o,u,d)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const xa=new C,Xo=new Tl,jo=new Tl,Ko=new Tl;class ro extends pi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new C){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,f;this.closed||o>0?l=s[(o-1)%r]:(xa.subVectors(s[0],s[1]).add(s[0]),l=xa);const h=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(xa.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=xa),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(f),d);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),Xo.initNonuniformCatmullRom(l.x,h.x,u.x,f.x,m,v,g),jo.initNonuniformCatmullRom(l.y,h.y,u.y,f.y,m,v,g),Ko.initNonuniformCatmullRom(l.z,h.z,u.z,f.z,m,v,g)}else this.curveType==="catmullrom"&&(Xo.initCatmullRom(l.x,h.x,u.x,f.x,this.tension),jo.initCatmullRom(l.y,h.y,u.y,f.y,this.tension),Ko.initCatmullRom(l.z,h.z,u.z,f.z,this.tension));return n.set(Xo.calc(c),jo.calc(c),Ko.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new C().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function kh(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function w0(i,t){const e=1-i;return e*e*t}function T0(i,t){return 2*(1-i)*i*t}function R0(i,t){return i*i*t}function Ar(i,t,e,n){return w0(i,t)+T0(i,e)+R0(i,n)}function C0(i,t){const e=1-i;return e*e*e*t}function P0(i,t){const e=1-i;return 3*e*e*i*t}function U0(i,t){return 3*(1-i)*i*i*t}function L0(i,t){return i*i*i*t}function Er(i,t,e,n,s){return C0(i,t)+P0(i,e)+U0(i,n)+L0(i,s)}class I0 extends pi{constructor(t=new ut,e=new ut,n=new ut,s=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ut){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Er(t,s.x,r.x,a.x,o.x),Er(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class D0 extends pi{constructor(t=new C,e=new C,n=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new C){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Er(t,s.x,r.x,a.x,o.x),Er(t,s.y,r.y,a.y,o.y),Er(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class N0 extends pi{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class F0 extends pi{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class O0 extends pi{constructor(t=new ut,e=new ut,n=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ut){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ar(t,s.x,r.x,a.x),Ar(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class cf extends pi{constructor(t=new C,e=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new C){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ar(t,s.x,r.x,a.x),Ar(t,s.y,r.y,a.y),Ar(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class z0 extends pi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],f=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(kh(o,c.x,l.x,f.x,h.x),kh(o,c.y,l.y,f.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new ut().fromArray(s))}return this}}var B0=Object.freeze({__proto__:null,ArcCurve:E0,CatmullRomCurve3:ro,CubicBezierCurve:I0,CubicBezierCurve3:D0,EllipseCurve:of,LineCurve:N0,LineCurve3:F0,QuadraticBezierCurve:O0,QuadraticBezierCurve3:cf,SplineCurve:z0});class Rl extends Le{constructor(t=[new ut(0,-.5),new ut(.5,0),new ut(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Gt(s,0,Math.PI*2);const r=[],a=[],o=[],c=[],l=[],f=1/e,h=new C,u=new ut,d=new C,m=new C,v=new C;let g=0,p=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:g=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,d.x=p*1,d.y=-g,d.z=p*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:g=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(m)}for(let S=0;S<=e;S++){const A=n+S*f*s,x=Math.sin(A),b=Math.cos(A);for(let w=0;w<=t.length-1;w++){h.x=t[w].x*x,h.y=t[w].y,h.z=t[w].x*b,a.push(h.x,h.y,h.z),u.x=S/e,u.y=w/(t.length-1),o.push(u.x,u.y);const T=c[3*w+0]*x,R=c[3*w+1],M=c[3*w+0]*b;l.push(T,R,M)}}for(let S=0;S<e;S++)for(let A=0;A<t.length-1;A++){const x=A+S*t.length,b=x,w=x+t.length,T=x+t.length+1,R=x+1;r.push(b,w,R),r.push(T,R,w)}this.setIndex(r),this.setAttribute("position",new re(a,3)),this.setAttribute("uv",new re(o,2)),this.setAttribute("normal",new re(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rl(t.points,t.segments,t.phiStart,t.phiLength)}}class $s extends Le{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,f=c+1,h=t/o,u=e/c,d=[],m=[],v=[],g=[];for(let p=0;p<f;p++){const S=p*u-a;for(let A=0;A<l;A++){const x=A*h-r;m.push(x,-S,0),v.push(0,0,1),g.push(A/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let S=0;S<o;S++){const A=S+l*p,x=S+l*(p+1),b=S+1+l*(p+1),w=S+1+l*p;d.push(A,x,w),d.push(x,b,w)}this.setIndex(d),this.setAttribute("position",new re(m,3)),this.setAttribute("normal",new re(v,3)),this.setAttribute("uv",new re(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $s(t.width,t.height,t.widthSegments,t.heightSegments)}}class kr extends Le{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const f=[],h=new C,u=new C,d=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){const S=[],A=p/n;let x=0;p===0&&a===0?x=.5/e:p===n&&c===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){const w=b/e;h.x=-t*Math.cos(s+w*r)*Math.sin(a+A*o),h.y=t*Math.cos(a+A*o),h.z=t*Math.sin(s+w*r)*Math.sin(a+A*o),m.push(h.x,h.y,h.z),u.copy(h).normalize(),v.push(u.x,u.y,u.z),g.push(w+x,1-A),S.push(l++)}f.push(S)}for(let p=0;p<n;p++)for(let S=0;S<e;S++){const A=f[p][S+1],x=f[p][S],b=f[p+1][S],w=f[p+1][S+1];(p!==0||a>0)&&d.push(A,x,w),(p!==n-1||c<Math.PI)&&d.push(x,b,w)}this.setIndex(d),this.setAttribute("position",new re(m,3)),this.setAttribute("normal",new re(v,3)),this.setAttribute("uv",new re(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new kr(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Pn extends Le{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],c=[],l=[],f=new C,h=new C,u=new C;for(let d=0;d<=n;d++)for(let m=0;m<=s;m++){const v=m/s*r,g=d/n*Math.PI*2;h.x=(t+e*Math.cos(g))*Math.cos(v),h.y=(t+e*Math.cos(g))*Math.sin(v),h.z=e*Math.sin(g),o.push(h.x,h.y,h.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),u.subVectors(h,f).normalize(),c.push(u.x,u.y,u.z),l.push(m/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=s;m++){const v=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,S=(s+1)*d+m;a.push(v,g,S),a.push(g,p,S)}this.setIndex(a),this.setAttribute("position",new re(o,3)),this.setAttribute("normal",new re(c,3)),this.setAttribute("uv",new re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Vr extends Le{constructor(t=new cf(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new C,c=new C,l=new ut;let f=new C;const h=[],u=[],d=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new re(h,3)),this.setAttribute("normal",new re(u,3)),this.setAttribute("uv",new re(d,2));function v(){for(let A=0;A<e;A++)g(A);g(r===!1?e:0),S(),p()}function g(A){f=t.getPointAt(A/e,f);const x=a.normals[A],b=a.binormals[A];for(let w=0;w<=s;w++){const T=w/s*Math.PI*2,R=Math.sin(T),M=-Math.cos(T);c.x=M*x.x+R*b.x,c.y=M*x.y+R*b.y,c.z=M*x.z+R*b.z,c.normalize(),u.push(c.x,c.y,c.z),o.x=f.x+n*c.x,o.y=f.y+n*c.y,o.z=f.z+n*c.z,h.push(o.x,o.y,o.z)}}function p(){for(let A=1;A<=e;A++)for(let x=1;x<=s;x++){const b=(s+1)*(A-1)+(x-1),w=(s+1)*A+(x-1),T=(s+1)*A+x,R=(s+1)*(A-1)+x;m.push(b,w,R),m.push(w,T,R)}}function S(){for(let A=0;A<=e;A++)for(let x=0;x<=s;x++)l.x=A/e,l.y=x/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Vr(new B0[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Cn extends di{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=io,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class k0 extends Cn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ut(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Gt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Rt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Rt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Rt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Ge extends di{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Rt(16777215),this.specular=new Rt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=io,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=to,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class lf extends di{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=io,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=to,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class V0 extends di{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class H0 extends di{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class G0 extends wl{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}}const Yo={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class W0{constructor(t,e,n){const s=this;let r=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,h){return l.push(f,h),this},this.removeHandler=function(f){const h=l.indexOf(f);return h!==-1&&l.splice(h,2),this},this.getHandler=function(f){for(let h=0,u=l.length;h<u;h+=2){const d=l[h],m=l[h+1];if(d.global&&(d.lastIndex=0),d.test(f))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const q0=new W0;class Cl{constructor(t){this.manager=t!==void 0?t:q0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Cl.DEFAULT_MATERIAL_NAME="__DEFAULT";const ws=new WeakMap;class X0 extends Cl{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=Yo.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let h=ws.get(a);h===void 0&&(h=[],ws.set(a,h)),h.push({onLoad:e,onError:s})}return a}const o=Lr("img");function c(){f(),e&&e(this);const h=ws.get(this)||[];for(let u=0;u<h.length;u++){const d=h[u];d.onLoad&&d.onLoad(this)}ws.delete(this),r.manager.itemEnd(t)}function l(h){f(),s&&s(h),Yo.remove(`image:${t}`);const u=ws.get(this)||[];for(let d=0;d<u.length;d++){const m=u[d];m.onError&&m.onError(h)}ws.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function f(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Yo.add(`image:${t}`,o),r.manager.itemStart(t),o.src=t,o}}class Pl extends Cl{constructor(t){super(t)}load(t,e,n,s){const r=new qe,a=new X0(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class ao extends ue{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Rt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class hf extends ao{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ue.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Rt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Jo=new jt,Vh=new C,Hh=new C;class Ul{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.mapType=Bn,this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new El,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new $t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Vh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Vh),Hh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Hh),e.updateMatrixWorld(),Jo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jo,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Jo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class j0 extends Ul{constructor(){super(new tn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=Ws*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class K0 extends ao{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ue.DEFAULT_UP),this.updateMatrix(),this.target=new ue,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new j0}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Gh=new jt,pr=new C,Zo=new C;class Y0 extends Ul{constructor(){super(new tn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ut(4,2),this._viewportCount=6,this._viewports=[new $t(2,1,1,1),new $t(0,1,1,1),new $t(3,1,1,1),new $t(1,1,1,1),new $t(3,0,1,1),new $t(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),pr.setFromMatrixPosition(t.matrixWorld),n.position.copy(pr),Zo.copy(n.position),Zo.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Zo),n.updateMatrixWorld(),s.makeTranslation(-pr.x,-pr.y,-pr.z),Gh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gh,n.coordinateSystem,n.reversedDepth)}}class oo extends ao{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Y0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Ll extends tf{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=f*this.view.offsetY,c=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class J0 extends Ul{constructor(){super(new Ll(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class uf extends ao{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ue.DEFAULT_UP),this.updateMatrix(),this.target=new ue,this.shadow=new J0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Z0 extends tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class Q0{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Wh(i,t,e,n){const s=$0(n);switch(e){case Hu:return i*t;case vl:return i*t/s.components*s.byteLength;case xl:return i*t/s.components*s.byteLength;case Wu:return i*t*2/s.components*s.byteLength;case Ml:return i*t*2/s.components*s.byteLength;case Gu:return i*t*3/s.components*s.byteLength;case mn:return i*t*4/s.components*s.byteLength;case _l:return i*t*4/s.components*s.byteLength;case Aa:case Ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wa:case Ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bc:case Ec:return Math.max(i,16)*Math.max(t,8)/4;case Sc:case Ac:return Math.max(i,8)*Math.max(t,8)/2;case wc:case Tc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Rc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Uc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Lc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ic:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Dc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Nc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Fc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Oc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case zc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Bc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case kc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Vc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Hc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Gc:case Wc:case qc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Xc:case jc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Kc:case Yc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $0(i){switch(i){case Bn:case zu:return{byteLength:1,components:1};case Rr:case Bu:case as:return{byteLength:2,components:1};case ml:case gl:return{byteLength:2,components:4};case is:case pl:case Fn:return{byteLength:4,components:1};case ku:case Vu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:dl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=dl);function ff(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function tm(i){const t=new WeakMap;function e(o,c){const l=o.array,f=o.usage,h=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,f),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,c,l){const f=c.array,h=c.updateRanges;if(i.bindBuffer(l,o),h.length===0)i.bufferSubData(l,0,f);else{h.sort((d,m)=>d.start-m.start);let u=0;for(let d=1;d<h.length;d++){const m=h[u],v=h[d];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++u,h[u]=v)}h.length=u+1;for(let d=0,m=h.length;d<m;d++){const v=h[d];i.bufferSubData(l,v.start*f.BYTES_PER_ELEMENT,f,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var em=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nm=`#ifdef USE_ALPHAHASH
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
#endif`,im=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,am=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,om=`#ifdef USE_AOMAP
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
#endif`,cm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lm=`#ifdef USE_BATCHING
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
#endif`,hm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,um=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pm=`#ifdef USE_IRIDESCENCE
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
#endif`,mm=`#ifdef USE_BUMPMAP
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
#endif`,gm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_m=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ym=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Sm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Am=`#define PI 3.141592653589793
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
} // validated`,Em=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,wm=`vec3 transformedNormal = objectNormal;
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
#endif`,Tm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Um="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Im=`#ifdef USE_ENVMAP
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
#endif`,Dm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Nm=`#ifdef USE_ENVMAP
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
#endif`,Fm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Om=`#ifdef USE_ENVMAP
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
#endif`,zm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,km=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hm=`#ifdef USE_GRADIENTMAP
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
}`,Gm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xm=`uniform bool receiveShadow;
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
#endif`,jm=`#ifdef USE_ENVMAP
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
#endif`,Km=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qm=`PhysicalMaterial material;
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
#endif`,$m=`struct PhysicalMaterial {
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
}`,tg=`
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
#endif`,eg=`#if defined( RE_IndirectDiffuse )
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
#endif`,ng=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ig=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ag=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,og=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hg=`#if defined( USE_POINTS_UV )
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
#endif`,ug=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gg=`#ifdef USE_MORPHTARGETS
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
#endif`,vg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Mg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_g=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,bg=`#ifdef USE_NORMALMAP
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
#endif`,Ag=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Eg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Pg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ug=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ig=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ng=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Og=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Bg=`float getShadowMask() {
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
}`,kg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vg=`#ifdef USE_SKINNING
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
#endif`,Hg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gg=`#ifdef USE_SKINNING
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
#endif`,Wg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kg=`#ifdef USE_TRANSMISSION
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
#endif`,Yg=`#ifdef USE_TRANSMISSION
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
#endif`,Jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$g=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const t1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,e1=`uniform sampler2D t2D;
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
}`,n1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,s1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a1=`#include <common>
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
}`,o1=`#if DEPTH_PACKING == 3200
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
}`,c1=`#define DISTANCE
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
}`,l1=`#define DISTANCE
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
}`,h1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,u1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f1=`uniform float scale;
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
}`,d1=`uniform vec3 diffuse;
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
}`,p1=`#include <common>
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
}`,m1=`uniform vec3 diffuse;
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
}`,g1=`#define LAMBERT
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
}`,v1=`#define LAMBERT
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
}`,x1=`#define MATCAP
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
}`,M1=`#define MATCAP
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
}`,_1=`#define NORMAL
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
}`,y1=`#define NORMAL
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
}`,S1=`#define PHONG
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
}`,b1=`#define PHONG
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
}`,A1=`#define STANDARD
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
}`,E1=`#define STANDARD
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
}`,w1=`#define TOON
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
}`,T1=`#define TOON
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
}`,R1=`uniform float size;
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
}`,C1=`uniform vec3 diffuse;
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
}`,P1=`#include <common>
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
}`,U1=`uniform vec3 color;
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
}`,L1=`uniform float rotation;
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
}`,I1=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:em,alphahash_pars_fragment:nm,alphamap_fragment:im,alphamap_pars_fragment:sm,alphatest_fragment:rm,alphatest_pars_fragment:am,aomap_fragment:om,aomap_pars_fragment:cm,batching_pars_vertex:lm,batching_vertex:hm,begin_vertex:um,beginnormal_vertex:fm,bsdfs:dm,iridescence_fragment:pm,bumpmap_pars_fragment:mm,clipping_planes_fragment:gm,clipping_planes_pars_fragment:vm,clipping_planes_pars_vertex:xm,clipping_planes_vertex:Mm,color_fragment:_m,color_pars_fragment:ym,color_pars_vertex:Sm,color_vertex:bm,common:Am,cube_uv_reflection_fragment:Em,defaultnormal_vertex:wm,displacementmap_pars_vertex:Tm,displacementmap_vertex:Rm,emissivemap_fragment:Cm,emissivemap_pars_fragment:Pm,colorspace_fragment:Um,colorspace_pars_fragment:Lm,envmap_fragment:Im,envmap_common_pars_fragment:Dm,envmap_pars_fragment:Nm,envmap_pars_vertex:Fm,envmap_physical_pars_fragment:jm,envmap_vertex:Om,fog_vertex:zm,fog_pars_vertex:Bm,fog_fragment:km,fog_pars_fragment:Vm,gradientmap_pars_fragment:Hm,lightmap_pars_fragment:Gm,lights_lambert_fragment:Wm,lights_lambert_pars_fragment:qm,lights_pars_begin:Xm,lights_toon_fragment:Km,lights_toon_pars_fragment:Ym,lights_phong_fragment:Jm,lights_phong_pars_fragment:Zm,lights_physical_fragment:Qm,lights_physical_pars_fragment:$m,lights_fragment_begin:tg,lights_fragment_maps:eg,lights_fragment_end:ng,logdepthbuf_fragment:ig,logdepthbuf_pars_fragment:sg,logdepthbuf_pars_vertex:rg,logdepthbuf_vertex:ag,map_fragment:og,map_pars_fragment:cg,map_particle_fragment:lg,map_particle_pars_fragment:hg,metalnessmap_fragment:ug,metalnessmap_pars_fragment:fg,morphinstance_vertex:dg,morphcolor_vertex:pg,morphnormal_vertex:mg,morphtarget_pars_vertex:gg,morphtarget_vertex:vg,normal_fragment_begin:xg,normal_fragment_maps:Mg,normal_pars_fragment:_g,normal_pars_vertex:yg,normal_vertex:Sg,normalmap_pars_fragment:bg,clearcoat_normal_fragment_begin:Ag,clearcoat_normal_fragment_maps:Eg,clearcoat_pars_fragment:wg,iridescence_pars_fragment:Tg,opaque_fragment:Rg,packing:Cg,premultiplied_alpha_fragment:Pg,project_vertex:Ug,dithering_fragment:Lg,dithering_pars_fragment:Ig,roughnessmap_fragment:Dg,roughnessmap_pars_fragment:Ng,shadowmap_pars_fragment:Fg,shadowmap_pars_vertex:Og,shadowmap_vertex:zg,shadowmask_pars_fragment:Bg,skinbase_vertex:kg,skinning_pars_vertex:Vg,skinning_vertex:Hg,skinnormal_vertex:Gg,specularmap_fragment:Wg,specularmap_pars_fragment:qg,tonemapping_fragment:Xg,tonemapping_pars_fragment:jg,transmission_fragment:Kg,transmission_pars_fragment:Yg,uv_pars_fragment:Jg,uv_pars_vertex:Zg,uv_vertex:Qg,worldpos_vertex:$g,background_vert:t1,background_frag:e1,backgroundCube_vert:n1,backgroundCube_frag:i1,cube_vert:s1,cube_frag:r1,depth_vert:a1,depth_frag:o1,distanceRGBA_vert:c1,distanceRGBA_frag:l1,equirect_vert:h1,equirect_frag:u1,linedashed_vert:f1,linedashed_frag:d1,meshbasic_vert:p1,meshbasic_frag:m1,meshlambert_vert:g1,meshlambert_frag:v1,meshmatcap_vert:x1,meshmatcap_frag:M1,meshnormal_vert:_1,meshnormal_frag:y1,meshphong_vert:S1,meshphong_frag:b1,meshphysical_vert:A1,meshphysical_frag:E1,meshtoon_vert:w1,meshtoon_frag:T1,points_vert:R1,points_frag:C1,shadow_vert:P1,shadow_frag:U1,sprite_vert:L1,sprite_frag:I1},ot={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},qn={basic:{uniforms:$e([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:$e([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new Rt(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:$e([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:$e([ot.common,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.roughnessmap,ot.metalnessmap,ot.fog,ot.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:$e([ot.common,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.gradientmap,ot.fog,ot.lights,{emissive:{value:new Rt(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:$e([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:$e([ot.points,ot.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:$e([ot.common,ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:$e([ot.common,ot.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:$e([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:$e([ot.sprite,ot.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:$e([ot.common,ot.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:$e([ot.lights,ot.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};qn.physical={uniforms:$e([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};const Ma={r:0,b:0,g:0},Gi=new an,D1=new jt;function N1(i,t,e,n,s,r,a){const o=new Rt(0);let c=r===!0?0:1,l,f,h=null,u=0,d=null;function m(A){let x=A.isScene===!0?A.background:null;return x&&x.isTexture&&(x=(A.backgroundBlurriness>0?e:t).get(x)),x}function v(A){let x=!1;const b=m(A);b===null?p(o,c):b&&b.isColor&&(p(b,1),x=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(A,x){const b=m(x);b&&(b.isCubeTexture||b.mapping===no)?(f===void 0&&(f=new de(new Tn(1,1,1),new fi({name:"BackgroundCubeMaterial",uniforms:qs(qn.backgroundCube.uniforms),vertexShader:qn.backgroundCube.vertexShader,fragmentShader:qn.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(w,T,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),Gi.copy(x.backgroundRotation),Gi.x*=-1,Gi.y*=-1,Gi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Gi.y*=-1,Gi.z*=-1),f.material.uniforms.envMap.value=b,f.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(D1.makeRotationFromEuler(Gi)),f.material.toneMapped=ee.getTransfer(b.colorSpace)!==oe,(h!==b||u!==b.version||d!==i.toneMapping)&&(f.material.needsUpdate=!0,h=b,u=b.version,d=i.toneMapping),f.layers.enableAll(),A.unshift(f,f.geometry,f.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new de(new $s(2,2),new fi({name:"BackgroundMaterial",uniforms:qs(qn.background.uniforms),vertexShader:qn.background.vertexShader,fragmentShader:qn.background.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=ee.getTransfer(b.colorSpace)!==oe,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||u!==b.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=b,u=b.version,d=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function p(A,x){A.getRGB(Ma,Qu(i)),n.buffers.color.setClear(Ma.r,Ma.g,Ma.b,x,a)}function S(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(A,x=1){o.set(A),c=x,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(A){c=A,p(o,c)},render:v,addToRenderList:g,dispose:S}}function F1(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,a=!1;function o(_,U,I,N,k){let V=!1;const W=h(N,I,U);r!==W&&(r=W,l(r.object)),V=d(_,N,I,k),V&&m(_,N,I,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,x(_,U,I,N),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function c(){return i.createVertexArray()}function l(_){return i.bindVertexArray(_)}function f(_){return i.deleteVertexArray(_)}function h(_,U,I){const N=I.wireframe===!0;let k=n[_.id];k===void 0&&(k={},n[_.id]=k);let V=k[U.id];V===void 0&&(V={},k[U.id]=V);let W=V[N];return W===void 0&&(W=u(c()),V[N]=W),W}function u(_){const U=[],I=[],N=[];for(let k=0;k<e;k++)U[k]=0,I[k]=0,N[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:I,attributeDivisors:N,object:_,attributes:{},index:null}}function d(_,U,I,N){const k=r.attributes,V=U.attributes;let W=0;const Y=I.getAttributes();for(const B in Y)if(Y[B].location>=0){const st=k[B];let ft=V[B];if(ft===void 0&&(B==="instanceMatrix"&&_.instanceMatrix&&(ft=_.instanceMatrix),B==="instanceColor"&&_.instanceColor&&(ft=_.instanceColor)),st===void 0||st.attribute!==ft||ft&&st.data!==ft.data)return!0;W++}return r.attributesNum!==W||r.index!==N}function m(_,U,I,N){const k={},V=U.attributes;let W=0;const Y=I.getAttributes();for(const B in Y)if(Y[B].location>=0){let st=V[B];st===void 0&&(B==="instanceMatrix"&&_.instanceMatrix&&(st=_.instanceMatrix),B==="instanceColor"&&_.instanceColor&&(st=_.instanceColor));const ft={};ft.attribute=st,st&&st.data&&(ft.data=st.data),k[B]=ft,W++}r.attributes=k,r.attributesNum=W,r.index=N}function v(){const _=r.newAttributes;for(let U=0,I=_.length;U<I;U++)_[U]=0}function g(_){p(_,0)}function p(_,U){const I=r.newAttributes,N=r.enabledAttributes,k=r.attributeDivisors;I[_]=1,N[_]===0&&(i.enableVertexAttribArray(_),N[_]=1),k[_]!==U&&(i.vertexAttribDivisor(_,U),k[_]=U)}function S(){const _=r.newAttributes,U=r.enabledAttributes;for(let I=0,N=U.length;I<N;I++)U[I]!==_[I]&&(i.disableVertexAttribArray(I),U[I]=0)}function A(_,U,I,N,k,V,W){W===!0?i.vertexAttribIPointer(_,U,I,k,V):i.vertexAttribPointer(_,U,I,N,k,V)}function x(_,U,I,N){v();const k=N.attributes,V=I.getAttributes(),W=U.defaultAttributeValues;for(const Y in V){const B=V[Y];if(B.location>=0){let et=k[Y];if(et===void 0&&(Y==="instanceMatrix"&&_.instanceMatrix&&(et=_.instanceMatrix),Y==="instanceColor"&&_.instanceColor&&(et=_.instanceColor)),et!==void 0){const st=et.normalized,ft=et.itemSize,wt=t.get(et);if(wt===void 0)continue;const kt=wt.buffer,Ot=wt.type,zt=wt.bytesPerElement,j=Ot===i.INT||Ot===i.UNSIGNED_INT||et.gpuType===pl;if(et.isInterleavedBufferAttribute){const J=et.data,dt=J.stride,Pt=et.offset;if(J.isInstancedInterleavedBuffer){for(let _t=0;_t<B.locationSize;_t++)p(B.location+_t,J.meshPerAttribute);_.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let _t=0;_t<B.locationSize;_t++)g(B.location+_t);i.bindBuffer(i.ARRAY_BUFFER,kt);for(let _t=0;_t<B.locationSize;_t++)A(B.location+_t,ft/B.locationSize,Ot,st,dt*zt,(Pt+ft/B.locationSize*_t)*zt,j)}else{if(et.isInstancedBufferAttribute){for(let J=0;J<B.locationSize;J++)p(B.location+J,et.meshPerAttribute);_.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let J=0;J<B.locationSize;J++)g(B.location+J);i.bindBuffer(i.ARRAY_BUFFER,kt);for(let J=0;J<B.locationSize;J++)A(B.location+J,ft/B.locationSize,Ot,st,ft*zt,ft/B.locationSize*J*zt,j)}}else if(W!==void 0){const st=W[Y];if(st!==void 0)switch(st.length){case 2:i.vertexAttrib2fv(B.location,st);break;case 3:i.vertexAttrib3fv(B.location,st);break;case 4:i.vertexAttrib4fv(B.location,st);break;default:i.vertexAttrib1fv(B.location,st)}}}}S()}function b(){R();for(const _ in n){const U=n[_];for(const I in U){const N=U[I];for(const k in N)f(N[k].object),delete N[k];delete U[I]}delete n[_]}}function w(_){if(n[_.id]===void 0)return;const U=n[_.id];for(const I in U){const N=U[I];for(const k in N)f(N[k].object),delete N[k];delete U[I]}delete n[_.id]}function T(_){for(const U in n){const I=n[U];if(I[_.id]===void 0)continue;const N=I[_.id];for(const k in N)f(N[k].object),delete N[k];delete I[_.id]}}function R(){M(),a=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:M,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:g,disableUnusedAttributes:S}}function O1(i,t,e){let n;function s(l){n=l}function r(l,f){i.drawArrays(n,l,f),e.update(f,n,1)}function a(l,f,h){h!==0&&(i.drawArraysInstanced(n,l,f,h),e.update(f,n,h))}function o(l,f,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,f,0,h);let d=0;for(let m=0;m<h;m++)d+=f[m];e.update(d,n,1)}function c(l,f,h,u){if(h===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)a(l[m],f[m],u[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,f,0,u,0,h);let m=0;for(let v=0;v<h;v++)m+=f[v]*u[v];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function z1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==mn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const R=T===as&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Bn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Fn&&!R)}function c(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const f=c(l);f!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);const h=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=m>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:S,maxVaryings:A,maxFragmentUniforms:x,vertexTextures:b,maxSamples:w}}function B1(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new Ai,o=new Ht,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const d=h.length!==0||u||n!==0||s;return s=u,n=h.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){e=f(h,u,0)},this.setState=function(h,u,d){const m=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,p=i.get(h);if(!s||m===null||m.length===0||r&&!g)r?f(null):l();else{const S=r?0:n,A=S*4;let x=p.clippingState||null;c.value=x,x=f(m,u,A,d);for(let b=0;b!==A;++b)x[b]=e[b];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(h,u,d,m){const v=h!==null?h.length:0;let g=null;if(v!==0){if(g=c.value,m!==!0||g===null){const p=d+v*4,S=u.matrixWorldInverse;o.getNormalMatrix(S),(g===null||g.length<p)&&(g=new Float32Array(p));for(let A=0,x=d;A!==v;++A,x+=4)a.copy(h[A]).applyMatrix4(S,o),a.normal.toArray(g,x),g[x+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function k1(i){let t=new WeakMap;function e(a,o){return o===Da?a.mapping=ks:o===yc&&(a.mapping=Vs),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Da||o===yc)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new d0(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Us=4,qh=[.125,.215,.35,.446,.526,.582],Ki=20,Qo=new Ll,Xh=new Rt;let $o=null,tc=0,ec=0,nc=!1;const Xi=(1+Math.sqrt(5))/2,Ts=1/Xi,jh=[new C(-Xi,Ts,0),new C(Xi,Ts,0),new C(-Ts,0,Xi),new C(Ts,0,Xi),new C(0,Xi,-Ts),new C(0,Xi,Ts),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)],V1=new C;class Kh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:o=V1}=r;$o=this._renderer.getRenderTarget(),tc=this._renderer.getActiveCubeFace(),ec=this._renderer.getActiveMipmapLevel(),nc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget($o,tc,ec),this._renderer.xr.enabled=nc,t.scissorTest=!1,_a(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ks||t.mapping===Vs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),$o=this._renderer.getRenderTarget(),tc=this._renderer.getActiveCubeFace(),ec=this._renderer.getActiveMipmapLevel(),nc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:pn,minFilter:pn,generateMipmaps:!1,type:as,format:mn,colorSpace:Gs,depthBuffer:!1},s=Yh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Yh(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=H1(r)),this._blurMaterial=G1(r,t,e)}return s}_compileMaterial(t){const e=new de(this._lodPlanes[0],t);this._renderer.compile(e,Qo)}_sceneToCubeUV(t,e,n,s,r){const c=new tn(90,1,e,n),l=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Xh),h.toneMapping=Ti,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));const v=new ye({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1}),g=new de(new Tn,v);let p=!1;const S=t.background;S?S.isColor&&(v.color.copy(S),t.background=null,p=!0):(v.color.copy(Xh),p=!0);for(let A=0;A<6;A++){const x=A%3;x===0?(c.up.set(0,l[A],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+f[A],r.y,r.z)):x===1?(c.up.set(0,0,l[A]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+f[A],r.z)):(c.up.set(0,l[A],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+f[A]));const b=this._cubeSize;_a(s,x*b,A>2?b:0,b,b),h.setRenderTarget(s),p&&h.render(g,c),h.render(t,c)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=S}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===ks||t.mapping===Vs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jh());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new de(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const c=this._cubeSize;_a(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Qo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=jh[(s-r-1)%jh.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,h=new de(this._lodPlanes[s],l),u=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ki-1),v=r/m,g=isFinite(r)?1+Math.floor(f*v):Ki;g>Ki&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ki}`);const p=[];let S=0;for(let T=0;T<Ki;++T){const R=T/v,M=Math.exp(-R*R/2);p.push(M),T===0?S+=M:T<g&&(S+=2*M)}for(let T=0;T<p.length;T++)p[T]=p[T]/S;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:A}=this;u.dTheta.value=m,u.mipInt.value=A-n;const x=this._sizeLods[s],b=3*x*(s>A-Us?s-A+Us:0),w=4*(this._cubeSize-x);_a(e,b,w,3*x,2*x),c.setRenderTarget(e),c.render(h,Qo)}}function H1(i){const t=[],e=[],n=[];let s=i;const r=i-Us+1+qh.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let c=1/o;a>i-Us?c=qh[a-i+Us-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),f=-l,h=1+l,u=[f,f,h,f,h,h,f,f,h,h,f,h],d=6,m=6,v=3,g=2,p=1,S=new Float32Array(v*m*d),A=new Float32Array(g*m*d),x=new Float32Array(p*m*d);for(let w=0;w<d;w++){const T=w%3*2/3-1,R=w>2?0:-1,M=[T,R,0,T+2/3,R,0,T+2/3,R+1,0,T,R,0,T+2/3,R+1,0,T,R+1,0];S.set(M,v*m*w),A.set(u,g*m*w);const _=[w,w,w,w,w,w];x.set(_,p*m*w)}const b=new Le;b.setAttribute("position",new ge(S,v)),b.setAttribute("uv",new ge(A,g)),b.setAttribute("faceIndex",new ge(x,p)),t.push(b),s>Us&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Yh(i,t,e){const n=new Ui(i,t,e);return n.texture.mapping=no,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function _a(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function G1(i,t,e){const n=new Float32Array(Ki),s=new C(0,1,0);return new fi({name:"SphericalGaussianBlur",defines:{n:Ki,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Il(),fragmentShader:`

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
		`,blending:wi,depthTest:!1,depthWrite:!1})}function Jh(){return new fi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Il(),fragmentShader:`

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
		`,blending:wi,depthTest:!1,depthWrite:!1})}function Zh(){return new fi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Il(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wi,depthTest:!1,depthWrite:!1})}function Il(){return`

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
	`}function W1(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===Da||c===yc,f=c===ks||c===Vs;if(l||f){let h=t.get(o);const u=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new Kh(i)),h=l?e.fromEquirectangular(o,h):e.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),h.texture;if(h!==void 0)return h.texture;{const d=o.image;return l&&d&&d.height>0||f&&d&&s(d)?(e===null&&(e=new Kh(i)),h=l?e.fromEquirectangular(o):e.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let c=0;const l=6;for(let f=0;f<l;f++)o[f]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function q1(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Ir("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function X1(i,t,e,n){const s={},r=new WeakMap;function a(h){const u=h.target;u.index!==null&&t.remove(u.index);for(const m in u.attributes)t.remove(u.attributes[m]);u.removeEventListener("dispose",a),delete s[u.id];const d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(h,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function c(h){const u=h.attributes;for(const d in u)t.update(u[d],i.ARRAY_BUFFER)}function l(h){const u=[],d=h.index,m=h.attributes.position;let v=0;if(d!==null){const S=d.array;v=d.version;for(let A=0,x=S.length;A<x;A+=3){const b=S[A+0],w=S[A+1],T=S[A+2];u.push(b,w,w,T,T,b)}}else if(m!==void 0){const S=m.array;v=m.version;for(let A=0,x=S.length/3-1;A<x;A+=3){const b=A+0,w=A+1,T=A+2;u.push(b,w,w,T,T,b)}}else return;const g=new(Xu(u)?Zu:Ju)(u,1);g.version=v;const p=r.get(h);p&&t.remove(p),r.set(h,g)}function f(h){const u=r.get(h);if(u){const d=h.index;d!==null&&u.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:o,update:c,getWireframeAttribute:f}}function j1(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function l(u,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,u*a,m),e.update(d,n,m))}function f(u,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,n,1)}function h(u,d,m,v){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)l(u[p]/a,d[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,v,0,m);let p=0;for(let S=0;S<m;S++)p+=d[S]*v[S];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=f,this.renderMultiDrawInstances=h}function K1(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Y1(i,t,e){const n=new WeakMap,s=new $t;function r(a,o,c){const l=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=f!==void 0?f.length:0;let u=n.get(o);if(u===void 0||u.count!==h){let _=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",_)};var d=_;u!==void 0&&u.texture.dispose();const m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],S=o.morphAttributes.normal||[],A=o.morphAttributes.color||[];let x=0;m===!0&&(x=1),v===!0&&(x=2),g===!0&&(x=3);let b=o.attributes.position.count*x,w=1;b>t.maxTextureSize&&(w=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);const T=new Float32Array(b*w*4*h),R=new ju(T,b,w,h);R.type=Fn,R.needsUpdate=!0;const M=x*4;for(let U=0;U<h;U++){const I=p[U],N=S[U],k=A[U],V=b*w*4*U;for(let W=0;W<I.count;W++){const Y=W*M;m===!0&&(s.fromBufferAttribute(I,W),T[V+Y+0]=s.x,T[V+Y+1]=s.y,T[V+Y+2]=s.z,T[V+Y+3]=0),v===!0&&(s.fromBufferAttribute(N,W),T[V+Y+4]=s.x,T[V+Y+5]=s.y,T[V+Y+6]=s.z,T[V+Y+7]=0),g===!0&&(s.fromBufferAttribute(k,W),T[V+Y+8]=s.x,T[V+Y+9]=s.y,T[V+Y+10]=s.z,T[V+Y+11]=k.itemSize===4?s.w:1)}}u={count:h,texture:R,size:new ut(b,w)},n.set(o,u),o.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let g=0;g<l.length;g++)m+=l[g];const v=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function J1(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,f=c.geometry,h=t.get(c,f);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return h}function a(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}const df=new qe,Qh=new rf(1,1),pf=new ju,mf=new jp,gf=new Al,$h=[],tu=[],eu=new Float32Array(16),nu=new Float32Array(9),iu=new Float32Array(4);function tr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=$h[s];if(r===void 0&&(r=new Float32Array(s),$h[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ne(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Fe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function co(i,t){let e=tu[t];e===void 0&&(e=new Int32Array(t),tu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Z1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Q1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2fv(this.addr,t),Fe(e,t)}}function $1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;i.uniform3fv(this.addr,t),Fe(e,t)}}function tv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4fv(this.addr,t),Fe(e,t)}}function ev(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;iu.set(n),i.uniformMatrix2fv(this.addr,!1,iu),Fe(e,n)}}function nv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;nu.set(n),i.uniformMatrix3fv(this.addr,!1,nu),Fe(e,n)}}function iv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;eu.set(n),i.uniformMatrix4fv(this.addr,!1,eu),Fe(e,n)}}function sv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function rv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2iv(this.addr,t),Fe(e,t)}}function av(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3iv(this.addr,t),Fe(e,t)}}function ov(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4iv(this.addr,t),Fe(e,t)}}function cv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function lv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2uiv(this.addr,t),Fe(e,t)}}function hv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3uiv(this.addr,t),Fe(e,t)}}function uv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4uiv(this.addr,t),Fe(e,t)}}function fv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Qh.compareFunction=qu,r=Qh):r=df,e.setTexture2D(t||r,s)}function dv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||mf,s)}function pv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||gf,s)}function mv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||pf,s)}function gv(i){switch(i){case 5126:return Z1;case 35664:return Q1;case 35665:return $1;case 35666:return tv;case 35674:return ev;case 35675:return nv;case 35676:return iv;case 5124:case 35670:return sv;case 35667:case 35671:return rv;case 35668:case 35672:return av;case 35669:case 35673:return ov;case 5125:return cv;case 36294:return lv;case 36295:return hv;case 36296:return uv;case 35678:case 36198:case 36298:case 36306:case 35682:return fv;case 35679:case 36299:case 36307:return dv;case 35680:case 36300:case 36308:case 36293:return pv;case 36289:case 36303:case 36311:case 36292:return mv}}function vv(i,t){i.uniform1fv(this.addr,t)}function xv(i,t){const e=tr(t,this.size,2);i.uniform2fv(this.addr,e)}function Mv(i,t){const e=tr(t,this.size,3);i.uniform3fv(this.addr,e)}function _v(i,t){const e=tr(t,this.size,4);i.uniform4fv(this.addr,e)}function yv(i,t){const e=tr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Sv(i,t){const e=tr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function bv(i,t){const e=tr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Av(i,t){i.uniform1iv(this.addr,t)}function Ev(i,t){i.uniform2iv(this.addr,t)}function wv(i,t){i.uniform3iv(this.addr,t)}function Tv(i,t){i.uniform4iv(this.addr,t)}function Rv(i,t){i.uniform1uiv(this.addr,t)}function Cv(i,t){i.uniform2uiv(this.addr,t)}function Pv(i,t){i.uniform3uiv(this.addr,t)}function Uv(i,t){i.uniform4uiv(this.addr,t)}function Lv(i,t,e){const n=this.cache,s=t.length,r=co(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||df,r[a])}function Iv(i,t,e){const n=this.cache,s=t.length,r=co(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||mf,r[a])}function Dv(i,t,e){const n=this.cache,s=t.length,r=co(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||gf,r[a])}function Nv(i,t,e){const n=this.cache,s=t.length,r=co(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||pf,r[a])}function Fv(i){switch(i){case 5126:return vv;case 35664:return xv;case 35665:return Mv;case 35666:return _v;case 35674:return yv;case 35675:return Sv;case 35676:return bv;case 5124:case 35670:return Av;case 35667:case 35671:return Ev;case 35668:case 35672:return wv;case 35669:case 35673:return Tv;case 5125:return Rv;case 36294:return Cv;case 36295:return Pv;case 36296:return Uv;case 35678:case 36198:case 36298:case 36306:case 35682:return Lv;case 35679:case 36299:case 36307:return Iv;case 35680:case 36300:case 36308:case 36293:return Dv;case 36289:case 36303:case 36311:case 36292:return Nv}}class Ov{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=gv(e.type)}}class zv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Fv(e.type)}}class Bv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const ic=/(\w+)(\])?(\[|\.)?/g;function su(i,t){i.seq.push(t),i.map[t.id]=t}function kv(i,t,e){const n=i.name,s=n.length;for(ic.lastIndex=0;;){const r=ic.exec(n),a=ic.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){su(e,l===void 0?new Ov(o,i,t):new zv(o,i,t));break}else{let h=e.map[o];h===void 0&&(h=new Bv(o),su(e,h)),e=h}}}class Ra{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);kv(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function ru(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Vv=37297;let Hv=0;function Gv(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const au=new Ht;function Wv(i){ee._getMatrix(au,ee.workingColorSpace,i);const t=`mat3( ${au.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(i)){case Fa:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ou(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Gv(i.getShaderSource(t),o)}else return r}function qv(i,t){const e=Wv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Xv(i,t){let e;switch(t){case ap:e="Linear";break;case Fu:e="Reinhard";break;case op:e="Cineon";break;case cp:e="ACESFilmic";break;case hp:e="AgX";break;case up:e="Neutral";break;case lp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ya=new C;function jv(){ee.getLuminanceCoefficients(ya);const i=ya.x.toFixed(4),t=ya.y.toFixed(4),e=ya.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Kv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_r).join(`
`)}function Yv(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Jv(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function _r(i){return i!==""}function cu(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function lu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Zv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qc(i){return i.replace(Zv,$v)}const Qv=new Map;function $v(i,t){let e=qt[t];if(e===void 0){const n=Qv.get(t);if(n!==void 0)e=qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Qc(e)}const tx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hu(i){return i.replace(tx,ex)}function ex(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function uu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function nx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Du?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Nu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ni&&(t="SHADOWMAP_TYPE_VSM"),t}function ix(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ks:case Vs:t="ENVMAP_TYPE_CUBE";break;case no:t="ENVMAP_TYPE_CUBE_UV";break}return t}function sx(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Vs&&(t="ENVMAP_MODE_REFRACTION"),t}function rx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case to:t="ENVMAP_BLENDING_MULTIPLY";break;case rp:t="ENVMAP_BLENDING_MIX";break;case eo:t="ENVMAP_BLENDING_ADD";break}return t}function ax(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function ox(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=nx(e),l=ix(e),f=sx(e),h=rx(e),u=ax(e),d=Kv(e),m=Yv(r),v=s.createProgram();let g,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(_r).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(_r).join(`
`),p.length>0&&(p+=`
`)):(g=[uu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_r).join(`
`),p=[uu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+f:"",e.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ti?"#define TONE_MAPPING":"",e.toneMapping!==Ti?qt.tonemapping_pars_fragment:"",e.toneMapping!==Ti?Xv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,qv("linearToOutputTexel",e.outputColorSpace),jv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_r).join(`
`)),a=Qc(a),a=cu(a,e),a=lu(a,e),o=Qc(o),o=cu(o,e),o=lu(o,e),a=hu(a),o=hu(o),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===ch?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ch?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const A=S+g+a,x=S+p+o,b=ru(s,s.VERTEX_SHADER,A),w=ru(s,s.FRAGMENT_SHADER,x);s.attachShader(v,b),s.attachShader(v,w),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function T(U){if(i.debug.checkShaderErrors){const I=s.getProgramInfoLog(v)||"",N=s.getShaderInfoLog(b)||"",k=s.getShaderInfoLog(w)||"",V=I.trim(),W=N.trim(),Y=k.trim();let B=!0,et=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,b,w);else{const st=ou(s,b,"vertex"),ft=ou(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+V+`
`+st+`
`+ft)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(W===""||Y==="")&&(et=!1);et&&(U.diagnostics={runnable:B,programLog:V,vertexShader:{log:W,prefix:g},fragmentShader:{log:Y,prefix:p}})}s.deleteShader(b),s.deleteShader(w),R=new Ra(s,v),M=Jv(s,v)}let R;this.getUniforms=function(){return R===void 0&&T(this),R};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(v,Vv)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Hv++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=b,this.fragmentShader=w,this}let cx=0;class lx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new hx(t),e.set(t,n)),n}}class hx{constructor(t){this.id=cx++,this.code=t,this.usedTimes=0}}function ux(i,t,e,n,s,r,a){const o=new Ku,c=new lx,l=new Set,f=[],h=s.logarithmicDepthBuffer,u=s.vertexTextures;let d=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,_,U,I,N){const k=I.fog,V=N.geometry,W=M.isMeshStandardMaterial?I.environment:null,Y=(M.isMeshStandardMaterial?e:t).get(M.envMap||W),B=Y&&Y.mapping===no?Y.image.height:null,et=m[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));const st=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ft=st!==void 0?st.length:0;let wt=0;V.morphAttributes.position!==void 0&&(wt=1),V.morphAttributes.normal!==void 0&&(wt=2),V.morphAttributes.color!==void 0&&(wt=3);let kt,Ot,zt,j;if(et){const ne=qn[et];kt=ne.vertexShader,Ot=ne.fragmentShader}else kt=M.vertexShader,Ot=M.fragmentShader,c.update(M),zt=c.getVertexShaderID(M),j=c.getFragmentShaderID(M);const J=i.getRenderTarget(),dt=i.state.buffers.depth.getReversed(),Pt=N.isInstancedMesh===!0,_t=N.isBatchedMesh===!0,Kt=!!M.map,Re=!!M.matcap,L=!!Y,pe=!!M.aoMap,Bt=!!M.lightMap,Lt=!!M.bumpMap,xt=!!M.normalMap,me=!!M.displacementMap,Mt=!!M.emissiveMap,Wt=!!M.metalnessMap,Oe=!!M.roughnessMap,Ae=M.anisotropy>0,P=M.clearcoat>0,y=M.dispersion>0,z=M.iridescence>0,K=M.sheen>0,Q=M.transmission>0,X=Ae&&!!M.anisotropyMap,At=P&&!!M.clearcoatMap,rt=P&&!!M.clearcoatNormalMap,yt=P&&!!M.clearcoatRoughnessMap,St=z&&!!M.iridescenceMap,nt=z&&!!M.iridescenceThicknessMap,ht=K&&!!M.sheenColorMap,Ut=K&&!!M.sheenRoughnessMap,bt=!!M.specularMap,ct=!!M.specularColorMap,Vt=!!M.specularIntensityMap,D=Q&&!!M.transmissionMap,it=Q&&!!M.thicknessMap,at=!!M.gradientMap,mt=!!M.alphaMap,$=M.alphaTest>0,Z=!!M.alphaHash,vt=!!M.extensions;let Ft=Ti;M.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Ft=i.toneMapping);const le={shaderID:et,shaderType:M.type,shaderName:M.name,vertexShader:kt,fragmentShader:Ot,defines:M.defines,customVertexShaderID:zt,customFragmentShaderID:j,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:_t,batchingColor:_t&&N._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&N.instanceColor!==null,instancingMorph:Pt&&N.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Gs,alphaToCoverage:!!M.alphaToCoverage,map:Kt,matcap:Re,envMap:L,envMapMode:L&&Y.mapping,envMapCubeUVHeight:B,aoMap:pe,lightMap:Bt,bumpMap:Lt,normalMap:xt,displacementMap:u&&me,emissiveMap:Mt,normalMapObjectSpace:xt&&M.normalMapType===gp,normalMapTangentSpace:xt&&M.normalMapType===io,metalnessMap:Wt,roughnessMap:Oe,anisotropy:Ae,anisotropyMap:X,clearcoat:P,clearcoatMap:At,clearcoatNormalMap:rt,clearcoatRoughnessMap:yt,dispersion:y,iridescence:z,iridescenceMap:St,iridescenceThicknessMap:nt,sheen:K,sheenColorMap:ht,sheenRoughnessMap:Ut,specularMap:bt,specularColorMap:ct,specularIntensityMap:Vt,transmission:Q,transmissionMap:D,thicknessMap:it,gradientMap:at,opaque:M.transparent===!1&&M.blending===Zi&&M.alphaToCoverage===!1,alphaMap:mt,alphaTest:$,alphaHash:Z,combine:M.combine,mapUv:Kt&&v(M.map.channel),aoMapUv:pe&&v(M.aoMap.channel),lightMapUv:Bt&&v(M.lightMap.channel),bumpMapUv:Lt&&v(M.bumpMap.channel),normalMapUv:xt&&v(M.normalMap.channel),displacementMapUv:me&&v(M.displacementMap.channel),emissiveMapUv:Mt&&v(M.emissiveMap.channel),metalnessMapUv:Wt&&v(M.metalnessMap.channel),roughnessMapUv:Oe&&v(M.roughnessMap.channel),anisotropyMapUv:X&&v(M.anisotropyMap.channel),clearcoatMapUv:At&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:rt&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:yt&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:Ut&&v(M.sheenRoughnessMap.channel),specularMapUv:bt&&v(M.specularMap.channel),specularColorMapUv:ct&&v(M.specularColorMap.channel),specularIntensityMapUv:Vt&&v(M.specularIntensityMap.channel),transmissionMapUv:D&&v(M.transmissionMap.channel),thicknessMapUv:it&&v(M.thicknessMap.channel),alphaMapUv:mt&&v(M.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(xt||Ae),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!V.attributes.uv&&(Kt||mt),fog:!!k,useFog:M.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:dt,skinning:N.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:wt,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ft,decodeVideoTexture:Kt&&M.map.isVideoTexture===!0&&ee.getTransfer(M.map.colorSpace)===oe,decodeVideoTextureEmissive:Mt&&M.emissiveMap.isVideoTexture===!0&&ee.getTransfer(M.emissiveMap.colorSpace)===oe,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===en,flipSided:M.side===rn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:vt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(vt&&M.extensions.multiDraw===!0||_t)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return le.vertexUv1s=l.has(1),le.vertexUv2s=l.has(2),le.vertexUv3s=l.has(3),l.clear(),le}function p(M){const _=[];if(M.shaderID?_.push(M.shaderID):(_.push(M.customVertexShaderID),_.push(M.customFragmentShaderID)),M.defines!==void 0)for(const U in M.defines)_.push(U),_.push(M.defines[U]);return M.isRawShaderMaterial===!1&&(S(_,M),A(_,M),_.push(i.outputColorSpace)),_.push(M.customProgramCacheKey),_.join()}function S(M,_){M.push(_.precision),M.push(_.outputColorSpace),M.push(_.envMapMode),M.push(_.envMapCubeUVHeight),M.push(_.mapUv),M.push(_.alphaMapUv),M.push(_.lightMapUv),M.push(_.aoMapUv),M.push(_.bumpMapUv),M.push(_.normalMapUv),M.push(_.displacementMapUv),M.push(_.emissiveMapUv),M.push(_.metalnessMapUv),M.push(_.roughnessMapUv),M.push(_.anisotropyMapUv),M.push(_.clearcoatMapUv),M.push(_.clearcoatNormalMapUv),M.push(_.clearcoatRoughnessMapUv),M.push(_.iridescenceMapUv),M.push(_.iridescenceThicknessMapUv),M.push(_.sheenColorMapUv),M.push(_.sheenRoughnessMapUv),M.push(_.specularMapUv),M.push(_.specularColorMapUv),M.push(_.specularIntensityMapUv),M.push(_.transmissionMapUv),M.push(_.thicknessMapUv),M.push(_.combine),M.push(_.fogExp2),M.push(_.sizeAttenuation),M.push(_.morphTargetsCount),M.push(_.morphAttributeCount),M.push(_.numDirLights),M.push(_.numPointLights),M.push(_.numSpotLights),M.push(_.numSpotLightMaps),M.push(_.numHemiLights),M.push(_.numRectAreaLights),M.push(_.numDirLightShadows),M.push(_.numPointLightShadows),M.push(_.numSpotLightShadows),M.push(_.numSpotLightShadowsWithMaps),M.push(_.numLightProbes),M.push(_.shadowMapType),M.push(_.toneMapping),M.push(_.numClippingPlanes),M.push(_.numClipIntersection),M.push(_.depthPacking)}function A(M,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),_.gradientMap&&o.enable(22),M.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),M.push(o.mask)}function x(M){const _=m[M.type];let U;if(_){const I=qn[_];U=$u.clone(I.uniforms)}else U=M.uniforms;return U}function b(M,_){let U;for(let I=0,N=f.length;I<N;I++){const k=f[I];if(k.cacheKey===_){U=k,++U.usedTimes;break}}return U===void 0&&(U=new ox(i,_,M,r),f.push(U)),U}function w(M){if(--M.usedTimes===0){const _=f.indexOf(M);f[_]=f[f.length-1],f.pop(),M.destroy()}}function T(M){c.remove(M)}function R(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:x,acquireProgram:b,releaseProgram:w,releaseShaderCache:T,programs:f,dispose:R}}function fx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function dx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function fu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function du(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h,u,d,m,v,g){let p=i[t];return p===void 0?(p={id:h.id,object:h,geometry:u,material:d,groupOrder:m,renderOrder:h.renderOrder,z:v,group:g},i[t]=p):(p.id=h.id,p.object=h,p.geometry=u,p.material=d,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=v,p.group=g),t++,p}function o(h,u,d,m,v,g){const p=a(h,u,d,m,v,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(h,u,d,m,v,g){const p=a(h,u,d,m,v,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(h,u){e.length>1&&e.sort(h||dx),n.length>1&&n.sort(u||fu),s.length>1&&s.sort(u||fu)}function f(){for(let h=t,u=i.length;h<u;h++){const d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:f,sort:l}}function px(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new du,i.set(n,[a])):s>=r.length?(a=new du,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function mx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new C,color:new Rt};break;case"SpotLight":e={position:new C,direction:new C,color:new Rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new Rt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new Rt,groundColor:new Rt};break;case"RectAreaLight":e={color:new Rt,position:new C,halfWidth:new C,halfHeight:new C};break}return i[t.id]=e,e}}}function gx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let vx=0;function xx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Mx(i){const t=new mx,e=gx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new C);const s=new C,r=new jt,a=new jt;function o(l){let f=0,h=0,u=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,m=0,v=0,g=0,p=0,S=0,A=0,x=0,b=0,w=0,T=0;l.sort(xx);for(let M=0,_=l.length;M<_;M++){const U=l[M],I=U.color,N=U.intensity,k=U.distance,V=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)f+=I.r*N,h+=I.g*N,u+=I.b*N;else if(U.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(U.sh.coefficients[W],N);T++}else if(U.isDirectionalLight){const W=t.get(U);if(W.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const Y=U.shadow,B=e.get(U);B.shadowIntensity=Y.intensity,B.shadowBias=Y.bias,B.shadowNormalBias=Y.normalBias,B.shadowRadius=Y.radius,B.shadowMapSize=Y.mapSize,n.directionalShadow[d]=B,n.directionalShadowMap[d]=V,n.directionalShadowMatrix[d]=U.shadow.matrix,S++}n.directional[d]=W,d++}else if(U.isSpotLight){const W=t.get(U);W.position.setFromMatrixPosition(U.matrixWorld),W.color.copy(I).multiplyScalar(N),W.distance=k,W.coneCos=Math.cos(U.angle),W.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),W.decay=U.decay,n.spot[v]=W;const Y=U.shadow;if(U.map&&(n.spotLightMap[b]=U.map,b++,Y.updateMatrices(U),U.castShadow&&w++),n.spotLightMatrix[v]=Y.matrix,U.castShadow){const B=e.get(U);B.shadowIntensity=Y.intensity,B.shadowBias=Y.bias,B.shadowNormalBias=Y.normalBias,B.shadowRadius=Y.radius,B.shadowMapSize=Y.mapSize,n.spotShadow[v]=B,n.spotShadowMap[v]=V,x++}v++}else if(U.isRectAreaLight){const W=t.get(U);W.color.copy(I).multiplyScalar(N),W.halfWidth.set(U.width*.5,0,0),W.halfHeight.set(0,U.height*.5,0),n.rectArea[g]=W,g++}else if(U.isPointLight){const W=t.get(U);if(W.color.copy(U.color).multiplyScalar(U.intensity),W.distance=U.distance,W.decay=U.decay,U.castShadow){const Y=U.shadow,B=e.get(U);B.shadowIntensity=Y.intensity,B.shadowBias=Y.bias,B.shadowNormalBias=Y.normalBias,B.shadowRadius=Y.radius,B.shadowMapSize=Y.mapSize,B.shadowCameraNear=Y.camera.near,B.shadowCameraFar=Y.camera.far,n.pointShadow[m]=B,n.pointShadowMap[m]=V,n.pointShadowMatrix[m]=U.shadow.matrix,A++}n.point[m]=W,m++}else if(U.isHemisphereLight){const W=t.get(U);W.skyColor.copy(U.color).multiplyScalar(N),W.groundColor.copy(U.groundColor).multiplyScalar(N),n.hemi[p]=W,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ot.LTC_FLOAT_1,n.rectAreaLTC2=ot.LTC_FLOAT_2):(n.rectAreaLTC1=ot.LTC_HALF_1,n.rectAreaLTC2=ot.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=h,n.ambient[2]=u;const R=n.hash;(R.directionalLength!==d||R.pointLength!==m||R.spotLength!==v||R.rectAreaLength!==g||R.hemiLength!==p||R.numDirectionalShadows!==S||R.numPointShadows!==A||R.numSpotShadows!==x||R.numSpotMaps!==b||R.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=A,n.pointShadowMap.length=A,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=A,n.spotLightMatrix.length=x+b-w,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=T,R.directionalLength=d,R.pointLength=m,R.spotLength=v,R.rectAreaLength=g,R.hemiLength=p,R.numDirectionalShadows=S,R.numPointShadows=A,R.numSpotShadows=x,R.numSpotMaps=b,R.numLightProbes=T,n.version=vx++)}function c(l,f){let h=0,u=0,d=0,m=0,v=0;const g=f.matrixWorldInverse;for(let p=0,S=l.length;p<S;p++){const A=l[p];if(A.isDirectionalLight){const x=n.directional[h];x.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),h++}else if(A.isSpotLight){const x=n.spot[d];x.position.setFromMatrixPosition(A.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),d++}else if(A.isRectAreaLight){const x=n.rectArea[m];x.position.setFromMatrixPosition(A.matrixWorld),x.position.applyMatrix4(g),a.identity(),r.copy(A.matrixWorld),r.premultiply(g),a.extractRotation(r),x.halfWidth.set(A.width*.5,0,0),x.halfHeight.set(0,A.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),m++}else if(A.isPointLight){const x=n.point[u];x.position.setFromMatrixPosition(A.matrixWorld),x.position.applyMatrix4(g),u++}else if(A.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(A.matrixWorld),x.direction.transformDirection(g),v++}}}return{setup:o,setupView:c,state:n}}function pu(i){const t=new Mx(i),e=[],n=[];function s(f){l.camera=f,e.length=0,n.length=0}function r(f){e.push(f)}function a(f){n.push(f)}function o(){t.setup(e)}function c(f){t.setupView(e,f)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function _x(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new pu(i),t.set(s,[o])):r>=a.length?(o=new pu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const yx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sx=`uniform sampler2D shadow_pass;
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
}`;function bx(i,t,e){let n=new El;const s=new ut,r=new ut,a=new $t,o=new V0({depthPacking:mp}),c=new H0,l={},f=e.maxTextureSize,h={[ui]:rn,[rn]:ui,[en]:en},u=new fi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:yx,fragmentShader:Sx}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const m=new Le;m.setAttribute("position",new ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new de(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Du;let p=this.type;this.render=function(w,T,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;const M=i.getRenderTarget(),_=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),I=i.state;I.setBlending(wi),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const N=p!==ni&&this.type===ni,k=p===ni&&this.type!==ni;for(let V=0,W=w.length;V<W;V++){const Y=w[V],B=Y.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);const et=B.getFrameExtents();if(s.multiply(et),r.copy(B.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/et.x),s.x=r.x*et.x,B.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/et.y),s.y=r.y*et.y,B.mapSize.y=r.y)),B.map===null||N===!0||k===!0){const ft=this.type!==ni?{minFilter:gn,magFilter:gn}:{};B.map!==null&&B.map.dispose(),B.map=new Ui(s.x,s.y,ft),B.map.texture.name=Y.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();const st=B.getViewportCount();for(let ft=0;ft<st;ft++){const wt=B.getViewport(ft);a.set(r.x*wt.x,r.y*wt.y,r.x*wt.z,r.y*wt.w),I.viewport(a),B.updateMatrices(Y,ft),n=B.getFrustum(),x(T,R,B.camera,Y,this.type)}B.isPointLightShadow!==!0&&this.type===ni&&S(B,R),B.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(M,_,U)};function S(w,T){const R=t.update(v);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Ui(s.x,s.y)),u.uniforms.shadow_pass.value=w.map.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(T,null,R,u,v,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(T,null,R,d,v,null)}function A(w,T,R,M){let _=null;const U=R.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(U!==void 0)_=U;else if(_=R.isPointLight===!0?c:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const I=_.uuid,N=T.uuid;let k=l[I];k===void 0&&(k={},l[I]=k);let V=k[N];V===void 0&&(V=_.clone(),k[N]=V,T.addEventListener("dispose",b)),_=V}if(_.visible=T.visible,_.wireframe=T.wireframe,M===ni?_.side=T.shadowSide!==null?T.shadowSide:T.side:_.side=T.shadowSide!==null?T.shadowSide:h[T.side],_.alphaMap=T.alphaMap,_.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,_.map=T.map,_.clipShadows=T.clipShadows,_.clippingPlanes=T.clippingPlanes,_.clipIntersection=T.clipIntersection,_.displacementMap=T.displacementMap,_.displacementScale=T.displacementScale,_.displacementBias=T.displacementBias,_.wireframeLinewidth=T.wireframeLinewidth,_.linewidth=T.linewidth,R.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const I=i.properties.get(_);I.light=R}return _}function x(w,T,R,M,_){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&_===ni)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,w.matrixWorld);const N=t.update(w),k=w.material;if(Array.isArray(k)){const V=N.groups;for(let W=0,Y=V.length;W<Y;W++){const B=V[W],et=k[B.materialIndex];if(et&&et.visible){const st=A(w,et,M,_);w.onBeforeShadow(i,w,T,R,N,st,B),i.renderBufferDirect(R,null,N,st,w,B),w.onAfterShadow(i,w,T,R,N,st,B)}}}else if(k.visible){const V=A(w,k,M,_);w.onBeforeShadow(i,w,T,R,N,V,null),i.renderBufferDirect(R,null,N,V,w,null),w.onAfterShadow(i,w,T,R,N,V,null)}}const I=w.children;for(let N=0,k=I.length;N<k;N++)x(I[N],T,R,M,_)}function b(w){w.target.removeEventListener("dispose",b);for(const R in l){const M=l[R],_=w.target.uuid;_ in M&&(M[_].dispose(),delete M[_])}}}const Ax={[pc]:mc,[gc]:Mc,[vc]:_c,[Bs]:xc,[mc]:pc,[Mc]:gc,[_c]:vc,[xc]:Bs};function Ex(i,t){function e(){let D=!1;const it=new $t;let at=null;const mt=new $t(0,0,0,0);return{setMask:function($){at!==$&&!D&&(i.colorMask($,$,$,$),at=$)},setLocked:function($){D=$},setClear:function($,Z,vt,Ft,le){le===!0&&($*=Ft,Z*=Ft,vt*=Ft),it.set($,Z,vt,Ft),mt.equals(it)===!1&&(i.clearColor($,Z,vt,Ft),mt.copy(it))},reset:function(){D=!1,at=null,mt.set(-1,0,0,0)}}}function n(){let D=!1,it=!1,at=null,mt=null,$=null;return{setReversed:function(Z){if(it!==Z){const vt=t.get("EXT_clip_control");Z?vt.clipControlEXT(vt.LOWER_LEFT_EXT,vt.ZERO_TO_ONE_EXT):vt.clipControlEXT(vt.LOWER_LEFT_EXT,vt.NEGATIVE_ONE_TO_ONE_EXT),it=Z;const Ft=$;$=null,this.setClear(Ft)}},getReversed:function(){return it},setTest:function(Z){Z?J(i.DEPTH_TEST):dt(i.DEPTH_TEST)},setMask:function(Z){at!==Z&&!D&&(i.depthMask(Z),at=Z)},setFunc:function(Z){if(it&&(Z=Ax[Z]),mt!==Z){switch(Z){case pc:i.depthFunc(i.NEVER);break;case mc:i.depthFunc(i.ALWAYS);break;case gc:i.depthFunc(i.LESS);break;case Bs:i.depthFunc(i.LEQUAL);break;case vc:i.depthFunc(i.EQUAL);break;case xc:i.depthFunc(i.GEQUAL);break;case Mc:i.depthFunc(i.GREATER);break;case _c:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}mt=Z}},setLocked:function(Z){D=Z},setClear:function(Z){$!==Z&&(it&&(Z=1-Z),i.clearDepth(Z),$=Z)},reset:function(){D=!1,at=null,mt=null,$=null,it=!1}}}function s(){let D=!1,it=null,at=null,mt=null,$=null,Z=null,vt=null,Ft=null,le=null;return{setTest:function(ne){D||(ne?J(i.STENCIL_TEST):dt(i.STENCIL_TEST))},setMask:function(ne){it!==ne&&!D&&(i.stencilMask(ne),it=ne)},setFunc:function(ne,Jn,Gn){(at!==ne||mt!==Jn||$!==Gn)&&(i.stencilFunc(ne,Jn,Gn),at=ne,mt=Jn,$=Gn)},setOp:function(ne,Jn,Gn){(Z!==ne||vt!==Jn||Ft!==Gn)&&(i.stencilOp(ne,Jn,Gn),Z=ne,vt=Jn,Ft=Gn)},setLocked:function(ne){D=ne},setClear:function(ne){le!==ne&&(i.clearStencil(ne),le=ne)},reset:function(){D=!1,it=null,at=null,mt=null,$=null,Z=null,vt=null,Ft=null,le=null}}}const r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap;let f={},h={},u=new WeakMap,d=[],m=null,v=!1,g=null,p=null,S=null,A=null,x=null,b=null,w=null,T=new Rt(0,0,0),R=0,M=!1,_=null,U=null,I=null,N=null,k=null;const V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,Y=0;const B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(B)[1]),W=Y>=1):B.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),W=Y>=2);let et=null,st={};const ft=i.getParameter(i.SCISSOR_BOX),wt=i.getParameter(i.VIEWPORT),kt=new $t().fromArray(ft),Ot=new $t().fromArray(wt);function zt(D,it,at,mt){const $=new Uint8Array(4),Z=i.createTexture();i.bindTexture(D,Z),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let vt=0;vt<at;vt++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(it,0,i.RGBA,1,1,mt,0,i.RGBA,i.UNSIGNED_BYTE,$):i.texImage2D(it+vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,$);return Z}const j={};j[i.TEXTURE_2D]=zt(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=zt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=zt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=zt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),J(i.DEPTH_TEST),a.setFunc(Bs),Lt(!1),xt(ih),J(i.CULL_FACE),pe(wi);function J(D){f[D]!==!0&&(i.enable(D),f[D]=!0)}function dt(D){f[D]!==!1&&(i.disable(D),f[D]=!1)}function Pt(D,it){return h[D]!==it?(i.bindFramebuffer(D,it),h[D]=it,D===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=it),D===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=it),!0):!1}function _t(D,it){let at=d,mt=!1;if(D){at=u.get(it),at===void 0&&(at=[],u.set(it,at));const $=D.textures;if(at.length!==$.length||at[0]!==i.COLOR_ATTACHMENT0){for(let Z=0,vt=$.length;Z<vt;Z++)at[Z]=i.COLOR_ATTACHMENT0+Z;at.length=$.length,mt=!0}}else at[0]!==i.BACK&&(at[0]=i.BACK,mt=!0);mt&&i.drawBuffers(at)}function Kt(D){return m!==D?(i.useProgram(D),m=D,!0):!1}const Re={[ji]:i.FUNC_ADD,[Hd]:i.FUNC_SUBTRACT,[Gd]:i.FUNC_REVERSE_SUBTRACT};Re[Wd]=i.MIN,Re[qd]=i.MAX;const L={[Xd]:i.ZERO,[jd]:i.ONE,[Kd]:i.SRC_COLOR,[fc]:i.SRC_ALPHA,[tp]:i.SRC_ALPHA_SATURATE,[Qd]:i.DST_COLOR,[Jd]:i.DST_ALPHA,[Yd]:i.ONE_MINUS_SRC_COLOR,[dc]:i.ONE_MINUS_SRC_ALPHA,[$d]:i.ONE_MINUS_DST_COLOR,[Zd]:i.ONE_MINUS_DST_ALPHA,[ep]:i.CONSTANT_COLOR,[np]:i.ONE_MINUS_CONSTANT_COLOR,[ip]:i.CONSTANT_ALPHA,[sp]:i.ONE_MINUS_CONSTANT_ALPHA};function pe(D,it,at,mt,$,Z,vt,Ft,le,ne){if(D===wi){v===!0&&(dt(i.BLEND),v=!1);return}if(v===!1&&(J(i.BLEND),v=!0),D!==Vd){if(D!==g||ne!==M){if((p!==ji||x!==ji)&&(i.blendEquation(i.FUNC_ADD),p=ji,x=ji),ne)switch(D){case Zi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ns:i.blendFunc(i.ONE,i.ONE);break;case sh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Zi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ns:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case sh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}S=null,A=null,b=null,w=null,T.set(0,0,0),R=0,g=D,M=ne}return}$=$||it,Z=Z||at,vt=vt||mt,(it!==p||$!==x)&&(i.blendEquationSeparate(Re[it],Re[$]),p=it,x=$),(at!==S||mt!==A||Z!==b||vt!==w)&&(i.blendFuncSeparate(L[at],L[mt],L[Z],L[vt]),S=at,A=mt,b=Z,w=vt),(Ft.equals(T)===!1||le!==R)&&(i.blendColor(Ft.r,Ft.g,Ft.b,le),T.copy(Ft),R=le),g=D,M=!1}function Bt(D,it){D.side===en?dt(i.CULL_FACE):J(i.CULL_FACE);let at=D.side===rn;it&&(at=!at),Lt(at),D.blending===Zi&&D.transparent===!1?pe(wi):pe(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);const mt=D.stencilWrite;o.setTest(mt),mt&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Mt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Lt(D){_!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),_=D)}function xt(D){D!==Bd?(J(i.CULL_FACE),D!==U&&(D===ih?i.cullFace(i.BACK):D===kd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):dt(i.CULL_FACE),U=D}function me(D){D!==I&&(W&&i.lineWidth(D),I=D)}function Mt(D,it,at){D?(J(i.POLYGON_OFFSET_FILL),(N!==it||k!==at)&&(i.polygonOffset(it,at),N=it,k=at)):dt(i.POLYGON_OFFSET_FILL)}function Wt(D){D?J(i.SCISSOR_TEST):dt(i.SCISSOR_TEST)}function Oe(D){D===void 0&&(D=i.TEXTURE0+V-1),et!==D&&(i.activeTexture(D),et=D)}function Ae(D,it,at){at===void 0&&(et===null?at=i.TEXTURE0+V-1:at=et);let mt=st[at];mt===void 0&&(mt={type:void 0,texture:void 0},st[at]=mt),(mt.type!==D||mt.texture!==it)&&(et!==at&&(i.activeTexture(at),et=at),i.bindTexture(D,it||j[D]),mt.type=D,mt.texture=it)}function P(){const D=st[et];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function y(){try{i.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function z(){try{i.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function K(){try{i.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Q(){try{i.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function X(){try{i.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function At(){try{i.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function rt(){try{i.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function yt(){try{i.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function St(){try{i.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function nt(){try{i.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ht(D){kt.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),kt.copy(D))}function Ut(D){Ot.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),Ot.copy(D))}function bt(D,it){let at=l.get(it);at===void 0&&(at=new WeakMap,l.set(it,at));let mt=at.get(D);mt===void 0&&(mt=i.getUniformBlockIndex(it,D.name),at.set(D,mt))}function ct(D,it){const mt=l.get(it).get(D);c.get(it)!==mt&&(i.uniformBlockBinding(it,mt,D.__bindingPointIndex),c.set(it,mt))}function Vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},et=null,st={},h={},u=new WeakMap,d=[],m=null,v=!1,g=null,p=null,S=null,A=null,x=null,b=null,w=null,T=new Rt(0,0,0),R=0,M=!1,_=null,U=null,I=null,N=null,k=null,kt.set(0,0,i.canvas.width,i.canvas.height),Ot.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:J,disable:dt,bindFramebuffer:Pt,drawBuffers:_t,useProgram:Kt,setBlending:pe,setMaterial:Bt,setFlipSided:Lt,setCullFace:xt,setLineWidth:me,setPolygonOffset:Mt,setScissorTest:Wt,activeTexture:Oe,bindTexture:Ae,unbindTexture:P,compressedTexImage2D:y,compressedTexImage3D:z,texImage2D:St,texImage3D:nt,updateUBOMapping:bt,uniformBlockBinding:ct,texStorage2D:rt,texStorage3D:yt,texSubImage2D:K,texSubImage3D:Q,compressedTexSubImage2D:X,compressedTexSubImage3D:At,scissor:ht,viewport:Ut,reset:Vt}}function wx(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ut,f=new WeakMap;let h;const u=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,y){return d?new OffscreenCanvas(P,y):Lr("canvas")}function v(P,y,z){let K=1;const Q=Ae(P);if((Q.width>z||Q.height>z)&&(K=z/Math.max(Q.width,Q.height)),K<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const X=Math.floor(K*Q.width),At=Math.floor(K*Q.height);h===void 0&&(h=m(X,At));const rt=y?m(X,At):h;return rt.width=X,rt.height=At,rt.getContext("2d").drawImage(P,0,0,X,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+X+"x"+At+")."),rt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),P;return P}function g(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function S(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(P,y,z,K,Q=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let X=y;if(y===i.RED&&(z===i.FLOAT&&(X=i.R32F),z===i.HALF_FLOAT&&(X=i.R16F),z===i.UNSIGNED_BYTE&&(X=i.R8)),y===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(X=i.R8UI),z===i.UNSIGNED_SHORT&&(X=i.R16UI),z===i.UNSIGNED_INT&&(X=i.R32UI),z===i.BYTE&&(X=i.R8I),z===i.SHORT&&(X=i.R16I),z===i.INT&&(X=i.R32I)),y===i.RG&&(z===i.FLOAT&&(X=i.RG32F),z===i.HALF_FLOAT&&(X=i.RG16F),z===i.UNSIGNED_BYTE&&(X=i.RG8)),y===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(X=i.RG8UI),z===i.UNSIGNED_SHORT&&(X=i.RG16UI),z===i.UNSIGNED_INT&&(X=i.RG32UI),z===i.BYTE&&(X=i.RG8I),z===i.SHORT&&(X=i.RG16I),z===i.INT&&(X=i.RG32I)),y===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(X=i.RGB8UI),z===i.UNSIGNED_SHORT&&(X=i.RGB16UI),z===i.UNSIGNED_INT&&(X=i.RGB32UI),z===i.BYTE&&(X=i.RGB8I),z===i.SHORT&&(X=i.RGB16I),z===i.INT&&(X=i.RGB32I)),y===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),z===i.UNSIGNED_INT&&(X=i.RGBA32UI),z===i.BYTE&&(X=i.RGBA8I),z===i.SHORT&&(X=i.RGBA16I),z===i.INT&&(X=i.RGBA32I)),y===i.RGB&&(z===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),y===i.RGBA){const At=Q?Fa:ee.getTransfer(K);z===i.FLOAT&&(X=i.RGBA32F),z===i.HALF_FLOAT&&(X=i.RGBA16F),z===i.UNSIGNED_BYTE&&(X=At===oe?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function x(P,y){let z;return P?y===null||y===is||y===Cr?z=i.DEPTH24_STENCIL8:y===Fn?z=i.DEPTH32F_STENCIL8:y===Rr&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===is||y===Cr?z=i.DEPTH_COMPONENT24:y===Fn?z=i.DEPTH_COMPONENT32F:y===Rr&&(z=i.DEPTH_COMPONENT16),z}function b(P,y){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==gn&&P.minFilter!==pn?Math.log2(Math.max(y.width,y.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?y.mipmaps.length:1}function w(P){const y=P.target;y.removeEventListener("dispose",w),R(y),y.isVideoTexture&&f.delete(y)}function T(P){const y=P.target;y.removeEventListener("dispose",T),_(y)}function R(P){const y=n.get(P);if(y.__webglInit===void 0)return;const z=P.source,K=u.get(z);if(K){const Q=K[y.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&M(P),Object.keys(K).length===0&&u.delete(z)}n.remove(P)}function M(P){const y=n.get(P);i.deleteTexture(y.__webglTexture);const z=P.source,K=u.get(z);delete K[y.__cacheKey],a.memory.textures--}function _(P){const y=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(y.__webglFramebuffer[K]))for(let Q=0;Q<y.__webglFramebuffer[K].length;Q++)i.deleteFramebuffer(y.__webglFramebuffer[K][Q]);else i.deleteFramebuffer(y.__webglFramebuffer[K]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[K])}else{if(Array.isArray(y.__webglFramebuffer))for(let K=0;K<y.__webglFramebuffer.length;K++)i.deleteFramebuffer(y.__webglFramebuffer[K]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let K=0;K<y.__webglColorRenderbuffer.length;K++)y.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[K]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const z=P.textures;for(let K=0,Q=z.length;K<Q;K++){const X=n.get(z[K]);X.__webglTexture&&(i.deleteTexture(X.__webglTexture),a.memory.textures--),n.remove(z[K])}n.remove(P)}let U=0;function I(){U=0}function N(){const P=U;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),U+=1,P}function k(P){const y=[];return y.push(P.wrapS),y.push(P.wrapT),y.push(P.wrapR||0),y.push(P.magFilter),y.push(P.minFilter),y.push(P.anisotropy),y.push(P.internalFormat),y.push(P.format),y.push(P.type),y.push(P.generateMipmaps),y.push(P.premultiplyAlpha),y.push(P.flipY),y.push(P.unpackAlignment),y.push(P.colorSpace),y.join()}function V(P,y){const z=n.get(P);if(P.isVideoTexture&&Wt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&z.__version!==P.version){const K=P.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(z,P,y);return}}else P.isExternalTexture&&(z.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+y)}function W(P,y){const z=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&z.__version!==P.version){j(z,P,y);return}e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+y)}function Y(P,y){const z=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&z.__version!==P.version){j(z,P,y);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+y)}function B(P,y){const z=n.get(P);if(P.version>0&&z.__version!==P.version){J(z,P,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+y)}const et={[Hs]:i.REPEAT,[Yi]:i.CLAMP_TO_EDGE,[Na]:i.MIRRORED_REPEAT},st={[gn]:i.NEAREST,[dp]:i.NEAREST_MIPMAP_NEAREST,[jr]:i.NEAREST_MIPMAP_LINEAR,[pn]:i.LINEAR,[Mo]:i.LINEAR_MIPMAP_NEAREST,[Xn]:i.LINEAR_MIPMAP_LINEAR},ft={[vp]:i.NEVER,[bp]:i.ALWAYS,[xp]:i.LESS,[qu]:i.LEQUAL,[Mp]:i.EQUAL,[Sp]:i.GEQUAL,[_p]:i.GREATER,[yp]:i.NOTEQUAL};function wt(P,y){if(y.type===Fn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===pn||y.magFilter===Mo||y.magFilter===jr||y.magFilter===Xn||y.minFilter===pn||y.minFilter===Mo||y.minFilter===jr||y.minFilter===Xn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,et[y.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,et[y.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,et[y.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,st[y.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,st[y.minFilter]),y.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,ft[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===gn||y.minFilter!==jr&&y.minFilter!==Xn||y.type===Fn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function kt(P,y){let z=!1;P.__webglInit===void 0&&(P.__webglInit=!0,y.addEventListener("dispose",w));const K=y.source;let Q=u.get(K);Q===void 0&&(Q={},u.set(K,Q));const X=k(y);if(X!==P.__cacheKey){Q[X]===void 0&&(Q[X]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),Q[X].usedTimes++;const At=Q[P.__cacheKey];At!==void 0&&(Q[P.__cacheKey].usedTimes--,At.usedTimes===0&&M(y)),P.__cacheKey=X,P.__webglTexture=Q[X].texture}return z}function Ot(P,y,z){return Math.floor(Math.floor(P/z)/y)}function zt(P,y,z,K){const X=P.updateRanges;if(X.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,z,K,y.data);else{X.sort((nt,ht)=>nt.start-ht.start);let At=0;for(let nt=1;nt<X.length;nt++){const ht=X[At],Ut=X[nt],bt=ht.start+ht.count,ct=Ot(Ut.start,y.width,4),Vt=Ot(ht.start,y.width,4);Ut.start<=bt+1&&ct===Vt&&Ot(Ut.start+Ut.count-1,y.width,4)===ct?ht.count=Math.max(ht.count,Ut.start+Ut.count-ht.start):(++At,X[At]=Ut)}X.length=At+1;const rt=i.getParameter(i.UNPACK_ROW_LENGTH),yt=i.getParameter(i.UNPACK_SKIP_PIXELS),St=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let nt=0,ht=X.length;nt<ht;nt++){const Ut=X[nt],bt=Math.floor(Ut.start/4),ct=Math.ceil(Ut.count/4),Vt=bt%y.width,D=Math.floor(bt/y.width),it=ct,at=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Vt),i.pixelStorei(i.UNPACK_SKIP_ROWS,D),e.texSubImage2D(i.TEXTURE_2D,0,Vt,D,it,at,z,K,y.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,rt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,yt),i.pixelStorei(i.UNPACK_SKIP_ROWS,St)}}function j(P,y,z){let K=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(K=i.TEXTURE_3D);const Q=kt(P,y),X=y.source;e.bindTexture(K,P.__webglTexture,i.TEXTURE0+z);const At=n.get(X);if(X.version!==At.__version||Q===!0){e.activeTexture(i.TEXTURE0+z);const rt=ee.getPrimaries(ee.workingColorSpace),yt=y.colorSpace===Ei?null:ee.getPrimaries(y.colorSpace),St=y.colorSpace===Ei||rt===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let nt=v(y.image,!1,s.maxTextureSize);nt=Oe(y,nt);const ht=r.convert(y.format,y.colorSpace),Ut=r.convert(y.type);let bt=A(y.internalFormat,ht,Ut,y.colorSpace,y.isVideoTexture);wt(K,y);let ct;const Vt=y.mipmaps,D=y.isVideoTexture!==!0,it=At.__version===void 0||Q===!0,at=X.dataReady,mt=b(y,nt);if(y.isDepthTexture)bt=x(y.format===Ur,y.type),it&&(D?e.texStorage2D(i.TEXTURE_2D,1,bt,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,bt,nt.width,nt.height,0,ht,Ut,null));else if(y.isDataTexture)if(Vt.length>0){D&&it&&e.texStorage2D(i.TEXTURE_2D,mt,bt,Vt[0].width,Vt[0].height);for(let $=0,Z=Vt.length;$<Z;$++)ct=Vt[$],D?at&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,ct.width,ct.height,ht,Ut,ct.data):e.texImage2D(i.TEXTURE_2D,$,bt,ct.width,ct.height,0,ht,Ut,ct.data);y.generateMipmaps=!1}else D?(it&&e.texStorage2D(i.TEXTURE_2D,mt,bt,nt.width,nt.height),at&&zt(y,nt,ht,Ut)):e.texImage2D(i.TEXTURE_2D,0,bt,nt.width,nt.height,0,ht,Ut,nt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){D&&it&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,bt,Vt[0].width,Vt[0].height,nt.depth);for(let $=0,Z=Vt.length;$<Z;$++)if(ct=Vt[$],y.format!==mn)if(ht!==null)if(D){if(at)if(y.layerUpdates.size>0){const vt=Wh(ct.width,ct.height,y.format,y.type);for(const Ft of y.layerUpdates){const le=ct.data.subarray(Ft*vt/ct.data.BYTES_PER_ELEMENT,(Ft+1)*vt/ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,Ft,ct.width,ct.height,1,ht,le)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,ct.width,ct.height,nt.depth,ht,ct.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,bt,ct.width,ct.height,nt.depth,0,ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?at&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,ct.width,ct.height,nt.depth,ht,Ut,ct.data):e.texImage3D(i.TEXTURE_2D_ARRAY,$,bt,ct.width,ct.height,nt.depth,0,ht,Ut,ct.data)}else{D&&it&&e.texStorage2D(i.TEXTURE_2D,mt,bt,Vt[0].width,Vt[0].height);for(let $=0,Z=Vt.length;$<Z;$++)ct=Vt[$],y.format!==mn?ht!==null?D?at&&e.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,ct.width,ct.height,ht,ct.data):e.compressedTexImage2D(i.TEXTURE_2D,$,bt,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?at&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,ct.width,ct.height,ht,Ut,ct.data):e.texImage2D(i.TEXTURE_2D,$,bt,ct.width,ct.height,0,ht,Ut,ct.data)}else if(y.isDataArrayTexture)if(D){if(it&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,bt,nt.width,nt.height,nt.depth),at)if(y.layerUpdates.size>0){const $=Wh(nt.width,nt.height,y.format,y.type);for(const Z of y.layerUpdates){const vt=nt.data.subarray(Z*$/nt.data.BYTES_PER_ELEMENT,(Z+1)*$/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Z,nt.width,nt.height,1,ht,Ut,vt)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,ht,Ut,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,bt,nt.width,nt.height,nt.depth,0,ht,Ut,nt.data);else if(y.isData3DTexture)D?(it&&e.texStorage3D(i.TEXTURE_3D,mt,bt,nt.width,nt.height,nt.depth),at&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,ht,Ut,nt.data)):e.texImage3D(i.TEXTURE_3D,0,bt,nt.width,nt.height,nt.depth,0,ht,Ut,nt.data);else if(y.isFramebufferTexture){if(it)if(D)e.texStorage2D(i.TEXTURE_2D,mt,bt,nt.width,nt.height);else{let $=nt.width,Z=nt.height;for(let vt=0;vt<mt;vt++)e.texImage2D(i.TEXTURE_2D,vt,bt,$,Z,0,ht,Ut,null),$>>=1,Z>>=1}}else if(Vt.length>0){if(D&&it){const $=Ae(Vt[0]);e.texStorage2D(i.TEXTURE_2D,mt,bt,$.width,$.height)}for(let $=0,Z=Vt.length;$<Z;$++)ct=Vt[$],D?at&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,ht,Ut,ct):e.texImage2D(i.TEXTURE_2D,$,bt,ht,Ut,ct);y.generateMipmaps=!1}else if(D){if(it){const $=Ae(nt);e.texStorage2D(i.TEXTURE_2D,mt,bt,$.width,$.height)}at&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht,Ut,nt)}else e.texImage2D(i.TEXTURE_2D,0,bt,ht,Ut,nt);g(y)&&p(K),At.__version=X.version,y.onUpdate&&y.onUpdate(y)}P.__version=y.version}function J(P,y,z){if(y.image.length!==6)return;const K=kt(P,y),Q=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+z);const X=n.get(Q);if(Q.version!==X.__version||K===!0){e.activeTexture(i.TEXTURE0+z);const At=ee.getPrimaries(ee.workingColorSpace),rt=y.colorSpace===Ei?null:ee.getPrimaries(y.colorSpace),yt=y.colorSpace===Ei||At===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);const St=y.isCompressedTexture||y.image[0].isCompressedTexture,nt=y.image[0]&&y.image[0].isDataTexture,ht=[];for(let Z=0;Z<6;Z++)!St&&!nt?ht[Z]=v(y.image[Z],!0,s.maxCubemapSize):ht[Z]=nt?y.image[Z].image:y.image[Z],ht[Z]=Oe(y,ht[Z]);const Ut=ht[0],bt=r.convert(y.format,y.colorSpace),ct=r.convert(y.type),Vt=A(y.internalFormat,bt,ct,y.colorSpace),D=y.isVideoTexture!==!0,it=X.__version===void 0||K===!0,at=Q.dataReady;let mt=b(y,Ut);wt(i.TEXTURE_CUBE_MAP,y);let $;if(St){D&&it&&e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,Vt,Ut.width,Ut.height);for(let Z=0;Z<6;Z++){$=ht[Z].mipmaps;for(let vt=0;vt<$.length;vt++){const Ft=$[vt];y.format!==mn?bt!==null?D?at&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,vt,0,0,Ft.width,Ft.height,bt,Ft.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,vt,Vt,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,vt,0,0,Ft.width,Ft.height,bt,ct,Ft.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,vt,Vt,Ft.width,Ft.height,0,bt,ct,Ft.data)}}}else{if($=y.mipmaps,D&&it){$.length>0&&mt++;const Z=Ae(ht[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,Vt,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(nt){D?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,ht[Z].width,ht[Z].height,bt,ct,ht[Z].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Vt,ht[Z].width,ht[Z].height,0,bt,ct,ht[Z].data);for(let vt=0;vt<$.length;vt++){const le=$[vt].image[Z].image;D?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,vt+1,0,0,le.width,le.height,bt,ct,le.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,vt+1,Vt,le.width,le.height,0,bt,ct,le.data)}}else{D?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,bt,ct,ht[Z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Vt,bt,ct,ht[Z]);for(let vt=0;vt<$.length;vt++){const Ft=$[vt];D?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,vt+1,0,0,bt,ct,Ft.image[Z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,vt+1,Vt,bt,ct,Ft.image[Z])}}}g(y)&&p(i.TEXTURE_CUBE_MAP),X.__version=Q.version,y.onUpdate&&y.onUpdate(y)}P.__version=y.version}function dt(P,y,z,K,Q,X){const At=r.convert(z.format,z.colorSpace),rt=r.convert(z.type),yt=A(z.internalFormat,At,rt,z.colorSpace),St=n.get(y),nt=n.get(z);if(nt.__renderTarget=y,!St.__hasExternalTextures){const ht=Math.max(1,y.width>>X),Ut=Math.max(1,y.height>>X);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,X,yt,ht,Ut,y.depth,0,At,rt,null):e.texImage2D(Q,X,yt,ht,Ut,0,At,rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),Mt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,Q,nt.__webglTexture,0,me(y)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,Q,nt.__webglTexture,X),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Pt(P,y,z){if(i.bindRenderbuffer(i.RENDERBUFFER,P),y.depthBuffer){const K=y.depthTexture,Q=K&&K.isDepthTexture?K.type:null,X=x(y.stencilBuffer,Q),At=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=me(y);Mt(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt,X,y.width,y.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,X,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,X,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,P)}else{const K=y.textures;for(let Q=0;Q<K.length;Q++){const X=K[Q],At=r.convert(X.format,X.colorSpace),rt=r.convert(X.type),yt=A(X.internalFormat,At,rt,X.colorSpace),St=me(y);z&&Mt(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,St,yt,y.width,y.height):Mt(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,St,yt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,yt,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function _t(P,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=n.get(y.depthTexture);K.__renderTarget=y,(!K.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),V(y.depthTexture,0);const Q=K.__webglTexture,X=me(y);if(y.depthTexture.format===Pr)Mt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(y.depthTexture.format===Ur)Mt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Kt(P){const y=n.get(P),z=P.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==P.depthTexture){const K=P.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),K){const Q=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,K.removeEventListener("dispose",Q)};K.addEventListener("dispose",Q),y.__depthDisposeCallback=Q}y.__boundDepthTexture=K}if(P.depthTexture&&!y.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");const K=P.texture.mipmaps;K&&K.length>0?_t(y.__webglFramebuffer[0],P):_t(y.__webglFramebuffer,P)}else if(z){y.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[K]),y.__webglDepthbuffer[K]===void 0)y.__webglDepthbuffer[K]=i.createRenderbuffer(),Pt(y.__webglDepthbuffer[K],P,!1);else{const Q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=y.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,X)}}else{const K=P.texture.mipmaps;if(K&&K.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Pt(y.__webglDepthbuffer,P,!1);else{const Q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,X)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Re(P,y,z){const K=n.get(P);y!==void 0&&dt(K.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Kt(P)}function L(P){const y=P.texture,z=n.get(P),K=n.get(y);P.addEventListener("dispose",T);const Q=P.textures,X=P.isWebGLCubeRenderTarget===!0,At=Q.length>1;if(At||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=y.version,a.memory.textures++),X){z.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(y.mipmaps&&y.mipmaps.length>0){z.__webglFramebuffer[rt]=[];for(let yt=0;yt<y.mipmaps.length;yt++)z.__webglFramebuffer[rt][yt]=i.createFramebuffer()}else z.__webglFramebuffer[rt]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){z.__webglFramebuffer=[];for(let rt=0;rt<y.mipmaps.length;rt++)z.__webglFramebuffer[rt]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(At)for(let rt=0,yt=Q.length;rt<yt;rt++){const St=n.get(Q[rt]);St.__webglTexture===void 0&&(St.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&Mt(P)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let rt=0;rt<Q.length;rt++){const yt=Q[rt];z.__webglColorRenderbuffer[rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[rt]);const St=r.convert(yt.format,yt.colorSpace),nt=r.convert(yt.type),ht=A(yt.internalFormat,St,nt,yt.colorSpace,P.isXRRenderTarget===!0),Ut=me(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut,ht,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,z.__webglColorRenderbuffer[rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Pt(z.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),wt(i.TEXTURE_CUBE_MAP,y);for(let rt=0;rt<6;rt++)if(y.mipmaps&&y.mipmaps.length>0)for(let yt=0;yt<y.mipmaps.length;yt++)dt(z.__webglFramebuffer[rt][yt],P,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,yt);else dt(z.__webglFramebuffer[rt],P,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);g(y)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let rt=0,yt=Q.length;rt<yt;rt++){const St=Q[rt],nt=n.get(St);let ht=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ht=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,nt.__webglTexture),wt(ht,St),dt(z.__webglFramebuffer,P,St,i.COLOR_ATTACHMENT0+rt,ht,0),g(St)&&p(ht)}e.unbindTexture()}else{let rt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(rt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,K.__webglTexture),wt(rt,y),y.mipmaps&&y.mipmaps.length>0)for(let yt=0;yt<y.mipmaps.length;yt++)dt(z.__webglFramebuffer[yt],P,y,i.COLOR_ATTACHMENT0,rt,yt);else dt(z.__webglFramebuffer,P,y,i.COLOR_ATTACHMENT0,rt,0);g(y)&&p(rt),e.unbindTexture()}P.depthBuffer&&Kt(P)}function pe(P){const y=P.textures;for(let z=0,K=y.length;z<K;z++){const Q=y[z];if(g(Q)){const X=S(P),At=n.get(Q).__webglTexture;e.bindTexture(X,At),p(X),e.unbindTexture()}}}const Bt=[],Lt=[];function xt(P){if(P.samples>0){if(Mt(P)===!1){const y=P.textures,z=P.width,K=P.height;let Q=i.COLOR_BUFFER_BIT;const X=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(P),rt=y.length>1;if(rt)for(let St=0;St<y.length;St++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer);const yt=P.texture.mipmaps;yt&&yt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let St=0;St<y.length;St++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),rt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[St]);const nt=n.get(y[St]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,nt,0)}i.blitFramebuffer(0,0,z,K,0,0,z,K,Q,i.NEAREST),c===!0&&(Bt.length=0,Lt.length=0,Bt.push(i.COLOR_ATTACHMENT0+St),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Bt.push(X),Lt.push(X),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Lt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Bt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),rt)for(let St=0;St<y.length;St++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,At.__webglColorRenderbuffer[St]);const nt=n.get(y[St]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,nt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){const y=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function me(P){return Math.min(s.maxSamples,P.samples)}function Mt(P){const y=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Wt(P){const y=a.render.frame;f.get(P)!==y&&(f.set(P,y),P.update())}function Oe(P,y){const z=P.colorSpace,K=P.format,Q=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||z!==Gs&&z!==Ei&&(ee.getTransfer(z)===oe?(K!==mn||Q!==Bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),y}function Ae(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=I,this.setTexture2D=V,this.setTexture2DArray=W,this.setTexture3D=Y,this.setTextureCube=B,this.rebindTextures=Re,this.setupRenderTarget=L,this.updateRenderTargetMipmap=pe,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=Kt,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=Mt}function Tx(i,t){function e(n,s=Ei){let r;const a=ee.getTransfer(s);if(n===Bn)return i.UNSIGNED_BYTE;if(n===ml)return i.UNSIGNED_SHORT_4_4_4_4;if(n===gl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ku)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Vu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===zu)return i.BYTE;if(n===Bu)return i.SHORT;if(n===Rr)return i.UNSIGNED_SHORT;if(n===pl)return i.INT;if(n===is)return i.UNSIGNED_INT;if(n===Fn)return i.FLOAT;if(n===as)return i.HALF_FLOAT;if(n===Hu)return i.ALPHA;if(n===Gu)return i.RGB;if(n===mn)return i.RGBA;if(n===Pr)return i.DEPTH_COMPONENT;if(n===Ur)return i.DEPTH_STENCIL;if(n===vl)return i.RED;if(n===xl)return i.RED_INTEGER;if(n===Wu)return i.RG;if(n===Ml)return i.RG_INTEGER;if(n===_l)return i.RGBA_INTEGER;if(n===Aa||n===Ea||n===wa||n===Ta)if(a===oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Aa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Aa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Sc||n===bc||n===Ac||n===Ec)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Sc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===bc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ac)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ec)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wc||n===Tc||n===Rc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===wc||n===Tc)return a===oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Rc)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Cc||n===Pc||n===Uc||n===Lc||n===Ic||n===Dc||n===Nc||n===Fc||n===Oc||n===zc||n===Bc||n===kc||n===Vc||n===Hc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Cc)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Pc)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Uc)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Lc)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ic)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Dc)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Nc)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fc)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Oc)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zc)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bc)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===kc)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vc)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Hc)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Gc||n===Wc||n===qc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Gc)return a===oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xc||n===jc||n===Kc||n===Yc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Xc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===jc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Kc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Cr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Rx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cx=`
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

}`;class Px{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new af(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new fi({vertexShader:Rx,fragmentShader:Cx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new de(new $s(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ux extends Zs{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,f=null,h=null,u=null,d=null,m=null;const v=typeof XRWebGLBinding<"u",g=new Px,p={},S=e.getContextAttributes();let A=null,x=null;const b=[],w=[],T=new ut;let R=null;const M=new tn;M.viewport=new $t;const _=new tn;_.viewport=new $t;const U=[M,_],I=new Z0;let N=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let J=b[j];return J===void 0&&(J=new ko,b[j]=J),J.getTargetRaySpace()},this.getControllerGrip=function(j){let J=b[j];return J===void 0&&(J=new ko,b[j]=J),J.getGripSpace()},this.getHand=function(j){let J=b[j];return J===void 0&&(J=new ko,b[j]=J),J.getHandSpace()};function V(j){const J=w.indexOf(j.inputSource);if(J===-1)return;const dt=b[J];dt!==void 0&&(dt.update(j.inputSource,j.frame,l||a),dt.dispatchEvent({type:j.type,data:j.inputSource}))}function W(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",Y);for(let j=0;j<b.length;j++){const J=w[j];J!==null&&(w[j]=null,b[j].disconnect(J))}N=null,k=null,g.reset();for(const j in p)delete p[j];t.setRenderTarget(A),d=null,u=null,h=null,s=null,x=null,zt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",W),s.addEventListener("inputsourceschange",Y),S.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(T),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let dt=null,Pt=null,_t=null;S.depth&&(_t=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=S.stencil?Ur:Pr,Pt=S.stencil?Cr:is);const Kt={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(Kt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),x=new Ui(u.textureWidth,u.textureHeight,{format:mn,type:Bn,depthTexture:new rf(u.textureWidth,u.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const dt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,dt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Ui(d.framebufferWidth,d.framebufferHeight,{format:mn,type:Bn,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),zt.setContext(s),zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Y(j){for(let J=0;J<j.removed.length;J++){const dt=j.removed[J],Pt=w.indexOf(dt);Pt>=0&&(w[Pt]=null,b[Pt].disconnect(dt))}for(let J=0;J<j.added.length;J++){const dt=j.added[J];let Pt=w.indexOf(dt);if(Pt===-1){for(let Kt=0;Kt<b.length;Kt++)if(Kt>=w.length){w.push(dt),Pt=Kt;break}else if(w[Kt]===null){w[Kt]=dt,Pt=Kt;break}if(Pt===-1)break}const _t=b[Pt];_t&&_t.connect(dt)}}const B=new C,et=new C;function st(j,J,dt){B.setFromMatrixPosition(J.matrixWorld),et.setFromMatrixPosition(dt.matrixWorld);const Pt=B.distanceTo(et),_t=J.projectionMatrix.elements,Kt=dt.projectionMatrix.elements,Re=_t[14]/(_t[10]-1),L=_t[14]/(_t[10]+1),pe=(_t[9]+1)/_t[5],Bt=(_t[9]-1)/_t[5],Lt=(_t[8]-1)/_t[0],xt=(Kt[8]+1)/Kt[0],me=Re*Lt,Mt=Re*xt,Wt=Pt/(-Lt+xt),Oe=Wt*-Lt;if(J.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Oe),j.translateZ(Wt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),_t[10]===-1)j.projectionMatrix.copy(J.projectionMatrix),j.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const Ae=Re+Wt,P=L+Wt,y=me-Oe,z=Mt+(Pt-Oe),K=pe*L/P*Ae,Q=Bt*L/P*Ae;j.projectionMatrix.makePerspective(y,z,K,Q,Ae,P),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function ft(j,J){J===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(J.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let J=j.near,dt=j.far;g.texture!==null&&(g.depthNear>0&&(J=g.depthNear),g.depthFar>0&&(dt=g.depthFar)),I.near=_.near=M.near=J,I.far=_.far=M.far=dt,(N!==I.near||k!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),N=I.near,k=I.far),I.layers.mask=j.layers.mask|6,M.layers.mask=I.layers.mask&3,_.layers.mask=I.layers.mask&5;const Pt=j.parent,_t=I.cameras;ft(I,Pt);for(let Kt=0;Kt<_t.length;Kt++)ft(_t[Kt],Pt);_t.length===2?st(I,M,_):I.projectionMatrix.copy(M.projectionMatrix),wt(j,I,Pt)};function wt(j,J,dt){dt===null?j.matrix.copy(J.matrixWorld):(j.matrix.copy(dt.matrixWorld),j.matrix.invert(),j.matrix.multiply(J.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(J.projectionMatrix),j.projectionMatrixInverse.copy(J.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Ws*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(j){c=j,u!==null&&(u.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(j){return p[j]};let kt=null;function Ot(j,J){if(f=J.getViewerPose(l||a),m=J,f!==null){const dt=f.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let Pt=!1;dt.length!==I.cameras.length&&(I.cameras.length=0,Pt=!0);for(let L=0;L<dt.length;L++){const pe=dt[L];let Bt=null;if(d!==null)Bt=d.getViewport(pe);else{const xt=h.getViewSubImage(u,pe);Bt=xt.viewport,L===0&&(t.setRenderTargetTextures(x,xt.colorTexture,xt.depthStencilTexture),t.setRenderTarget(x))}let Lt=U[L];Lt===void 0&&(Lt=new tn,Lt.layers.enable(L),Lt.viewport=new $t,U[L]=Lt),Lt.matrix.fromArray(pe.transform.matrix),Lt.matrix.decompose(Lt.position,Lt.quaternion,Lt.scale),Lt.projectionMatrix.fromArray(pe.projectionMatrix),Lt.projectionMatrixInverse.copy(Lt.projectionMatrix).invert(),Lt.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),L===0&&(I.matrix.copy(Lt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Pt===!0&&I.cameras.push(Lt)}const _t=s.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=n.getBinding();const L=h.getDepthInformation(dt[0]);L&&L.isValid&&L.texture&&g.init(L,s.renderState)}if(_t&&_t.includes("camera-access")&&v){t.state.unbindTexture(),h=n.getBinding();for(let L=0;L<dt.length;L++){const pe=dt[L].camera;if(pe){let Bt=p[pe];Bt||(Bt=new af,p[pe]=Bt);const Lt=h.getCameraImage(pe);Bt.sourceTexture=Lt}}}}for(let dt=0;dt<b.length;dt++){const Pt=w[dt],_t=b[dt];Pt!==null&&_t!==void 0&&_t.update(Pt,J,l||a)}kt&&kt(j,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),m=null}const zt=new ff;zt.setAnimationLoop(Ot),this.setAnimationLoop=function(j){kt=j},this.dispose=function(){}}}const Wi=new an,Lx=new jt;function Ix(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Qu(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,S,A,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),f(g,p)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&d(g,p,x)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,S,A):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===rn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===rn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const S=t.get(p),A=S.envMap,x=S.envMapRotation;A&&(g.envMap.value=A,Wi.copy(x),Wi.x*=-1,Wi.y*=-1,Wi.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Wi.y*=-1,Wi.z*=-1),g.envMapRotation.value.setFromMatrix4(Lx.makeRotationFromEuler(Wi)),g.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,S,A){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*S,g.scale.value=A*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function f(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,S){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===rn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){const S=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Dx(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,A){const x=A.program;n.uniformBlockBinding(S,x)}function l(S,A){let x=s[S.id];x===void 0&&(m(S),x=f(S),s[S.id]=x,S.addEventListener("dispose",g));const b=A.program;n.updateUBOMapping(S,b);const w=t.render.frame;r[S.id]!==w&&(u(S),r[S.id]=w)}function f(S){const A=h();S.__bindingPointIndex=A;const x=i.createBuffer(),b=S.__size,w=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,b,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,A,x),x}function h(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(S){const A=s[S.id],x=S.uniforms,b=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let w=0,T=x.length;w<T;w++){const R=Array.isArray(x[w])?x[w]:[x[w]];for(let M=0,_=R.length;M<_;M++){const U=R[M];if(d(U,w,M,b)===!0){const I=U.__offset,N=Array.isArray(U.value)?U.value:[U.value];let k=0;for(let V=0;V<N.length;V++){const W=N[V],Y=v(W);typeof W=="number"||typeof W=="boolean"?(U.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,I+k,U.__data)):W.isMatrix3?(U.__data[0]=W.elements[0],U.__data[1]=W.elements[1],U.__data[2]=W.elements[2],U.__data[3]=0,U.__data[4]=W.elements[3],U.__data[5]=W.elements[4],U.__data[6]=W.elements[5],U.__data[7]=0,U.__data[8]=W.elements[6],U.__data[9]=W.elements[7],U.__data[10]=W.elements[8],U.__data[11]=0):(W.toArray(U.__data,k),k+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,U.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(S,A,x,b){const w=S.value,T=A+"_"+x;if(b[T]===void 0)return typeof w=="number"||typeof w=="boolean"?b[T]=w:b[T]=w.clone(),!0;{const R=b[T];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return b[T]=w,!0}else if(R.equals(w)===!1)return R.copy(w),!0}return!1}function m(S){const A=S.uniforms;let x=0;const b=16;for(let T=0,R=A.length;T<R;T++){const M=Array.isArray(A[T])?A[T]:[A[T]];for(let _=0,U=M.length;_<U;_++){const I=M[_],N=Array.isArray(I.value)?I.value:[I.value];for(let k=0,V=N.length;k<V;k++){const W=N[k],Y=v(W),B=x%b,et=B%Y.boundary,st=B+et;x+=et,st!==0&&b-st<Y.storage&&(x+=b-st),I.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=x,x+=Y.storage}}}const w=x%b;return w>0&&(x+=b-w),S.__size=x,S.__cache={},this}function v(S){const A={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(A.boundary=4,A.storage=4):S.isVector2?(A.boundary=8,A.storage=8):S.isVector3||S.isColor?(A.boundary=16,A.storage=12):S.isVector4?(A.boundary=16,A.storage=16):S.isMatrix3?(A.boundary=48,A.storage=48):S.isMatrix4?(A.boundary=64,A.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),A}function g(S){const A=S.target;A.removeEventListener("dispose",g);const x=a.indexOf(A.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function p(){for(const S in s)i.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}class Nx{constructor(t={}){const{canvas:e=kp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const m=new Uint32Array(4),v=new Int32Array(4);let g=null,p=null;const S=[],A=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let b=!1;this._outputColorSpace=we;let w=0,T=0,R=null,M=-1,_=null;const U=new $t,I=new $t;let N=null;const k=new Rt(0);let V=0,W=e.width,Y=e.height,B=1,et=null,st=null;const ft=new $t(0,0,W,Y),wt=new $t(0,0,W,Y);let kt=!1;const Ot=new El;let zt=!1,j=!1;const J=new jt,dt=new C,Pt=new $t,_t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Kt=!1;function Re(){return R===null?B:1}let L=n;function pe(E,F){return e.getContext(E,F)}try{const E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${dl}`),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",$,!1),L===null){const F="webgl2";if(L=pe(F,E),L===null)throw pe(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Bt,Lt,xt,me,Mt,Wt,Oe,Ae,P,y,z,K,Q,X,At,rt,yt,St,nt,ht,Ut,bt,ct,Vt;function D(){Bt=new q1(L),Bt.init(),bt=new Tx(L,Bt),Lt=new z1(L,Bt,t,bt),xt=new Ex(L,Bt),Lt.reversedDepthBuffer&&u&&xt.buffers.depth.setReversed(!0),me=new K1(L),Mt=new fx,Wt=new wx(L,Bt,xt,Mt,Lt,bt,me),Oe=new k1(x),Ae=new W1(x),P=new tm(L),ct=new F1(L,P),y=new X1(L,P,me,ct),z=new J1(L,y,P,me),nt=new Y1(L,Lt,Wt),rt=new B1(Mt),K=new ux(x,Oe,Ae,Bt,Lt,ct,rt),Q=new Ix(x,Mt),X=new px,At=new _x(Bt),St=new N1(x,Oe,Ae,xt,z,d,c),yt=new bx(x,z,Lt),Vt=new Dx(L,me,Lt,xt),ht=new O1(L,Bt,me),Ut=new j1(L,Bt,me),me.programs=K.programs,x.capabilities=Lt,x.extensions=Bt,x.properties=Mt,x.renderLists=X,x.shadowMap=yt,x.state=xt,x.info=me}D();const it=new Ux(x,L);this.xr=it,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const E=Bt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Bt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(E){E!==void 0&&(B=E,this.setSize(W,Y,!1))},this.getSize=function(E){return E.set(W,Y)},this.setSize=function(E,F,H=!0){if(it.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=E,Y=F,e.width=Math.floor(E*B),e.height=Math.floor(F*B),H===!0&&(e.style.width=E+"px",e.style.height=F+"px"),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(W*B,Y*B).floor()},this.setDrawingBufferSize=function(E,F,H){W=E,Y=F,B=H,e.width=Math.floor(E*H),e.height=Math.floor(F*H),this.setViewport(0,0,E,F)},this.getCurrentViewport=function(E){return E.copy(U)},this.getViewport=function(E){return E.copy(ft)},this.setViewport=function(E,F,H,G){E.isVector4?ft.set(E.x,E.y,E.z,E.w):ft.set(E,F,H,G),xt.viewport(U.copy(ft).multiplyScalar(B).round())},this.getScissor=function(E){return E.copy(wt)},this.setScissor=function(E,F,H,G){E.isVector4?wt.set(E.x,E.y,E.z,E.w):wt.set(E,F,H,G),xt.scissor(I.copy(wt).multiplyScalar(B).round())},this.getScissorTest=function(){return kt},this.setScissorTest=function(E){xt.setScissorTest(kt=E)},this.setOpaqueSort=function(E){et=E},this.setTransparentSort=function(E){st=E},this.getClearColor=function(E){return E.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor(...arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha(...arguments)},this.clear=function(E=!0,F=!0,H=!0){let G=0;if(E){let O=!1;if(R!==null){const tt=R.texture.format;O=tt===_l||tt===Ml||tt===xl}if(O){const tt=R.texture.type,lt=tt===Bn||tt===is||tt===Rr||tt===Cr||tt===ml||tt===gl,gt=St.getClearColor(),pt=St.getClearAlpha(),Ct=gt.r,It=gt.g,Et=gt.b;lt?(m[0]=Ct,m[1]=It,m[2]=Et,m[3]=pt,L.clearBufferuiv(L.COLOR,0,m)):(v[0]=Ct,v[1]=It,v[2]=Et,v[3]=pt,L.clearBufferiv(L.COLOR,0,v))}else G|=L.COLOR_BUFFER_BIT}F&&(G|=L.DEPTH_BUFFER_BIT),H&&(G|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",$,!1),St.dispose(),X.dispose(),At.dispose(),Mt.dispose(),Oe.dispose(),Ae.dispose(),z.dispose(),ct.dispose(),Vt.dispose(),K.dispose(),it.dispose(),it.removeEventListener("sessionstart",Gn),it.removeEventListener("sessionend",Zl),Oi.stop()};function at(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const E=me.autoReset,F=yt.enabled,H=yt.autoUpdate,G=yt.needsUpdate,O=yt.type;D(),me.autoReset=E,yt.enabled=F,yt.autoUpdate=H,yt.needsUpdate=G,yt.type=O}function $(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Z(E){const F=E.target;F.removeEventListener("dispose",Z),vt(F)}function vt(E){Ft(E),Mt.remove(E)}function Ft(E){const F=Mt.get(E).programs;F!==void 0&&(F.forEach(function(H){K.releaseProgram(H)}),E.isShaderMaterial&&K.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,H,G,O,tt){F===null&&(F=_t);const lt=O.isMesh&&O.matrixWorld.determinant()<0,gt=Td(E,F,H,G,O);xt.setMaterial(G,lt);let pt=H.index,Ct=1;if(G.wireframe===!0){if(pt=y.getWireframeAttribute(H),pt===void 0)return;Ct=2}const It=H.drawRange,Et=H.attributes.position;let Jt=It.start*Ct,ae=(It.start+It.count)*Ct;tt!==null&&(Jt=Math.max(Jt,tt.start*Ct),ae=Math.min(ae,(tt.start+tt.count)*Ct)),pt!==null?(Jt=Math.max(Jt,0),ae=Math.min(ae,pt.count)):Et!=null&&(Jt=Math.max(Jt,0),ae=Math.min(ae,Et.count));const Se=ae-Jt;if(Se<0||Se===1/0)return;ct.setup(O,G,gt,H,pt);let fe,ce=ht;if(pt!==null&&(fe=P.get(pt),ce=Ut,ce.setIndex(fe)),O.isMesh)G.wireframe===!0?(xt.setLineWidth(G.wireframeLinewidth*Re()),ce.setMode(L.LINES)):ce.setMode(L.TRIANGLES);else if(O.isLine){let Tt=G.linewidth;Tt===void 0&&(Tt=1),xt.setLineWidth(Tt*Re()),O.isLineSegments?ce.setMode(L.LINES):O.isLineLoop?ce.setMode(L.LINE_LOOP):ce.setMode(L.LINE_STRIP)}else O.isPoints?ce.setMode(L.POINTS):O.isSprite&&ce.setMode(L.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Ir("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ce.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Bt.get("WEBGL_multi_draw"))ce.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Tt=O._multiDrawStarts,ve=O._multiDrawCounts,te=O._multiDrawCount,on=pt?P.get(pt).bytesPerElement:1,os=Mt.get(G).currentProgram.getUniforms();for(let cn=0;cn<te;cn++)os.setValue(L,"_gl_DrawID",cn),ce.render(Tt[cn]/on,ve[cn])}else if(O.isInstancedMesh)ce.renderInstances(Jt,Se,O.count);else if(H.isInstancedBufferGeometry){const Tt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,ve=Math.min(H.instanceCount,Tt);ce.renderInstances(Jt,Se,ve)}else ce.render(Jt,Se)};function le(E,F,H){E.transparent===!0&&E.side===en&&E.forceSinglePass===!1?(E.side=rn,E.needsUpdate=!0,Xr(E,F,H),E.side=ui,E.needsUpdate=!0,Xr(E,F,H),E.side=en):Xr(E,F,H)}this.compile=function(E,F,H=null){H===null&&(H=E),p=At.get(H),p.init(F),A.push(p),H.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),E!==H&&E.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();const G=new Set;return E.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const tt=O.material;if(tt)if(Array.isArray(tt))for(let lt=0;lt<tt.length;lt++){const gt=tt[lt];le(gt,H,O),G.add(gt)}else le(tt,H,O),G.add(tt)}),p=A.pop(),G},this.compileAsync=function(E,F,H=null){const G=this.compile(E,F,H);return new Promise(O=>{function tt(){if(G.forEach(function(lt){Mt.get(lt).currentProgram.isReady()&&G.delete(lt)}),G.size===0){O(E);return}setTimeout(tt,10)}Bt.get("KHR_parallel_shader_compile")!==null?tt():setTimeout(tt,10)})};let ne=null;function Jn(E){ne&&ne(E)}function Gn(){Oi.stop()}function Zl(){Oi.start()}const Oi=new ff;Oi.setAnimationLoop(Jn),typeof self<"u"&&Oi.setContext(self),this.setAnimationLoop=function(E){ne=E,it.setAnimationLoop(E),E===null?Oi.stop():Oi.start()},it.addEventListener("sessionstart",Gn),it.addEventListener("sessionend",Zl),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(it.cameraAutoUpdate===!0&&it.updateCamera(F),F=it.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,F,R),p=At.get(E,A.length),p.init(F),A.push(p),J.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Ot.setFromProjectionMatrix(J,jn,F.reversedDepth),j=this.localClippingEnabled,zt=rt.init(this.clippingPlanes,j),g=X.get(E,S.length),g.init(),S.push(g),it.enabled===!0&&it.isPresenting===!0){const tt=x.xr.getDepthSensingMesh();tt!==null&&vo(tt,F,-1/0,x.sortObjects)}vo(E,F,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(et,st),Kt=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,Kt&&St.addToRenderList(g,E),this.info.render.frame++,zt===!0&&rt.beginShadows();const H=p.state.shadowsArray;yt.render(H,E,F),zt===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=g.opaque,O=g.transmissive;if(p.setupLights(),F.isArrayCamera){const tt=F.cameras;if(O.length>0)for(let lt=0,gt=tt.length;lt<gt;lt++){const pt=tt[lt];$l(G,O,E,pt)}Kt&&St.render(E);for(let lt=0,gt=tt.length;lt<gt;lt++){const pt=tt[lt];Ql(g,E,pt,pt.viewport)}}else O.length>0&&$l(G,O,E,F),Kt&&St.render(E),Ql(g,E,F);R!==null&&T===0&&(Wt.updateMultisampleRenderTarget(R),Wt.updateRenderTargetMipmap(R)),E.isScene===!0&&E.onAfterRender(x,E,F),ct.resetDefaultState(),M=-1,_=null,A.pop(),A.length>0?(p=A[A.length-1],zt===!0&&rt.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?g=S[S.length-1]:g=null};function vo(E,F,H,G){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)H=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Ot.intersectsSprite(E)){G&&Pt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(J);const lt=z.update(E),gt=E.material;gt.visible&&g.push(E,lt,gt,H,Pt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Ot.intersectsObject(E))){const lt=z.update(E),gt=E.material;if(G&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Pt.copy(E.boundingSphere.center)):(lt.boundingSphere===null&&lt.computeBoundingSphere(),Pt.copy(lt.boundingSphere.center)),Pt.applyMatrix4(E.matrixWorld).applyMatrix4(J)),Array.isArray(gt)){const pt=lt.groups;for(let Ct=0,It=pt.length;Ct<It;Ct++){const Et=pt[Ct],Jt=gt[Et.materialIndex];Jt&&Jt.visible&&g.push(E,lt,Jt,H,Pt.z,Et)}}else gt.visible&&g.push(E,lt,gt,H,Pt.z,null)}}const tt=E.children;for(let lt=0,gt=tt.length;lt<gt;lt++)vo(tt[lt],F,H,G)}function Ql(E,F,H,G){const O=E.opaque,tt=E.transmissive,lt=E.transparent;p.setupLightsView(H),zt===!0&&rt.setGlobalState(x.clippingPlanes,H),G&&xt.viewport(U.copy(G)),O.length>0&&qr(O,F,H),tt.length>0&&qr(tt,F,H),lt.length>0&&qr(lt,F,H),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function $l(E,F,H,G){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new Ui(1,1,{generateMipmaps:!0,type:Bt.has("EXT_color_buffer_half_float")||Bt.has("EXT_color_buffer_float")?as:Bn,minFilter:Xn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));const tt=p.state.transmissionRenderTarget[G.id],lt=G.viewport||U;tt.setSize(lt.z*x.transmissionResolutionScale,lt.w*x.transmissionResolutionScale);const gt=x.getRenderTarget(),pt=x.getActiveCubeFace(),Ct=x.getActiveMipmapLevel();x.setRenderTarget(tt),x.getClearColor(k),V=x.getClearAlpha(),V<1&&x.setClearColor(16777215,.5),x.clear(),Kt&&St.render(H);const It=x.toneMapping;x.toneMapping=Ti;const Et=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),zt===!0&&rt.setGlobalState(x.clippingPlanes,G),qr(E,H,G),Wt.updateMultisampleRenderTarget(tt),Wt.updateRenderTargetMipmap(tt),Bt.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let ae=0,Se=F.length;ae<Se;ae++){const fe=F[ae],ce=fe.object,Tt=fe.geometry,ve=fe.material,te=fe.group;if(ve.side===en&&ce.layers.test(G.layers)){const on=ve.side;ve.side=rn,ve.needsUpdate=!0,th(ce,H,G,Tt,ve,te),ve.side=on,ve.needsUpdate=!0,Jt=!0}}Jt===!0&&(Wt.updateMultisampleRenderTarget(tt),Wt.updateRenderTargetMipmap(tt))}x.setRenderTarget(gt,pt,Ct),x.setClearColor(k,V),Et!==void 0&&(G.viewport=Et),x.toneMapping=It}function qr(E,F,H){const G=F.isScene===!0?F.overrideMaterial:null;for(let O=0,tt=E.length;O<tt;O++){const lt=E[O],gt=lt.object,pt=lt.geometry,Ct=lt.group;let It=lt.material;It.allowOverride===!0&&G!==null&&(It=G),gt.layers.test(H.layers)&&th(gt,F,H,pt,It,Ct)}}function th(E,F,H,G,O,tt){E.onBeforeRender(x,F,H,G,O,tt),E.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),O.onBeforeRender(x,F,H,G,E,tt),O.transparent===!0&&O.side===en&&O.forceSinglePass===!1?(O.side=rn,O.needsUpdate=!0,x.renderBufferDirect(H,F,G,O,E,tt),O.side=ui,O.needsUpdate=!0,x.renderBufferDirect(H,F,G,O,E,tt),O.side=en):x.renderBufferDirect(H,F,G,O,E,tt),E.onAfterRender(x,F,H,G,O,tt)}function Xr(E,F,H){F.isScene!==!0&&(F=_t);const G=Mt.get(E),O=p.state.lights,tt=p.state.shadowsArray,lt=O.state.version,gt=K.getParameters(E,O.state,tt,F,H),pt=K.getProgramCacheKey(gt);let Ct=G.programs;G.environment=E.isMeshStandardMaterial?F.environment:null,G.fog=F.fog,G.envMap=(E.isMeshStandardMaterial?Ae:Oe).get(E.envMap||G.environment),G.envMapRotation=G.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,Ct===void 0&&(E.addEventListener("dispose",Z),Ct=new Map,G.programs=Ct);let It=Ct.get(pt);if(It!==void 0){if(G.currentProgram===It&&G.lightsStateVersion===lt)return nh(E,gt),It}else gt.uniforms=K.getUniforms(E),E.onBeforeCompile(gt,x),It=K.acquireProgram(gt,pt),Ct.set(pt,It),G.uniforms=gt.uniforms;const Et=G.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Et.clippingPlanes=rt.uniform),nh(E,gt),G.needsLights=Cd(E),G.lightsStateVersion=lt,G.needsLights&&(Et.ambientLightColor.value=O.state.ambient,Et.lightProbe.value=O.state.probe,Et.directionalLights.value=O.state.directional,Et.directionalLightShadows.value=O.state.directionalShadow,Et.spotLights.value=O.state.spot,Et.spotLightShadows.value=O.state.spotShadow,Et.rectAreaLights.value=O.state.rectArea,Et.ltc_1.value=O.state.rectAreaLTC1,Et.ltc_2.value=O.state.rectAreaLTC2,Et.pointLights.value=O.state.point,Et.pointLightShadows.value=O.state.pointShadow,Et.hemisphereLights.value=O.state.hemi,Et.directionalShadowMap.value=O.state.directionalShadowMap,Et.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Et.spotShadowMap.value=O.state.spotShadowMap,Et.spotLightMatrix.value=O.state.spotLightMatrix,Et.spotLightMap.value=O.state.spotLightMap,Et.pointShadowMap.value=O.state.pointShadowMap,Et.pointShadowMatrix.value=O.state.pointShadowMatrix),G.currentProgram=It,G.uniformsList=null,It}function eh(E){if(E.uniformsList===null){const F=E.currentProgram.getUniforms();E.uniformsList=Ra.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function nh(E,F){const H=Mt.get(E);H.outputColorSpace=F.outputColorSpace,H.batching=F.batching,H.batchingColor=F.batchingColor,H.instancing=F.instancing,H.instancingColor=F.instancingColor,H.instancingMorph=F.instancingMorph,H.skinning=F.skinning,H.morphTargets=F.morphTargets,H.morphNormals=F.morphNormals,H.morphColors=F.morphColors,H.morphTargetsCount=F.morphTargetsCount,H.numClippingPlanes=F.numClippingPlanes,H.numIntersection=F.numClipIntersection,H.vertexAlphas=F.vertexAlphas,H.vertexTangents=F.vertexTangents,H.toneMapping=F.toneMapping}function Td(E,F,H,G,O){F.isScene!==!0&&(F=_t),Wt.resetTextureUnits();const tt=F.fog,lt=G.isMeshStandardMaterial?F.environment:null,gt=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Gs,pt=(G.isMeshStandardMaterial?Ae:Oe).get(G.envMap||lt),Ct=G.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,It=!!H.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Et=!!H.morphAttributes.position,Jt=!!H.morphAttributes.normal,ae=!!H.morphAttributes.color;let Se=Ti;G.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Se=x.toneMapping);const fe=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ce=fe!==void 0?fe.length:0,Tt=Mt.get(G),ve=p.state.lights;if(zt===!0&&(j===!0||E!==_)){const Ze=E===_&&G.id===M;rt.setState(G,E,Ze)}let te=!1;G.version===Tt.__version?(Tt.needsLights&&Tt.lightsStateVersion!==ve.state.version||Tt.outputColorSpace!==gt||O.isBatchedMesh&&Tt.batching===!1||!O.isBatchedMesh&&Tt.batching===!0||O.isBatchedMesh&&Tt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Tt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Tt.instancing===!1||!O.isInstancedMesh&&Tt.instancing===!0||O.isSkinnedMesh&&Tt.skinning===!1||!O.isSkinnedMesh&&Tt.skinning===!0||O.isInstancedMesh&&Tt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Tt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Tt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Tt.instancingMorph===!1&&O.morphTexture!==null||Tt.envMap!==pt||G.fog===!0&&Tt.fog!==tt||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==rt.numPlanes||Tt.numIntersection!==rt.numIntersection)||Tt.vertexAlphas!==Ct||Tt.vertexTangents!==It||Tt.morphTargets!==Et||Tt.morphNormals!==Jt||Tt.morphColors!==ae||Tt.toneMapping!==Se||Tt.morphTargetsCount!==ce)&&(te=!0):(te=!0,Tt.__version=G.version);let on=Tt.currentProgram;te===!0&&(on=Xr(G,F,O));let os=!1,cn=!1,ir=!1;const xe=on.getUniforms(),xn=Tt.uniforms;if(xt.useProgram(on.program)&&(os=!0,cn=!0,ir=!0),G.id!==M&&(M=G.id,cn=!0),os||_!==E){xt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),xe.setValue(L,"projectionMatrix",E.projectionMatrix),xe.setValue(L,"viewMatrix",E.matrixWorldInverse);const nn=xe.map.cameraPosition;nn!==void 0&&nn.setValue(L,dt.setFromMatrixPosition(E.matrixWorld)),Lt.logarithmicDepthBuffer&&xe.setValue(L,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&xe.setValue(L,"isOrthographic",E.isOrthographicCamera===!0),_!==E&&(_=E,cn=!0,ir=!0)}if(O.isSkinnedMesh){xe.setOptional(L,O,"bindMatrix"),xe.setOptional(L,O,"bindMatrixInverse");const Ze=O.skeleton;Ze&&(Ze.boneTexture===null&&Ze.computeBoneTexture(),xe.setValue(L,"boneTexture",Ze.boneTexture,Wt))}O.isBatchedMesh&&(xe.setOptional(L,O,"batchingTexture"),xe.setValue(L,"batchingTexture",O._matricesTexture,Wt),xe.setOptional(L,O,"batchingIdTexture"),xe.setValue(L,"batchingIdTexture",O._indirectTexture,Wt),xe.setOptional(L,O,"batchingColorTexture"),O._colorsTexture!==null&&xe.setValue(L,"batchingColorTexture",O._colorsTexture,Wt));const Mn=H.morphAttributes;if((Mn.position!==void 0||Mn.normal!==void 0||Mn.color!==void 0)&&nt.update(O,H,on),(cn||Tt.receiveShadow!==O.receiveShadow)&&(Tt.receiveShadow=O.receiveShadow,xe.setValue(L,"receiveShadow",O.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(xn.envMap.value=pt,xn.flipEnvMap.value=pt.isCubeTexture&&pt.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&F.environment!==null&&(xn.envMapIntensity.value=F.environmentIntensity),cn&&(xe.setValue(L,"toneMappingExposure",x.toneMappingExposure),Tt.needsLights&&Rd(xn,ir),tt&&G.fog===!0&&Q.refreshFogUniforms(xn,tt),Q.refreshMaterialUniforms(xn,G,B,Y,p.state.transmissionRenderTarget[E.id]),Ra.upload(L,eh(Tt),xn,Wt)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Ra.upload(L,eh(Tt),xn,Wt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&xe.setValue(L,"center",O.center),xe.setValue(L,"modelViewMatrix",O.modelViewMatrix),xe.setValue(L,"normalMatrix",O.normalMatrix),xe.setValue(L,"modelMatrix",O.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const Ze=G.uniformsGroups;for(let nn=0,xo=Ze.length;nn<xo;nn++){const zi=Ze[nn];Vt.update(zi,on),Vt.bind(zi,on)}}return on}function Rd(E,F){E.ambientLightColor.needsUpdate=F,E.lightProbe.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function Cd(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(E,F,H){const G=Mt.get(E);G.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Mt.get(E.texture).__webglTexture=F,Mt.get(E.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:H,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,F){const H=Mt.get(E);H.__webglFramebuffer=F,H.__useDefaultFramebuffer=F===void 0};const Pd=L.createFramebuffer();this.setRenderTarget=function(E,F=0,H=0){R=E,w=F,T=H;let G=!0,O=null,tt=!1,lt=!1;if(E){const pt=Mt.get(E);if(pt.__useDefaultFramebuffer!==void 0)xt.bindFramebuffer(L.FRAMEBUFFER,null),G=!1;else if(pt.__webglFramebuffer===void 0)Wt.setupRenderTarget(E);else if(pt.__hasExternalTextures)Wt.rebindTextures(E,Mt.get(E.texture).__webglTexture,Mt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Et=E.depthTexture;if(pt.__boundDepthTexture!==Et){if(Et!==null&&Mt.has(Et)&&(E.width!==Et.image.width||E.height!==Et.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Wt.setupDepthRenderbuffer(E)}}const Ct=E.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(lt=!0);const It=Mt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(It[F])?O=It[F][H]:O=It[F],tt=!0):E.samples>0&&Wt.useMultisampledRTT(E)===!1?O=Mt.get(E).__webglMultisampledFramebuffer:Array.isArray(It)?O=It[H]:O=It,U.copy(E.viewport),I.copy(E.scissor),N=E.scissorTest}else U.copy(ft).multiplyScalar(B).floor(),I.copy(wt).multiplyScalar(B).floor(),N=kt;if(H!==0&&(O=Pd),xt.bindFramebuffer(L.FRAMEBUFFER,O)&&G&&xt.drawBuffers(E,O),xt.viewport(U),xt.scissor(I),xt.setScissorTest(N),tt){const pt=Mt.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+F,pt.__webglTexture,H)}else if(lt){const pt=F;for(let Ct=0;Ct<E.textures.length;Ct++){const It=Mt.get(E.textures[Ct]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ct,It.__webglTexture,H,pt)}}else if(E!==null&&H!==0){const pt=Mt.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,pt.__webglTexture,H)}M=-1},this.readRenderTargetPixels=function(E,F,H,G,O,tt,lt,gt=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pt=Mt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&lt!==void 0&&(pt=pt[lt]),pt){xt.bindFramebuffer(L.FRAMEBUFFER,pt);try{const Ct=E.textures[gt],It=Ct.format,Et=Ct.type;if(!Lt.textureFormatReadable(It)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Lt.textureTypeReadable(Et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-G&&H>=0&&H<=E.height-O&&(E.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+gt),L.readPixels(F,H,G,O,bt.convert(It),bt.convert(Et),tt))}finally{const Ct=R!==null?Mt.get(R).__webglFramebuffer:null;xt.bindFramebuffer(L.FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(E,F,H,G,O,tt,lt,gt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pt=Mt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&lt!==void 0&&(pt=pt[lt]),pt)if(F>=0&&F<=E.width-G&&H>=0&&H<=E.height-O){xt.bindFramebuffer(L.FRAMEBUFFER,pt);const Ct=E.textures[gt],It=Ct.format,Et=Ct.type;if(!Lt.textureFormatReadable(It))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Lt.textureTypeReadable(Et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Jt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Jt),L.bufferData(L.PIXEL_PACK_BUFFER,tt.byteLength,L.STREAM_READ),E.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+gt),L.readPixels(F,H,G,O,bt.convert(It),bt.convert(Et),0);const ae=R!==null?Mt.get(R).__webglFramebuffer:null;xt.bindFramebuffer(L.FRAMEBUFFER,ae);const Se=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Vp(L,Se,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Jt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,tt),L.deleteBuffer(Jt),L.deleteSync(Se),tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,F=null,H=0){const G=Math.pow(2,-H),O=Math.floor(E.image.width*G),tt=Math.floor(E.image.height*G),lt=F!==null?F.x:0,gt=F!==null?F.y:0;Wt.setTexture2D(E,0),L.copyTexSubImage2D(L.TEXTURE_2D,H,0,0,lt,gt,O,tt),xt.unbindTexture()};const Ud=L.createFramebuffer(),Ld=L.createFramebuffer();this.copyTextureToTexture=function(E,F,H=null,G=null,O=0,tt=null){tt===null&&(O!==0?(Ir("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),tt=O,O=0):tt=0);let lt,gt,pt,Ct,It,Et,Jt,ae,Se;const fe=E.isCompressedTexture?E.mipmaps[tt]:E.image;if(H!==null)lt=H.max.x-H.min.x,gt=H.max.y-H.min.y,pt=H.isBox3?H.max.z-H.min.z:1,Ct=H.min.x,It=H.min.y,Et=H.isBox3?H.min.z:0;else{const Mn=Math.pow(2,-O);lt=Math.floor(fe.width*Mn),gt=Math.floor(fe.height*Mn),E.isDataArrayTexture?pt=fe.depth:E.isData3DTexture?pt=Math.floor(fe.depth*Mn):pt=1,Ct=0,It=0,Et=0}G!==null?(Jt=G.x,ae=G.y,Se=G.z):(Jt=0,ae=0,Se=0);const ce=bt.convert(F.format),Tt=bt.convert(F.type);let ve;F.isData3DTexture?(Wt.setTexture3D(F,0),ve=L.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Wt.setTexture2DArray(F,0),ve=L.TEXTURE_2D_ARRAY):(Wt.setTexture2D(F,0),ve=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,F.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,F.unpackAlignment);const te=L.getParameter(L.UNPACK_ROW_LENGTH),on=L.getParameter(L.UNPACK_IMAGE_HEIGHT),os=L.getParameter(L.UNPACK_SKIP_PIXELS),cn=L.getParameter(L.UNPACK_SKIP_ROWS),ir=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,fe.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,fe.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ct),L.pixelStorei(L.UNPACK_SKIP_ROWS,It),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Et);const xe=E.isDataArrayTexture||E.isData3DTexture,xn=F.isDataArrayTexture||F.isData3DTexture;if(E.isDepthTexture){const Mn=Mt.get(E),Ze=Mt.get(F),nn=Mt.get(Mn.__renderTarget),xo=Mt.get(Ze.__renderTarget);xt.bindFramebuffer(L.READ_FRAMEBUFFER,nn.__webglFramebuffer),xt.bindFramebuffer(L.DRAW_FRAMEBUFFER,xo.__webglFramebuffer);for(let zi=0;zi<pt;zi++)xe&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Mt.get(E).__webglTexture,O,Et+zi),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Mt.get(F).__webglTexture,tt,Se+zi)),L.blitFramebuffer(Ct,It,lt,gt,Jt,ae,lt,gt,L.DEPTH_BUFFER_BIT,L.NEAREST);xt.bindFramebuffer(L.READ_FRAMEBUFFER,null),xt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(O!==0||E.isRenderTargetTexture||Mt.has(E)){const Mn=Mt.get(E),Ze=Mt.get(F);xt.bindFramebuffer(L.READ_FRAMEBUFFER,Ud),xt.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ld);for(let nn=0;nn<pt;nn++)xe?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Mn.__webglTexture,O,Et+nn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Mn.__webglTexture,O),xn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ze.__webglTexture,tt,Se+nn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ze.__webglTexture,tt),O!==0?L.blitFramebuffer(Ct,It,lt,gt,Jt,ae,lt,gt,L.COLOR_BUFFER_BIT,L.NEAREST):xn?L.copyTexSubImage3D(ve,tt,Jt,ae,Se+nn,Ct,It,lt,gt):L.copyTexSubImage2D(ve,tt,Jt,ae,Ct,It,lt,gt);xt.bindFramebuffer(L.READ_FRAMEBUFFER,null),xt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else xn?E.isDataTexture||E.isData3DTexture?L.texSubImage3D(ve,tt,Jt,ae,Se,lt,gt,pt,ce,Tt,fe.data):F.isCompressedArrayTexture?L.compressedTexSubImage3D(ve,tt,Jt,ae,Se,lt,gt,pt,ce,fe.data):L.texSubImage3D(ve,tt,Jt,ae,Se,lt,gt,pt,ce,Tt,fe):E.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,tt,Jt,ae,lt,gt,ce,Tt,fe.data):E.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,tt,Jt,ae,fe.width,fe.height,ce,fe.data):L.texSubImage2D(L.TEXTURE_2D,tt,Jt,ae,lt,gt,ce,Tt,fe);L.pixelStorei(L.UNPACK_ROW_LENGTH,te),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,on),L.pixelStorei(L.UNPACK_SKIP_PIXELS,os),L.pixelStorei(L.UNPACK_SKIP_ROWS,cn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ir),tt===0&&F.generateMipmaps&&L.generateMipmap(ve),xt.unbindTexture()},this.initRenderTarget=function(E){Mt.get(E).__webglFramebuffer===void 0&&Wt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Wt.setTextureCube(E,0):E.isData3DTexture?Wt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Wt.setTexture2DArray(E,0):Wt.setTexture2D(E,0),xt.unbindTexture()},this.resetState=function(){w=0,T=0,R=null,xt.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}}const mr=new C;function yn(i,t,e,n,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;mr.copy(t),mr[n]=0,mr.normalize();const l=.5*a/(a+o),f=1-mr.angleTo(i)/c;return Math.sign(mr[e])===1?f*l:o/(a+o)+l+l*(1-f)}class Dl extends Tn{constructor(t=1,e=1,n=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const c=new C,l=new C,f=new C(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,m=h.length/6,v=new C,g=.5/a;for(let p=0,S=0;p<h.length;p+=3,S+=2)switch(c.fromArray(h,p),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),h[p+0]=f.x*Math.sign(c.x)+l.x*r,h[p+1]=f.y*Math.sign(c.y)+l.y*r,h[p+2]=f.z*Math.sign(c.z)+l.z*r,u[p+0]=l.x,u[p+1]=l.y,u[p+2]=l.z,Math.floor(p/m)){case 0:v.set(1,0,0),d[S+0]=yn(v,l,"z","y",r,n),d[S+1]=1-yn(v,l,"y","z",r,e);break;case 1:v.set(-1,0,0),d[S+0]=1-yn(v,l,"z","y",r,n),d[S+1]=1-yn(v,l,"y","z",r,e);break;case 2:v.set(0,1,0),d[S+0]=1-yn(v,l,"x","z",r,t),d[S+1]=yn(v,l,"z","x",r,n);break;case 3:v.set(0,-1,0),d[S+0]=1-yn(v,l,"x","z",r,t),d[S+1]=1-yn(v,l,"z","x",r,n);break;case 4:v.set(0,0,1),d[S+0]=1-yn(v,l,"x","y",r,t),d[S+1]=1-yn(v,l,"y","x",r,e);break;case 5:v.set(0,0,-1),d[S+0]=yn(v,l,"x","y",r,t),d[S+1]=1-yn(v,l,"y","x",r,e);break}}static fromJSON(t){return new Dl(t.width,t.height,t.depth,t.segments,t.radius)}}const Fx=9,Ox="NPC 09 • MIRA",zx=[-.22,.01,2.48,.14],Bx=[-2.35,-9],kx=7,Vx={mira:[["assets/d0090872-ead6-48b8-8bd2-953af8904452/026eeb26-d2e6-46c7-bf9b-8c45c0c61812.bin",75e4,"e7c430f87663"],["assets/d0090872-ead6-48b8-8bd2-953af8904452/adf1fedb-4a05-4025-9f59-da6817edbe9a.bin",577062,"32a504f5b3e6"]]},Hx=[["Honey brown",11046],["Eyes",2304],["Skin",66228],["Ivory",21252],["Sand",14640],["Camel",19632],["Sash",3708],["Brass",10560],["Scarf",4524]],vf={id:Fx,title:Ox,spawn:zx,goal:Bx,pause:kx,parts:Vx,groups:Hx},Gx=8,Wx="NPC 08 • NARA",qx=[.42,.009,3.34,-.055],Xx=[-1.45,-9],jx=20,Kx=6,Yx={},Jx={id:Gx,title:Wx,spawn:qx,goal:Xx,pause:jx,sharedWith:Kx,parts:Yx},Zx=7,Qx="NPC 07 • ARIN",$x=[-2.14,.009,-1.05,.52],tM=[2.25,4.63],eM=2.1,nM=5,iM={},sM={id:Zx,title:Qx,spawn:$x,goal:tM,pause:eM,sharedWith:nM,parts:iM},rM=1,aM="NPC 01 • VOLT",oM=[-1.18,.006,2.76,.38],cM=[1.7,4.45],lM=2.6,hM={base:[["assets/4934f259-1f33-4d00-a5de-085b8846ae22/4ea859cf-9e64-406c-9d04-1286dc7fbb26.bin",614181,"b17fa11b4e8d"],["assets/4934f259-1f33-4d00-a5de-085b8846ae22/df55639b-324a-48d8-a818-6531dbb98988.bin",161241,"d3a2684cb564"]]},uM={id:rM,title:aM,spawn:oM,goal:cM,pause:lM,parts:hM},fM=2,dM="NPC 02 • PALM",pM=[1.47,.006,2.16,-.32],mM=[2.7,-6.1],gM=4.1,vM={},xM=1,MM={id:fM,title:dM,spawn:pM,goal:mM,pause:gM,parts:vM,sharedWith:xM},_M=3,yM="NPC 03 • IRIS",SM=[-.35,.006,-1.4,.22],bM=[-2.35,5.65],AM=1.65,EM={body:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/43979858-9c6c-4943-93ef-457b0a670d5e.bin",85e4,"e7ff66c8f86d"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/de1e9941-8ef1-4610-a28d-bdcd7b4ebe04.bin",85e4,"2b7f8afd46bc"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/49ef90dd-47ff-47e2-9616-025f50955dbc.bin",426449,"e3ac2a04bc3d"]],eyes:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/f741c181-4f37-4a04-8ab3-46b36c24c415.bin",55325,"51597f467049"]],hair:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/08b8deb6-1137-4a63-813c-c0a43a7679c8.bin",85e4,"12d30d3753ca"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/74e02a03-c439-434c-bc75-2f7002eb5ee9.bin",294173,"87aaaed73431"]],jean:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/4678e90b-cbbb-425d-83b7-6fde7cff97c5.bin",85e4,"55b292789db9"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/67418cc5-a5b9-48a3-ac8a-a9df10c9d529.bin",575046,"929261bcffc8"]],normal:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/f2258dbe-2494-4707-9761-b7c26158e094.bin",85e4,"b3878381ede5"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/a160de54-a806-4877-bb7c-65d83d5daf70.bin",366632,"c6867eacf993"]],rough:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/754c15e5-b463-4729-b0a0-ef365bb3d5c2.bin",194252,"bbaeb34e9841"]],shirt:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/bac38896-49ec-4359-b713-bee5c480acc2.bin",502118,"1011c389370b"]],skin:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/60f369be-d6b7-4cd1-8bf5-19aabf8ab6c1.bin",85e4,"1c699d010bd8"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/f81ebb2d-27f4-4b26-8999-a3cf22f3e78c.bin",190544,"a26519c09ef7"]],ultra:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/9bbf59f1-4669-44aa-b655-aaad956ae506.bin",85e4,"57651079a661"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/5420aee8-675a-47bb-b47a-021b40d5ed5d.bin",85e4,"f935153251a0"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/fbd63ee0-41f6-433b-9e2e-a1ddfbae34db.bin",85e4,"1be9c236091e"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/049d98ce-0147-4a4e-aab0-a9ef2d578872.bin",85e4,"6558587afdf9"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/cf88f2ce-5eaa-47ff-bac5-c977d8850682.bin",85e4,"dd7b307bf87d"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/c46d7a6c-492a-4f13-a779-91b78f037649.bin",144592,"8853f416ad3c"]]},wM={id:_M,title:yM,spawn:SM,goal:bM,pause:AM,parts:EM},TM=4,RM="NPC 04 • MALI",CM=[2.63,.006,-2.65,-.65],PM=[.78,4.85],UM=3.25,LM={},IM=3,DM={id:TM,title:RM,spawn:CM,goal:PM,pause:UM,parts:LM,sharedWith:IM},NM=5,FM="NPC 05 • KAI",OM=[-2.72,.009,-4.9,.39],zM=[-1.5,5.4],BM=1.2,kM={brown:[["assets/c2172b97-8ddd-4fc2-9b62-a443661ac8bb/f830472c-4e26-468e-a603-2cf0e4d936b3.bin",16026,"e44a7ca08c51"]],kai:[["assets/c2172b97-8ddd-4fc2-9b62-a443661ac8bb/96fc4891-62b9-4692-915a-5b0c316c4a89.bin",579454,"432ee220992e"]],parted:[["assets/c2172b97-8ddd-4fc2-9b62-a443661ac8bb/7e0dd6dd-cdef-4ce0-8dc8-e9e6487133fd.bin",132658,"299a9574b54f"]]},VM={id:NM,title:FM,spawn:OM,goal:zM,pause:BM,parts:kM},HM=6,GM="NPC 06 • LIN",WM=[1.33,.009,-6.3,-.28],qM=[2.7,3.7],XM=2.8,jM={hazel:[["assets/0fc81dab-5566-4806-b80c-e17dffce5de9/91ffabd9-1aa9-4ccb-859a-1c508ccb33f6.bin",16074,"b5d87ebeebb3"]],lin:[["assets/0fc81dab-5566-4806-b80c-e17dffce5de9/1d269b10-7418-49bc-8203-d0ee0e036048.bin",540498,"2947408ff006"]],longhair:[["assets/0fc81dab-5566-4806-b80c-e17dffce5de9/33ae3627-b87d-4615-a446-1532bd798fda.bin",189230,"911397d06243"]]},KM={id:HM,title:GM,spawn:WM,goal:qM,pause:XM,parts:jM};class Hr extends de{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new tn;const n=this,s=e.color!==void 0?new Rt(e.color):new Rt(8355711),r=e.textureWidth||512,a=e.textureHeight||512,o=e.clipBias||0,c=e.shader||Hr.ReflectorShader,l=e.multisample!==void 0?e.multisample:4,f=new Ai,h=new C,u=new C,d=new C,m=new jt,v=new C(0,0,-1),g=new $t,p=new C,S=new C,A=new $t,x=new jt,b=this.camera,w=new Ui(r,a,{samples:l,type:as}),T=new fi({name:c.name!==void 0?c.name:"unspecified",uniforms:$u.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});T.uniforms.tDiffuse.value=w.texture,T.uniforms.color.value=s,T.uniforms.textureMatrix.value=x,this.material=T,this.onBeforeRender=function(R,M,_){if(u.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(_.matrixWorld),m.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(m),p.subVectors(u,d),p.dot(h)>0===!0&&this.forceUpdate===!1)return;p.reflect(h).negate(),p.add(u),m.extractRotation(_.matrixWorld),v.set(0,0,-1),v.applyMatrix4(m),v.add(d),S.subVectors(u,v),S.reflect(h).negate(),S.add(u),b.position.copy(p),b.up.set(0,1,0),b.up.applyMatrix4(m),b.up.reflect(h),b.lookAt(S),b.far=_.far,b.updateMatrixWorld(),b.projectionMatrix.copy(_.projectionMatrix),x.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),x.multiply(b.projectionMatrix),x.multiply(b.matrixWorldInverse),x.multiply(n.matrixWorld),f.setFromNormalAndCoplanarPoint(h,u),f.applyMatrix4(b.matrixWorldInverse),g.set(f.normal.x,f.normal.y,f.normal.z,f.constant);const I=b.projectionMatrix;A.x=(Math.sign(g.x)+I.elements[8])/I.elements[0],A.y=(Math.sign(g.y)+I.elements[9])/I.elements[5],A.z=-1,A.w=(1+I.elements[10])/I.elements[14],g.multiplyScalar(2/g.dot(A)),I.elements[2]=g.x,I.elements[6]=g.y,I.elements[10]=g.z+1-o,I.elements[14]=g.w,n.visible=!1;const N=R.getRenderTarget(),k=R.xr.enabled,V=R.shadowMap.autoUpdate;R.xr.enabled=!1,R.shadowMap.autoUpdate=!1,R.setRenderTarget(w),R.state.buffers.depth.setMask(!0),R.autoClear===!1&&R.clear(),R.render(M,b),R.xr.enabled=k,R.shadowMap.autoUpdate=V,R.setRenderTarget(N);const W=_.viewport;W!==void 0&&R.state.viewport(W),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return w},this.dispose=function(){w.dispose(),n.material.dispose()}}}Hr.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};const YM="data:image/jpeg;base64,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",JM="data:image/jpeg;base64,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",ZM="data:image/jpeg;base64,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",_e=new ef,Nt=new tn(70,1,.045,155),Xe=new Nx({antialias:!0});document.body.append(Xe.domElement);const Ue=matchMedia("(pointer: coarse)").matches,xf=Xe.extensions.has("EXT_color_buffer_float")||Xe.extensions.has("EXT_color_buffer_half_float");Xe.shadowMap.enabled=!0;Xe.shadowMap.type=Nu;Xe.toneMapping=Fu;Xe.toneMappingExposure=1.08;let Je=!1;function Nl(){const i=Ue&&innerHeight>innerWidth;i!==Je&&(Je=i,Yn());const t=Je?innerHeight:innerWidth,e=Je?innerWidth:innerHeight;Ue&&(Object.assign(document.body.style,{position:"fixed",left:"0",top:"0",width:t+"px",height:e+"px",transformOrigin:"0 0",transform:Je?"translateX("+e+"px) rotate(90deg)":"none"}),document.body.classList.toggle("sideways",Je));const n=Math.min(devicePixelRatio,2,Math.sqrt((Ue?14e5:4147200)/(innerWidth*innerHeight)));Xe.setPixelRatio(n),Xe.setSize(t,e),Nt.aspect=t/e,Nt.updateProjectionMatrix()}_e.fog=null;_e.add(new hf(16773624,13350619,1.54));const vn=new uf(11913983,1.62);vn.castShadow=!0;vn.shadow.mapSize.setScalar(Ue?1024:2048);Object.assign(vn.shadow.camera,{left:-18,right:18,top:18,bottom:-18,near:.5,far:63});vn.shadow.camera.updateProjectionMatrix();vn.shadow.bias=-22e-5;vn.shadow.normalBias=.028;vn.shadow.autoUpdate=!1;_e.add(vn,vn.target);let mu=1/0;function Mf(i){const t=Math.round(i/6)*6;mu!==t&&(mu=t,vn.position.set(8,28,t+13),vn.target.position.set(0,0,t),vn.shadow.needsUpdate=!0)}Mf(6);function He(i,t,e){const n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"));const s=new A0(n);return s.colorSpace=we,s}const QM=document.querySelector("#loading"),_f=document.querySelector("#stage"),$M=document.querySelector("#meter"),t_=document.querySelector("#percent"),Fl=!Ue&&Xe.capabilities?.maxTextureSize>=8192&&(navigator.deviceMemory??8)>=8,yf=Fl?"8K":"4K",Sf=[];let kn=!1;const Ga=[uM,MM,wM,DM,VM,KM,sM,Jx,vf],lo={};function bf(i,t){if(i==="harpy")return fl.parts[t].map(n=>n[0]);const e=Ga[i-1].sharedWith||i;return Ga[e-1].parts[t].map(n=>n[0])}for(const i of[...Ga,fl])for(const[t,e]of Object.entries(i.parts))if(t!==(Fl?"skin":"ultra"))for(const[n,s,r]of e)lo[n]=[s,r];const Ol=Object.keys(lo),gu=Ol.reduce((i,t)=>i+lo[t][0],0);let sc=0,rc=0;function Wa(i,t){$M.value=i,t_.textContent=i+"%",_f.textContent=t}const Af=(async()=>{try{return await caches.open("pattayacity-assets-v1")}catch{return null}})(),e_=Af.then(async i=>{const t=new Map;if(i)try{for(const e of await i.keys()){const n=new URL(e.url);n.pathname.endsWith(".dat")&&t.set(n.searchParams.get("v"),e)}}catch{}return t});async function n_(i){const[t,e]=lo[i],n="./"+i+"?v="+e,s=await Af;let r=await s?.match(n).catch(()=>null);const a=(await e_).get(e);!r&&a&&(r=await s.match(a).catch(()=>null));let o=r&&await r.text();if(o?.length===t){if(rc++,a)try{await s.put(n,new Response(o)),await s.delete(a)}catch{}}else{if(r=await fetch(n,{cache:"no-cache"}),!r.ok)throw Error(i+" "+r.status);if(o=await r.text(),o.length!==t)throw Error("Incomplete "+i);s&&await s.put(n,new Response(o)).catch(()=>{})}return sc+=t,Wa(Math.floor(sc/gu*90),(rc===0?"Downloading assets":rc===Ol.length?"Loaded from cache":"Loading assets")+" · "+yf+" · "+(sc/1e6).toFixed(1)+" / "+(gu/1e6).toFixed(1)+" MB"),o}const qa=new Map(Ol.map(i=>[i,n_(i)]));async function Sa(i,t=3){const e=bf(t,i);return(await Promise.all(e.map(n=>qa.get(n)))).join("")}function Gr(i,t=1,e=1){let n,s;Sf.push(new Promise((a,o)=>{n=a,s=o}));const r=new Pl().load(i,n,void 0,s);return r.colorSpace=we,r.wrapS=r.wrapT=Na,r.repeat.set(t,e),r.anisotropy=4,r}const zl=new Tn,i_=new $s;let Ci=new Map;const Ye=new ue;let Ef,be=new ue;function q(i,t,e,n,s,r,a,o=!1){Ye.position.set(i,t,e),Ye.scale.set(n,s,r),Ye.updateMatrix(),Ci.has(o)||Ci.set(o,[]),Ci.get(o).push([Ye.matrix.clone().premultiply(be.matrix),a])}function Qt(i,t,e,n,s,r,a=0){const o=new de(i_,new ye({map:r,side:en}));return o.position.set(i,t,e),o.scale.set(n,s,1),o.rotation.x=a,a===0&&t>1&&r!==Ef&&(o.layers.enable(1),o.material.color.multiplyScalar(t>3?1.38:.92)),be.add(o),o}_e.add(be);let ac=671;function Xs(){return ac=1664525*ac+1013904223>>>0,ac/4294967296}const Li=He(1024,1024,i=>{i.fillStyle="#47404e",i.fillRect(0,0,1024,1024);for(let e=0;e<22;e++)for(let n=-1;n<16;n++){const s=64*n+32*(e%2),r=e*32,a=92+Math.floor(Xs()*14);i.fillStyle="rgb("+a+","+(a-6)+","+(a+9)+")",i.fillRect(s+1,r+1,63,31),i.fillStyle="#ffffff28",i.fillRect(s+1,r+1,62,1),i.fillStyle="#130c232b",i.fillRect(s+1,r+31,63,1)}const t=i.getImageData(0,0,1024,1024);for(let e=0;e<t.data.length;e+=4){const n=(Xs()-.5)*24;for(let s=0;s<3;s++)t.data[e+s]+=n}i.putImageData(t,0,0)});Li.wrapS=Li.wrapT=Hs;Li.repeat.set(2,19.2);Li.anisotropy=8;const wf=Qt(0,0,-36,10,96,Li,-Math.PI/2);wf.material=new Ge({map:Li,bumpMap:Li,bumpScale:.009,specular:4207432,shininess:14});const Tf=Qt(0,.001,-36,10,96,Gr(ZM,2,16),-Math.PI/2);Object.assign(Tf.material,{transparent:!0,opacity:.17,depthWrite:!1});Tf.renderOrder=-2;wf.receiveShadow=!0;const s_={name:"PaverReflection",uniforms:{...Hr.ReflectorShader.uniforms,blocks:{value:null}},vertexShader:`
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
  }`},Hn=new Hr(new $s(10,96),{textureWidth:Ue?320:576,textureHeight:Ue?224:384,shader:s_,multisample:0,clipBias:2e-4});Hn.position.set(0,.003,-36);Hn.rotation.x=-Math.PI/2;Hn.material.uniforms.blocks.value=Li;Object.assign(Hn.material,{transparent:!0,depthWrite:!1,blending:ns});Hn.renderOrder=-1;xf||(Hn.getRenderTarget().texture.type=Bn);Hn.camera.layers.set(1);_e.add(Hn);const r_=Hn.onBeforeRender,vu=new C(0,-100,0),xu=new Pi;let Mu=0;Hn.onBeforeRender=function(...i){Nt.position.distanceToSquared(vu)<1e-5&&xu.angleTo(Nt.quaternion)<.001&&Mu===Nt.aspect||(r_.apply(this,i),vu.copy(Nt.position),xu.copy(Nt.quaternion),Mu=Nt.aspect)};const a_=He(256,256,i=>{i.fillStyle="#302d37",i.beginPath(),i.arc(128,128,126,0,Math.PI*2),i.fill(),i.strokeStyle="#827c87",i.lineWidth=3;for(let t of[102,118,124])i.beginPath(),i.arc(128,128,t,0,Math.PI*2),i.stroke();for(let t=-90;t<=90;t+=15)for(let e=-90;e<=90;e+=15)t*t+e*e<8800&&(i.fillStyle="#605a63",i.fillRect(124+t,125+e,9,5))});for(let i=0;i<6;i++){const t=Qt(i%2?2.6:-1.6,.006,-i*13,.83,.83,a_,-Math.PI/2);t.material.alphaTest=.5}const o_=He(16,512,i=>{const t=i.createLinearGradient(0,0,0,512);t.addColorStop(0,"#0c1022"),t.addColorStop(.48,"#222645"),t.addColorStop(1,"#70618f"),i.fillStyle=t,i.fillRect(0,0,16,512)});_e.background=o_;const Bl=He(256,256,i=>{const t=i.createRadialGradient(128,128,0,128,128,128);t.addColorStop(0,"white"),t.addColorStop(.44,"#777"),t.addColorStop(1,"black"),i.fillStyle=t,i.fillRect(0,0,256,256)});Ef=Bl;function Ls(i,t,e,n,s,r,a=!1){const o=Qt(i,t,e,n,s,Bl,a?-Math.PI/2:0);Object.assign(o.material,{transparent:!0,depthWrite:!1,fog:!1,blending:ns,opacity:a?.052:.026}),o.material.color.set(r)}const Rf=new so(.5,40);function Is(i,t,e,n,s,r){const a=new ye({color:0,alphaMap:Bl,transparent:!0,opacity:r,depthWrite:!1,blending:Zi,toneMapped:!1,fog:!1}),o=new de(Rf,a);o.position.set(i,t,e),o.rotation.x=-Math.PI/2,o.scale.set(n,s,1),o.renderOrder=1,be.add(o)}for(let i=0;i<10;i++)for(const t of[-4.18,4.18])Is(t,.008,4-i*8,1.15,10,.46);const c_=new kr(.21,14,10),Cf=new ye({color:16730419});Cf.color.multiplyScalar(3.6);const l_=new ye({color:16758585}),h_=new Fi(.1,.1,.06,12);for(const i of[-18,-39,-58]){const t=[];for(let n=-5;n<=5;n++){const s=5.47+.045*n*n;if(t.push(new C(n,s,i)),n%2!==0)continue;const r=new de(c_,Cf);r.layers.enable(1),r.position.set(n,s-.28,i),r.scale.y=1.26,_e.add(r);for(const a of[-.53,-.03]){const o=new de(h_,l_);o.position.set(n,s+a,i),_e.add(o)}Ls(n,s-.29,i+.01,1.52,1.52,"#ff5019")}const e=new Vr(new ro(t),28,.014,5);_e.add(new de(e,new ye({color:1380122})))}const Fs=["#ff265e","#00edff","#ffac39","#aa53ff","#13ffba","#ff48ca"],Ca=["XS","WOOD BALL","VOLT","PALM","MOON","VELVET","TIDE","NOVA","LUX","808","HALO","KISS","SALT","DUSK","MANGO","WAVE","ONYX","MINT","ECHO","GLOW"];function Qi(i,t,e=0){return He(768,256,n=>{const s=n.createLinearGradient(0,0,0,256);if(s.addColorStop(0,"#393046"),s.addColorStop(.6,"#100e20"),s.addColorStop(1,"#211527"),n.fillStyle=s,n.fillRect(0,0,768,256),n.shadowColor=n.strokeStyle=t,n.lineWidth=5,n.shadowBlur=8,e%3===0&&n.strokeRect(10,10,748,236),e%3===1)for(let r=0;r<28;r++)for(const a of[13,243])n.fillStyle="#fff3cd",n.fillRect(16+r*27,a-4,8,8);n.textAlign="center",n.fillStyle=e%3===2?t:"white",n.font=["italic 900 147px sans-serif","bold 146px serif","900 156px sans-serif"][e%3];for(let r=0;r<3;r++)n.fillText(i,384,164,700);n.fillStyle="#fff3ea",n.font="bold 29px sans-serif",n.fillText(["N I G H T   C L U B","L I V E    •    S P O R T S","B A R   &   L O U N G E"][e%3],384,215)})}function u_(i,t){return He(512,512,e=>{e.fillStyle="#101123",e.beginPath(),e.arc(256,256,242,0,Math.PI*2),e.fill(),e.shadowBlur=9,e.shadowColor=t,e.lineWidth=12,e.strokeStyle=t,e.stroke(),e.fillStyle="white",e.textAlign="center",e.font="italic 900 232px serif",e.fillText(i,256,316,440),e.font="bold 46px sans-serif",e.fillText("PATTAYA",256,399)})}const f_=Gr(JM,3,1),d_=Gr(YM,2,1),p_=Gr("data:image/jpeg;base64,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"),m_=Gr("data:image/jpeg;base64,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"),Pe=[],g_=He(512,512,i=>{i.fillStyle="#110e24",i.fillRect(0,0,512,512);for(let t=0;t<512;t+=64)for(let e=0;e<512;e+=64){const n=Fs[Math.floor(Xs()*Fs.length)];i.shadowBlur=7,i.shadowColor=n,i.strokeStyle=n,i.lineWidth=2,i.strokeRect(t+3,e+3,58,58),i.fillStyle=n+"42",i.fillRect(t+4,e+4,56,56)}}),Ii=He(512,512,i=>{i.fillStyle="#231624",i.fillRect(0,0,512,512);for(let t=0;t<22;t++)i.fillStyle=["#543437","#482f35","#392732","#53373a"][t%4],i.fillRect(0,t*24,512,23),i.fillStyle="#1d1725",i.fillRect(Xs()*512,t*24,2,24)});Ii.wrapS=Ii.wrapT=Hs;Ii.repeat.set(2,2);const Sn=new oo(16764074,0,8,1.7);_e.add(Sn);const Pf=[],v_=new Rt(16770008),Pa=Array.from({length:4},()=>{const i=new oo(16777215,0,7,1.7);return _e.add(i),i}),ie=new K0(16764566,0,7,1.13,.68,1.65);ie.castShadow=!Ue;ie.shadow.mapSize.setScalar(512);ie.shadow.normalBias=.017;ie.shadow.bias=-45e-5;ie.shadow.camera.near=.18;ie.shadow.autoUpdate=!1;ie.position.set(0,3,0);ie.shadow.needsUpdate=!0;let _u=null;_e.add(ie,ie.target);function x_(i,t,e){Mf(i.z);const n=Math.floor((4-i.z)/8);for(let r=0;r<4;r++){const a=Pa[r],o=(n+Math.floor(r/2))*2+r%2,c=Pe[o];if(!c){a.intensity=0;continue}const l=1-Xt.smoothstep(Math.abs(i.z-c.z),3.6,8);a.position.set(3.92*c.side,1.58,c.z),a.color.set(c.name==="XS"?"#ff1336":c.name==="WOOD BALL"?"#54c6ff":c.color),a.intensity=l*9.5,a.color.lerp(v_,.19)}const s=e>0&&t;if(ie.intensity=s?16*Xt.smoothstep(e,0,2):0,s){ie.position.set(t.side*10.58,3.08,t.z+.62);const r=t.club?Math.sin(Ee*.93+t.z)*1.48:0;ie.target.position.set(t.side*9.12,.3,t.z+r),!Ue&&(t!==_u||t.club)&&(ie.shadow.needsUpdate=!0),ie.color.set(t.club?15059199:16764309)}_u=s?t:null,Hn.visible=e<2.5}function M_(){const t=new Uint8Array(1048576);let e=12917;const n=()=>(e=Math.imul(1664525,e)+1013904223>>>0,e/4294967296),s=[8,32,128,256].map(o=>({size:o,values:Float32Array.from({length:o*o},n)}));function r({size:o,values:c},l,f){const h=l*o/512,u=f*o/512,d=h|0,m=u|0,v=(p,S)=>c[p%o+o*(S%o)],g=Xt.lerp;return g(g(v(d,m),v(d+1,m),h-d),g(v(d,m+1),v(d+1,m+1),h-d),u-m)}for(let o=0;o<512;o++)for(let c=0;c<512;c++){const l=Math.min(c,o,511-c,511-o),f=Math.min(c,512-c)<Math.min(o,512-o)?o:c,h=r(s[2],c,o)*.65+r(s[3],c,o)*.35;let u=161+29*r(s[0],c,o)+20*r(s[1],c,o)+32*h+13*n();u-=Math.max(0,.38-h)*130,u-=72*Math.exp(-(((l-24)/3)**2))+35*Math.exp(-l/11),l>=15&&l<=17&&f%15<10&&(u=255);const d=(c+o*512)*4;t[d]=t[d+1]=t[d+2]=Math.min(255,u),t[d+3]=255}const a=new Qs(t,512,512);return a.colorSpace=we,a.generateMipmaps=!0,a.minFilter=Xn,a.magFilter=pn,a.anisotropy=4,a.needsUpdate=!0,a}const yu=M_(),Si=new Cn({map:yu,bumpMap:yu,bumpScale:.0025,roughness:.47}),oc=new Cn({map:Ii,roughness:.39}),ri=new Cn({metalness:.42,roughness:.25}),ho=new Dl(1,1,1,2,.105),Vn=new Fi(.5,.5,1,20),Xa=[];function kl(i){const t=new Map;function e(s,r,a,o,c,l,f,h){t.has(s)||t.set(s,[]),Ye.position.set(r,a,o),Ye.scale.set(c,l,f),Ye.updateMatrix(),t.get(s).push([Ye.matrix.clone(),h])}function n(){for(const[s,r]of t){const a=new ka(s===ri?Vn:ho,s,r.length);r.forEach(([o,c],l)=>{a.setMatrixAt(l,o),a.setColorAt(l,new Rt(c))}),a.receiveShadow=!0,i.add(a)}}return{place:e,finish:n}}const Me=-3.41,Uf=9.4;function ja(i){const t=Xt.clamp((i-Uf)/.36,0,20),e=Xt.clamp((i-24.1)/.35,0,3);return .19-t*.18+e*.14}function Vl(i,t){return t>27.45||i<-3.52||i>3.5?!1:t<17.15?i>=1.81&&i<=3.15:!(t>24.91&&t<26.15&&Math.abs(i)<1.62||Math.abs(t-26.23)<.42&&Math.abs(Math.abs(i)-.67)<.4||i<-2.46&&t>18.25&&t<23.52||Math.abs(i)>2.06&&t>23.82)}const __=["Roulette","Blackjack","Slots","Baccarat","High Low","Three Card","Lucky 7","Wheel"],Dr=(i,t)=>({x:-6+t*Math.sin(i),d:28-t*Math.cos(i)}),Hl=__.map((i,t)=>({...Dr(t*Math.PI/4,7.32),name:i,i:t}));function y_(i,t){return t<17.25?Vl(i,t):i<-15.1||i>3.45||t>39?!1:Math.hypot(i+6,t-28)>4.23&&!Hl.some(n=>Math.hypot(i-n.x,t-n.d)<1.42)}function S_(i){const t=Me,e=15841891,n=4199979,{place:s,finish:r}=kl(i),a=(l,f,h,u,d,m)=>s(ri,l,t+f,-h,2*u,d,2*u,m),o=(l,f,h)=>{const u=Yt(i,new Pn(l,.026,6,96),new ye({color:h}),-6,t+f,-28);u.rotation.x=Math.PI/2};q(-6,t-.13,-28,19.8,.26,23,n),q(-6,t+4.13,-28,19.8,.26,23,1510689),q(-6,t+2,-39.5,19.8,4,.2,n),q(-9.93,t+2,-16.7,11.88,4,.2,n);for(const l of[-1,1]){const f=-6+l*9.8;q(f,t+2,-28,.2,4,23,2562088);for(let h=0;h<16;h++){const u=17.45+h*1.4;q(f-l*.14,t+2,-u,.14,3.76,1.26,h%2?5642286:2299438),q(f-l*.22,t+2,-u,.025,3.52,.033,13006638,!0)}for(const h of[.15,3.76])q(-6,t+h,-39.36,19.42,.035,.03,e,!0)}const c=(l,f)=>He(768,192,h=>{h.fillStyle="#17111d",h.fillRect(0,0,768,192),h.strokeStyle="#e4b364",h.lineWidth=5,h.strokeRect(8,8,752,176),h.fillStyle="#ffdda2",h.textAlign="center",h.font="bold 90px serif",h.fillText(l,384,108,704),h.font="bold 31px sans-serif",h.fillText(f,384,159,710)});Qt(-6,t+2.54,-39.31,6.4,1.59,c("N O V A","♦   CASINO   •   LIVE   ♦")),Qt(2.48,t+2.49,-17.04,2.1,.55,c("EXIT ↑","STREET")).rotation.y=Math.PI;for(let l=0;l<4;l++){const f=l*Math.PI/2,h=Dr(f,3.83),u=Qt(h.x,t+2.92,-h.d,2.52,.63,c("N O V A","C O C K T A I L S"));u.rotation.y=f}a(-6,.32,28,2.65,.64,n),a(-6,.65,28,2.6,.06,e),a(-6,.69,28,2.48,.025,2433079);for(const[l,f]of[[2.62,.64],[3.77,.12],[4.02,1.11],[3.8,3.4],[2.64,3.81],[8.92,.02]])o(l,f,f>2?16724609:16760145);for(const[l,f,h,u]of[[3.6,.24,.56,5644339],[3.66,.34,1.09,2299424]]){const d=Yt(i,new Pn(l,f,12,96),new Ge({color:u,shininess:64}),-6,t+h,-28);d.rotation.x=Math.PI/2,d.scale.z=h<1?2.31:.27}for(let l=0;l<96;l++){const{x:f,d:h}=Dr(l*Math.PI/48,3.85);a(f,.56,h,.025,.95,e),l%6===0&&a(f,3.74,h,.109,.49,e)}for(const{x:l,d:f,name:h,i:u}of Hl){a(l,.12,f,.71,.2,n),a(l,.49,f,.38,.8,e),a(l,.95,f,1.15,.21,n),a(l,1.05,f,1.16,.05,e),a(l,1.089,f,1.08,.04,u%2?481606:1652308);const d=c(h.toUpperCase(),"♦   PLAY   •   10 CHIPS   ♦");for(const m of[0,Math.PI]){const v=Qt(l,t+2.37,-f,1.97,.5,d);v.rotation.y=u*Math.PI/4+m,v.translateZ(.016)}for(const m of[-1,1])a(l+.67*m*Math.cos(u*Math.PI/4),3.31,f+.67*m*Math.sin(u*Math.PI/4),.015,1.4,e);for(let m=0;m<10;m++){const v=m*Math.PI/5;a(l+.83*Math.sin(v),1.16,f+.83*Math.cos(v),.064,.1,[e,14292797,16777215][m%3])}if(u===0||u===7){a(l,1.15,f,.64,.09,e);for(let m=0;m<24;m++)a(l+.5*Math.sin(m*Math.PI/12),1.21,f+.5*Math.cos(m*Math.PI/12),.071,.04,m%2?15668792:1118481);a(l,1.26,f,.1,.21,e)}else if(u===2)q(l,t+1.49,-f,.48,.77,1.26,n),Qt(l-.25,t+1.51,-f,1.2,.49,c("7   7   7","JACKPOT")).rotation.y=-Math.PI/2;else for(let m=0;m<4;m++)q(l-.315+m*.21,t+1.12,-f,.18,.012,.29,16774115),a(l-.315+m*.21,1.132,f,.04,.01,m%2?1118481:13439540)}r()}const Gl=[[1.66,19],[2.18,21.35],[1.52,23.3]];function b_(i,t){return t<17.15?Vl(i,t):Math.abs(i)>3.48||t>27.46||i<-1.63&&t>18.1&&t<23.7||t>23.82&&Math.abs(i)>2.14||t>24.98&&t<26.97&&Math.abs(Math.abs(i)-1.06)<.86?!1:!Gl.some(([e,n])=>Math.abs(i-e)<1.07&&Math.abs(t-n)<.65)}function A_(i,t){const e=Me,n=1058122,s=13472326,r=10621755,{place:a,finish:o}=kl(i),c=(u,d,m,v,g,p)=>a(ri,u,e+d,-m,v,g,v,p);for(const u of[-1,1])q(u*3.94,e+2,-22.29,.15,4.1,11.42,n),q(u*3.84,e+3.47,-22.29,.12,1.08,11.4,1249826),q(u*3.81,e+.11,-22.29,.08,.2,11.4,s);for(let u=0;u<9;u++)q(0,e+3.91,-17.25-u*1.25,7.8,.16,.12,1051927);for(let u=0;u<12;u++)for(let d=0;d<18;d++)q((u-5.5)*.65,e+.006,-16.95-d*.621,.645,.014,.616,(u+d)%2?15129546:11893321);q(-2.99,e+.53,-20.9,.73,1.06,5.16,6499868),q(-2.97,e+1.11,-20.9,.97,.12,5.28,3547698);for(let u=0;u<55;u++)c(-2.6,.54,18.41+u*.092,.046,1.03,s);for(const u of[.12,1.04])q(-2.56,e+u,-20.9,.04,.034,5.13,16750634,!0);for(const u of[19.56,22.24]){const d=Yt(i,new Pn(.9,.036,8,40,Math.PI),Ya,-3.55,e+1.99,-u);d.rotation.y=Math.PI/2;for(let m=0;m<3;m++){const v=1.24+m*.46;q(-3.68,e+v,-u,.34,.04,1.82,s),q(-3.5,e+v,-u,.02,.015,1.8,16756306,!0);for(let g=0;g<10;g++){const p=u+(g-4.5)*.166,S=.95+.11*((g+m)%3),A=[4663308,1593653,9781518,2373465][(g+m)%4];c(-3.65,v+.115*S,p,.094,.2*S,A),c(-3.65,v+.25*S,p,.041,.1*S,A),c(-3.65,v+.303*S,p,.045,.023,s),c(-3.65,v+.104*S,p,.097,.083,g%2?16765590:r)}}}Qt(-3.47,e+2,-20.9,.74,.55,Qi("VELVET","#ffbd62",0)).rotation.y=Math.PI/2;function l(u,d,m){c(u,.76,d,.455,.07,s),c(u,.83,d,.45,.115,r);for(const g of[-1,1])for(const p of[-1,1])c(u+g*.135,.38,d+p*.135,.031,.76,s);const v=Yt(i,Wl,Ya,u,e+.28,-d);v.scale.setScalar(3.55),v.rotation.x=Math.PI/2,Xa.push({sofa:!1,x:5+d,z:t.z+u,top:e+.89,yaw:m,angle:-.52,range:.93})}for(let u=0;u<6;u++)l(-2.04,18.91+u*.79,Math.PI);for(const[u,d]of Gl){c(u,.035,d,.55,.05,s),c(u,.54,d,.087,1.06,s),c(u,1.065,d,.87,.05,s),c(u,1.1,d,.86,.04,2168364);for(const m of[-1,1])l(u+m*.65,d,m>0?Math.PI:0)}for(let u=0;u<3;u++){const d=24.1+u*.35;q(0,e+.07+u*.14,-(d+27.9)/2,5.15,.14,27.9-d,3478563),q(0,e+.114+u*.14,-d,5.12,.024,.021,16717622,!0)}const f=new ye({color:16714537});for(let u=0;u<53;u++)c((u-26)*.136,2.16,27.69,.18,3.54,u%2?7343912:4327457);for(const u of[2.36,2.53]){Yt(i,new Pn(u,.027,8,64,Math.PI),f,0,e+1.34,-27.41);for(const d of[-1,1])q(d*u,e+.88,-27.41,.05,.94,.05,16716842,!0)}Qt(0,e+2.98,-27.34,2.36,.66,Qi("VELVET","#ffae69",2));const h=new Ge({color:14541809,envMap:er,reflectivity:.55,shininess:105});for(const u of[-1,1]){const d=u*1.06;Yt(i,Vn,h,d,e+2.2,-26).scale.set(.052,3.56,.052),c(d,.44,26,.25,.04,s);for(const m of[19,22,25])c(d,3.68,m,.25,.32,1643813),Yt(i,Vn,new ye({color:m===25?16748718:16767650}),d,e+3.51,-m).scale.set(.19,.019,.19)}o()}function E_(i,t){if(i.lower.visible)for(const{n:e,x:n,variant:s,rest:r}of i.troupe){const a=t+s*2.4,o=.96*t+.52*Math.sin(a*1.57)+s*Math.PI,c=e.resident,l=e.limbs[1],f=.5+.5*Math.sin(a*2.2);c.rotation.y=o,c.position.set(n-.4*Math.cos(o),Me+.43,-26+.4*Math.sin(o)),e.idleNPC(a);for(let b=0;b<2;b++){const w=e.limbs[b],T=b?.23+.96*f:.08;w.hip.rotation.x=-T*.67,w.knee.rotation.x=T,w.ankle.rotation.x=-T*.33,w.hip.rotation.z=b?.13:-.1-.23*f}const h=e.limbs[0];h.arm.rotation.z=r[0]-.84-.74*Math.sin(a*1.58),h.arm.rotation.x=-.43*Math.cos(a*1.34),h.elbow.rotation.x=-.4;const{arm:u,elbow:d}=l,m=e.reach.clone(),v=u.parent.worldToLocal(i.lower.localToWorld(new C(n,Me+2.12+.105*f,-26))).sub(u.position),g=d.position.length(),p=m.length(),S=Math.min(v.length(),g+p-.001),A=(S*S+g*g-p*p)/(2*S);v.normalize();const x=new C(0,0,-1);x.addScaledVector(v,-x.dot(v)).normalize().multiplyScalar(Math.sqrt(Math.max(0,g*g-A*A))).addScaledVector(v,A),u.quaternion.setFromUnitVectors(d.position.clone().normalize(),x.clone().normalize()),d.quaternion.setFromUnitVectors(m.normalize(),v.multiplyScalar(S).sub(x).normalize().applyQuaternion(u.quaternion.clone().invert()))}}function w_(i){const s=He(768,200,h=>{h.fillStyle="#100e21",h.fillRect(0,0,768,200),h.strokeStyle=4479743,h.lineWidth=8,h.strokeRect(6,6,756,188),h.textAlign="center",h.fillStyle="white",h.font="900 81px sans-serif",h.fillText("UNDERGROUND",384,99,698),h.fillStyle=4479743,h.font="bold 45px sans-serif",h.fillText(i.casino?"↓   B1   •   CASINO   ↓":i.velvet?"↓   B1   •   LIVE STAGE   ↓":"↓   B1   •   PARTY   ↓",384,163)});i.casino&&Qt(0,2.49,.15,2.19,.51,Qi("CASINO ↓","#ffcc55",2)),Qt(2.48,2.765,-8.73,2.25,.56,s),Qt(2.46,2.76,-6.24,2.13,.54,s);for(const h of[-1,1]){const u=2.48+h*1.035;q(u,1.46,-8.82,.125,2.6,.16,2234671),q(u,1.46,-8.725,.041,2.54,.025,4479743,!0);for(let d=0;d<7;d++)q(u,1.28,-8.61+d*.142,.033,2.15,.033,9991249);for(const d of[.26,1.18,2.34])q(u,d,-8.25,.055,.068,1.03,11831897);q(u-h*.06,.2,-7.07,.036,.014,3.4,4479743,!0)}q(2.48,.09,-9.13,2.24,.2,.58,4995920),q(2.48,2.85,-8.99,2.2,.71,.24,2234671);const r=new We;i.front.add(r);const a=be,o=Ci;be=r,Ci=new Map;for(let h=0;h<20;h++){const u=.19-(h+1)*.18,d=Uf+(h+.5)*.36;q(2.48,u-.12,-d,2.3,.24,.362,h%2?4405588:3419205),q(2.48,u-.014,-d+.171,2.12,.032,.021,h%4?4479743:16713561,!0);for(const m of[-1,1])q(2.48+m*.977,u+.007,-d,.056,.017,.34,4479743,!0),h%3===0&&q(2.48+m*.96,u+.47,-d,.045,.94,.045,12226634)}for(const h of[-1,1]){q(2.48+h*1.14,-.27,-12.96,.14,6.65,8.02,2234671);const u=Yt(r,ho,Ya,2.48+h*.96,-.71,-13);u.scale.set(.074,.074,8.14),u.rotation.x=-Math.atan(.5);for(let d=0;d<6;d++){const m=9.65+1.24*d;q(2.48+h*1.06,ja(m)+1.6,-m,.04,.69,.045,d%2?16713561:4479743,!0)}}const c=Yt(r,zl,new lf({color:2234671}),2.48,1.2,-13);c.scale.set(2.37,.17,8.81),c.rotation.x=-Math.atan(.5);const l=Me;i.casino||q(0,l-.115,-22.25,8,.23,11.32,2235186),q(-1.32,l+1.98,-16.7,5.36,4,.2,2234671),i.casino||q(0,l+4.11,-22.27,8,.19,11.5,1577763),i.casino||q(0,l+2,-27.98,8.05,4.12,.2,2234671),q(2.48,l+3.54,-16.92,2.31,1.04,.16,2234671);const f=He(512,128,h=>{h.fillStyle="#101626",h.fillRect(0,0,512,128),h.textAlign="center",h.fillStyle=4479743,h.font="bold 68px sans-serif",h.fillText("↑  STREET",256,89)});if(Qt(2.48,l+3.48,-17.02,1.94,.62,f).rotation.y=Math.PI,i.casino)S_(r);else if(i.velvet)A_(r,i);else{const h=Qt(0,l+.006,-22.23,7.78,11.2,Ii,-Math.PI/2);h.material=new Ge({map:Ii,shininess:35,specular:7427191}),h.material.color.set(4792376);for(const m of[-1,1]){q(3.94*m,l+2,-22.29,.15,4.1,11.42,2234671);for(let v=0;v<13;v++){const g=17.34+v*.831;q(m*3.82,l+2,-g,.12,3.99,.21,4534603),v%3===0&&q(m*3.73,l+3.54,-g,.13,.048,.14,13505117,!0)}q(m*3.69,l+.09,-22.25,.056,.038,11.24,16713561,!0);for(let v=0;v<3;v++)q(m*2.97,l+.46+v*.91,-25.07,1.06,.9,.94,1183515),Qt(m*2.97,l+.46+v*.91,-24.588,.87,.87,Xf);Ls(m*2,l+.028,-23.51,4,5,m>0?16713561:4479743,!0)}for(let m=0;m<3;m++){const v=24.1+m*.35;q(0,l+.07+m*.14,-(v+27.9)/2,5.08,.14,27.9-v,4335417),q(0,l+.11+m*.14,-v,5.05,.028,.016,m===1?16713561:4479743,!0)}Qt(0,l+2.43,-27.84,4.77,1.61,Qi("WOOD BALL   B1",4479743,0));for(let m=0;m<17;m++){const v=.33+Math.abs(Math.sin(m*1.34))*1.53;q((m-8)*.415,l+.45+v/2,-27.87,.2,v,.037,m%3?16713561:4479743,!0)}q(0,l+.925,-25.54,2.68,1.01,.69,1445666),q(0,l+1.442,-25.54,2.78,.074,.77,2364973);for(const m of[.5,1.38])q(0,l+m,-25.18,2.69,.029,.022,16713561,!0);const u=He(512,288,m=>{m.fillStyle="#091124",m.fillRect(0,0,512,288);for(let v=0;v<160;v++)for(let g=0;g<2;g++){m.fillStyle=g?"#ff4080":"#36ebff";const p=4+32*Math.abs(Math.sin(v*.93+g)*Math.cos(v*.21));m.fillRect(14+v*3,54+g*86-p,2,p*2)}for(let v=0;v<7;v++)m.fillStyle=v===3?"#368bba":"#607290",m.fillRect(14,191+v*13,280+100*Math.cos(v*3),6);m.fillStyle="#fff",m.font="bold 32px monospace",m.fillText("128",417,260)});for(const m of[-1,1]){const v=.94*m;q(m*1.44,l+1.4,-25.58,.19,.16,.91,2363162),q(m*1.44,l+1.49,-25.58,.035,.02,.91,16711718,!0),q(m*.675,l+1.53,-25.145,1.35,.025,.031,16713013,!0);for(let S=0;S<6;S++)for(let A=0;A<4;A++)q(m*(.27+.05*A),l+1.51,-25.82+.061*S,.038,.02,.043,[16713561,4479743,16749335,1572780][A],!0);q(v,l+1.512,-25.59,.86,.064,.55,526610),Yt(r,Vn,ri,v,l+1.558,-25.59).scale.set(.325,.036,.325);const p=Yt(r,Wl,new ye({color:m<0?4479743:16713561}),v,l+1.575,-25.59);p.rotation.x=Math.PI/2,p.scale.setScalar(2.47);for(let S=0;S<4;S++)for(let A=0;A<3;A++)q(v+m*(.202+S*.047),l+1.554,-25.78+A*.057,.036,.013,.044,[4479743,16713561,16759368][A],!0);q(v,l+1.63,-25.28,.052,.3,.045,1119004),q(v,l+1.833,-25.29,.56,.33,.035,1316390),Qt(v,l+1.833,-25.312,.536,.303,u).rotation.y=Math.PI;for(let S=0;S<5;S++){const A=m*(.03+S*.043);q(A,l+1.49,-25.6,.014,.016,.34,6710392),q(A,l+1.512,-25.64+.09*Math.cos(S*4),.031,.022,.061,15855342);for(let x=0;x<4;x++)q(A,l+1.5,-25.34-x*.034,.024,.014,.02,x<3?4479743:16713561,!0)}}for(const m of[-1,1])Qt(3.42*m,l+3.14,-20.78,1.2,.81,Qi("DJ",16713561,2)).rotation.y=-m*2.39;q(-.74,l+2.62,-17.02,4.1,.13,.51,2166810),q(-.74,l+2.68,-17.29,4.1,.025,.025,10229313,!0);for(let m=0;m<13;m++)q(-2.72+m*.33,l+3,-17.22,.035,.65,.035,2234671);q(-.74,l+3.32,-17.22,4.1,.045,.05,2234671),q(-3.22,l+.55,-20.88,.86,1.1,4.5,5714246),q(-3.22,l+1.14,-20.88,1,.08,4.64,12817e3),q(-2.773,l+1.02,-20.88,.045,.045,4.5,4479743,!0);for(let m=0;m<3;m++)q(-3.68,l+1.53+m*.52,-20.88,.27,.042,4.51,7872838,!0);i.beams=[];const d=He(64,128,m=>{const v=m.createLinearGradient(0,0,0,128);v.addColorStop(0,"#fff"),v.addColorStop(.73,"#ddd"),v.addColorStop(1,"#000"),m.fillStyle=v,m.fillRect(0,0,64,128)});for(let m=0;m<12;m++){const v=m<8?4743167:16715855,g=new We;g.position.set(m<8?(m-3.5)*.91:(m-9.5)*2.12,l+3.97,m<8?-21.28:-19.53),r.add(g),i.beams.push(g);for(const p of[.035,.078,.166])Yt(g,new Fi(p,p*1.55,3.48,12,1,!0),new ye({color:v,map:d,transparent:!0,opacity:p<.04?.54:p<.1?.2:.064,blending:ns,depthWrite:!1}),0,-1.74,0)}}nl(r),be=a,Ci=o,i.lower=r}function T_(i,t,e,n,s,r){const a=t%3===0||t===2,o=!a&&t%2===0,c=a?.44:.19,l=[],{place:f,finish:h}=kl(be),u=a?12669799:o?3639171:12415046,d=i===7,m=i===5,v=i===3||m||d,g={casino:d,underground:v,velvet:m,front:be,instances:new We,side:s,z:r,name:Ca[t],club:a,pool:o,color:e,obstacles:l};Pe.push(g),_e.add(g.instances);function p(x,b,w,T){l.push([x-w/2-.24,x+w/2+.24,b-T/2-.24,b+T/2+.24])}function S(x,b,w,T,R,M,_){q(x,c+b,-w,T,R,M,_),p(x,w,T,M),Is(x,c+.01,-w,T*1.58,M*1.5,.68)}q(0,c/2,a?-5:-6.5,8,c,a?8.14:5.1,3219762),q(0,3.32,-6.5,8,.3,5,3682379),v?(q(-1.31,1.66,-9.02,5.38,3.32,.2,4798803),q(3.79,1.66,-9.02,.42,3.32,.2,4798803),w_(g)):q(0,1.66,-9.02,8,3.32,.2,4798803);const A=Qt(0,c+.004,-5,7.78,7.88,Ii,-Math.PI/2);A.material=new Ge({map:Ii,specular:4994885,shininess:24}),A.receiveShadow=!0;for(const x of[-1,1]){q(x*3.94,1.65,-4.5,.12,3.3,9,5325920);for(const w of[c+.09,3.03])q(x*3.84,w,-4.48,.044,.036,8.8,e,!0);for(let w=0;w<6;w++)q(x*3.83,1.79,-2-w*1.24,.085,2.45,.09,7229527);p(x*2.63,0,2.7,.4),a&&p(x*2.65,1.15,2.78,.4);const b=a?4.35:3.33;p(x*3.22,b,1.08,2.76),Is(x*3.22,c+.01,-b,1.68,3.5,.72),f(oc,x*3.21,c+.14,-b,1,.26,2.72,11964791),f(Si,x*3.21,c+.31,-b,1.06,.21,2.76,u);for(let w=-1;w<=1;w++){const T=b+w*.87;f(Si,x*3.11,c+.46,-T,.84,.15,.85,u),f(Si,x*3.63,c+.8,-T,.23,.88,.86,u);for(const R of[.74,1.04])for(const M of[-.21,.21])f(Si,x*3.516,c+R,-T+M,.025,.045,.045,5452344);Xa.push({sofa:!0,x:s*(5+T),z:r+s*x*3.14,top:c+.535,yaw:s*x>0?Math.PI:0,range:1.98})}for(const w of[-1,1])f(Si,x*3.2,c+.56,-b+w*1.34,1,.49,.11,u);q(x*2.05,c+.39,-b,.095,.78,.095,13476976),p(x*2.05,b,.79,1.26),f(oc,x*2.05,c+.8,-b,.79,.075,1.26,16772570),$_(g,x*2.05,c+.8375,b),q(x*2.05,2.84,-b,.026,.62,.026,5391443),q(x*2.05,2.52,-b,.46,.09,.46,16766358,!0)}if(a){const x=Qt(0,c+.014,-4.22,3.04,4.04,g_,-Math.PI/2);Pf.push({tile:x,venue:g});for(let b=0;b<6;b++)q(0,3.11,-2.32-b*.88,3.35-b*.19,.036,.046,b%2?e:16766461,!0);S(0,.61,7.32,4.2,1.22,1.14,4272972),q(0,c+1.25,-7.32,4.32,.07,1.24,6374507);for(let b=-8;b<=8;b++){const w=.18+Xs()*.72;q(b*.22,c+.13+w/2,-6.73,.13,w,.035,b%2?e:16749275,!0)}for(const b of[-1,1]){S(b*2.92,1,7.38,1.08,2,1.14,1052183);for(const w of[.56,1.44])Qt(b*2.92,c+w,-6.798,.79,.79,Xf).material.alphaTest=.4;q(b*.74,c+1.32,-7.25,1.03,.1,.62,1512486);for(let w=0;w<6;w++)q(b*(.4+.12*w),c+1.39,-7.14,.05,.03,.16,Fs[w],!0)}Qt(0,2.35,-8.88,4.63,1.43,n)}else{const x=v?-1.23:0,b=v?2.46:0;Qt(x,1.72,-8.9,7.73-b,2.87,m_),S(x,.58,7.12,7.4-b,1.16,.78,5714246),q(x,1.38,-7.12,7.57-b,.1,.98,11835267),q(x,1.27,-6.71,7.42-b,.042,.04,e,!0);const w=v?[-3.26,-2.62,-1.98,-1.34,-.7,.72]:o?[-3,-2,2,3]:[-3,-2,-1,1,2,3];for(const T of w){p(T,5.96,.56,.57),Is(T,c+.012,-5.96,.94,.82,.72),f(ri,T,c+.038,-5.96,.51,.076,.51,5854305),f(ri,T,c+.39,-5.96,.085,.72,.085,13873290),f(ri,T,c+.24,-6.14,.36,.035,.36,11573632),f(oc,T,c+.7,-5.96,.54,.09,.52,11897446),f(Si,T,c+.79,-5.96,.56,.14,.53,u);for(const R of[-.18,.18])f(ri,T+R,c+.89,-5.725,.035,.42,.035,14729102);f(Si,T,c+1.12,-5.71,.55,.39,.115,u),Xa.push({sofa:!1,x:s*10.96,z:r+s*T,top:c+.86,yaw:s*Math.PI/2,angle:Math.PI-Math.sign(T)*.73,range:1.38})}o&&(p(0,4.75,1.34,2.36),Is(0,c+.01,-4.75,1.93,3.1,.78),I_(g,c))}h()}const js=1.07,hi=.535,Ve=.019,Lf=[-js,0,js].flatMap(i=>[-hi,hi].map(t=>({x:i,z:t}))),R_=["White","Red","Yellow","Green","Brown","Blue","Pink","Black"],C_=[16774876,13961761,16764169,33600,9388060,1199831,16742828,1118233],P_=C_.map(i=>new Ge({color:i,shininess:95,specular:16777215})),If=new kr(Ve,24,16);function Df(i){const e=new Uint8Array(4194304);let n=701;const s=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296-.5,r=Float32Array.from({length:2048},s);for(let o=0;o<1024;o++)for(let c=0;c<1024;c++){const l=o+7*Math.sin(c*.008+o*.017)+4*Math.sin(c*.015-o*.013),f=17*Math.sin(l*.12)+9*Math.sin(l*.8)+23*r[(l+1024|0)%2048]+12*s(),h=35*s()+6*Math.sin(c*2.1+o*1.4)+4*Math.sin(o*.09)+3*Math.sin(c*.03+o*.017),u=(o*1024+c)*4;e[u]=i?119+f:17+h*.5,e[u+1]=i?53+f*.59:121+h,e[u+2]=i?26+f*.33:80+h*.72,e[u+3]=255}const a=new Qs(e,1024,1024);return a.colorSpace=we,a.generateMipmaps=!0,a.minFilter=Xn,a.magFilter=pn,a.anisotropy=4,a.needsUpdate=!0,new Ge({map:a,bumpMap:a,bumpScale:i?7e-4:.0012,shininess:i?35:4,specular:i?7361862:395527})}const cc=Df(!1),gr=Df(!0),vr=new Ge({color:14332534,specular:16772559,shininess:48}),U_=new ye({color:525833}),Nf=new ye({color:15727317,transparent:!0,opacity:.68}),L_=new ye({color:5393,transparent:!0,opacity:.49,depthWrite:!1}),Wl=new Pn(.055,.007,8,32),Ff=new so(1,32);function Yt(i,t,e,n,s,r){const a=new de(t,e);return a.position.set(n,s,r),i.add(a),a}function lc(i,t,e,n,s,r){const a=Yt(i,Ff,t,e,n,s);return a.rotation.x=-Math.PI/2,a.scale.setScalar(r),a}function $c(i,t,e){const n=new b0(new Le().setFromPoints(t),e);return i.add(n),n}function I_(i,t){const e=new We;e.position.set(0,t+.92,-4.75),e.rotation.y=Math.PI/2,i.front.add(e);const n=(o,c,l,f,h,u,d)=>Yt(e,ho,o,c,l,f).scale.set(h,u,d);n(gr,0,-.153,0,2.34,.22,1.26),n(vr,0,-.223,0,2.345,.014,1.265),n(cc,0,-.04,0,2.21,.08,1.14);for(const o of[-1,1]){for(const c of[-1,1]){for(const[l,f,h,u]of[[-.57,.67,.091,gr],[-.87,.1,.12,vr],[-.37,.043,.112,vr],[-.31,.09,.124,gr]])Yt(e,Vn,u,o*.93,l,c*.43).scale.set(h*2,f,h*2);n(cc,o*.532,.009,c*(hi+.018),.96,.038,.036),n(gr,o*.545,-.014,c*.606,1.016,.091,.085),n(vr,o*.545,.033,c*.606,.995,.003,.004);for(const l of[.264,.533,.803])lc(e,Nf,o*l,.034,c*.606,.007)}n(cc,o*(js+.018),.009,0,.036,.038,.965),n(gr,o*1.142,-.014,0,.086,.091,1.04),n(vr,o*1.142,.033,0,.004,.003,.99)}for(const{x:o,z:c}of Lf)lc(e,U_,o,.012,c,.056),Yt(e,Wl,Si,o,.017,c).rotation.x=Math.PI/2;const s=new wl({color:14937558,transparent:!0,opacity:.68});$c(e,[new C(-.65,.001,-hi),new C(-.65,.001,hi)],s),$c(e,Array.from({length:65},(o,c)=>new C(-.65-.17*Math.sin(c*Math.PI/64),.001,.17*Math.cos(c*Math.PI/64))),s);const r=[];function a(o,c,l){const f=Yt(e,If,P_[o],c,Ve,l),h=lc(e,L_,c,.002,l,Ve*1.15);r.push({value:o,mesh:f,shade:h,x:c,z:l,hx:c,hz:l,vx:0,vz:0,out:!1})}a(0,-.736,.08),a(2,-.65,.17),a(3,-.65,-.17),a(4,-.65,0),a(5,0,0),a(6,.525,0),a(7,.877,0);for(let o=0;o<5;o++)for(let c=0;c<=o;c++)a(1,.569+o*.0335,(c-o/2)*.0386);i.table={root:e,balls:r,venue:i,score:0,target:1,shots:0,message:"Drag to aim"}}function Of(i){for(const t of i.balls)t.mesh.visible=t.shade.visible=!t.out,t.mesh.position.set(t.x,Ve,t.z),t.shade.position.set(t.x,.002,t.z)}function D_(i,t){const e=(r,a)=>!i.balls.some(o=>!o.out&&o!==t&&Math.hypot(r-o.x,a-o.z)<2*Ve+1e-4);let n=t.hx,s=t.hz;if(!e(n,s)){const r=t.value&&i.balls.slice(1,7).reverse().find(a=>e(a.hx,a.hz));if(r)n=r.hx,s=r.hz;else for(let a=0;a<100;a++){const o=t.value?-.99+a*.02:-.68-.02*(a%5),c=t.value?s:((a/5|0)-10)*.012;if((t.value||Math.hypot(o+.65,c)<.17)&&e(o,c)){n=o,s=c;break}}}Object.assign(t,{x:n,z:s,out:!1,vx:0,vz:0})}function N_(i){const t=i.balls.some(r=>r.value===1&&!r.out),e=r=>i.target===0?r>=2:r===i.target,n=!i.first||!e(i.first)||i.pots.some(r=>!e(r.value))||i.target!==1&&i.pots.length>1,s=n?-Math.max(4,i.target,i.first,...i.pots.map(r=>r.value)):i.pots.reduce((r,a)=>r+a.value,0);for(const r of i.pots)(!r.value||r.value>1&&(n||i.target===0))&&D_(i,r);i.score+=s,i.message=n?"Foul  "+s:s?"Potted  +"+s:"Miss",!n&&s&&i.target===1?i.target=0:t?i.target=1:i.target=i.balls.slice(1,7).find(r=>!r.out)?.value??8,i.target===8&&(i.message="Table cleared"),i.rolling=!1}function F_(i,t){const e=i.balls;for(const n of e){if(n.out)continue;if(n.x+=n.vx*t,n.z+=n.vz*t,Math.abs(n.z)>hi-.055&&Lf.some(r=>Math.hypot(n.x-r.x,n.z-r.z)<.049)){n.out=!0,n.vx=n.vz=0,i.pots.push(n);continue}Math.abs(n.x)>js-Ve&&(n.x=Math.sign(n.x)*(js-Ve),n.vx=-Math.sign(n.x)*Math.abs(n.vx)*.82),Math.abs(n.z)>hi-Ve&&(n.z=Math.sign(n.z)*(hi-Ve),n.vz=-Math.sign(n.z)*Math.abs(n.vz)*.82);const s=Math.hypot(n.vx,n.vz);if(s){const r=Math.max(0,1-t*(.38/s+.19));n.vx*=r,n.vz*=r}}for(let n=0;n<e.length;n++){const s=e[n];if(!s.out)for(let r=n+1;r<e.length;r++){const a=e[r];if(a.out)continue;const o=a.x-s.x,c=a.z-s.z,l=o*o+c*c;if(l>=4*Ve*Ve)continue;const f=Math.sqrt(l)||1e-8,h=o/f,u=c/f,d=Ve-f/2;s.x-=d*h,s.z-=d*u,a.x+=d*h,a.z+=d*u;const m=.975*((s.vx-a.vx)*h+(s.vz-a.vz)*u);m<=0||(!n&&!i.first&&(i.first=a.value),s.vx-=m*h,s.vz-=m*u,a.vx+=m*h,a.vz+=m*u)}}e.some(n=>n.vx||n.vz)||N_(i)}const ss=[["Singha","LAGER","#fff0c2","#8c5418",10375966,15967783,0],["Chang","LAGER","#115741","#f9e6a7",1800251,16756261,0],["Leo","BEER","#a42018","#ffe6b0",9258007,14783e3,0],["Heineken","LAGER","#107248","#fff5da",2467144,15381295,0],["Guinness","STOUT","#161519","#ebc577",5253654,3347721,0],["Jameson","WHISKEY","#f6e4b8","#7a2f24",2253638,13071388,1],["Bacardi","RUM","#f6ede1","#92252b",15203327,14874623,1],["Absolut","VODKA","#e7f4fa","#164395",11197934,14874879,2],["Gordon’s","GIN","#19462d","#ffd986",3507784,13102010,2],["Patrón","TEQUILA","#ebddbf","#372414",14873070,16509127,2],["Chivas","SCOTCH","#481626","#fbd285",14861208,12870153,2],["Merlot","RED WINE","#412437","#fce7bf",3492644,7343664,1],["Draught","PINT","#ffeac4","#643921",15990783,16029966,3],["Whisky","ON ICE","#ffeac4","#643921",15990783,13000722,4],["Water","SPARKLING","#c6efff","#074364",13168127,12840191,1]],tl=He(2048,1024,i=>{ss.forEach(([t,e,n,s],r)=>{i.save(),i.translate(r%4*512,Math.floor(r/4)*256),i.fillStyle=n,i.fillRect(0,0,512,256),i.textAlign="center",i.strokeStyle=i.fillStyle=s,i.lineWidth=5,i.strokeRect(10,10,492,236),i.lineWidth=1,i.strokeRect(19,19,474,218),i.font="bold 29px Georgia",i.fillText("◆",256,60),i.font="bold 78px Georgia",i.fillText(t,256,142,405),i.font="bold 24px system-ui",i.fillText(e.split("").join(" "),256,191,420),i.font="16px system-ui",i.fillText("•   PATTAYA   /   06   •",256,224),i.restore()})});tl.anisotropy=4;const er=new Al(Array.from({length:6},(i,t)=>He(128,128,e=>{e.fillStyle=t===2?"#c4a787":"#16132b",e.fillRect(0,0,128,128);for(const[n,s,r]of[[9,4,"#61eaff"],[32,12,"#fff4e1"],[48,2,"#ffffff"],[98,7,"#fc5898"]])e.fillStyle=r,e.fillRect(n,9,s,94);e.fillStyle="#fff4d2",e.fillRect(0,12,128,6)}).image));er.colorSpace=we;er.needsUpdate=!0;const zf=[[[0,.002],[.029,.002],[.034,.009],[.034,.145],[.032,.157],[.021,.18],[.013,.205],[.012,.246],[.015,.249],[.015,.256],[.01,.256],[.01,.239]],[[0,.002],[.036,.002],[.042,.014],[.042,.185],[.04,.2],[.016,.225],[.014,.287],[.017,.289],[.017,.299],[.011,.299],[.011,.28]],[[0,.002],[.041,.002],[.049,.015],[.049,.147],[.045,.167],[.027,.187],[.017,.192],[.016,.239],[.02,.24],[.02,.252],[.012,.252],[.012,.231]],[[0,0],[.032,0],[.034,.01],[.046,.165],[.043,.165],[.031,.012],[0,.012]],[[0,0],[.041,0],[.043,.009],[.045,.102],[.042,.102],[.04,.016],[0,.016]]],Bf=[.256,.299,.252,.165,.102],kf=[.034,.042,.049,.046,.045],nr=(i,t=36)=>new Rl(i.map(([e,n])=>new ut(e,n)),t),O_=zf.map(i=>nr(i)),Vf=new Ge({map:tl,emissiveMap:tl,emissive:6710886,shininess:22}),z_=ss.map((i,t)=>{const e=kf[i[6]]+7e-4,n=new Fi(e,e,.087,24,1,!0,-1.29,2.58),s=n.attributes.uv;for(let r=0;r<s.count;r++)s.setXY(r,(t%4+.007+s.getX(r)*.986)/4,(3-Math.floor(t/4)+.007+s.getY(r)*.986)/4);return n}),uo=(i,t)=>new Ge({color:i,transparent:!0,opacity:t,envMap:er,combine:eo,reflectivity:.76,shininess:115,specular:16777215,depthWrite:!1}),B_=uo(15335423,.64),Su=new Ge({color:16773067}),Hf=uo(16777215,.61),Gf=new Pn(1,.038,6,36),k_=new Ge({color:3612970,specular:8938571}),Ka=ss.map((i,t)=>{const e=i[6],n=kf[e],s=Bf[e],r=e>=3,a=new We,o=Yt(a,O_[e],uo(i[4],r?.19:.42),0,0,0);o.renderOrder=4;const c=Yt(a,Gf,Hf,0,s,0);c.rotation.x=Math.PI/2,c.scale.setScalar(r?n-.001:e===0?.013:.016),c.renderOrder=5;const l=new We;a.add(l),l.position.y=r?.014:.009;const f=[.166,.199,.164,.136,.052][e],h=Yt(l,new Fi(n-.005,e===3?.031:n-.005,f,32),new Ge({color:i[5],emissive:i[5],emissiveIntensity:.16,shininess:70,transparent:!0,opacity:t===14?.36:.89}),0,f/2,0);if(h.renderOrder=2,!r)Yt(a,z_[t],Vf,0,.084,0),Yt(a,Vn,new Ge({color:i[3],shininess:75}),0,s-.034,0).scale.set(e===0?.027:.034,.012,e===0?.027:.034);else if(e===3){Yt(l,Vn,Su,0,f+.005,0).scale.set(.083,.012,.083);for(let u=0;u<12;u++){const d=u*2.4,m=Yt(l,If,Su,.035*Math.sin(d),.05+u*.007,.035*Math.cos(d));m.scale.setScalar(.05+u%3*.024),m.renderOrder=3}}else for(let u=0;u<3;u++){const d=Yt(l,ho,B_,.018*Math.cos(u*2.1),.054+u*.004,.018*Math.sin(u*2.1));d.scale.setScalar(.028),d.rotation.set(.3*u,.5*u,.18),d.renderOrder=3}return{group:a,liquid:a.children.indexOf(l)}}),V_=nr(zf[0],12),H_=new Ge({envMap:er,combine:eo,reflectivity:.35,shininess:85});function G_(i,t){const e=new We;i.front.add(e);const n=new ka(V_,H_,44),s=new ka(Vn,ri,44),r=[],a=[],o=[];e.add(n,s);for(let f=0;f<(i.club?0:2);f++){q(i.underground?-1.23:0,1.42+f*.48,-8.76,i.underground?5.04:7.5,.048,.44,16759671,!0);for(let h=0;h<22;h++){const u=f*22+h,d=(t+h+f*5)%12,m=ss[d],v=-3.34+h*(i.underground?.21:.31),g=1.444+f*.48,p=1.15+d%4*.11,S=.047*p;Ye.position.set(v,g,-8.74),Ye.scale.set(p*1.5,p,p*1.5),Ye.updateMatrix(),n.setMatrixAt(u,Ye.matrix),n.setColorAt(u,new Rt(m[4])),Ye.position.y+=.256*p,Ye.scale.set(.052,.021,.052),Ye.updateMatrix(),s.setMatrixAt(u,Ye.matrix),s.setColorAt(u,new Rt(m[3]));const A=r.length/3;for(let x=0;x<=6;x++){const b=(x-3)*.38;for(const T of[0,1])r.push(v+(S+.005)*Math.sin(b),g+p*(.034+.093*T),-8.74+(S+.005)*Math.cos(b)),a.push((d%4+.01+.98*x/6)/4,(3-Math.floor(d/4)+.01+.98*T)/4);const w=A+2*x;x<6&&o.push(w,w+2,w+1,w+1,w+2,w+3)}}}const c=new Le;c.setAttribute("position",new re(r,3)),c.setAttribute("uv",new re(a,2)),c.setIndex(o),c.computeVertexNormals(),i.club?e.clear():e.add(new de(c,Vf)),i.stock=e,i.servings=[];function l(f,h,u,d){const m=Ka[f].group.clone();m.position.set(h,u+.007,-d),i.front.add(m);const v=Yt(i.front,Vn,k_,h,u+.003,-d);v.scale.set(.132,.006,.132),v.visible=m.visible=!1,i.servings.push({id:f,item:m,base:v,x:i.side*(5+d),z:i.z+i.side*h,remaining:3})}for(const f of[-1,1]){const h=i.club?4.35:3.33,u=(i.club?.44:.19)+.8375;l(12,f*2.05,u,h-.36),l((t+(f+1)*3)%12,f*1.82,u,h),l(13,f*2.05,u,h+.36)}if(!i.club)for(let f=0;f<ss.length;f++)l(f,i.underground?-3.4+f*.32:(f-7)*.43,1.43,6.78);if(i.casino)for(let f=0;f<32;f++){const{x:h,d:u}=Dr(f*Math.PI/16,3.79);l(f%14,h,Me+1.174,u)}if(i.velvet)for(const[f,h]of Gl)l(12,f,Me+1.12,h);if(i.velvet)for(let f=0;f<10;f++)l(f,-2.72,Me+1.17,18.77+f*.47);if(t===3)for(let f=0;f<12;f++)l(f,-2.92,Me+1.18,18.98+f*.345)}const el=[],Ua=new oo(16753748,0,.82,2);_e.add(Ua);const Wf=uo(16768939,.19);Wf.reflectivity=.44;const W_=nr([[.048,.009],[.053,.016],[.054,.028],[.057,.154],[.056,.157],[.053,.157],[.052,.154],[.049,.026],[.046,.014]]),q_=nr([[0,0],[.059,0],[.062,.004],[.062,.009],[.056,.012],[.055,.019],[.052,.019],[.05,.011],[0,.011]]),Ya=new Ge({color:11495205,specular:16768672,shininess:72,envMap:er,reflectivity:.32,combine:eo}),X_=nr([[0,0],[.038,0],[.039,.003],[.039,.075],[.037,.078],[.028,.077],[.016,.073],[0,.072]]),j_=new Ge({color:16768941,emissive:9061654,shininess:17}),K_=new ye({color:2627591}),bu=nr([[0,0],[.006,.002],[.009,.009],[.008,.016],[.004,.026],[0,.043]],16),Y_=new ye({color:16750635,toneMapped:!1,transparent:!0,opacity:.8,depthWrite:!1}),J_=new ye({color:16774588,toneMapped:!1}),qf=He(128,128,i=>{const t=i.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,203,115,.85)"),t.addColorStop(.28,"rgba(255,135,39,.32)"),t.addColorStop(1,"rgba(255,92,8,0)"),i.fillStyle=t,i.fillRect(0,0,128,128)}),Z_=new ye({map:qf,transparent:!0,blending:ns,opacity:.48,depthWrite:!1}),Q_=new nf({map:qf,transparent:!0,blending:ns,opacity:.54,depthWrite:!1});function $_(i,t,e,n){const s=new We;s.position.set(t,e,-n),i.front.add(s),Yt(s,q_,Ya,0,0,0),Yt(s,X_,j_,0,.011,0),Yt(s,Vn,K_,0,.09,0).scale.set(.003,.015,.003),Yt(s,W_,Wf,0,0,0).renderOrder=4;const r=Yt(s,Gf,Hf,0,.156,0);r.scale.setScalar(.055),r.rotation.x=Math.PI/2,r.renderOrder=5;const a=Yt(s,bu,Y_,0,.094,0);a.renderOrder=2,Yt(a,bu,J_,0,.001,0).scale.set(.58,.67,.58);const o=new g0(Q_);o.position.y=.11,o.renderOrder=3,s.add(o);const c=Yt(s,Ff,Z_,0,.001,0);c.rotation.x=-Math.PI/2,el.push({holder:s,flame:a,halo:o,spill:c,x:i.side*(5+n),z:i.z+i.side*t,phase:el.length*2.31})}function ty(i,t){let e=2.7;Ua.intensity=0;for(const n of el){const s=Math.hypot(n.x-i.x,n.z-i.z);if(n.holder.visible=s<12,!n.holder.visible)continue;const r=t+n.phase,a=1+.071*Math.sin(r*12.7)+.046*Math.sin(r*19.1)+.038*Math.sin(r*5.3);n.flame.scale.y=a,n.flame.rotation.z=.12*Math.sin(r*4.2)+.055*Math.sin(r*16),n.halo.scale.setScalar(.18*a),n.spill.scale.setScalar(.34*a),s<e&&(e=s,Ua.position.set(n.x,n.holder.position.y+.117,n.z),Ua.intensity=.042*a*(1-Xt.smoothstep(s,1.35,2.7)))}}const Xf=He(128,128,i=>{for(const[t,e]of[[63,"#857886"],[58,"#0d0c10"],[49,"#292838"],[26,"#151421"],[18,"#403549"]])i.fillStyle=e,i.beginPath(),i.arc(64,64,t,0,Math.PI*2),i.fill()});for(let i=0;i<20;i++){const t=i%2?1:-1,e=4-8*Math.floor(i/2);be=new ue,be.position.set(t*5,0,e),be.rotation.y=-t*Math.PI/2,be.updateMatrix(),_e.add(be);const n=i<2?i+2:i===2?0:i===3?1:i,s=n===0?"#ffb933":n===2?"#ff162b":Fs[n%6],r=8+i*7%5;q(0,r/2+(i===3||i===5||i===7?3.23:1),-10.6,8,r,3.2,3482424),q(0,0,-2,8,.38,4.8,5523803),q(0,.09,.54,8,.18,.3,7365752),q(0,.191,.406,8,.035,.04,s,!0);const a=n===1?2.05:.24+n%4*.28;q(0,3.3,(a-4)/2,8,.26,4+a,4800599),q(0,3.3,a+.01,8,.08,.06,s,!0),q(0,(r+3.43)/2,-2,7.98,r-3.43,4,[6509427,6640742,4670812][i%3]);for(let h=-3;h<4;h+=2)q(h,7.32,.02,1.53,1.66,.09,2169137),q(h,7.32,.08,1.34,1.49,.04,(i+h)%4?2371654:16758884,!0),q(h,7.32,.12,.055,1.5,.06,1512225),q(h,6.45,.18,1.75,.1,.48,8680836);for(const h of[-3.84,3.84])q(h,1.7,.01,.24,3.3,.32,5325659);if(q(0,r,.1,8,.24,.44,9734032),q(0,6.34,.12,8,.14,.42,2367541),i%3!==0){q(0,6.43,.51,7.62,.16,1.04,8550787),q(0,7.33,1,7.65,.058,.06,11645102);for(let h=0;h<33;h++)q(-3.78+h*.236,6.9,1,.033,.86,.038,5261656)}if(r>9)for(let h=-3;h<=3;h+=2){q(h,9,.07,1.45,1.16,.16,2367280);for(let u=0;u<6;u++)q(h,8.54+u*.176,.17,1.44,.047,.1,7431026)}const o=Qi(Ca[n],s,n);T_(i,n,s,o,t,e),G_(Pe[i],i);const c=u_(n===1?"WB":Ca[n],n===0?"#00fdff":s);if(n===0){Qt(0,4.88,.07,7.96,2.93,d_);for(let h=0;h<15;h++){const u=3.52+h*.19;for(let d=-3;d<=3;d++){const m=.15+.15*Xs();q(1.12*d,u,m,1.1,.06,m,9920546),q(1.12*d,u+.027,m*1.5+.01,1.1,.024,.025,h%3?16768869:16775646,!0)}}for(const h of[-2,2])Qt(h,4.95,.51,2.54,2.54,c).material.alphaTest=.3}else if(n===2){q(0,4.9,.14,7.98,2.94,.24,3421514);for(let h=0;h<5;h++)for(const u of[-1,1]){const d=new de(zl,new ye({color:h%2?16736586:16716083}));d.layers.enable(1),d.material.color.multiplyScalar(3.1),d.position.set(-2.8+h*.54,4.89+u*.48,.36),d.rotation.z=-u*.8,d.scale.set(1.38,.15,.16),be.add(d)}Qt(1.65,4.87,.29,4.35,1.93,o)}else{const h=n%3*.24;if(Qt(0,4.63+h,.15,n%2?7.8:5.8,n%2?2.28:1.83,o),n%2===0)for(let u=0;u<9;u++)q(-3.87+u*.96,4.93,.064,.08,2.85,.12,s,!0)}if(n%3===1){const h=Qt(0,3.155,a-1.93,7.9,3.8,f_,Math.PI/2);h.material.color.multiplyScalar(1.55),h.layers.enable(1);for(let u=-3;u<4;u+=2)for(let d=0;d<2;d++){const m=a-.95-d*1.88;for(let v=0;v<8;v++)for(const g of[-1,1])q(u-.7+v*.2,3.13,m+g*.8,.201,.028,.035,Fs[(v+d+3)%6],!0),q(u+g*.8,3.13,m-.7+v*.2,.035,.028,.2,Fs[(v+u+5)%6],!0)}}const l=t*(2.7-.4*(n%4)),f=Qt(l,4.55+n%3*.43,1.39,n%2?1.96:2.48,n%2?1.96:1.16,n%2?c:o);if(f.material.alphaTest=.35,f.rotation.y=t*Math.PI/2,q(l,5.64+n%3*.43,1.29,.08,.09,2.58,1052184),q(l,5.22+n%3*.43,1.39,.07,.85,.07,1052696),Ls(0,.014,1.48,11,8,n===0?"#ff1625":s,!0),n%3===0||n===2){for(let u=0;u<3;u++)q(0,.22+u*.09,-.15-u*.32,7.64,.08,.35,5326422),q(0,.244+u*.09,.032-u*.32,7.61,.028,.018,u===1?16768648:16716860,!0);const h=He(768,432,u=>{const d=u.createLinearGradient(0,0,768,432);d.addColorStop(0,"#514266"),d.addColorStop(.55,"#241e38"),d.addColorStop(1,"#513043"),u.fillStyle=d,u.fillRect(0,0,768,432),u.strokeStyle=s;for(let m=0;m<11;m++)u.lineWidth=3+m*.34,u.globalAlpha=.18+m*.065,u.beginPath(),u.moveTo(0,12+m*8),u.lineTo(768,12+m*4),u.stroke(),u.beginPath(),u.moveTo(0,420-m*4),u.lineTo(768,420-m*8),u.stroke();u.globalAlpha=1,u.fillStyle="#ede8ff",u.textAlign="center",u.font="italic 900 142px sans-serif",u.fillText(Ca[n],384,245,658),u.fillStyle=s,u.font="bold 28px sans-serif",u.fillText("P A T T A Y A    /    N I G H T S",384,316)});h.anisotropy=4;for(const u of[-1,1]){q(u*2.64,1.75,-1.16,2.41,2.96,.24,6639979);for(const d of[-.68,.68])q(u*2.64+d,3.15,-.51,.24,.032,.18,16770236,!0),Ls(u*2.64+d,2.99,-1.01,1.57,1.46,"#ffbc83");for(let d=-5;d<=5;d++)q(u*2.64+d*.2,.84,-1.019,.048,.72,.04,11239522);Qt(u*2.64,1.94,-1.02,2.38,1.35,h);for(let d=0;d<4;d++)q(u*(1.5+d*.74),.91,.1,.045,1.13,.045,12360550);q(u*2.62,1.36,.1,2.34,.05,.05,16764531,!0),q(u*1.31,1.75,-1,.068,2.63,.08,s,!0)}Ls(0,.024,.88,8,2.7,"#ff0022",!0),nl(Pe[i].instances);continue}for(let h of[-2.55,2.55])q(h,2.48,-7.9,1.68,.99,.14,1052440),Qt(h,2.48,-7.81,1.56,.87,p_);for(let h of[-2,2])q(h,2.95,-.26,.025,.54,.025,2299938),q(h,2.67,-.26,.34,.12,.34,16771771,!0),Ls(h,2.66,-.21,1.54,1.34,"#ffaf55");if(n%3!==0){for(let h=-3.6;h<=3.61;h+=.9)Math.abs(h)>1.2&&q(h,.82,.18,.046,1.26,.046,1841704);for(let h of[.6,1.4])for(const u of[-1,1])q(u*2.48,h,.18,2.3,.053,.06,11183278)}nl(Pe[i].instances)}function nl(i){for(const[t,e]of Ci){const n=new ka(zl,t?new ye:new lf({emissive:1117720}),e.length);e.forEach(([s,r],a)=>{n.setMatrixAt(a,s),n.setColorAt(a,new Rt(r))}),t?(n.material.color.multiplyScalar(1.92),n.layers.enable(1)):(n.castShadow=!0,n.receiveShadow=!0),i.add(n)}Ci.clear()}for(let i=0;i<12;i++){const t=5-i*7,e=new ro([new C(-5,8,t),new C(0,6.4,t+.6),new C(5,8,t+1)]);_e.add(new de(new Vr(e,24,.027,5),new ye({color:1248800})))}for(const i of[10,-74])be=new ue,_e.add(be),be.position.z=i,be.rotation.y=i>0?Math.PI:0,Qt(0,4,0,15,9,Qi("PATTAYA","#f369aa"));const jf=document.querySelector("#pad"),ql=document.querySelector("i"),$i=new ut,ai=new Set;let Nr=-1,Fr=-1,il=0,sl=0;const Dt=new C,rl=document.querySelector("#viewMode"),Au=document.querySelector("#jump"),ts=document.querySelector("#sprint");let Te,Nn=!1,Be=0,On=0,yr=3.05,Xl=-1;const wr=document.querySelector("#seat"),ey=document.querySelector("#actions");let he=null;const Eu=new C,wu=new an;function Kf(){if(Be||On)return null;let i=null,t=1/0;for(const e of Xa){const n=e.x-Dt.x,s=e.z-Dt.z,r=n*n+s*s;r>e.range*e.range||r>=t||e.sofa&&s*Math.cos(e.yaw)>0||!e.sofa&&n*Math.sin(e.yaw)<0||(t=r,i=e)}return i}const Wr=new ef;Wr.background=new Rt(464152);const An=new Ll(-1,1,1,-1,.01,5);An.position.y=2;An.up.set(0,0,-1);An.lookAt(0,0,0);const Yf=new oo(16774109,5.2,5);Yf.position.set(-.28,1.45,-.24);const Jf=new uf(14282495,1.1);Jf.position.set(1,2,.45);Wr.add(Yf,Jf,new hf(16775922,11714244,1.34));const oi=new We;Wr.add(oi);const ny=new Ge({color:15121272}),al=Yt(oi,new Fi(.006,.014,.97,16),ny,-.53,.052,0);al.rotation.z=-Math.PI/2;const Zf=Yt(oi,Vn,new ye({color:7458798}),-.039,.052,0);Zf.scale.set(.012,.013,.012);const Qf=$c(oi,[new C(0,.043,0),new C(1,.043,0)],new G0({color:16775646,dashSize:.024,gapSize:.015}));Qf.computeLineDistances();const $f=Yt(oi,new Pn(Ve,.0017,6,32),Nf,0,.043,0);$f.rotation.x=Math.PI/2;const td=document.querySelector("#snooker"),jl=document.querySelector("#playCue"),fo=document.querySelector("#power"),ed=document.querySelector("#strike"),iy=document.querySelector("#score"),sy=document.querySelector("#notice");let De=null,zn=0,Ks=-1;function nd(){const i=ci(Dt.x,Dt.z);if(!i?.table||Zt||he||Be||On)return null;const t=Math.max(0,Math.abs(Math.abs(Dt.x)-9.75)-1.18),e=Math.max(0,Math.abs(Dt.z-i.z)-.67);return Math.hypot(t,e)<.87?i.table:null}function id(){if(!kn||De)return;const i=nd();i&&(Yn(),document.pointerLockElement===Rn&&document.exitPointerLock(),De=i,i.saved=i.root.position.clone(),Wr.add(i.root),i.root.position.set(0,0,0),i.root.rotation.y=0,zn=-.03,fo.value="65",document.body.classList.add("atTable"),td.hidden=!1,Js.style.display="none",po())}function sd(){if(!De)return;const i=De;i.venue.front.add(i.root),i.root.position.copy(i.saved),i.root.rotation.y=Math.PI/2,De=null,Ks=-1,Yn(),document.body.classList.remove("atTable"),td.hidden=!0,Js.style.display=""}function po(){const i=De;iy.textContent="Score "+i.score+"   ·   Shots "+i.shots+"   ·   "+(i.target===8?"Finished":"On "+(i.target?R_[i.target]:"any colour")),sy.textContent=i.rolling?"Balls in motion":i.message,ed.disabled=i.rolling||i.target===8}function rd(){const i=De;if(!i||i.rolling||i.target===8)return;const t=.16+Number(fo.value)*.037;Object.assign(i,{first:0,pots:[],rolling:!0,remainder:0}),i.shots++,i.balls[0].vx=Math.cos(zn)*t,i.balls[0].vz=Math.sin(zn)*t,po()}function ry(){const i=De;if(i){for(const t of i.balls)Object.assign(t,{x:t.hx,z:t.hz,vx:0,vz:0,out:!1});Object.assign(i,{target:1,score:0,shots:0,rolling:!1,message:"Drag to aim"}),zn=-.03,Of(i),po()}}document.querySelector("#ccw").onclick=()=>{zn-=.004};document.querySelector("#cw").onclick=()=>{zn+=.004};Ue&&(jl.textContent="Play snooker");jl.onclick=id;ed.onclick=rd;document.querySelector("#rack").onclick=ry;document.querySelector("#leaveCue").onclick=sd;function ad(i){if(!De||De.rolling)return;const t=Je?i.clientY:i.clientX,e=Je?innerWidth-i.clientX:i.clientY,n=Je?innerHeight:innerWidth,s=Je?innerWidth:innerHeight,r=De.balls[0],a=(2*t/n-1)*An.right-r.x,o=(2*e/s-1)*An.top-r.z;Math.hypot(a,o)>.012&&(zn=Math.atan2(o,a))}function ay(i){const t=De,e=Je?innerHeight:innerWidth,n=Je?innerWidth:innerHeight,s=Math.max(2.48*n/e,1.35*n/Math.max(100,n-112));if(An.top=s/2,An.bottom=-s/2,An.right=s*e/n/2,An.left=-An.right,An.updateProjectionMatrix(),t.rolling){for(t.remainder+=i;t.rolling&&t.remainder>=1/300;)F_(t,1/300),t.remainder-=1/300;Of(t),t.rolling||po()}if(oi.visible=!t.rolling&&t.target!==8,oi.visible){al.position.x=-.533-Number(fo.value)*.0012,Zf.position.x=al.position.x+.49;const r=t.balls[0],a=Math.cos(zn),o=Math.sin(zn);oi.position.set(r.x,0,r.z),oi.rotation.y=-zn;let c=Math.min((js-Ve-Math.sign(a)*r.x)/Math.abs(a),(hi-Ve-Math.sign(o)*r.z)/Math.abs(o));for(const l of t.balls){if(l===r||l.out)continue;const f=l.x-r.x,h=l.z-r.z,u=f*a+h*o,d=f*o-h*a;u>0&&Math.abs(d)<2*Ve&&(c=Math.min(c,u-Math.sqrt(4*Ve*Ve-d*d)))}Qf.scale.x=$f.position.x=Math.max(.001,c)}Xe.render(Wr,An)}const oy=document.querySelector("#drinks"),La=document.querySelector("#grab"),od=document.querySelector("#cycleDrink"),ol=document.querySelector("#putBack"),ke=new We;_e.add(ke);let Zt=null,En=[],es=null,sn=0,ba=null;function Or(){const i=ci(Dt.x,Dt.z);if(ba!==i){if(ba)for(const s of ba.servings)s.item.visible=s===Zt,s.base.visible=!1;ba=i}if(En=[],i)for(const s of i.servings){const r=Math.hypot(Dt.x-s.x,Dt.z-s.z);s.base.visible=r<7,s.item.visible=s===Zt||r<7,r<1.56&&!Be&&!On&&(s.dist=r,En.push(s))}En.sort((s,r)=>s.dist-r.dist),En.includes(es)||(es=null);const t=Zt||es||En[0];if(oy.hidden=!t,!t)return;const e=ss[t.id][0],n=(Zt?sn?"Drinking…":Zt.remaining?"Drink · "+e+"  "+Zt.remaining+"/3":"Empty · "+e:"Pick up · "+e)+(Ue?"":" [G]");La.textContent!==n&&(La.textContent=n),La.disabled=!!Zt&&(!Zt.remaining||!!sn),od.hidden=!!Zt||En.length<2,ol.hidden=!Zt,ol.disabled=!!sn}function cd(){if(!(!kn||De||sn)){if(Zt)Zt.remaining&&(sn=1.48);else{if(Or(),Zt=es||En[0],!Zt)return;Zt.item.visible=!1,ke.add(Zt.item),Zt.item.visible=!0,Zt.item.position.set(0,0,0),es=null,ud(0)}Or(),Zt&&(Zt.item.visible=!0)}}function ld(){if(!Zt||sn||De)return;const i=Zt;i.base.parent.add(i.item),i.item.position.copy(i.base.position),i.item.position.y+=.004,i.item.rotation.set(0,0,0),i.remaining=3,i.item.children[Ka[i.id].liquid].scale.y=1,i.item.children[Ka[i.id].liquid].visible=!0;const{arm:t,elbow:e}=Te.limbs[0];t.rotation.set(0,0,1.37),e.rotation.set(0,0,.112),i.item.visible=i.base.visible,Zt=null,ke.visible=!1,Or()}function hd(){!Zt&&En.length>1&&(es=En[(En.indexOf(es||En[0])+1)%En.length],Or())}La.onclick=cd;od.onclick=hd;ol.onclick=ld;function ud(i){if(!Zt)return;const t=ss[Zt.id][6],e=Bf[t],n=sn;sn=Math.max(0,sn-i),n>.58&&sn<=.58&&Zt.remaining--;const s=Xt.smoothstep,r=s(1.48-sn,0,.55)*s(sn,0,.5),a=Zt.item.children[Ka[Zt.id].liquid];a.scale.y=Xt.damp(a.scale.y,Zt.remaining/3,12,i),a.visible=a.scale.y>.018,ke.visible=!0,Zt.item.visible=!0;const{resident:o,limbs:c}=Te,l=-r*(t>=3?1.08:1.4),f=e*.38;if(Nn||!o.visible){ke.position.set(.176-.15*r,-.236+(.17-e*Math.cos(l*.82))*r-.04*Math.sin(r*Math.PI),-.39+(.267-e*Math.sin(-l*.82))*r),ke.position.applyQuaternion(Nt.quaternion).add(Nt.position),ke.quaternion.copy(Nt.quaternion),ke.rotateX(-l*.82),ke.rotateY(-.25*(1-r));return}const{arm:h,elbow:u}=c[0],d=h.parent,m=new C(-.26,he?1.27:1.136,.315),v=new C(-.01,1.558,.114);m.lerp(v.add(new C(0,-e*Math.cos(l),-e*Math.sin(l))),r);const p=m.clone().add(new C(-.024,f*Math.cos(l),f*Math.sin(l))).sub(h.position),S=p.length(),A=u.position.length(),x=.338;p.normalize();const b=(A*A+S*S-x*x)/(2*S),w=new C(-.65,-1,0);w.addScaledVector(p,-p.dot(w)).normalize();const T=w.multiplyScalar(Math.sqrt(Math.max(0,A*A-b*b))).addScaledVector(p,b);h.quaternion.setFromUnitVectors(u.position.clone().normalize(),T.clone().normalize());const R=p.multiplyScalar(S).sub(T).normalize().applyQuaternion(h.quaternion.clone().invert());u.quaternion.setFromUnitVectors(new C(-1,0,0),R),ke.position.copy(m).add(d.position).multiply(o.scale).applyQuaternion(o.quaternion).add(o.position),ke.quaternion.copy(o.quaternion),ke.rotateX(l),ke.rotateY(.36)}function fd(){Or(),jl.hidden=!nd();const i=he||Kf();if(wr.hidden=!i,!i)return;const t=(he?"Stand up":i.sofa?"Sit on sofa":"Sit on chair")+(Ue?"":"  [E]");wr.textContent!==t&&(wr.textContent=t)}function dd(){if(kn){if(he)he=null,Dt.copy(Eu),Nt.rotation.copy(wu),Te.resident.rotation.y=Nt.rotation.y+Math.PI;else{const i=Kf();if(!i)return;Eu.copy(Dt),wu.copy(Nt.rotation),he=i,yr=3.05,Dt.set(i.x,i.top+1.6-.88,i.z),Te.resident.rotation.y=i.yaw,Nt.rotation.set(Nn?-.08:-.22,i.yaw+(Nn?Math.PI:i.sofa?-.72:i.angle),0,"YXZ")}ey.style.display=he?"none":"",Yn(),fd(),mo(0,0,0)}}wr.onclick=()=>{wr.blur(),dd()};function pd(){dn&&go(),kn&&(Nn=!Nn,he&&(Nt.rotation.y=he.yaw+(Nn?Math.PI:he.sofa?-.72:he.angle)),rl.textContent=Nn?"Third person":"First person",Nt.rotation.x=Xt.clamp(Nt.rotation.x,-1.1,Nn?1.3:.34),mo(0,0,0))}function md(){kn&&!he&&Be===0&&On===0&&(On=4.85)}rl.onclick=()=>{rl.blur(),pd()};Au.onclick=()=>{Au.blur(),md()};ts.onpointerdown=i=>{kn&&(ts.setPointerCapture(i.pointerId),Xl=i.pointerId,ts.classList.add("active"))};function gd(){Xl=-1,ts.classList.remove("active")}ts.onlostpointercapture=ts.onpointercancel=ts.onpointerup=gd;const xr=new C,Rs=new C;function mo(i,t,e){rs&&wd(rs);const{resident:n,walkPose:s,idleNPC:r,footShadow:a}=Te,o=Math.hypot(t,e),c=o/Math.max(.001,i);if(o>1e-5){const f=Math.atan2(t,e)-n.rotation.y;n.rotation.y+=Math.atan2(Math.sin(f),Math.cos(f))*(1-Math.exp(-18*i))}if((On||Be)&&(Be+=i*(On-7.5*i),On-=15*i,Be<=0&&(On=Be=0)),n.position.set(Dt.x,Dt.y-1.6+Be,Dt.z),a.position.y=.009-Be/n.scale.y,a.material.opacity=.81-.39*Be,a.visible=!he,he?Te.sitPose():s(o,c,Be),r(Ee),Nn){n.visible=!1,Nt.position.copy(Dt),Nt.position.y+=Be;return}Rs.copy(Dt),Rs.y+=Be*.68-.42,xr.set(0,0,1).applyQuaternion(Nt.quaternion);let l=3.05;for(let f=.12;f<=3.12;f+=.1){const h=Rs.x+xr.x*f,u=Rs.y+xr.y*f,d=Rs.z+xr.z*f;if(he&&he.top<0){if(Math.abs(d-ci(he.x,he.z).z)>3.45||h<22||h>32.4||u>Me+3.8){l=Math.max(0,f-.12);break}continue}if(he){if(Math.abs(h)>13.6||Math.abs(d-ci(he.x,he.z).z)>3.55||u<.65||u>3.05){l=Math.max(0,f-.12);break}continue}if(h>13.55&&ci(h,d)?.underground){const m=h-5,v=m<17?ja(m)+2.77:Me+3.87;if(!ul(h,d)||u<(ci(h,d)?.casino&&m>=17?Me:ja(m))+.16||u>v){l=Math.max(0,f-.17);break}continue}if(d>9.8||d<-73.8||u<Dt.y-1.28||Math.abs(h)>4.55&&(u>3.02||!ul(h,d))){l=Math.max(0,f-.16);break}}yr=Math.min(l,Xt.damp(yr,l,9,i)),n.visible=yr>.76,Nt.position.copy(Rs).addScaledVector(xr,yr)}Nt.rotation.order="YXZ";function Yn(){gd(),ai.clear(),Fr=Nr=-1,$i.set(0,0),ql.style.transform=""}function vd(){Yn(),Dt.set(.25,1.61,6.78),Nt.position.copy(Dt),Nt.rotation.set(-.16,.064,0,"YXZ"),Be=On=0,Te&&(Te.resident.rotation.y=Math.PI+.064,mo(0,0,0))}vd();const Rn=Xe.domElement,cy=document.querySelector("footer");let Ja=!Rn.requestPointerLock;function Kl(){const i=document.pointerLockElement===Rn?"Mouse to look　 /　 Esc to release":Ja?"Drag to look":"Click to enable mouse look";cy.textContent="WASD to walk　 /　 "+i+"　 /　 Shift to run　 /　 Space to jump　 /　 V for view"}function xd(i,t,e){dn||(Nt.rotation.y-=i*e,Nt.rotation.x=Xt.clamp(Nt.rotation.x-t*e,-1.3,Nn?1.3:.34))}function cl(){Ja=!0,Kl()}document.addEventListener("pointerlockchange",()=>{Yn(),Kl()});document.addEventListener("pointerlockerror",cl);document.addEventListener("mousemove",i=>{document.pointerLockElement===Rn&&xd(i.movementX,i.movementY,.0023)});Kl();Nl();window.onresize=Nl;if(Ue){let i=function(){document.fullscreenElement||document.webkitFullscreenElement?e():t?.unlock?.(),n()};const t=window.screen?.orientation;async function e(){try{await t?.lock?.("landscape")}catch{}}const n=()=>requestAnimationFrame(Nl);document.addEventListener("fullscreenchange",i),document.addEventListener("webkitfullscreenchange",i),t?.addEventListener?.("change",n),window.visualViewport?.addEventListener("resize",n),e()}window.onblur=()=>{Yn(),document.pointerLockElement===Rn&&document.exitPointerLock()};const Za=document.querySelector("#pitPlay"),Md=document.querySelector("#casinoUI"),Qa=document.querySelector("#pitResult"),ly=document.querySelector("#balance"),_d=document.querySelector("#betA"),ll=document.querySelector("#betB");let Ys=200,Ie=-1,zr=[],un=[],Cs=[],Os=0;const Tu=[["Red","Black"],["Deal"],["Spin"],["Player","Banker"],["Higher","Lower"],["Deal"],["Seven","Other"],["Spin"]],Ds=i=>i%13+1,ii=i=>"A23456789TJQK"[i%13]+"♠♥♦♣"[Math.floor(i/13)],bn=()=>zr.splice(Math.floor(Math.random()*zr.length),1)[0],qi=i=>Math.floor(Math.random()*i);function Ps(i){let t=i.reduce((e,n)=>e+Math.min(10,Ds(n)),0);return t<=11&&i.some(e=>Ds(e)===1)&&(t+=10),t}function Ia(i,t=""){_d.textContent=i,ll.hidden=!t,ll.textContent=t,ly.textContent=Ys+" chips  •  Free play"}function Yl(){if(Ys<10){Ia("Refill 200 free chips");return}Ie===4?(Os=bn(),Ia("Higher than "+ii(Os),"Lower than "+ii(Os))):Ia(Tu[Ie][0],Tu[Ie][1])}function yi(i,t){Ys+=t,Qa.textContent=i+"  ·  "+(t>0?"+"+t:t===0?"Push":t),un=[],Yl()}function yd(i){if(Ie<0)return;if(Ys<10){Ys=200,Qa.textContent="Free refill",Yl();return}const t=(e,n)=>yi(e,n?10:-10);if(un.length||(zr=Array.from({length:52},(e,n)=>n)),Ie===0){const e=qi(37),n=[1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36].includes(e);t(e+(e?n?" Red":" Black":" Green"),e!==0&&n!==i)}else if(Ie===1){if(un.length?i||un.push(bn()):(un=[bn(),bn()],Cs=[bn(),bn()]),!i&&Ps(un)<21){Qa.textContent=un.map(ii).join(" ")+" ("+Ps(un)+")  •  Dealer "+ii(Cs[0]),Ia("Hit","Stand");return}for(;Ps(Cs)<17&&Ps(un)<=21;)Cs.push(bn());const e=Ps(un),n=Ps(Cs);yi(un.map(ii).join(" ")+" ("+e+") vs "+Cs.map(ii).join(" ")+" ("+n+")",e>21?-10:n>21?10:10*Math.sign(e-n))}else if(Ie===2){const e=[qi(5),qi(5),qi(5)];yi(e.map(n=>"♦♣♥♠7"[n]).join("   "),[0,70,5,-10][new Set(e).size])}else if(Ie===3){const e=()=>{const r=Ds(bn());return r<10?r:0};let n=(e()+e())%10,s=(e()+e())%10;if(Math.max(n,s)<8){const r=n<=5?e():-1;r>=0&&(n=(n+r)%10),(r<0?s<=5:s<=2||s===3&&r!==8||s===4&&r>=2&&r<=7||s===5&&r>=4&&r<=7||s===6&&r>=6&&r<=7)&&(s=(s+e())%10)}yi("Player "+n+"  /  Banker "+s,10*Math.sign(n-s)*(i?-1:1))}else if(Ie===4){zr.splice(Os,1);const e=bn();yi(ii(Os)+" → "+ii(e),10*Math.sign(Ds(e)-Ds(Os))*(i?-1:1))}else if(Ie===5){const e=[bn(),bn(),bn()],n=e.map(Ds).sort((a,o)=>a-o),s=e.every(a=>Math.floor(a/13)===Math.floor(e[0]/13)),r=new Set(n).size===3&&(n[2]-n[0]===2||n.join()==="1,12,13");yi(e.map(ii).join("  "),r&&s?400:n[0]===n[2]?300:r?60:s?30:new Set(n).size===2?10:-10)}else if(Ie===6){const e=qi(6)+1,n=qi(6)+1;yi(e+" + "+n+" = "+(e+n),e+n===7?i?-10:50:i?2:-10)}else{const e=[0,5,0,10,0,15,0,50][qi(8)];yi("Wheel landed on "+e,e-10)}}function Jl(){if(!(Dt.x<22.2||he||Be))return Hl.find(i=>Math.hypot(Dt.x-5-i.d,Dt.z-Pe[7].z-i.x)<2.43)}function Sd(){const i=Jl();!i||Ie>=0||(Yn(),document.pointerLockElement===Rn&&document.exitPointerLock(),Ie=i.i,Md.hidden=!1,Za.hidden=!0,document.querySelector("#pitName").textContent=i.name,Qa.textContent=["Pick a colour • zero loses","Reach 21 without going over","Pair +5 • triple +70","Closest to nine wins","Ace low • ties push","Pair or better wins","Seven +50 • Other +2","Spin for up to 50 chips"][Ie],zr=Array.from({length:52},(t,e)=>e),Yl())}function bd(){un.length&&(Ys-=10),Ie=-1,un=[],Md.hidden=!0,Yn()}_d.onclick=()=>yd(!1);ll.onclick=()=>yd(!0);Za.onclick=Sd;document.querySelector("#pitExit").onclick=bd;window.onkeydown=i=>{if(Ie>=0){i.code==="Escape"&&bd();return}if(kn&&i.code==="KeyP"&&!i.repeat&&Jl()){Sd();return}if(!(!kn||i.altKey||i.ctrlKey||i.metaKey)){if(De){if(i.code==="Escape")sd();else{if(i.target===fo)return;i.code==="Space"&&i.target?.tagName!=="BUTTON"?(i.preventDefault(),i.repeat||rd()):(i.code==="ArrowLeft"||i.code==="ArrowRight")&&(zn+=i.code==="ArrowLeft"?-.004:.004)}return}if(i.code==="KeyG"||i.code==="KeyB"||i.code==="KeyR"){i.repeat||(i.code==="KeyG"?cd:i.code==="KeyB"?hd:ld)();return}if(i.code==="KeyC"&&!i.repeat){go();return}if(i.code==="KeyP"){i.repeat||id();return}if(i.code==="KeyE"){i.repeat||dd();return}if(i.code==="Space"){if(i.target?.tagName==="BUTTON"&&document.pointerLockElement!==Rn)return;i.preventDefault(),i.repeat||md()}else i.code==="KeyV"?i.repeat||pd():ai.add(i.code)}};window.onkeyup=i=>ai.delete(i.code);window.onpointerdown=i=>{if(!(Ie>=0)){if(De){i.target===Rn&&(Ks=i.pointerId,Rn.setPointerCapture(Ks),ad(i));return}if(kn&&!i.target.closest("button")){if(i.pointerType==="mouse"&&i.target===Rn&&!Ja){if(i.button!==0||document.pointerLockElement===Rn)return;try{Promise.resolve(Rn.requestPointerLock()).catch(cl)}catch{cl()}if(!Ja)return}jf.contains(i.target)?Fr=i.pointerId:(Nr=i.pointerId,il=i.clientX,sl=i.clientY),i.target.setPointerCapture(i.pointerId)}}};window.onpointermove=i=>{if(De){i.pointerId===Ks&&ad(i);return}if(i.pointerId===Nr){const t=i.clientX-il,e=i.clientY-sl;xd(Je?e:t,Je?-t:e,.005),il=i.clientX,sl=i.clientY}if(i.pointerId===Fr){const t=jf.getBoundingClientRect(),e=i.clientX-t.x-54,n=i.clientY-t.y-54;$i.set(Je?n:e,Je?-e:n).divideScalar(42).clampLength(0,1),ql.style.transform="translate("+$i.x*42+"px,"+$i.y*42+"px)"}};window.onpointercancel=window.onpointerup=i=>{i.pointerId===Ks&&(Ks=-1),i.pointerId===Nr&&(Nr=-1),i.pointerId===Fr&&(Fr=-1,$i.set(0,0),ql.style.transform="")};const Js=document.createElement("div");Js.style.cssText="position:fixed;left:5%;top:calc(6% + 51px);font:600 12px system-ui;color:white;text-shadow:0 1px 4px black;pointer-events:none";document.body.append(Js);function ci(i,t){if(i>=22.15&&t<-16.01&&t>-36)return Pe[7];if(Math.abs(i)<4.3)return null;const e=Math.floor((8-t)/8);return Pe[e*2+(i>0?1:0)]}async function Ru(i){const[t,e]=(await qa.get(bf(1,"base")[i])).trim().split("."),n=Uint8Array.from(atob(t),b=>b.charCodeAt(0)),s=new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip")),r=new Uint8Array(await new Response(s).arrayBuffer()),a=new DataView(r.buffer),o=a.getUint32(0,!0),c=a.getUint32(4,!0);if(8+13*o+c*2!==r.length||o>65535)throw Error("Invalid NPC data");const l=new Le,f=new Float32Array(o*3),h=new Float32Array(o*3),u=new Float32Array(o*2),d=new Float32Array(o*3),m=new Float32Array(o*3),v=(b,w)=>r[8+b*o+w]+256*r[8+(b+1)*o+w],g=(b,w)=>b>=2**(w-1)?b-2**w:b;for(let b=0;b<o;b++){const w=b*3;for(let I=0;I<3;I++)f[w+I]=g(v(2*I,b),16)/12e3,h[w+I]=g(r[8+(10+I)*o+b],8)/127;u[b*2]=v(6,b)/65535,u[b*2+1]=v(8,b)/65535;const T=f[w],R=f[w+1],M=f[w+2],_=Xt.smoothstep(R,1.43,1.53),U=Xt.smoothstep(R,1.02,1.4);d[w+1]=.005*U,d[w+2]=.006*U*(1-_),m[w]=_*(.12*M-.0072*T),m[w+2]=_*(-.12*T-.0072*M)}const p=new Uint16Array(c);let S=0;for(let b=0;b<c;b++){if(S=S+a.getUint16(8+o*13+b*2,!0)&65535,S>=o)throw Error("NPC triangle outside vertex range");p[b]=S}l.setIndex(new ge(p,1)),l.setAttribute("position",new ge(f,3)),l.setAttribute("normal",new ge(h,3)),l.setAttribute("uv",new ge(u,2)),l.morphTargetsRelative=!0,l.morphAttributes.position=[new ge(d,3),new ge(m,3)];const A=await new Pl().loadAsync("data:image/webp;base64,"+e);A.colorSpace=we;const x=new de(l,new Cn({map:A,side:i?en:ui,alphaTest:i?.42:0,roughness:.78,emissiveMap:A,emissive:7630968}));return x.receiveShadow=!0,x}function hy(i,t){const e=i.geometry.clone(),{position:n,uv:s,normal:r}=e.attributes,a=Xt.smoothstep;for(let o=0;o<n.count;o++){const c=n.getX(o),l=n.getY(o),f=n.getZ(o),h=a(l,1.485,1.545),u=Math.exp(-(((l-1.59)/.04)**2));n.setXYZ(o,c*(1+h*(.035+.09*u)),l-.012*h,f*(1-.052*h))}if(!t){let o=function(g,p,S){const A=u.length/3,x=24;p.forEach(([b,w,T,R,M],_)=>{for(let U=0;U<=x;U++){const I=U/x*Math.PI*2,N=Math.sin(I),k=Math.cos(I);if(u.push(g*w+R*N,b,T+M*k),m.push(N,0,k),d.push(S?.3+.04*N:.776+.02*N,S?.31+(b-c)*.8:.14+(b-.06)*.093),U<x&&_>0){const V=A+_*(x+1)+U;l.push(V-x-1,V-x,V,V-x,V+1,V)}}})};const c=.689,l=[],f=new Set,h=e.index.array;for(let g=0;g<h.length;g+=3){const p=[h[g],h[g+1],h[g+2]];if(p.every(S=>S<4500)){if(p.every(S=>n.getY(S)<.689))continue;for(const S of p)n.getY(S)<.689&&f.add(S)}l.push(...p)}for(const g of f)n.setY(g,.689);const u=Array.from(n.array),d=Array.from(s.array),m=Array.from(r.array),v=[[.064,.092,-.022,.029,.033],[.105,.092,-.025,.03,.035],[.15,.092,-.024,.029,.033],[.215,.094,-.026,.035,.039],[.285,.095,-.029,.043,.047],[.345,.096,-.027,.048,.053],[.395,.096,-.019,.046,.049],[.45,.095,-.008,.041,.044],[.485,.094,.001,.043,.047],[.52,.092,.008,.046,.049],[.56,.092,.009,.048,.051],[.61,.091,.009,.054,.057],[.664,.09,.01,.059,.061],[.714,.089,.01,.062,.065]];for(const g of[-1,1])o(g,v,!1),o(g,[[.69,.09,.011,.057,.059],[.681,.09,.011,.073,.077],[.685,.09,.011,.074,.078],[.709,.09,.011,.074,.078],[.712,.09,.011,.066,.068]],!0);e.setIndex(l);for(const[g,p,S]of[["position",u,3],["uv",d,2],["normal",m,3]])e.setAttribute(g,new re(p,S));e.morphAttributes.position=e.morphAttributes.position.map(g=>{const p=new Float32Array(u.length);return p.set(g.array),new ge(p,3)})}return new de(e,i.material)}function uy(i,t){const e=new Cn({color:15316848,metalness:.35,roughness:.38}),n=new Cn({color:1475718,roughness:.63}),s=new Cn({color:3153434,roughness:.63}),r=new Cn({color:1384748});function a(f,h,u,d,m,v){const g=new de(h,u);return g.position.set(d,m,v),f.add(g),g}a(i,new kr(.067,24,16),s,0,1.758,-.023).scale.set(1.06,.84,.96),a(i,new Pn(.048,.008,8,32),n,0,1.719,-.016).rotation.x=Math.PI/2;for(let f=0;f<6;f++){const h=a(i,new Pn(.059,.009,7,28),s,0,1.758,-.023);h.rotation.y=f*.53,h.scale.y=.84}for(const f of[-1,1])a(i,new Pn(.031,.0028,8,32),r,f*.037,1.619,.153).scale.y=.87,a(i,new Tn(.004,.004,.137),e,f*.071,1.622,.089).rotation.y=-f*.15;a(i,new Tn(.015,.003,.003),e,0,1.626,.155);const c=new ro([[-.112,1.02,.147],[0,1.19,.181],[.102,1.419,.068],[.108,1.449,0],[.095,1.399,-.077],[-.118,1.025,-.092],[-.147,.99,.062],[-.112,1.02,.147]].map(f=>new C(...f)));a(t,new Vr(c,48,.013,8),r,0,0,0);const l=a(t,new Tn(.179,.143,.07),n,-.088,1.018,.146);a(l,new Tn(.18,.066,.012),n,0,.033,.041),a(l,new Tn(.033,.023,.012),e,0,.002,.052),l.rotation.z=.14}const fn=[];function fy(){const e=new Uint16Array(131072);for(let s=0;s<128;s++)for(let r=0;r<256;r++){const a=2*Math.PI*(r/256-.5),o=Math.PI*(s/128-.5),c=(d,m,v,g)=>Math.exp(-(((a-d)/v)**2+((o-m)/g)**2)),l=c(-2.7,.19,.13,.53)*6,f=c(.25,.27,.14,.46)*5,h=c(1.98,.52,.32,.15)*7+c(-.9,.65,.4,.1)*4,u=[h+l+.14*f,h*.89+l*.14+f*.73,h*.8+.4*l+f,1];for(let d=0;d<4;d++)e[(s*256+r)*4+d]=r0.toHalfFloat(u[d])}const n=new Qs(e,256,128,mn,as);return n.mapping=Da,n.needsUpdate=!0,n}const Mr=xf?fy():null;async function bi(i,t=3,e=null){const[n,s,r]=(await Sa(i,t)).split("."),a=Uint8Array.from(atob(n),A=>A.charCodeAt(0)),o=new Blob([a]).stream().pipeThrough(new DecompressionStream("gzip")),c=await new Response(o).arrayBuffer(),[l,f]=new Uint32Array(c,0,2);if(l>65535||8+l*21+f*2!==c.byteLength)throw Error("Invalid FBX part "+i);const h=new Uint8Array(c,8),u=new Le;let d=0;function m(A,x,b,w=1,T=!1){const R=new b(l*x);for(let M=0;M<x;M++){const _=d*l;for(let U=0;U<l;U++){let I=h[_+U];b===Float32Array&&(I+=256*h[_+l+U],A==="position"&&I>=32768&&(I-=65536)),R[U*x+M]=I/w}d+=b===Float32Array?2:1}u.setAttribute(A,new ge(R,x,T))}m("position",3,Float32Array,16e3),m("uv",2,Float32Array,65535),m("normal",3,Int8Array,1,!0),m("skinIndex",4,Uint8Array),m("skinWeight",4,Uint8Array,1,!0),u.setIndex(new ge(new Uint16Array(c.slice(8+l*21)),1));const v=async A=>{const x=await new Pl().loadAsync("data:image/webp;base64,"+A);return x.anisotropy=Ue?2:4,x};if(t==="harpy"){const[A,x]=await Promise.all([v(s),v(r)]);A.colorSpace=we;const b=new Ri(u,new Cn({map:A,normalMap:x,normalScale:new ut(.48,.48),side:en,roughness:.57,envMap:Mr,envMapIntensity:.54}));return b.name="harpy",b.receiveShadow=!0,b.frustumCulled=!1,b}if(t===9){const[A,x]=await Promise.all([v(s),v(r)]);A.colorSpace=x.colorSpace=we;const b={Skin:{map:e[0].material.map,normalMap:e[0].material.normalMap,normalScale:new ut(.5,.5)},Eyes:{map:e[1].material.map,roughness:.21},"Honey brown":{color:8737586},Ivory:{map:A,roughness:.39},Sand:{map:x,roughness:.72},Camel:{color:10844245,roughness:.32},Sash:{color:7357222},Brass:{color:16235878,metalness:.78,roughness:.23},Scarf:{color:15911835}};let w=0;const T=vf.groups.map(([M,_],U)=>(u.addGroup(w,_,U),w+=_,new Cn({side:en,roughness:.55,envMap:Mr,envMapIntensity:.5,...b[M]})));if(w!==f)throw Error("Invalid Mira material groups");const R=new Ri(u,T);return R.name="mira",R.receiveShadow=!0,R.frustumCulled=!1,R}const g=await v(i==="body"?await Sa(Fl?"ultra":"skin"):s);g.colorSpace=we;const p=i==="body"?new k0({map:g,normalMap:await v(await Sa("normal")),normalScale:new ut(.85,.85),roughnessMap:await v(await Sa("rough")),roughness:.52,ior:1.46,specularIntensity:1,clearcoat:.13,clearcoatRoughness:.28,envMap:Mr,envMapIntensity:.86,side:en}):new Cn({map:g,roughness:i==="eyes"?.24:.76,side:en});r&&(p.normalMap=await v(r),p.normalScale.setScalar(.55)),(i==="eyes"||i==="hair")&&(p.envMap=Mr,p.envMapIntensity=i==="eyes"?1.1:.35,p.roughness=i==="eyes"?.16:.42),i==="hair"&&(p.alphaTest=.37,p.alphaToCoverage=!0),t!==3&&(p.envMap=Mr,p.envMapIntensity=.43,p.roughness=.52,i==="kai"||i==="lin"?py(p,t===6):i==="brown"||i==="hazel"?p.roughness=.16:(p.alphaTest=.32,p.color.set(t===5?4731178:6564150)));const S=new Ri(u,p);return S.name=i,S.receiveShadow=!0,S.frustumCulled=!1,S}function dy(i){return i.filter(t=>["body","eyes","hair"].includes(t.name)).map(t=>{const e=t.name==="body",n=e?t.geometry.clone():t.geometry,s=t.material.clone();if(t.name==="hair"&&s.color.set(4597046),e){const a=n.attributes.position,o=new Float32Array(a.count),c=Xt.smoothstep;for(let l=0;l<a.count;l++){const f=Math.abs(a.getX(l)),h=a.getY(l),u=a.getZ(l),d=c(u,-.05,.09),m=1.334+d*(.076+.03*c(f,0,.078))-.075*c(f,.115,.18),v=Math.min(h-1.229,m-h,.184-f),g=Math.min(h-1.292,1.517-h,.013-Math.abs(f-.092-.019*c(h,1.32,1.5))),p=1.043+.033*c(f,.04,.175),S=.802+(.136+.044*d)*c(f,.032,.192),A=Math.min(p-h,h-S,.218-f);if(o[l]=Math.max(v,g,A),v>0&&u>.17){const x=c(v,0,.028);a.setZ(l,u+x*(.003-.84*Math.max(0,u-.246)))}h>1.505&&h<1.623&&a.setX(l,a.getX(l)*(1-.084*Math.sin((h-1.505)*Math.PI/.118)))}n.setAttribute("fabricDistance",new ge(o,1)),s.color.set(16769743),s.customProgramCacheKey=()=>"mali-swimwear-v1",s.onBeforeCompile=l=>{l.vertexShader=`attribute float fabricDistance; varying float vFit; varying vec2 vWeave;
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
     `)}}const r=new Ri(n,s);return r.name=t.name,r.receiveShadow=!0,r.frustumCulled=!1,r})}const Ji=[{id:5,parts:["kai","brown","parted"],hip:[.97,-.003],knee:[-.471,-.027],foot:[-.436,-.026],shoulder:[.184,1.425,-.055],elbow:[.282,-.013],neck:[1.6,-.017]},{id:6,parts:["lin","hazel","longhair"],hip:[1.007,-.036],knee:[-.444,-.012],foot:[-.507,-.024],shoulder:[.131,1.4,-.082],elbow:[.244,-.017],neck:[1.534,-.064]}];function py(i,t){i.customProgramCacheKey=()=>t?"lin-coral":"kai-navy",i.onBeforeCompile=e=>{e.vertexShader=`varying vec3 vGarment;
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
  `)}}function Ad(i){const t=i.getAttribute("normal");i.deleteAttribute("normal"),i.computeVertexNormals();const e=i.getAttribute("normal"),n=new C;for(let s=0;s<e.count;s++)n.fromBufferAttribute(e,s),n.lengthSq()<.5&&(n.fromBufferAttribute(t,s),n.lengthSq()<.5&&n.set(0,1,0),n.normalize(),e.setXYZ(s,n.x,n.y,n.z))}function Ed(i){const e=new Uint8Array(262144);for(let s=0;s<256;s++)for(let r=0;r<256;r++){const a=(s*256+r)*4,o=(r*157+s*97+r*s*17)%113/113,c=i?(r+s)%8<4:(r>>2^s>>2)&1,l=i?r%64<3||s%64<3:(r+s)%128<3,f=Math.floor(180+c*38+o*30-(l?43:0));e[a]=e[a+1]=e[a+2]=f,e[a+3]=255}const n=new Qs(e,256,256);return n.wrapS=n.wrapT=Hs,n.generateMipmaps=!0,n.minFilter=Xn,n.magFilter=pn,n.needsUpdate=!0,n}function my(i){return i.map(t=>{const e=t.geometry.clone(),n=t.material.clone(),s=e.attributes.position,r=Xt.smoothstep;for(let o=0;o<s.count;o++){let c=s.getX(o),l=s.getY(o),f=s.getZ(o);const h=r(l,1.535,1.58)*(1-r(l,1.595,1.67));if(c*=1+.135*h,f+=.008*h*r(f,.01,.06),t.name==="parted"){const u=r(l,1.71,1.8);l+=u*(.03+.012*Math.cos(72*c)),c+=.026*u,f+=.021*u}if(t.name==="kai"){const u=r(l,.89,1.04)*(1-r(l,1.43,1.52))*(1-r(Math.abs(c),.17,.24));c*=1+.115*u,f*=1+.15*u;const d=r(l,.095,.2)*(1-r(l,.73,.92));if(c+=(c-Math.sign(c)*.082)*d*.17,f*=1+.15*d,l<.15){const m=1-r(l,.085,.15);c+=(c-Math.sign(c)*.082)*m*.17,f*=1+m*.095,l+=.012*m*r(l,.014,.045)}}s.setXYZ(o,c,l,f)}if(Ad(e),t.name==="parted"&&n.color.set(16768957),t.name==="kai"){n.color.set(16777215);const o=Ed(!1);n.envMapIntensity=.64,n.customProgramCacheKey=()=>"arin-woven-2",n.onBeforeCompile=c=>{c.uniforms.uTextile={value:o},c.vertexShader=`varying vec3 vCut;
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
    `)}}const a=new Ri(e,n);return a.name="arin-"+t.name,a.receiveShadow=!0,a.frustumCulled=!1,a})}function gy(i){return i.map(t=>{const e=t.geometry.clone(),n=t.material.clone(),s=e.attributes.position,r=Xt.smoothstep;for(let o=0;o<s.count;o++){let c=s.getX(o),l=s.getY(o),f=s.getZ(o);const h=r(l,1.46,1.52)*(1-r(l,1.53,1.59));if(c*=1+.09*h,f+=h*.006*r(f,-.04,.01),t.name==="longhair"){const u=r(l,1.64,1.735);c-=.022*u,l+=.018*u;const d=1-r(f,-.115,-.06);l+=d*.055*(1-r(l,1.49,1.64)),f-=.018*d}if(t.name==="lin"){const u=r(l,.96,1.09)*(1-r(l,1.4,1.49))*(1-r(Math.abs(c),.13,.21));c*=1+.105*u,f+=.12*u*(f+.065);const d=r(l,.085,.19)*(1-r(l,.68,.92));c+=(c-Math.sign(c)*.082)*.24*d,f+=(f+.05)*.25*d;const m=1-r(l,.06,.13);c+=(c-Math.sign(c)*.082)*.135*m,f+=.012*m*r(f,-.025,.05)}s.setXYZ(o,c,l,f)}if(Ad(e),t.name==="longhair"&&n.color.set(16762018),t.name==="lin"){n.color.set(16777215);const o=Ed(!0);n.envMapIntensity=.64,n.customProgramCacheKey=()=>"nara-teal-twill-v2",n.onBeforeCompile=c=>{c.uniforms.uTextile={value:o},c.vertexShader=`varying vec3 vTailor;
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
    `)}}const a=new Ri(e,n);return a.name="nara-"+t.name,a.receiveShadow=!0,a.frustumCulled=!1,a})}function Wn(i,t,e=!1,n=!1,s=null){const r=new We,a=s?.profile??Ga[(s?.id??(n?4:e?3:t?2:1))-1];r.name=a.title,r.visible=!1,_e.add(r);const o=[],c=new We;r.add(c);const l=new Zc,f=[];function h(R,M,_,U){const I=new Zc;return I.position.set(M,_,U),R.add(I),I}const u=[l];for(const R of[-1,1]){const M=h(l,R*.09,.94,0),_=h(M,0,-.42,0),U=h(_,0,-.42,0),I=h(l,R*.156,1.406,0),N=h(I,R*.064,-.25,-.025);f.push({hip:M,knee:_,ankle:U,arm:I,elbow:N}),u.push(M,_,U,I,N)}let d;if(e){for(const[R,M]of[-1,1].entries()){const{hip:_,knee:U,ankle:I,arm:N,elbow:k}=f[R];if(s){_.position.set(M*.082,...s.hip),U.position.set(0,...s.knee),I.position.set(0,...s.foot),N.position.set(M*s.shoulder[0],s.shoulder[1],s.shoulder[2]),k.position.set(M*s.elbow[0],0,s.elbow[1]);continue}_.position.set(M*.055,.961,-.003),U.position.set(M*.061,-.46,.015),I.position.set(M*.011,-.395,-.019),N.position.set(M*.162,1.404,.02),k.position.set(M*.143,-.21,-.008)}d=h(l,0,...s?s.neck:[1.5,.008]),u.push(d)}function m(R){const M=R.geometry,_=M.attributes.position,U=new Uint16Array(_.count*4),I=new Float32Array(_.count*4),N=Xt.smoothstep;for(let V=0;V<_.count;V++){const W=_.getX(V),Y=_.getY(V),B=4*V,et=W<0?1:6,st=N(Math.abs(W),.149,.172)*N(Y,t?.72:.65,t?.748:.72)*(1-N(Y,1.32,1.47)),ft=(1-st)*(1-N(Y,.83,1.03))*N(Math.abs(W),0,.05),wt=1-N(Y,.45,.58),kt=1-N(Y,.065,.15),Ot=1-N(Y,1.1,1.21);U[B+1]=et,U[B+2]=et+1,U[B+3]=et+2,I[B]=1-ft,I[B+1]=ft*(1-wt),I[B+2]=ft*(wt-kt),I[B+3]=ft*kt,st>0&&(U[B+2]=et+3,U[B+3]=et+4,I[B]=1-st-ft,I[B+2]=st*(1-Ot),I[B+3]=st*Ot)}M.setAttribute("skinIndex",new ge(U,4)),M.setAttribute("skinWeight",new ge(I,4));const k=new Ri(M,R.material);return k.add(l),k.bind(new Ba(u)),k.receiveShadow=!0,k.frustumCulled=!1,k}const v={phase:0,speed:0,pause:a.pause,goal:new C(a.goal[0],0,a.goal[1]),pace:1.04,blocked:0};function g(){const R=r.position,M=v.goal;do M.set((Math.random()-.5)*7.3,0,Xt.clamp(R.z+(Math.random()-.5)*42,-70.6,6.5));while(Math.hypot(M.x-R.x,M.z-R.z)<4);v.pace=(t?.77:.86)+Math.random()*.4}function p(R,M,_=0){const U=s?.id===7?Xt.smoothstep(M,2.4,5):0,I=s?.id===7?1.48+.92*U:t?.99:1.08;v.phase=(v.phase+R/I)%1;const N=Xt.smoothstep(M,0,.79),k=Math.sin(v.phase*Math.PI*2),V=N*(.012+.037*(1-k*k));l.position.set(.021*k*N,-V,0);for(let W=0;W<2;W++){const{hip:Y,knee:B,ankle:et,arm:st,elbow:ft}=f[W],wt=(v.phase+W*.5)%1,kt=Math.max(0,wt*2-1),Ot=N*Math.min(.405,I*.25)*(wt<.5?1-4*wt:-Math.cos(Math.PI*kt)),zt=N*(.096+.085*U)*Math.sin(Math.PI*kt)**2,j=.84-V-zt,J=Math.acos(Math.min(1,Math.hypot(j,Ot)/.84));Y.rotation.x=-Math.atan2(Ot,j)-J,B.rotation.x=2*J,et.rotation.x=-Y.rotation.x-B.rotation.x,st.rotation.x=Ot*.94,ft.rotation.x=-N*.13-Ot*.23-U*.55,_>0&&(Y.rotation.x-=_*(W?.34:.67),B.rotation.x+=_*.8,st.rotation.x+=_*(W?-.4:.4))}c.position.copy(l.position)}function S(){l.position.set(0,0,0);for(const{hip:R,knee:M,ankle:_,arm:U,elbow:I}of f)R.rotation.x=-1.52,M.rotation.x=1.66,_.rotation.x=-.14,U.rotation.x=-.32,I.rotation.x=-.91}function A(R){if(!r.visible)return;const M=r.position,_=v,U=_.goal,I=U.x-M.x,N=U.z-M.z,k=Math.hypot(I,N);if(_.pause>0){_.pause-=R,_.pause<=0&&k<.35&&g(),p(0,0);return}if(k<.05){_.pause=1+Math.random()*3,_.speed=0,p(0,0);return}const V=Dt.x-M.x,W=Dt.z-M.z,Y=(V*I+W*N)/k,B=(V*N-W*I)/k;let et=Math.atan2(I,N);if(Y>0&&Y<1.75&&Math.abs(B)<.98){const J=Math.abs(M.x)>2.9?-Math.sign(M.x*N||1):B>=0?-1:1;et+=J*1.29*(1-Math.abs(B))*(1-Y/2.4)}for(const J of fn){if(J.resident===r)continue;const dt=J.resident.position,Pt=dt.x-M.x,_t=dt.z-M.z,Kt=(Pt*I+_t*N)/k,Re=(Pt*N-_t*I)/k;Kt>0&&Kt<2&&Math.abs(Re)<.94&&(et+=(Re>.04?-1:1)*1.38*(1-Math.abs(Re))*(1-Kt/2.5))}const st=et-r.rotation.y,ft=Math.atan2(Math.sin(st),Math.cos(st));r.rotation.y+=Xt.clamp(ft,-R*3.3,R*3.3);const wt=Math.min(_.pace,k*2.6)*Math.max(0,Math.cos(ft));_.speed+=Xt.clamp(wt-_.speed,-R*3,R*1.8);const kt=Xt.clamp(M.x+Math.sin(r.rotation.y)*R*_.speed,-3.88,3.88),Ot=Xt.clamp(M.z+Math.cos(r.rotation.y)*R*_.speed,-71,7);let zt=Math.hypot(kt-M.x,Ot-M.z);const j=Math.hypot(kt-Dt.x,Ot-Dt.z);j<.66&&j<Math.hypot(V,W)&&(zt=0);for(const J of fn){if(J.resident===r)continue;const dt=J.resident.position;Math.hypot(kt-dt.x,Ot-dt.z)<.76&&(zt=0)}zt>0&&M.set(kt,M.y,Ot),_.blocked=zt<R*.08?_.blocked+R:0,_.blocked>1.15&&(g(),_.blocked=0),p(zt,zt/Math.max(R,1e-4))}if(e){r.add(l),l.updateMatrixWorld(!0);const R=new Ba(u);for(const M of i)M.bind(R),r.add(M);for(const[M,_]of[-1,1].entries())if(s?.id!=="harpy"){if(s){f[M].arm.rotation.z=-_*(s.id===9?1.24:s.id===8?1.32:s.id===6?1.36:s.id===7?1.37:1.43),f[M].elbow.rotation.z=-_*.112;continue}f[M].arm.rotation.z=-_*.352,f[M].elbow.rotation.z=-_*.15}s?.id===8&&r.scale.set(1.035,.987,1.06),s?.id===7&&r.scale.set(1.055,1.032,1.055),n&&(r.scale.set(.965,.943,.97),v.pace=.94)}else{const R=m(i[0]);o.push(R,i[1]),r.add(R),c.add(i[1])}r.position.set(...a.spawn.slice(0,3)),r.rotation.y=a.spawn[3],r.visible=!0,vn.shadow.needsUpdate=!0;const x=be;be=r,Is(0,.009,0,.83,.62,.81),be=x;function b(R){if(e){s&&(R+=a.pause*2),n&&(R+=3.4),d.rotation.y=Math.sin(R*.67)*.16,d.rotation.x=Math.cos(R*1.52)*.024;return}t&&(R+=2.19);for(const M of o)M.morphTargetInfluences[0]=Math.sin(R*1.78)*.5+.5,M.morphTargetInfluences[1]=Math.sin(R*.64)*.65+.18*Math.sin(R*1.17)}const w=new We;t&&(r.scale.set(.98,.916,.97),c.add(w),uy(w,c));const T=s?.id==="harpy"?[1.517,.088]:e?s?s.id===5?[1.645,.106]:[1.568,.063]:[1.616,.144]:[1.562,.15];return{resident:r,limbs:f,walker:c,lip:new C(0,...T),reach:yy(s?.id??(e?3:1)),stroll:v,animatedParts:o,roam:A,idleNPC:b,head:w,walkPose:p,sitPose:S,footShadow:r.children.find(R=>R.geometry===Rf)}}async function vy(){const i=await bi("harpy","harpy"),e=Wn([i],!1,!0,!1,{id:"harpy",profile:fl,hip:[.891,-.014],knee:[-.414,-.009],foot:[-.387,-.026],shoulder:[.132,1.365,.016],elbow:[.093,-.248,-.021],neck:[1.46,.018]});fn.push(e)}const hc=new WeakMap;function xy(i){if(i.index.count<4500)return i;if(hc.has(i))return hc.get(i);const{position:t,uv:e}=i.attributes,n=new Map,s=new Uint32Array(t.count),r=[];for(let c=0;c<t.count;c++){const l=t.getY(c)>1.48?.018:.034,f=Math.round(t.getX(c)/l)+128*Math.round(t.getZ(c)/l)+16384*Math.round(t.getY(c)/l);let h=n.get(f);h===void 0&&(n.set(f,c),h=c),s[c]=Math.abs(e.getX(c)-e.getX(h))+Math.abs(e.getY(c)-e.getY(h))<.072?h:c}const a=i.index.array;for(let c=0;c<a.length;c+=3){const l=s[a[c]],f=s[a[c+1]],h=s[a[c+2]];l!==f&&l!==h&&f!==h&&r.push(l,f,h)}const o=new Le;for(const[c,l]of Object.entries(i.attributes))o.setAttribute(c,l);return o.setIndex(r),hc.set(i,o),o}function uc(i){const t=[],e=[16777215,16748203,8760063,14263039,16764816,9306111];function n(o,c,l,f,h){const d=fn[o].resident.children.filter(S=>S.isSkinnedMesh).map(S=>{const A=S.material.clone();if(A.onBeforeCompile=S.material.onBeforeCompile,A.customProgramCacheKey=S.material.customProgramCacheKey,/body|eye|kai|lin|hair/i.test(S.name)||A.color.multiply(new Rt(e[h%6])),f==="dj"){const b=A.onBeforeCompile,w=A.customProgramCacheKey();A.customProgramCacheKey=()=>w+"-b1-shirt",A.onBeforeCompile=function(T,R){b.call(this,T,R),T.fragmentShader=T.fragmentShader.replace("vec3(0.012,0.044,0.14)","vec3(.012,.009,.016)")}}else f==="dancer"&&A.emissive&&A.map&&(A.emissiveMap=A.map,A.emissive.set(10686520));const x=new Ri(S.geometry,A);return x.name=S.name,x.frustumCulled=!1,x.userData.detail=S.geometry,x.userData.far=f==="dj"?S.geometry:xy(S.geometry),x}),m=o===4?Ji[0]:o===5?Ji[1]:o===6?{...Ji[1],id:8}:null,v=Wn(d,!1,!0,o===3,m);i.lower.add(v.resident),v.resident.position.set(c,Me+(f==="dj"?.428:.023),-l);const g=h*2.39996;v.resident.scale.multiplyScalar(f==="dj"?h===1?.94:1:.98+.063*Math.sin(g));const p=f==="dj"?0:Math.PI+.52*Math.cos(g);v.resident.rotation.y=p,v.resident.name="B1 "+f+" "+h,t.push({n:v,x:c,d:l,yaw:p,phase:g,kind:f,variant:h,rest:v.limbs.map(S=>S.arm.rotation.z)})}if(i.casino){for(let o=0;o<5;o++){const c=o*Math.PI*.4,l=Dr(c,1.55);n([5,6,3,5,6][o],l.x,l.d,"dancer",o+1);const f=t[o];f.yaw=c,f.n.resident.position.y=Me+.71}i.troupe=t;return}if(i.velvet){n(5,-1.06,26,"performer",1),n(6,1.06,26,"performer",2),i.troupe=t;return}n(4,-.44,26.15,"dj",1),n(4,.44,26.14,"dj",2);const s=[5,4,6,3,4,5,6,4,5,2,6,4,5],r=Ue?[-2.06,-1.33,-.6,.13,.86,1.59,2.32,3.05]:[-2.13,-1.53,-.93,-.33,.27,.87,1.47,2.07,2.67,3.27],a=Ue?7:9;for(let o=0;o<a;o++)for(let c=0;c<r.length;c++){const l=o*r.length+c,f=17.87+o*(5.98/(a-1))+.11*Math.sin(l*2.47);!o&&r[c]>1.4||n(s[(l+4*o)%s.length],r[c]-(c===0?.17:0)+.085*Math.cos(l*1.84),f,"dancer",l+3)}i.troupe=t}function Cu(i,t,e){const n=i.lower.visible&&e.x>18,s=t*2*Math.PI*128/60;for(const{n:r,x:a,d:o,yaw:c,phase:l,kind:f,variant:h,rest:u}of i.troupe){const d=r.resident;if(d.visible=n,!n)continue;const m=f==="dj",v=s+l,g=Math.sin(v*.5+l),p=.5+.5*Math.sin(v),S=r.limbs[0].hip.parent,A=Math.hypot(e.x-5-o,e.z-i.z-a);for(const b of d.children)b.isSkinnedMesh&&(b.geometry=!dn&&A<1.65?b.userData.detail:b.userData.far);const x=m||dn?0:Math.sign(i.z+a-e.z)*.43*(1-Xt.smoothstep(A,.18,.7));if(d.position.x=a+x,!dn&&!m&&Math.hypot(e.x-5-o,e.z-i.z-d.position.x)<.36){d.visible=!1;continue}d.rotation.y=c+.17*g,S.position.set(.033*g,-(m?.016:.044)*p,0),S.rotation.z=.042*g,r.idleNPC(t+l);for(let b=0;b<2;b++){const{arm:w,elbow:T,hip:R,knee:M,ankle:_}=r.limbs[b],U=2*b-1,I=m?0:Xt.smoothstep(Math.sin(.164*v+U*2+l),-.22,.67),N=.08+(m?.1:.24)*p;R.rotation.x=-N+.043*g*U,M.rotation.x=N*2,_.rotation.x=-N,w.rotation.z=u[b]+U*(m?.04:.16+.13*I),w.rotation.x=m?-.59+.16*Math.sin(v*.43+U):-.17-I*2.36+.13*g*U,T.rotation.x=m?-.85+.21*Math.cos(v*.43+U):-.84+.51*I+.17*Math.cos(v+U)}}}const zs=document.querySelector("#djView");let dn=!1;const Pu=new an;function go(){!dn&&zs.hidden||(dn?(Nt.rotation.copy(Pu),Nt.fov=70,Nt.updateProjectionMatrix()):Pu.copy(Nt.rotation),dn=!dn,zs.textContent=dn?"Exit DJ view":"DJ view",zs.blur())}zs.onclick=go;function My(i){const t=Pe[3];if(zs.hidden=Dt.x<22.1||ci(Dt.x,Dt.z)!==t,dn&&(i||zs.hidden||Be)&&go(),!dn)return;Te.resident.visible=!1,ke.visible=!1;const e=Math.max(52,2*Math.atan(.73/Nt.aspect)*180/Math.PI);Nt.fov!==e&&(Nt.fov=e,Nt.updateProjectionMatrix()),Nt.position.set(32.77,Me+2.55,t.z),Nt.rotation.set(-.23,Math.PI/2,0,"YXZ")}const _y=Promise.all([...qa.values(),...Sf]).then(async()=>{Wa(92,"Preparing characters · "+yf);const i=await Promise.all([Ru(0),Ru(1)]),t=i.map((o,c)=>hy(o,c===1));fn.push(Wn(i,!1),Wn(t,!0));const e=await Promise.all([bi("body"),bi("jean"),bi("shirt"),bi("eyes"),bi("hair")]);fn.push(Wn(e,!1,!0),Wn(dy(e),!1,!0,!0));let n,s,r;for(const o of Ji){const c=await Promise.all(o.parts.map(l=>bi(l,o.id)));o.id===5&&(n=my(c)),o.id===6&&(r=c,s=gy(c)),fn.push(Wn(c,!1,!0,!1,o))}Te=Wn(n,!1,!0,!1,{...Ji[0],id:7}),vd(),fn.push(Wn(s,!1,!0,!1,{...Ji[1],id:8}));const a=await bi("mira",9,r);fn.push(Wn([a],!1,!0,!1,{...Ji[1],id:9})),await vy(),uc(Pe[3]),uc(Pe[5]),uc(Pe[7]),qa.clear()});function yy(i){return i==="harpy"?new C(.069,-.264,-.024):i<=2?new C(.012,-.362,.152):i<=4?new C(.198,-.345,0):i===5?new C(.441,0,.061):new C(.36,0,.057)}const hl=1.55,Uu=.52;let rs=null;function Sy(i){if(!i.bag.length){i.bag=["hand","arm","shoulder"];for(let t=2;t>0;t--){const e=Math.floor(Math.random()*(t+1));[i.bag[t],i.bag[e]]=[i.bag[e],i.bag[t]]}i.bag[2]===i.spot&&([i.bag[0],i.bag[2]]=[i.bag[2],i.bag[0]])}i.spot=i.bag.pop(),i.from=i.to??0,i.to=i.spot==="hand"?1:i.spot==="arm"?.26+Math.random()*.24:0,i.start=i.tap,i.next=i.tap+2.1+Math.random()*.85}function Br(i,t,e,n){const s=i.limbs[0].arm.parent,r=i.limbs[0].hip.position.y;s.quaternion.setFromAxisAngle(t,e),s.position.set(0,-r,0).applyQuaternion(s.quaternion),s.position.y+=r-n;const a=Math.acos(Math.max(0,1-n/.91));for(const o of i.limbs)o.hip.quaternion.copy(s.quaternion).invert(),o.hip.rotateX(-a),o.knee.rotation.x=2*a,o.ankle.rotation.x=-a;i.walker.position.copy(s.position),i.walker.quaternion.copy(s.quaternion)}const $a=new C(1,0,0);function wd(i){i.leaning&&(Br(i.npc,$a,0,0),Br(Te,$a,0,0),i.leaning=!1)}function by(i,t){const e=i.npc.resident,n=Te.resident,s=i.npc.lip,r=new C(.081*i.sign,1.635,.043);n.localToWorld(r);const a=e.position.clone().sub(r);a.y=0;const o=a.length();a.normalize().applyQuaternion(n.quaternion.clone().invert());const c=new C(a.z,0,-a.x),l=i.npc.limbs[0].hip.position.y,f=s.y-l,h=o-s.z*e.scale.z-.008,u=Math.min(.42,Math.max(0,h*.64)),d=(f*Math.sin(u)+s.z*Math.cos(u))*e.scale.z,m=new C(.081*i.sign,0,.043).dot(a);let v=Math.asin(Xt.clamp((o-d-.005)/.69,0,.58));for(let b=0;b<2;b++){const w=.665*Math.sin(v)+m*(1-Math.cos(v));v+=Xt.clamp((o-d-.005)/n.scale.x-w,-.035,.035)}const g=Math.atan2(r.x-e.position.x,r.z-e.position.z),p=Math.atan2(n.position.x-e.position.x,n.position.z-e.position.z),S=g-p;e.rotation.y=p+t*Math.atan2(Math.sin(S),Math.cos(S));const A=(l+f*Math.cos(u)-s.z*Math.sin(u))*e.scale.y,x=r.y-n.scale.y*(.665*(1-Math.cos(v))+m*Math.sin(v))-A;if(Br(i.npc,$a,u*t,Math.max(0,-x)*t),Br(Te,c,v*t,Xt.clamp(x/Te.resident.scale.y,0,.23)*t),Zt&&n.visible&&!Nn){const b=Te.limbs[0].arm.parent;n.worldToLocal(ke.position),ke.position.applyQuaternion(b.quaternion).add(b.position),n.localToWorld(ke.position),ke.quaternion.premultiply(n.quaternion.clone().invert()).premultiply(b.quaternion).premultiply(n.quaternion)}i.leaning=!0}function Ay(i){i.tap>=i.next&&Sy(i);const t=Te.limbs[i.sign>0?1:0],e=t.arm.getWorldPosition(new C),n=t.elbow.getWorldPosition(new C),s=t.elbow.localToWorld(new C(.345*i.sign,0,.045)),r=Xt.smoothstep(i.tap-i.start,0,.72);let a=Xt.lerp(i.from,i.to,r);Zt&&i.sign<0&&sn&&(a=Math.min(a,.42));const o=a<.5?e.lerp(n,a*2):n.lerp(s,2*a-1),c=i.npc.resident.position.clone().sub(o);return c.y=0,o.addScaledVector(c.normalize(),.077-.038*a),o.y+=.035*(1-a),o}function Lu(i){i.limb.arm.quaternion.copy(i.restArm),i.limb.elbow.quaternion.copy(i.restElbow),i.npc.stroll.speed=0,i.npc.stroll.pause=.25,i.npc.stroll.blocked=0,i.npc.passed=i.tap>0&&Math.hypot(Dt.x-i.npc.resident.position.x,Dt.z-i.npc.resident.position.z)<=hl,i.npc.retry=i.npc.passed?0:1.25,rs=null}function Ey(i){const e=i.resident.position.clone().sub(Te.resident.position),n=new C(1,0,0).applyQuaternion(Te.resident.quaternion),s=n.dot(e)>=0?1:-1,a=new C(-e.z,0,e.x).dot(n)*s>=0?1:-1,o=i.limbs[a===1?1:0],c=o.arm.quaternion.clone(),l=o.elbow.quaternion.clone(),f=i.reach.clone();f.x*=a,rs={npc:i,limb:o,restArm:c,restElbow:l,side:a,sign:s,reach:f,age:0,tap:0,withdraw:0,bag:[],next:0,kiss:0}}function wy(i,t,e){const{npc:n,limb:s,restArm:r,restElbow:a,side:o,sign:c,reach:l}=i,f=n.resident,h=f.position,{arm:u,elbow:d}=s,m=Dt.x-h.x,v=Dt.z-h.z,g=Math.hypot(m,v);if(wd(i),i.age+=t,!i.withdraw&&(!e||g>1.92||!i.tap&&i.age>4||i.tap&&(g>.79||Math.hypot(Dt.x-i.anchor.x,Dt.z-i.anchor.z)>.018))&&(i.withdraw=1),i.withdraw){const B=1-Math.exp(-18*t);u.quaternion.slerp(r,B),d.quaternion.slerp(a,B),i.withdraw+=t,i.withdraw>=1.27&&Lu(i);return}const p=Math.atan2(m,v)-f.rotation.y,S=Math.atan2(Math.sin(p),Math.cos(p));if(f.rotation.y+=Xt.clamp(S,-t*5,t*5),!i.tap){const B=Math.min(Math.max(0,g-.66),t*.94*Math.max(0,Math.cos(S))),et=c*(-m*Math.cos(Te.resident.rotation.y)+v*Math.sin(Te.resident.rotation.y)),st=et<.54&&g<1.28&&Math.abs(S)<.42,ft=st?Math.min(B,.36*t):B,wt=st?Math.min(.72*t,.55-et)*o:0,kt=h.x+(m*ft+v*wt)/(g||1),Ot=h.z+(v*ft-m*wt)/(g||1);if((B>0||wt)&&(Math.abs(kt)>3.88||Ot>7||Ot<-71||fn.some(j=>{const J=j.resident.position;return j!==n&&Math.hypot(J.x-kt,J.z-Ot)<.76}))){Lu(i);return}h.set(kt,h.y,Ot);const zt=Math.hypot(ft,wt);if(n.walkPose(zt,zt/Math.max(t,.001)),st||g>.674||Math.abs(S)>.12)return;i.anchor=Dt.clone(),n.walkPose(0,0),r.copy(u.quaternion),a.copy(d.quaternion)}i.tap+=t,i.tap>=Uu+10.1&&i.kiss<2.25&&(i.kiss||!sn)&&(i.kiss+=t);const A=Xt.smoothstep(i.kiss,0,.85)*(1-Xt.smoothstep(i.kiss,1.35,2.2)),x=Ay(i);f.worldToLocal(x);const b=x.sub(u.position),w=d.position.length(),T=l.length(),R=Math.sqrt(Math.max(0,(w+T-.006)**2-b.x**2-b.z**2)),M=Xt.clamp(-b.y-R,0,.195);A>0?by(i,A):M>0&&(Br(n,$a,0,M),i.leaning=!0,b.y+=M);const _=b.length();b.normalize();const U=Math.min(w+T-.002,Math.max(.16,_)),I=(U*U+w*w-T*T)/(2*U),N=new C(o*.68,-1,0);N.addScaledVector(b,-N.dot(b)).normalize(),N.multiplyScalar(Math.sqrt(Math.max(0,w*w-I*I))).addScaledVector(b,I);const k=new Pi().setFromUnitVectors(d.position.clone().normalize(),N.clone().normalize()),V=b.multiplyScalar(U).sub(N).normalize().applyQuaternion(k.clone().invert()),W=new Pi().setFromUnitVectors(l.clone().normalize(),V),Y=Xt.smoothstep(i.tap,.07,Uu)*(1-.98*A);u.quaternion.copy(r).slerp(k,Y),d.quaternion.copy(a).slerp(W,Y)}function Ty(i){const t=kn&&!!Te&&!De&&!he&&!Be&&!On&&Math.abs(Dt.x)<4.12;let e=null,n=hl;for(const s of fn){const r=s.resident.position,a=Math.hypot(Dt.x-r.x,Dt.z-r.z);if(a>hl&&(s.passed=!1,s.retry=0),s.retry>0){s.retry-=i;continue}!t||rs||s.passed||!s.resident.visible||a>n||(e=s,n=a)}return e&&Ey(e),t}function Ry(i,t){const e=Ty(i);for(const n of fn)rs?.npc===n?wy(rs,i,e):n.roam(i),n.idleNPC(t),n.animatedParts.length&&(n.head.rotation.y=.12*n.animatedParts[1].morphTargetInfluences[1],n.head.position.y=.005*n.animatedParts[1].morphTargetInfluences[0])}function Iu(i,t){for(const{resident:e}of fn)if(Math.hypot(i-e.position.x,t-e.position.z)<.49)return!1;return ul(i,t)}function ul(i,t){if(t>7.5||t<-71.5)return!1;const e=ci(i,t);if(!e)return!0;const n=Math.abs(i)-5,s=e.side*(t-e.z);return n<-.46?!0:e.underground&&n>8.55?e.casino?y_(s,n):e.velvet?b_(s,n):Vl(s,n):n>8.58||Math.abs(s)>3.52?!1:!e.obstacles.some(([r,a,o,c])=>s>r&&s<a&&n>o&&n<c)}let Ee=0;function Cy(i){Ee+=i;const t=Dt,e=he?0:i*(Xl!==-1||ai.has("ShiftLeft")||ai.has("ShiftRight")?5:2.4),n=Math.ceil(e/.09)||1;for(let u=0;u<n;u++){const d=t.x+Tr.x*e/n,m=t.z+Tr.z*e/n;Iu(d,t.z)&&(t.x=d),Iu(t.x,m)&&(t.z=m)}for(const u of Pe){const d=Math.abs(t.z-u.z)<85&&(Math.abs(t.x)<6.5||u.side===Math.sign(t.x)||Math.abs(t.z-u.z)<26);u.stock.visible=Math.abs(t.z-u.z)<18,u.front.visible=u.instances.visible=d}const s=ci(t.x,t.z),r=Math.abs(t.x)-5,a=.19*Xt.smoothstep(r,-.7,-.24)+(s?.club?.25*Xt.smoothstep(r,-.09,.95):0),o=s?.underground&&r>8.55;he||(o?t.y=1.61+(s.casino&&r>=17?Me:ja(r)):t.y=Xt.damp(t.y,1.61+a,13,i));const c=Pe[3];c.lower.visible=s===c&&r>0,c.lower.visible&&c.beams.forEach((u,d)=>{u.rotation.x=.11+.16*Math.sin(Ee*.87+d*.73),u.rotation.z=(d<8?-.184*(d-3.5):-.48*(d-9.5))+.14*Math.sin(Ee*1.23+d*.47)}),Cu(c,Ee,t),Pe[5].lower.visible=s===Pe[5]&&r>0,E_(Pe[5],Ee),Pe[7].lower.visible=s===Pe[7]&&r>0,Cu(Pe[7],Ee,t);const l=Ie<0&&Jl();Za.hidden=!l,l&&(Za.textContent="Play "+l.name+(Ue?"":" [P]"));const f=s&&r>0,h=s?.casino&&f?o?r<16.6?"NOVA  /  CASINO STAIRS":"NOVA  /  CASINO   •   ROUND BAR":"NOVA  /  CASINO → BACK RIGHT":s?.velvet&&f?o?r<16.6?"VELVET  /  B1 STAIRS":"VELVET  /  LIVE STAGE":"VELVET  /  B1 → BACK RIGHT":o?r<16.6?"WOOD BALL  /  B1 STAIRS":"WOOD BALL  /  UNDERGROUND PARTY":s?.underground&&f?"WOOD BALL  /  B1 → BACK RIGHT":f?s.name+"  /  "+(s.club?"DJ CLUB":s.pool?"SNOOKER LOUNGE":"SPORTS BAR"):"";if(Js.textContent!==h&&(Js.textContent=h),x_(t,s,r),ty(t,Ee),Sn.intensity=f?Math.min(1,r/3)*9:0,f&&(Sn.position.set(s.side*9.3,2.8,s.z+(s.club?Math.cos(Ee*.93)*.86:0)),Sn.color.set(s.club?s.color:16764315)),o){const u=r>16.55;Sn.position.set(t.x,t.y+1.01,t.z),Sn.color.set(u?16725622:16765357),Sn.intensity=u?20:8,ie.intensity=u?65+9*Math.sin(Ee*13.4):0,u&&s.casino?(Sn.color.set(16769202),Sn.intensity=10,Pa.forEach((d,m)=>{const v=m*Math.PI/2+Ee*.34;d.position.set(33+2.22*Math.cos(v),Me+3.16,s.z-6+2.22*Math.sin(v)),d.color.set([16724093,6713087,16759377,16724066][m]),d.intensity=17}),ie.position.set(33,.31,s.z-6),ie.target.position.set(33+Math.sin(Ee),Me,s.z-6+Math.cos(Ee)),ie.color.set(16772047),ie.intensity=34,ie.shadow.needsUpdate=!Ue):u&&s.velvet?(Sn.color.set(16768693),Sn.intensity=6,Pa.forEach((d,m)=>{d.position.set(m<2?24.5+m*3:30.37,Me+2.75,s.z+[-1.8,1.4,-1.22,1.22][m]),d.color.set([16755529,16772558,16728679,8490239][m]),d.intensity=m<2?13:9+2*Math.sin(Ee*1.82+m)}),ie.position.set(29,.19,s.z),ie.target.position.set(31,Me+.65,s.z+.82*Math.sin(Ee)),ie.color.set(16768959),ie.intensity=28,ie.shadow.needsUpdate=!Ue):u&&(dn&&Sn.position.set(27,Me+2.93,s.z),Pa.forEach((d,m)=>{d.position.set(m<2?25.3:28.8,Me+2.63,s.z+(m%2?1.67:-1.67)),d.color.set([16711745,16717641,16713266,6638335][m]),d.intensity=18+4*Math.sin(Ee*6.7+m)}),ie.position.set(29.9,.22,s.z),ie.target.position.set(27.6+1.6*Math.sin(Ee),Me,s.z+2.2*Math.sin(Ee*1.3)),ie.color.set(16716890),ie.shadow.needsUpdate=!Ue)}for(const{tile:u,venue:d}of Pf){const m=1.65+.27*Math.sin(Ee*2.2+d.z);u.material.color.setRGB(m,m,m)}}const Py=new Q0,Tr=new C;_y.then(async()=>{Wa(96,"Preparing lights and reflections"),await new Promise(i=>requestAnimationFrame(()=>i())),await Xe.compileAsync?.(_e,Nt),Xe.render(_e,Nt),Wa(100,"Ready"),requestAnimationFrame(()=>{QM.remove(),Yn(),kn=!0,Xe.setAnimationLoop(Uy)})}).catch(i=>{console.error(i),_f.textContent="Could not load the street. Check your connection and retry.",document.querySelector("#retry").hidden=!1});function Uy(){const i=Math.min(Py.getDelta(),.06);if(De){ay(i);return}if(Ie>=0){Xe.render(_e,Nt);return}Tr.set($i.x+Number(ai.has("KeyD"))-Number(ai.has("KeyA")),0,$i.y+Number(ai.has("KeyS"))-Number(ai.has("KeyW"))),Tr.clampLength(0,1).applyAxisAngle(Nt.up,Nt.rotation.y);const t=Dt.x,e=Dt.z;Cy(i),mo(i,Dt.x-t,Dt.z-e),ud(i),fd(),Ry(i,Ee),My(Tr.lengthSq()>.001),Xe.render(_e,Nt)}
