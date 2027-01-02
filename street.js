(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const tp="harpy",ep="HARPY",np=[1.52,.009,.78,-.42],ip=[2.18,-8.25],sp=5,rp={harpy:[["assets/aa38a955-543f-468d-85a6-46c63e0085d9/4b3b807e-6440-4df5-9d62-0db2326f0550.bin",7e5,"1f08f6c5935d"],["assets/aa38a955-543f-468d-85a6-46c63e0085d9/d75c22a7-eb91-4a0f-97a5-102cb04d2010.bin",392274,"019946ea4f8f"]]},sh={id:tp,title:ep,spawn:np,goal:ip,pause:sp,parts:rp};const rh="180",op=0,nu=1,ap=2,Of=1,zf=2,Si=3,Ii=0,xn=1,ke=2,Zi=0,As=1,jn=2,iu=3,su=4,lp=5,ys=100,cp=101,hp=102,up=103,fp=104,dp=200,pp=201,mp=202,gp=203,nc=204,ic=205,vp=206,xp=207,Mp=208,yp=209,_p=210,Sp=211,bp=212,Ap=213,wp=214,sc=0,rc=1,oc=2,mr=3,ac=4,lc=5,cc=6,hc=7,Ga=0,Ep=1,Wa=2,Qi=0,Tp=1,Bf=2,Rp=3,Cp=4,Pp=5,Ip=6,Up=7,ru="attached",Lp="detached",kf=300,gr=301,vr=302,ba=303,uc=304,qa=306,Cs=1e3,Ss=1001,Aa=1002,Pn=1003,Dp=1004,Uo=1005,Tn=1006,ll=1007,ui=1008,dn=1009,Vf=1010,Hf=1011,ho=1012,oh=1013,Ps=1014,ni=1015,Fs=1016,ah=1017,lh=1018,uo=1020,Gf=35902,Wf=35899,qf=1021,Xf=1022,Rn=1023,fo=1026,po=1027,ch=1028,hh=1029,jf=1030,uh=1031,fh=1033,ua=33776,fa=33777,da=33778,pa=33779,fc=35840,dc=35841,pc=35842,mc=35843,gc=36196,vc=37492,xc=37496,Mc=37808,yc=37809,_c=37810,Sc=37811,bc=37812,Ac=37813,wc=37814,Ec=37815,Tc=37816,Rc=37817,Cc=37818,Pc=37819,Ic=37820,Uc=37821,Lc=36492,Dc=36494,Nc=36495,Fc=36283,Oc=36284,zc=36285,Bc=36286,Np=3200,Fp=3201,Xa=0,Op=1,ji="",ze="srgb",xr="srgb-linear",wa="linear",me="srgb",Bs=7680,ou=519,zp=512,Bp=513,kp=514,Kf=515,Vp=516,Hp=517,Gp=518,Wp=519,kc=35044,au="300 es",fi=2e3,Ea=2001;class Er{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let lu=1234567;const no=Math.PI/180,Mr=180/Math.PI;function di(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]+"-"+en[t&255]+en[t>>8&255]+"-"+en[t>>16&15|64]+en[t>>24&255]+"-"+en[e&63|128]+en[e>>8&255]+"-"+en[e>>16&255]+en[e>>24&255]+en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]).toLowerCase()}function Zt(n,t,e){return Math.max(t,Math.min(e,n))}function dh(n,t){return(n%t+t)%t}function qp(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Xp(n,t,e){return n!==t?(e-n)/(t-n):0}function io(n,t,e){return(1-e)*n+e*t}function jp(n,t,e,i){return io(n,t,1-Math.exp(-e*i))}function Kp(n,t=1){return t-Math.abs(dh(n,t*2)-t)}function Yp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Jp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Zp(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Qp(n,t){return n+Math.random()*(t-n)}function $p(n){return n*(.5-Math.random())}function tm(n){n!==void 0&&(lu=n);let t=lu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function em(n){return n*no}function nm(n){return n*Mr}function im(n){return(n&n-1)===0&&n!==0}function sm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function rm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function om(n,t,e,i,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),f=o((t-i)/2),d=r((i-t)/2),x=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*u,l*f,a*c);break;case"YZY":n.set(l*f,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*f,a*h,a*c);break;case"XZX":n.set(a*h,l*x,l*d,a*c);break;case"YXY":n.set(l*d,a*h,l*x,a*c);break;case"ZYZ":n.set(l*x,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ti(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function fe(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Dt={DEG2RAD:no,RAD2DEG:Mr,generateUUID:di,clamp:Zt,euclideanModulo:dh,mapLinear:qp,inverseLerp:Xp,lerp:io,damp:jp,pingpong:Kp,smoothstep:Yp,smootherstep:Jp,randInt:Zp,randFloat:Qp,randFloatSpread:$p,seededRandom:tm,degToRad:em,radToDeg:nm,isPowerOfTwo:im,ceilPowerOfTwo:sm,floorPowerOfTwo:rm,setQuaternionFromProperEuler:om,normalize:fe,denormalize:ti};class ct{constructor(t=0,e=0){ct.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Zt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class es{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3];const f=r[o+0],d=r[o+1],x=r[o+2],M=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=x,t[e+3]=M;return}if(u!==M||l!==f||c!==d||h!==x){let v=1-a;const m=l*f+c*d+h*x+u*M,y=m>=0?1:-1,b=1-m*m;if(b>Number.EPSILON){const w=Math.sqrt(b),A=Math.atan2(w,m*y);v=Math.sin(v*A)/w,a=Math.sin(a*A)/w}const S=a*y;if(l=l*v+f*S,c=c*v+d*S,h=h*v+x*S,u=u*v+M*S,v===1-a){const w=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=w,c*=w,h*=w,u*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],x=r[o+3];return t[e]=a*x+h*u+l*d-c*f,t[e+1]=l*x+h*f+c*u-a*d,t[e+2]=c*x+h*d+a*f-l*u,t[e+3]=h*x-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),d=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*x,this._y=c*d*u-f*h*x,this._z=c*h*x+f*d*u,this._w=c*h*u-f*d*x;break;case"YXZ":this._x=f*h*u+c*d*x,this._y=c*d*u-f*h*x,this._z=c*h*x-f*d*u,this._w=c*h*u+f*d*x;break;case"ZXY":this._x=f*h*u-c*d*x,this._y=c*d*u+f*h*x,this._z=c*h*x+f*d*u,this._w=c*h*u-f*d*x;break;case"ZYX":this._x=f*h*u-c*d*x,this._y=c*d*u+f*h*x,this._z=c*h*x-f*d*u,this._w=c*h*u+f*d*x;break;case"YZX":this._x=f*h*u+c*d*x,this._y=c*d*u+f*h*x,this._z=c*h*x-f*d*u,this._w=c*h*u-f*d*x;break;case"XZY":this._x=f*h*u-c*d*x,this._y=c*d*u-f*h*x,this._z=c*h*x+f*d*u,this._w=c*h*u+f*d*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>u){const d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){const d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zt(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(t=0,e=0,i=0){U.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(cu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(cu.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return cl.copy(this).projectOnVector(t),this.sub(cl)}reflect(t){return this.sub(cl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Zt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const cl=new U,cu=new es;class Yt{constructor(t,e,i,s,r,o,a,l,c){Yt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],x=i[8],M=s[0],v=s[3],m=s[6],y=s[1],b=s[4],S=s[7],w=s[2],A=s[5],P=s[8];return r[0]=o*M+a*y+l*w,r[3]=o*v+a*b+l*A,r[6]=o*m+a*S+l*P,r[1]=c*M+h*y+u*w,r[4]=c*v+h*b+u*A,r[7]=c*m+h*S+u*P,r[2]=f*M+d*y+x*w,r[5]=f*v+d*b+x*A,r[8]=f*m+d*S+x*P,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,x=e*u+i*f+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/x;return t[0]=u*M,t[1]=(s*c-h*i)*M,t[2]=(a*i-s*o)*M,t[3]=f*M,t[4]=(h*e-s*l)*M,t[5]=(s*r-a*e)*M,t[6]=d*M,t[7]=(i*l-c*e)*M,t[8]=(o*e-i*r)*M,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(hl.makeScale(t,e)),this}rotate(t){return this.premultiply(hl.makeRotation(-t)),this}translate(t,e){return this.premultiply(hl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const hl=new Yt;function Yf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function mo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function am(){const n=mo("canvas");return n.style.display="block",n}const hu={};function go(n){n in hu||(hu[n]=!0,console.warn(n))}function lm(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const uu=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fu=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cm(){const n={enabled:!0,workingColorSpace:xr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===me&&(s.r=Ri(s.r),s.g=Ri(s.g),s.b=Ri(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===me&&(s.r=fr(s.r),s.g=fr(s.g),s.b=fr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ji?wa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return go("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return go("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[xr]:{primaries:t,whitePoint:i,transfer:wa,toXYZ:uu,fromXYZ:fu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:t,whitePoint:i,transfer:me,toXYZ:uu,fromXYZ:fu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),n}const le=cm();function Ri(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function fr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let ks;class hm{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ks===void 0&&(ks=mo("canvas")),ks.width=t.width,ks.height=t.height;const s=ks.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ks}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=mo("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ri(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ri(e[i]/255)*255):e[i]=Ri(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let um=0;class ph{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=di(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ul(s[o].image)):r.push(ul(s[o]))}else r=ul(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function ul(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?hm.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let fm=0;const fl=new U;class $e extends Er{constructor(t=$e.DEFAULT_IMAGE,e=$e.DEFAULT_MAPPING,i=Ss,s=Ss,r=Tn,o=ui,a=Rn,l=dn,c=$e.DEFAULT_ANISOTROPY,h=ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=di(),this.name="",this.source=new ph(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(fl).x}get height(){return this.source.getSize(fl).y}get depth(){return this.source.getSize(fl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==kf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Cs:t.x=t.x-Math.floor(t.x);break;case Ss:t.x=t.x<0?0:1;break;case Aa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Cs:t.y=t.y-Math.floor(t.y);break;case Ss:t.y=t.y<0?0:1;break;case Aa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=kf;$e.DEFAULT_ANISOTROPY=1;class oe{constructor(t=0,e=0,i=0,s=1){oe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],x=l[9],M=l[2],v=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-M)<.01&&Math.abs(x-v)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+M)<.1&&Math.abs(x+v)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(c+1)/2,S=(d+1)/2,w=(m+1)/2,A=(h+f)/4,P=(u+M)/4,R=(x+v)/4;return b>S&&b>w?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=A/i,r=P/i):S>w?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=A/s,r=R/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=P/r,s=R/r),this.set(i,s,r,e),this}let y=Math.sqrt((v-x)*(v-x)+(u-M)*(u-M)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(v-x)/y,this.y=(u-M)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this.w=Zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this.w=Zt(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class dm extends Er{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new oe(0,0,t,e),this.scissorTest=!1,this.viewport=new oe(0,0,t,e);const s={width:t,height:e,depth:i.depth},r=new $e(s);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:Tn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new ph(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ns extends dm{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Jf extends $e{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=Ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class pm extends $e{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=Ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class rs{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Jn):Jn.fromBufferAttribute(r,o),Jn.applyMatrix4(t.matrixWorld),this.expandByPoint(Jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Lo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Lo.copy(i.boundingBox)),Lo.applyMatrix4(t.matrixWorld),this.union(Lo)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Jn),Jn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Nr),Do.subVectors(this.max,Nr),Vs.subVectors(t.a,Nr),Hs.subVectors(t.b,Nr),Gs.subVectors(t.c,Nr),zi.subVectors(Hs,Vs),Bi.subVectors(Gs,Hs),ls.subVectors(Vs,Gs);let e=[0,-zi.z,zi.y,0,-Bi.z,Bi.y,0,-ls.z,ls.y,zi.z,0,-zi.x,Bi.z,0,-Bi.x,ls.z,0,-ls.x,-zi.y,zi.x,0,-Bi.y,Bi.x,0,-ls.y,ls.x,0];return!dl(e,Vs,Hs,Gs,Do)||(e=[1,0,0,0,1,0,0,0,1],!dl(e,Vs,Hs,Gs,Do))?!1:(No.crossVectors(zi,Bi),e=[No.x,No.y,No.z],dl(e,Vs,Hs,Gs,Do))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(vi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const vi=[new U,new U,new U,new U,new U,new U,new U,new U],Jn=new U,Lo=new rs,Vs=new U,Hs=new U,Gs=new U,zi=new U,Bi=new U,ls=new U,Nr=new U,Do=new U,No=new U,cs=new U;function dl(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){cs.fromArray(n,r);const a=s.x*Math.abs(cs.x)+s.y*Math.abs(cs.y)+s.z*Math.abs(cs.z),l=t.dot(cs),c=e.dot(cs),h=i.dot(cs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const mm=new rs,Fr=new U,pl=new U;class Di{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):mm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Fr.subVectors(t,this.center);const e=Fr.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Fr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(pl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Fr.copy(t.center).add(pl)),this.expandByPoint(Fr.copy(t.center).sub(pl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const xi=new U,ml=new U,Fo=new U,ki=new U,gl=new U,Oo=new U,vl=new U;class ja{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xi.copy(this.origin).addScaledVector(this.direction,e),xi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ml.copy(t).add(e).multiplyScalar(.5),Fo.copy(e).sub(t).normalize(),ki.copy(this.origin).sub(ml);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Fo),a=ki.dot(this.direction),l=-ki.dot(Fo),c=ki.lengthSq(),h=Math.abs(1-o*o);let u,f,d,x;if(h>0)if(u=o*l-a,f=o*a-l,x=r*h,u>=0)if(f>=-x)if(f<=x){const M=1/h;u*=M,f*=M,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-x?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=x?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ml).addScaledVector(Fo,f),d}intersectSphere(t,e){xi.subVectors(t.center,this.origin);const i=xi.dot(this.direction),s=xi.dot(xi)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,xi)!==null}intersectTriangle(t,e,i,s,r){gl.subVectors(e,t),Oo.subVectors(i,t),vl.crossVectors(gl,Oo);let o=this.direction.dot(vl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ki.subVectors(this.origin,t);const l=a*this.direction.dot(Oo.crossVectors(ki,Oo));if(l<0)return null;const c=a*this.direction.dot(gl.cross(ki));if(c<0||l+c>o)return null;const h=-a*ki.dot(vl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ee{constructor(t,e,i,s,r,o,a,l,c,h,u,f,d,x,M,v){ee.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,f,d,x,M,v)}set(t,e,i,s,r,o,a,l,c,h,u,f,d,x,M,v){const m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=x,m[11]=M,m[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ee().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/Ws.setFromMatrixColumn(t,0).length(),r=1/Ws.setFromMatrixColumn(t,1).length(),o=1/Ws.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=o*h,d=o*u,x=a*h,M=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+x*c,e[5]=f-M*c,e[9]=-a*l,e[2]=M-f*c,e[6]=x+d*c,e[10]=o*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,x=c*h,M=c*u;e[0]=f+M*a,e[4]=x*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-x,e[6]=M+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,x=c*h,M=c*u;e[0]=f-M*a,e[4]=-o*u,e[8]=x+d*a,e[1]=d+x*a,e[5]=o*h,e[9]=M-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*h,d=o*u,x=a*h,M=a*u;e[0]=l*h,e[4]=x*c-d,e[8]=f*c+M,e[1]=l*u,e[5]=M*c+f,e[9]=d*c-x,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,d=o*c,x=a*l,M=a*c;e[0]=l*h,e[4]=M-f*u,e[8]=x*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+x,e[10]=f-M*u}else if(t.order==="XZY"){const f=o*l,d=o*c,x=a*l,M=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+M,e[5]=o*h,e[9]=d*u-x,e[2]=x*u-d,e[6]=a*h,e[10]=M*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gm,t,vm)}lookAt(t,e,i){const s=this.elements;return Sn.subVectors(t,e),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),Vi.crossVectors(i,Sn),Vi.lengthSq()===0&&(Math.abs(i.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),Vi.crossVectors(i,Sn)),Vi.normalize(),zo.crossVectors(Sn,Vi),s[0]=Vi.x,s[4]=zo.x,s[8]=Sn.x,s[1]=Vi.y,s[5]=zo.y,s[9]=Sn.y,s[2]=Vi.z,s[6]=zo.z,s[10]=Sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],x=i[2],M=i[6],v=i[10],m=i[14],y=i[3],b=i[7],S=i[11],w=i[15],A=s[0],P=s[4],R=s[8],g=s[12],p=s[1],_=s[5],E=s[9],L=s[13],I=s[2],N=s[6],z=s[10],W=s[14],k=s[3],Z=s[7],tt=s[11],ht=s[15];return r[0]=o*A+a*p+l*I+c*k,r[4]=o*P+a*_+l*N+c*Z,r[8]=o*R+a*E+l*z+c*tt,r[12]=o*g+a*L+l*W+c*ht,r[1]=h*A+u*p+f*I+d*k,r[5]=h*P+u*_+f*N+d*Z,r[9]=h*R+u*E+f*z+d*tt,r[13]=h*g+u*L+f*W+d*ht,r[2]=x*A+M*p+v*I+m*k,r[6]=x*P+M*_+v*N+m*Z,r[10]=x*R+M*E+v*z+m*tt,r[14]=x*g+M*L+v*W+m*ht,r[3]=y*A+b*p+S*I+w*k,r[7]=y*P+b*_+S*N+w*Z,r[11]=y*R+b*E+S*z+w*tt,r[15]=y*g+b*L+S*W+w*ht,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],x=t[3],M=t[7],v=t[11],m=t[15];return x*(+r*l*u-s*c*u-r*a*f+i*c*f+s*a*d-i*l*d)+M*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+v*(+e*c*u-e*a*d-r*o*u+i*o*d+r*a*h-i*c*h)+m*(-s*a*h-e*l*u+e*a*f+s*o*u-i*o*f+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],x=t[12],M=t[13],v=t[14],m=t[15],y=u*v*c-M*f*c+M*l*d-a*v*d-u*l*m+a*f*m,b=x*f*c-h*v*c-x*l*d+o*v*d+h*l*m-o*f*m,S=h*M*c-x*u*c+x*a*d-o*M*d-h*a*m+o*u*m,w=x*u*l-h*M*l-x*a*f+o*M*f+h*a*v-o*u*v,A=e*y+i*b+s*S+r*w;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/A;return t[0]=y*P,t[1]=(M*f*r-u*v*r-M*s*d+i*v*d+u*s*m-i*f*m)*P,t[2]=(a*v*r-M*l*r+M*s*c-i*v*c-a*s*m+i*l*m)*P,t[3]=(u*l*r-a*f*r-u*s*c+i*f*c+a*s*d-i*l*d)*P,t[4]=b*P,t[5]=(h*v*r-x*f*r+x*s*d-e*v*d-h*s*m+e*f*m)*P,t[6]=(x*l*r-o*v*r-x*s*c+e*v*c+o*s*m-e*l*m)*P,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*d+e*l*d)*P,t[8]=S*P,t[9]=(x*u*r-h*M*r-x*i*d+e*M*d+h*i*m-e*u*m)*P,t[10]=(o*M*r-x*a*r+x*i*c-e*M*c-o*i*m+e*a*m)*P,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*d-e*a*d)*P,t[12]=w*P,t[13]=(h*M*s-x*u*s+x*i*f-e*M*f-h*i*v+e*u*v)*P,t[14]=(x*a*s-o*M*s-x*i*l+e*M*l+o*i*v-e*a*v)*P,t[15]=(o*u*s-h*a*s+h*i*l-e*u*l-o*i*f+e*a*f)*P,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,x=r*u,M=o*h,v=o*u,m=a*u,y=l*c,b=l*h,S=l*u,w=i.x,A=i.y,P=i.z;return s[0]=(1-(M+m))*w,s[1]=(d+S)*w,s[2]=(x-b)*w,s[3]=0,s[4]=(d-S)*A,s[5]=(1-(f+m))*A,s[6]=(v+y)*A,s[7]=0,s[8]=(x+b)*P,s[9]=(v-y)*P,s[10]=(1-(f+M))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=Ws.set(s[0],s[1],s[2]).length();const o=Ws.set(s[4],s[5],s[6]).length(),a=Ws.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Zn.copy(this);const c=1/r,h=1/o,u=1/a;return Zn.elements[0]*=c,Zn.elements[1]*=c,Zn.elements[2]*=c,Zn.elements[4]*=h,Zn.elements[5]*=h,Zn.elements[6]*=h,Zn.elements[8]*=u,Zn.elements[9]*=u,Zn.elements[10]*=u,e.setFromRotationMatrix(Zn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=fi,l=!1){const c=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s);let x,M;if(l)x=r/(o-r),M=o*r/(o-r);else if(a===fi)x=-(o+r)/(o-r),M=-2*o*r/(o-r);else if(a===Ea)x=-o/(o-r),M=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=fi,l=!1){const c=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s);let x,M;if(l)x=1/(o-r),M=o/(o-r);else if(a===fi)x=-2/(o-r),M=-(o+r)/(o-r);else if(a===Ea)x=-1/(o-r),M=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=x,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Ws=new U,Zn=new ee,gm=new U(0,0,0),vm=new U(1,1,1),Vi=new U,zo=new U,Sn=new U,du=new ee,pu=new es;class Mn{constructor(t=0,e=0,i=0,s=Mn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Zt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return du.makeRotationFromQuaternion(t),this.setFromRotationMatrix(du,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return pu.setFromEuler(this),this.setFromQuaternion(pu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Mn.DEFAULT_ORDER="XYZ";class Zf{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let xm=0;const mu=new U,qs=new es,Mi=new ee,Bo=new U,Or=new U,Mm=new U,ym=new es,gu=new U(1,0,0),vu=new U(0,1,0),xu=new U(0,0,1),Mu={type:"added"},_m={type:"removed"},Xs={type:"childadded",child:null},xl={type:"childremoved",child:null};class ge extends Er{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ge.DEFAULT_UP.clone();const t=new U,e=new Mn,i=new es,s=new U(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ee},normalMatrix:{value:new Yt}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=ge.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return qs.setFromAxisAngle(t,e),this.quaternion.multiply(qs),this}rotateOnWorldAxis(t,e){return qs.setFromAxisAngle(t,e),this.quaternion.premultiply(qs),this}rotateX(t){return this.rotateOnAxis(gu,t)}rotateY(t){return this.rotateOnAxis(vu,t)}rotateZ(t){return this.rotateOnAxis(xu,t)}translateOnAxis(t,e){return mu.copy(t).applyQuaternion(this.quaternion),this.position.add(mu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(gu,t)}translateY(t){return this.translateOnAxis(vu,t)}translateZ(t){return this.translateOnAxis(xu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Bo.copy(t):Bo.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(Or,Bo,this.up):Mi.lookAt(Bo,Or,this.up),this.quaternion.setFromRotationMatrix(Mi),s&&(Mi.extractRotation(s.matrixWorld),qs.setFromRotationMatrix(Mi),this.quaternion.premultiply(qs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mu),Xs.child=t,this.dispatchEvent(Xs),Xs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(_m),xl.child=t,this.dispatchEvent(xl),xl.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Mi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mu),Xs.child=t,this.dispatchEvent(Xs),Xs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,t,Mm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,ym,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),x=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}ge.DEFAULT_UP=new U(0,1,0);ge.DEFAULT_MATRIX_AUTO_UPDATE=!0;ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Qn=new U,yi=new U,Ml=new U,_i=new U,js=new U,Ks=new U,yu=new U,yl=new U,_l=new U,Sl=new U,bl=new oe,Al=new oe,wl=new oe;class Hn{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Qn.subVectors(t,e),s.cross(Qn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Qn.subVectors(s,e),yi.subVectors(i,e),Ml.subVectors(t,e);const o=Qn.dot(Qn),a=Qn.dot(yi),l=Qn.dot(Ml),c=yi.dot(yi),h=yi.dot(Ml),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(c*l-a*h)*f,x=(o*h-a*l)*f;return r.set(1-d-x,x,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,_i)===null?!1:_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,_i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,_i.x),l.addScaledVector(o,_i.y),l.addScaledVector(a,_i.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return bl.setScalar(0),Al.setScalar(0),wl.setScalar(0),bl.fromBufferAttribute(t,e),Al.fromBufferAttribute(t,i),wl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(bl,r.x),o.addScaledVector(Al,r.y),o.addScaledVector(wl,r.z),o}static isFrontFacing(t,e,i,s){return Qn.subVectors(i,e),yi.subVectors(t,e),Qn.cross(yi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Qn.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),Qn.cross(yi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Hn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Hn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return Hn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return Hn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Hn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;js.subVectors(s,i),Ks.subVectors(r,i),yl.subVectors(t,i);const l=js.dot(yl),c=Ks.dot(yl);if(l<=0&&c<=0)return e.copy(i);_l.subVectors(t,s);const h=js.dot(_l),u=Ks.dot(_l);if(h>=0&&u<=h)return e.copy(s);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(js,o);Sl.subVectors(t,r);const d=js.dot(Sl),x=Ks.dot(Sl);if(x>=0&&d<=x)return e.copy(r);const M=d*c-l*x;if(M<=0&&c>=0&&x<=0)return a=c/(c-x),e.copy(i).addScaledVector(Ks,a);const v=h*x-d*u;if(v<=0&&u-h>=0&&d-x>=0)return yu.subVectors(r,s),a=(u-h)/(u-h+(d-x)),e.copy(s).addScaledVector(yu,a);const m=1/(v+M+f);return o=M*m,a=f*m,e.copy(i).addScaledVector(js,o).addScaledVector(Ks,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Qf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hi={h:0,s:0,l:0},ko={h:0,s:0,l:0};function El(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class It{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=i,le.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=le.workingColorSpace){if(t=dh(t,1),e=Zt(e,0,1),i=Zt(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=El(o,r,t+1/3),this.g=El(o,r,t),this.b=El(o,r,t-1/3)}return le.colorSpaceToWorking(this,s),this}setStyle(t,e=ze){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ze){const i=Qf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ri(t.r),this.g=Ri(t.g),this.b=Ri(t.b),this}copyLinearToSRGB(t){return this.r=fr(t.r),this.g=fr(t.g),this.b=fr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ze){return le.workingToColorSpace(nn.copy(this),t),Math.round(Zt(nn.r*255,0,255))*65536+Math.round(Zt(nn.g*255,0,255))*256+Math.round(Zt(nn.b*255,0,255))}getHexString(t=ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(nn.copy(this),e);const i=nn.r,s=nn.g,r=nn.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(nn.copy(this),e),t.r=nn.r,t.g=nn.g,t.b=nn.b,t}getStyle(t=ze){le.workingToColorSpace(nn.copy(this),t);const e=nn.r,i=nn.g,s=nn.b;return t!==ze?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Hi),this.setHSL(Hi.h+t,Hi.s+e,Hi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Hi),t.getHSL(ko);const i=io(Hi.h,ko.h,e),s=io(Hi.s,ko.s,e),r=io(Hi.l,ko.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const nn=new It;It.NAMES=Qf;let Sm=0;class mi extends Er{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=di(),this.name="",this.type="Material",this.blending=As,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nc,this.blendDst=ic,this.blendEquation=ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ou,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bs,this.stencilZFail=Bs,this.stencilZPass=Bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==As&&(i.blending=this.blending),this.side!==Ii&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==nc&&(i.blendSrc=this.blendSrc),this.blendDst!==ic&&(i.blendDst=this.blendDst),this.blendEquation!==ys&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==mr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ou&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Bs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Bs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Wt extends mi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=Ga,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const wi=bm();function bm(){const n=new ArrayBuffer(4),t=new Float32Array(n),e=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(i[l]=0,i[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,s[l]=24,s[l|256]=24):(i[l]=31744,i[l|256]=64512,s[l]=13,s[l|256]=13)}const r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function Am(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=Zt(n,-65504,65504),wi.floatView[0]=n;const t=wi.uint32View[0],e=t>>23&511;return wi.baseTable[e]+((t&8388607)>>wi.shiftTable[e])}function wm(n){const t=n>>10;return wi.uint32View[0]=wi.mantissaTable[wi.offsetTable[t]+(n&1023)]+wi.exponentTable[t],wi.floatView[0]}class Em{static toHalfFloat(t){return Am(t)}static fromHalfFloat(t){return wm(t)}}const He=new U,Vo=new ct;let Tm=0;class Ie{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Tm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=kc,this.updateRanges=[],this.gpuType=ni,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Vo.fromBufferAttribute(this,e),Vo.applyMatrix3(t),this.setXY(e,Vo.x,Vo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=ti(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=fe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ti(e,this.array)),e}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ti(e,this.array)),e}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ti(e,this.array)),e}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ti(e,this.array)),e}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),i=fe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),i=fe(i,this.array),s=fe(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),i=fe(i,this.array),s=fe(s,this.array),r=fe(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==kc&&(t.usage=this.usage),t}}class $f extends Ie{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class td extends Ie{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class ie extends Ie{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Rm=0;const Fn=new ee,Tl=new ge,Ys=new U,bn=new rs,zr=new rs,Ye=new U;class Re extends Er{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Yf(t)?td:$f)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Yt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Fn.makeRotationFromQuaternion(t),this.applyMatrix4(Fn),this}rotateX(t){return Fn.makeRotationX(t),this.applyMatrix4(Fn),this}rotateY(t){return Fn.makeRotationY(t),this.applyMatrix4(Fn),this}rotateZ(t){return Fn.makeRotationZ(t),this.applyMatrix4(Fn),this}translate(t,e,i){return Fn.makeTranslation(t,e,i),this.applyMatrix4(Fn),this}scale(t,e,i){return Fn.makeScale(t,e,i),this.applyMatrix4(Fn),this}lookAt(t){return Tl.lookAt(t),Tl.updateMatrix(),this.applyMatrix4(Tl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ys).negate(),this.translate(Ys.x,Ys.y,Ys.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ie(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];bn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ye.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(Ye),Ye.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(Ye)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Di);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const i=this.boundingSphere.center;if(bn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];zr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ye.addVectors(bn.min,zr.min),bn.expandByPoint(Ye),Ye.addVectors(bn.max,zr.max),bn.expandByPoint(Ye)):(bn.expandByPoint(zr.min),bn.expandByPoint(zr.max))}bn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ye.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ye));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ye.fromBufferAttribute(a,c),l&&(Ys.fromBufferAttribute(t,c),Ye.add(Ys)),s=Math.max(s,i.distanceToSquared(Ye))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ie(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<i.count;R++)a[R]=new U,l[R]=new U;const c=new U,h=new U,u=new U,f=new ct,d=new ct,x=new ct,M=new U,v=new U;function m(R,g,p){c.fromBufferAttribute(i,R),h.fromBufferAttribute(i,g),u.fromBufferAttribute(i,p),f.fromBufferAttribute(r,R),d.fromBufferAttribute(r,g),x.fromBufferAttribute(r,p),h.sub(c),u.sub(c),d.sub(f),x.sub(f);const _=1/(d.x*x.y-x.x*d.y);isFinite(_)&&(M.copy(h).multiplyScalar(x.y).addScaledVector(u,-d.y).multiplyScalar(_),v.copy(u).multiplyScalar(d.x).addScaledVector(h,-x.x).multiplyScalar(_),a[R].add(M),a[g].add(M),a[p].add(M),l[R].add(v),l[g].add(v),l[p].add(v))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let R=0,g=y.length;R<g;++R){const p=y[R],_=p.start,E=p.count;for(let L=_,I=_+E;L<I;L+=3)m(t.getX(L+0),t.getX(L+1),t.getX(L+2))}const b=new U,S=new U,w=new U,A=new U;function P(R){w.fromBufferAttribute(s,R),A.copy(w);const g=a[R];b.copy(g),b.sub(w.multiplyScalar(w.dot(g))).normalize(),S.crossVectors(A,g);const _=S.dot(l[R])<0?-1:1;o.setXYZW(R,b.x,b.y,b.z,_)}for(let R=0,g=y.length;R<g;++R){const p=y[R],_=p.start,E=p.count;for(let L=_,I=_+E;L<I;L+=3)P(t.getX(L+0)),P(t.getX(L+1)),P(t.getX(L+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ie(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,h=new U,u=new U;if(t)for(let f=0,d=t.count;f<d;f+=3){const x=t.getX(f+0),M=t.getX(f+1),v=t.getX(f+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,M),o.fromBufferAttribute(e,v),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,x),l.fromBufferAttribute(i,M),c.fromBufferAttribute(i,v),a.add(h),l.add(h),c.add(h),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(v,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ye.fromBufferAttribute(t,e),Ye.normalize(),t.setXYZ(e,Ye.x,Ye.y,Ye.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h);let d=0,x=0;for(let M=0,v=l.length;M<v;M++){a.isInterleavedBufferAttribute?d=l[M]*a.data.stride+a.offset:d=l[M]*h;for(let m=0;m<h;m++)f[x++]=c[d++]}return new Ie(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Re,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,i);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const _u=new ee,hs=new ja,Ho=new Di,Su=new U,Go=new U,Wo=new U,qo=new U,Rl=new U,Xo=new U,bu=new U,jo=new U;class Ee extends ge{constructor(t=new Re,e=new Wt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Xo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(Rl.fromBufferAttribute(u,t),o?Xo.addScaledVector(Rl,h):Xo.addScaledVector(Rl.sub(e),h))}e.add(Xo)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ho.copy(i.boundingSphere),Ho.applyMatrix4(r),hs.copy(t.ray).recast(t.near),!(Ho.containsPoint(hs.origin)===!1&&(hs.intersectSphere(Ho,Su)===null||hs.origin.distanceToSquared(Su)>(t.far-t.near)**2))&&(_u.copy(r).invert(),hs.copy(t.ray).applyMatrix4(_u),!(i.boundingBox!==null&&hs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,hs)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,M=f.length;x<M;x++){const v=f[x],m=o[v.materialIndex],y=Math.max(v.start,d.start),b=Math.min(a.count,Math.min(v.start+v.count,d.start+d.count));for(let S=y,w=b;S<w;S+=3){const A=a.getX(S),P=a.getX(S+1),R=a.getX(S+2);s=Ko(this,m,t,i,c,h,u,A,P,R),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{const x=Math.max(0,d.start),M=Math.min(a.count,d.start+d.count);for(let v=x,m=M;v<m;v+=3){const y=a.getX(v),b=a.getX(v+1),S=a.getX(v+2);s=Ko(this,o,t,i,c,h,u,y,b,S),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,M=f.length;x<M;x++){const v=f[x],m=o[v.materialIndex],y=Math.max(v.start,d.start),b=Math.min(l.count,Math.min(v.start+v.count,d.start+d.count));for(let S=y,w=b;S<w;S+=3){const A=S,P=S+1,R=S+2;s=Ko(this,m,t,i,c,h,u,A,P,R),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{const x=Math.max(0,d.start),M=Math.min(l.count,d.start+d.count);for(let v=x,m=M;v<m;v+=3){const y=v,b=v+1,S=v+2;s=Ko(this,o,t,i,c,h,u,y,b,S),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}}}function Cm(n,t,e,i,s,r,o,a){let l;if(t.side===xn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Ii,a),l===null)return null;jo.copy(a),jo.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(jo);return c<e.near||c>e.far?null:{distance:c,point:jo.clone(),object:n}}function Ko(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Go),n.getVertexPosition(l,Wo),n.getVertexPosition(c,qo);const h=Cm(n,t,e,i,Go,Wo,qo,bu);if(h){const u=new U;Hn.getBarycoord(bu,Go,Wo,qo,u),s&&(h.uv=Hn.getInterpolatedAttribute(s,a,l,c,u,new ct)),r&&(h.uv1=Hn.getInterpolatedAttribute(r,a,l,c,u,new ct)),o&&(h.normal=Hn.getInterpolatedAttribute(o,a,l,c,u,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new U,materialIndex:0};Hn.getNormal(Go,Wo,qo,f.normal),h.face=f,h.barycoord=u}return h}class Gn extends Re{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let f=0,d=0;x("z","y","x",-1,-1,i,e,t,o,r,0),x("z","y","x",1,-1,i,e,-t,o,r,1),x("x","z","y",1,1,t,i,e,s,o,2),x("x","z","y",1,-1,t,i,-e,s,o,3),x("x","y","z",1,-1,t,e,i,s,r,4),x("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ie(c,3)),this.setAttribute("normal",new ie(h,3)),this.setAttribute("uv",new ie(u,2));function x(M,v,m,y,b,S,w,A,P,R,g){const p=S/P,_=w/R,E=S/2,L=w/2,I=A/2,N=P+1,z=R+1;let W=0,k=0;const Z=new U;for(let tt=0;tt<z;tt++){const ht=tt*_-L;for(let At=0;At<N;At++){const Ut=At*p-E;Z[M]=Ut*y,Z[v]=ht*b,Z[m]=I,c.push(Z.x,Z.y,Z.z),Z[M]=0,Z[v]=0,Z[m]=A>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(At/P),u.push(1-tt/R),W+=1}}for(let tt=0;tt<R;tt++)for(let ht=0;ht<P;ht++){const At=f+ht+N*tt,Ut=f+ht+N*(tt+1),Ht=f+(ht+1)+N*(tt+1),Gt=f+(ht+1)+N*tt;l.push(At,Ut,Gt),l.push(Ut,Ht,Gt),k+=6}a.addGroup(d,k,g),d+=k,f+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function yr(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function hn(n){const t={};for(let e=0;e<n.length;e++){const i=yr(n[e]);for(const s in i)t[s]=i[s]}return t}function Pm(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function ed(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}const nd={clone:yr,merge:hn};var Im=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Um=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ri extends mi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Im,this.fragmentShader=Um,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=yr(t.uniforms),this.uniformsGroups=Pm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class id extends ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Gi=new U,Au=new ct,wu=new ct;class un extends id{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Mr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(no*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Mr*2*Math.atan(Math.tan(no*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z)}getViewSize(t,e){return this.getViewBounds(t,Au,wu),e.subVectors(wu,Au)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(no*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Js=-90,Zs=1;class Lm extends ge{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new un(Js,Zs,t,e);s.layers=this.layers,this.add(s);const r=new un(Js,Zs,t,e);r.layers=this.layers,this.add(r);const o=new un(Js,Zs,t,e);o.layers=this.layers,this.add(o);const a=new un(Js,Zs,t,e);a.layers=this.layers,this.add(a);const l=new un(Js,Zs,t,e);l.layers=this.layers,this.add(l);const c=new un(Js,Zs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===fi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ea)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;const M=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=M,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}}class mh extends $e{constructor(t=[],e=gr,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Dm extends ns{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new mh(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Gn(5,5,5),r=new ri({name:"CubemapFromEquirect",uniforms:yr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:xn,blending:Zi});r.uniforms.tEquirect.value=e;const o=new Ee(s,r),a=e.minFilter;return e.minFilter===ui&&(e.minFilter=Tn),new Lm(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}class _e extends ge{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Nm={type:"move"};class Cl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const M of t.hand.values()){const v=e.getJointPose(M,i),m=this._getHandJoint(c,M);v!==null&&(m.matrix.fromArray(v.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=v.radius),m.visible=v!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,x=.005;c.inputState.pinching&&f>d+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Nm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new _e;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class sd extends ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Fm{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=kc,this.updateRanges=[],this.version=0,this.uuid=di()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=di()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=di()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const cn=new U;class Ta{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix4(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)cn.fromBufferAttribute(this,e),cn.applyNormalMatrix(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)cn.fromBufferAttribute(this,e),cn.transformDirection(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=ti(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=fe(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ti(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ti(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ti(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ti(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),i=fe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),i=fe(i,this.array),s=fe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),i=fe(i,this.array),s=fe(s,this.array),r=fe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ie(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ta(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class gh extends mi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Qs;const Br=new U,$s=new U,tr=new U,er=new ct,kr=new ct,rd=new ee,Yo=new U,Vr=new U,Jo=new U,Eu=new ct,Pl=new ct,Tu=new ct;class od extends ge{constructor(t=new gh){if(super(),this.isSprite=!0,this.type="Sprite",Qs===void 0){Qs=new Re;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Fm(e,5);Qs.setIndex([0,1,2,0,2,3]),Qs.setAttribute("position",new Ta(i,3,0,!1)),Qs.setAttribute("uv",new Ta(i,2,3,!1))}this.geometry=Qs,this.material=t,this.center=new ct(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),$s.setFromMatrixScale(this.matrixWorld),rd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),tr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&$s.multiplyScalar(-tr.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;Zo(Yo.set(-.5,-.5,0),tr,o,$s,s,r),Zo(Vr.set(.5,-.5,0),tr,o,$s,s,r),Zo(Jo.set(.5,.5,0),tr,o,$s,s,r),Eu.set(0,0),Pl.set(1,0),Tu.set(1,1);let a=t.ray.intersectTriangle(Yo,Vr,Jo,!1,Br);if(a===null&&(Zo(Vr.set(-.5,.5,0),tr,o,$s,s,r),Pl.set(0,1),a=t.ray.intersectTriangle(Yo,Jo,Vr,!1,Br),a===null))return;const l=t.ray.origin.distanceTo(Br);l<t.near||l>t.far||e.push({distance:l,point:Br.clone(),uv:Hn.getInterpolation(Br,Yo,Vr,Jo,Eu,Pl,Tu,new ct),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Zo(n,t,e,i,s,r){er.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(kr.x=r*er.x-s*er.y,kr.y=s*er.x+r*er.y):kr.copy(er),n.copy(t),n.x+=kr.x,n.y+=kr.y,n.applyMatrix4(rd)}const Ru=new U,Cu=new oe,Pu=new oe,Om=new U,Iu=new ee,Qo=new U,Il=new Di,Uu=new ee,Ul=new ja;class Ci extends Ee{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ru,this.bindMatrix=new ee,this.bindMatrixInverse=new ee,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new rs),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Qo),this.boundingBox.expandByPoint(Qo)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Di),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Qo),this.boundingSphere.expandByPoint(Qo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Il.copy(this.boundingSphere),Il.applyMatrix4(s),t.ray.intersectsSphere(Il)!==!1&&(Uu.copy(s).invert(),Ul.copy(t.ray).applyMatrix4(Uu),!(this.boundingBox!==null&&Ul.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Ul)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new oe,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);const r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===ru?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Lp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const i=this.skeleton,s=this.geometry;Cu.fromBufferAttribute(s.attributes.skinIndex,t),Pu.fromBufferAttribute(s.attributes.skinWeight,t),Ru.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){const o=Pu.getComponent(r);if(o!==0){const a=Cu.getComponent(r);Iu.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),e.addScaledVector(Om.copy(Ru).applyMatrix4(Iu),o)}}return e.applyMatrix4(this.bindMatrixInverse)}}class Vc extends ge{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Tr extends $e{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Pn,h=Pn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Lu=new ee,zm=new ee;class Ra{constructor(t=[],e=[]){this.uuid=di(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new ee)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const i=new ee;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){const a=t[r]?t[r].matrixWorld:zm;Lu.multiplyMatrices(a,e[r]),Lu.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Ra(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const i=new Tr(e,t,t,Rn,ni);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){const s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){const r=t.bones[i];let o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Vc),this.bones.push(o),this.boneInverses.push(new ee().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){const t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){const o=e[s];t.bones.push(o.uuid);const a=i[s];t.boneInverses.push(a.toArray())}return t}}class Du extends Ie{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const nr=new ee,Nu=new ee,$o=[],Fu=new rs,Bm=new ee,Hr=new Ee,Gr=new Di;class Is extends Ee{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Du(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Bm)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new rs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,nr),Fu.copy(t.boundingBox).applyMatrix4(nr),this.boundingBox.union(Fu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Di),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,nr),Gr.copy(t.boundingSphere).applyMatrix4(nr),this.boundingSphere.union(Gr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(Hr.geometry=this.geometry,Hr.material=this.material,Hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gr.copy(this.boundingSphere),Gr.applyMatrix4(i),t.ray.intersectsSphere(Gr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,nr),Nu.multiplyMatrices(i,nr),Hr.matrixWorld=Nu,Hr.raycast(t,$o);for(let o=0,a=$o.length;o<a;o++){const l=$o[o];l.instanceId=r,l.object=this,e.push(l)}$o.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Du(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Tr(new Float32Array(s*this.count),s,this.count,ch,ni));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ll=new U,km=new U,Vm=new Yt;class Xi{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Ll.subVectors(i,e).cross(km.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Ll),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Vm.getNormalMatrix(t),s=this.coplanarPoint(Ll).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const us=new Di,Hm=new ct(.5,.5),ta=new U;class vh{constructor(t=new Xi,e=new Xi,i=new Xi,s=new Xi,r=new Xi,o=new Xi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=fi,i=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],x=r[8],M=r[9],v=r[10],m=r[11],y=r[12],b=r[13],S=r[14],w=r[15];if(s[0].setComponents(c-o,d-h,m-x,w-y).normalize(),s[1].setComponents(c+o,d+h,m+x,w+y).normalize(),s[2].setComponents(c+a,d+u,m+M,w+b).normalize(),s[3].setComponents(c-a,d-u,m-M,w-b).normalize(),i)s[4].setComponents(l,f,v,S).normalize(),s[5].setComponents(c-l,d-f,m-v,w-S).normalize();else if(s[4].setComponents(c-l,d-f,m-v,w-S).normalize(),e===fi)s[5].setComponents(c+l,d+f,m+v,w+S).normalize();else if(e===Ea)s[5].setComponents(l,f,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),us.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),us.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(us)}intersectsSprite(t){us.center.set(0,0,0);const e=Hm.distanceTo(t.center);return us.radius=.7071067811865476+e,us.applyMatrix4(t.matrixWorld),this.intersectsSphere(us)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(ta.x=s.normal.x>0?t.max.x:t.min.x,ta.y=s.normal.y>0?t.max.y:t.min.y,ta.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ta)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class xh extends mi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new It(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ca=new U,Pa=new U,Ou=new ee,Wr=new ja,ea=new Di,Dl=new U,zu=new U;class Gm extends ge{constructor(t=new Re,e=new xh){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Ca.fromBufferAttribute(e,s-1),Pa.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Ca.distanceTo(Pa);t.setAttribute("lineDistance",new ie(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ea.copy(i.boundingSphere),ea.applyMatrix4(s),ea.radius+=r,t.ray.intersectsSphere(ea)===!1)return;Ou.copy(s).invert(),Wr.copy(t.ray).applyMatrix4(Ou);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){const d=Math.max(0,o.start),x=Math.min(h.count,o.start+o.count);for(let M=d,v=x-1;M<v;M+=c){const m=h.getX(M),y=h.getX(M+1),b=na(this,t,Wr,l,m,y,M);b&&e.push(b)}if(this.isLineLoop){const M=h.getX(x-1),v=h.getX(d),m=na(this,t,Wr,l,M,v,x-1);m&&e.push(m)}}else{const d=Math.max(0,o.start),x=Math.min(f.count,o.start+o.count);for(let M=d,v=x-1;M<v;M+=c){const m=na(this,t,Wr,l,M,M+1,M);m&&e.push(m)}if(this.isLineLoop){const M=na(this,t,Wr,l,x-1,d,x-1);M&&e.push(M)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function na(n,t,e,i,s,r,o){const a=n.geometry.attributes.position;if(Ca.fromBufferAttribute(a,s),Pa.fromBufferAttribute(a,r),e.distanceSqToSegment(Ca,Pa,Dl,zu)>i)return;Dl.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Dl);if(!(c<t.near||c>t.far))return{distance:c,point:zu.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}class Wm extends mi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Bu=new ee,Hc=new ja,ia=new Di,sa=new U;class qm extends ge{constructor(t=new Re,e=new Wm){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ia.copy(i.boundingSphere),ia.applyMatrix4(s),ia.radius+=r,t.ray.intersectsSphere(ia)===!1)return;Bu.copy(s).invert(),Hc.copy(t.ray).applyMatrix4(Bu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){const f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let x=f,M=d;x<M;x++){const v=c.getX(x);sa.fromBufferAttribute(u,v),ku(sa,v,l,s,t,e,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let x=f,M=d;x<M;x++)sa.fromBufferAttribute(u,x),ku(sa,x,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function ku(n,t,e,i,s,r,o){const a=Hc.distanceSqToPoint(n);if(a<e){const l=new U;Hc.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Xm extends $e{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ad extends $e{constructor(t,e,i=Ps,s,r,o,a=Pn,l=Pn,c,h=fo,u=1){if(h!==fo&&h!==po)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ph(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class ld extends $e{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Ui extends Re{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new U,h=new ct;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=i+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ie(o,3)),this.setAttribute("normal",new ie(a,3)),this.setAttribute("uv",new ie(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ui(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class fn extends Re{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let x=0;const M=[],v=i/2;let m=0;y(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new ie(u,3)),this.setAttribute("normal",new ie(f,3)),this.setAttribute("uv",new ie(d,2));function y(){const S=new U,w=new U;let A=0;const P=(e-t)/i;for(let R=0;R<=r;R++){const g=[],p=R/r,_=p*(e-t)+t;for(let E=0;E<=s;E++){const L=E/s,I=L*l+a,N=Math.sin(I),z=Math.cos(I);w.x=_*N,w.y=-p*i+v,w.z=_*z,u.push(w.x,w.y,w.z),S.set(N,P,z).normalize(),f.push(S.x,S.y,S.z),d.push(L,1-p),g.push(x++)}M.push(g)}for(let R=0;R<s;R++)for(let g=0;g<r;g++){const p=M[g][R],_=M[g+1][R],E=M[g+1][R+1],L=M[g][R+1];(t>0||g!==0)&&(h.push(p,_,L),A+=3),(e>0||g!==r-1)&&(h.push(_,E,L),A+=3)}c.addGroup(m,A,0),m+=A}function b(S){const w=x,A=new ct,P=new U;let R=0;const g=S===!0?t:e,p=S===!0?1:-1;for(let E=1;E<=s;E++)u.push(0,v*p,0),f.push(0,p,0),d.push(.5,.5),x++;const _=x;for(let E=0;E<=s;E++){const I=E/s*l+a,N=Math.cos(I),z=Math.sin(I);P.x=g*z,P.y=v*p,P.z=g*N,u.push(P.x,P.y,P.z),f.push(0,p,0),A.x=N*.5+.5,A.y=z*.5*p+.5,d.push(A.x,A.y),x++}for(let E=0;E<s;E++){const L=w+E,I=_+E;S===!0?h.push(I,I+1,L):h.push(I+1,I,L),R+=3}c.addGroup(m,R,S===!0?1:2),m+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Mh extends Re{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new ie(r,3)),this.setAttribute("normal",new ie(r.slice(),3)),this.setAttribute("uv",new ie(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const b=new U,S=new U,w=new U;for(let A=0;A<e.length;A+=3)d(e[A+0],b),d(e[A+1],S),d(e[A+2],w),l(b,S,w,y)}function l(y,b,S,w){const A=w+1,P=[];for(let R=0;R<=A;R++){P[R]=[];const g=y.clone().lerp(S,R/A),p=b.clone().lerp(S,R/A),_=A-R;for(let E=0;E<=_;E++)E===0&&R===A?P[R][E]=g:P[R][E]=g.clone().lerp(p,E/_)}for(let R=0;R<A;R++)for(let g=0;g<2*(A-R)-1;g++){const p=Math.floor(g/2);g%2===0?(f(P[R][p+1]),f(P[R+1][p]),f(P[R][p])):(f(P[R][p+1]),f(P[R+1][p+1]),f(P[R+1][p]))}}function c(y){const b=new U;for(let S=0;S<r.length;S+=3)b.x=r[S+0],b.y=r[S+1],b.z=r[S+2],b.normalize().multiplyScalar(y),r[S+0]=b.x,r[S+1]=b.y,r[S+2]=b.z}function h(){const y=new U;for(let b=0;b<r.length;b+=3){y.x=r[b+0],y.y=r[b+1],y.z=r[b+2];const S=v(y)/2/Math.PI+.5,w=m(y)/Math.PI+.5;o.push(S,1-w)}x(),u()}function u(){for(let y=0;y<o.length;y+=6){const b=o[y+0],S=o[y+2],w=o[y+4],A=Math.max(b,S,w),P=Math.min(b,S,w);A>.9&&P<.1&&(b<.2&&(o[y+0]+=1),S<.2&&(o[y+2]+=1),w<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,b){const S=y*3;b.x=t[S+0],b.y=t[S+1],b.z=t[S+2]}function x(){const y=new U,b=new U,S=new U,w=new U,A=new ct,P=new ct,R=new ct;for(let g=0,p=0;g<r.length;g+=9,p+=6){y.set(r[g+0],r[g+1],r[g+2]),b.set(r[g+3],r[g+4],r[g+5]),S.set(r[g+6],r[g+7],r[g+8]),A.set(o[p+0],o[p+1]),P.set(o[p+2],o[p+3]),R.set(o[p+4],o[p+5]),w.copy(y).add(b).add(S).divideScalar(3);const _=v(w);M(A,p+0,y,_),M(P,p+2,b,_),M(R,p+4,S,_)}}function M(y,b,S,w){w<0&&y.x===1&&(o[b]=y.x-1),S.x===0&&S.z===0&&(o[b]=w/2/Math.PI+.5)}function v(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mh(t.vertices,t.indices,t.radius,t.details)}}class yh extends Mh{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new yh(t.radius,t.detail)}}class Ni{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const r=i.length;let o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);const h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ct:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new U,s=[],r=[],o=[],a=new U,l=new ee;for(let d=0;d<=t;d++){const x=d/t;s[d]=this.getTangentAt(x,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const x=Math.acos(Zt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,x))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Zt(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let x=1;x<=t;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],d*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class cd extends Ni{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ct){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class jm extends cd{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function _h(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return n+t*r+e*o+i*a}}}const ra=new U,Nl=new _h,Fl=new _h,Ol=new _h;class Rr extends Ni{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new U){const i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(ra.subVectors(s[0],s[1]).add(s[0]),c=ra);const u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ra.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ra),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let x=Math.pow(c.distanceToSquared(u),d),M=Math.pow(u.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(h),d);M<1e-4&&(M=1),x<1e-4&&(x=M),v<1e-4&&(v=M),Nl.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,x,M,v),Fl.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,x,M,v),Ol.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,x,M,v)}else this.curveType==="catmullrom"&&(Nl.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Fl.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Ol.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(Nl.calc(l),Fl.calc(l),Ol.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Vu(n,t,e,i,s){const r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function Km(n,t){const e=1-n;return e*e*t}function Ym(n,t){return 2*(1-n)*n*t}function Jm(n,t){return n*n*t}function so(n,t,e,i){return Km(n,t)+Ym(n,e)+Jm(n,i)}function Zm(n,t){const e=1-n;return e*e*e*t}function Qm(n,t){const e=1-n;return 3*e*e*n*t}function $m(n,t){return 3*(1-n)*n*n*t}function t1(n,t){return n*n*n*t}function ro(n,t,e,i,s){return Zm(n,t)+Qm(n,e)+$m(n,i)+t1(n,s)}class e1 extends Ni{constructor(t=new ct,e=new ct,i=new ct,s=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ct){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ro(t,s.x,r.x,o.x,a.x),ro(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class n1 extends Ni{constructor(t=new U,e=new U,i=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new U){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ro(t,s.x,r.x,o.x,a.x),ro(t,s.y,r.y,o.y,a.y),ro(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class i1 extends Ni{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class s1 extends Ni{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class r1 extends Ni{constructor(t=new ct,e=new ct,i=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ct){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(so(t,s.x,r.x,o.x),so(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class hd extends Ni{constructor(t=new U,e=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new U){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(so(t,s.x,r.x,o.x),so(t,s.y,r.y,o.y),so(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class o1 extends Ni{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){const i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Vu(a,l.x,c.x,h.x,u.x),Vu(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new ct().fromArray(s))}return this}}var a1=Object.freeze({__proto__:null,ArcCurve:jm,CatmullRomCurve3:Rr,CubicBezierCurve:e1,CubicBezierCurve3:n1,EllipseCurve:cd,LineCurve:i1,LineCurve3:s1,QuadraticBezierCurve:r1,QuadraticBezierCurve3:hd,SplineCurve:o1});class Ka extends Re{constructor(t=[new ct(0,-.5),new ct(.5,0),new ct(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Zt(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],h=1/e,u=new U,f=new ct,d=new U,x=new U,M=new U;let v=0,m=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:v=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,d.x=m*1,d.y=-v,d.z=m*0,M.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(M.x,M.y,M.z);break;default:v=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,d.x=m*1,d.y=-v,d.z=m*0,x.copy(d),d.x+=M.x,d.y+=M.y,d.z+=M.z,d.normalize(),l.push(d.x,d.y,d.z),M.copy(x)}for(let y=0;y<=e;y++){const b=i+y*h*s,S=Math.sin(b),w=Math.cos(b);for(let A=0;A<=t.length-1;A++){u.x=t[A].x*S,u.y=t[A].y,u.z=t[A].x*w,o.push(u.x,u.y,u.z),f.x=y/e,f.y=A/(t.length-1),a.push(f.x,f.y);const P=l[3*A+0]*S,R=l[3*A+1],g=l[3*A+0]*w;c.push(P,R,g)}}for(let y=0;y<e;y++)for(let b=0;b<t.length-1;b++){const S=b+y*t.length,w=S,A=S+t.length,P=S+t.length+1,R=S+1;r.push(w,A,R),r.push(P,R,A)}this.setIndex(r),this.setAttribute("position",new ie(o,3)),this.setAttribute("uv",new ie(a,2)),this.setAttribute("normal",new ie(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ka(t.points,t.segments,t.phiStart,t.phiLength)}}class oi extends Re{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],x=[],M=[],v=[];for(let m=0;m<h;m++){const y=m*f-o;for(let b=0;b<c;b++){const S=b*u-r;x.push(S,-y,0),M.push(0,0,1),v.push(b/a),v.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){const b=y+c*m,S=y+c*(m+1),w=y+1+c*(m+1),A=y+1+c*m;d.push(b,S,A),d.push(S,w,A)}this.setIndex(d),this.setAttribute("position",new ie(x,3)),this.setAttribute("normal",new ie(M,3)),this.setAttribute("uv",new ie(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oi(t.width,t.height,t.widthSegments,t.heightSegments)}}class Sh extends Re{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);const a=[],l=[],c=[],h=[];let u=t;const f=(e-t)/s,d=new U,x=new ct;for(let M=0;M<=s;M++){for(let v=0;v<=i;v++){const m=r+v/i*o;d.x=u*Math.cos(m),d.y=u*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),x.x=(d.x/e+1)/2,x.y=(d.y/e+1)/2,h.push(x.x,x.y)}u+=f}for(let M=0;M<s;M++){const v=M*(i+1);for(let m=0;m<i;m++){const y=m+v,b=y,S=y+i+1,w=y+i+2,A=y+1;a.push(b,S,A),a.push(S,w,A)}}this.setIndex(a),this.setAttribute("position",new ie(l,3)),this.setAttribute("normal",new ie(c,3)),this.setAttribute("uv",new ie(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sh(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Fi extends Re{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new U,f=new U,d=[],x=[],M=[],v=[];for(let m=0;m<=i;m++){const y=[],b=m/i;let S=0;m===0&&o===0?S=.5/e:m===i&&l===Math.PI&&(S=-.5/e);for(let w=0;w<=e;w++){const A=w/e;u.x=-t*Math.cos(s+A*r)*Math.sin(o+b*a),u.y=t*Math.cos(o+b*a),u.z=t*Math.sin(s+A*r)*Math.sin(o+b*a),x.push(u.x,u.y,u.z),f.copy(u).normalize(),M.push(f.x,f.y,f.z),v.push(A+S,1-b),y.push(c++)}h.push(y)}for(let m=0;m<i;m++)for(let y=0;y<e;y++){const b=h[m][y+1],S=h[m][y],w=h[m+1][y],A=h[m+1][y+1];(m!==0||o>0)&&d.push(b,S,A),(m!==i-1||l<Math.PI)&&d.push(S,w,A)}this.setIndex(d),this.setAttribute("position",new ie(x,3)),this.setAttribute("normal",new ie(M,3)),this.setAttribute("uv",new ie(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class In extends Re{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],a=[],l=[],c=[],h=new U,u=new U,f=new U;for(let d=0;d<=i;d++)for(let x=0;x<=s;x++){const M=x/s*r,v=d/i*Math.PI*2;u.x=(t+e*Math.cos(v))*Math.cos(M),u.y=(t+e*Math.cos(v))*Math.sin(M),u.z=e*Math.sin(v),a.push(u.x,u.y,u.z),h.x=t*Math.cos(M),h.y=t*Math.sin(M),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(x/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let x=1;x<=s;x++){const M=(s+1)*d+x-1,v=(s+1)*(d-1)+x-1,m=(s+1)*(d-1)+x,y=(s+1)*d+x;o.push(M,v,y),o.push(v,m,y)}this.setIndex(o),this.setAttribute("position",new ie(a,3)),this.setAttribute("normal",new ie(l,3)),this.setAttribute("uv",new ie(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new In(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Os extends Re{constructor(t=new hd(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new U,l=new U,c=new ct;let h=new U;const u=[],f=[],d=[],x=[];M(),this.setIndex(x),this.setAttribute("position",new ie(u,3)),this.setAttribute("normal",new ie(f,3)),this.setAttribute("uv",new ie(d,2));function M(){for(let b=0;b<e;b++)v(b);v(r===!1?e:0),y(),m()}function v(b){h=t.getPointAt(b/e,h);const S=o.normals[b],w=o.binormals[b];for(let A=0;A<=s;A++){const P=A/s*Math.PI*2,R=Math.sin(P),g=-Math.cos(P);l.x=g*S.x+R*w.x,l.y=g*S.y+R*w.y,l.z=g*S.z+R*w.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let b=1;b<=e;b++)for(let S=1;S<=s;S++){const w=(s+1)*(b-1)+(S-1),A=(s+1)*b+(S-1),P=(s+1)*b+S,R=(s+1)*(b-1)+S;x.push(w,A,R),x.push(A,P,R)}}function y(){for(let b=0;b<=e;b++)for(let S=0;S<=s;S++)c.x=b/e,c.y=S/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Os(new a1[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class vn extends mi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new It(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xa,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class l1 extends vn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ct(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Zt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new It(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new It(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new It(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class jt extends mi{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new It(16777215),this.specular=new It(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xa,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=Ga,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class bh extends mi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xa,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=Ga,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class c1 extends mi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Np,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class h1 extends mi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class u1 extends xh{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}}const zl={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class f1{constructor(t,e,i){const s=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const d=c[u],x=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const d1=new f1;class Ah{constructor(t){this.manager=t!==void 0?t:d1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Ah.DEFAULT_MATERIAL_NAME="__DEFAULT";const ir=new WeakMap;class p1 extends Ah{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=zl.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=ir.get(o);u===void 0&&(u=[],ir.set(o,u)),u.push({onLoad:e,onError:s})}return o}const a=mo("img");function l(){h(),e&&e(this);const u=ir.get(this)||[];for(let f=0;f<u.length;f++){const d=u[f];d.onLoad&&d.onLoad(this)}ir.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),zl.remove(`image:${t}`);const f=ir.get(this)||[];for(let d=0;d<f.length;d++){const x=f[d];x.onError&&x.onError(u)}ir.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),zl.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}}class wh extends Ah{constructor(t){super(t)}load(t,e,i,s){const r=new $e,o=new p1(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}}class Ya extends ge{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class ud extends Ya{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Bl=new ee,Hu=new U,Gu=new U;class Eh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.mapType=dn,this.map=null,this.mapPass=null,this.matrix=new ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vh,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Hu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hu),Gu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Gu),e.updateMatrixWorld(),Bl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Bl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class m1 extends Eh{constructor(){super(new un(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,i=Mr*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class g1 extends Ya{constructor(t,e,i=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ge.DEFAULT_UP),this.updateMatrix(),this.target=new ge,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new m1}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Wu=new ee,qr=new U,kl=new U;class v1 extends Eh{constructor(){super(new un(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ct(4,2),this._viewportCount=6,this._viewports=[new oe(2,1,1,1),new oe(0,1,1,1),new oe(3,1,1,1),new oe(1,1,1,1),new oe(3,0,1,1),new oe(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),qr.setFromMatrixPosition(t.matrixWorld),i.position.copy(qr),kl.copy(i.position),kl.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(kl),i.updateMatrixWorld(),s.makeTranslation(-qr.x,-qr.y,-qr.z),Wu.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wu,i.coordinateSystem,i.reversedDepth)}}class Ja extends Ya{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new v1}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Th extends id{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class x1 extends Eh{constructor(){super(new Th(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class fd extends Ya{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ge.DEFAULT_UP),this.updateMatrix(),this.target=new ge,this.shadow=new x1}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class M1 extends un{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class y1{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function qu(n,t,e,i){const s=_1(i);switch(e){case qf:return n*t;case ch:return n*t/s.components*s.byteLength;case hh:return n*t/s.components*s.byteLength;case jf:return n*t*2/s.components*s.byteLength;case uh:return n*t*2/s.components*s.byteLength;case Xf:return n*t*3/s.components*s.byteLength;case Rn:return n*t*4/s.components*s.byteLength;case fh:return n*t*4/s.components*s.byteLength;case ua:case fa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case da:case pa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case dc:case mc:return Math.max(n,16)*Math.max(t,8)/4;case fc:case pc:return Math.max(n,8)*Math.max(t,8)/2;case gc:case vc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case xc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Mc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case yc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case _c:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Sc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case bc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Ac:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case wc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ec:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Tc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Cc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Pc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Ic:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Uc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Lc:case Dc:case Nc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Fc:case Oc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case zc:case Bc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function _1(n){switch(n){case dn:case Vf:return{byteLength:1,components:1};case ho:case Hf:case Fs:return{byteLength:2,components:1};case ah:case lh:return{byteLength:2,components:4};case Ps:case oh:case ni:return{byteLength:4,components:1};case Gf:case Wf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:rh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=rh);function dd(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function S1(n){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){const h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,x)=>d.start-x.start);let f=0;for(let d=1;d<u.length;d++){const x=u[f],M=u[d];M.start<=x.start+x.count+1?x.count=Math.max(x.count,M.start+M.count-x.start):(++f,u[f]=M)}u.length=f+1;for(let d=0,x=u.length;d<x;d++){const M=u[d];n.bufferSubData(c,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var b1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,A1=`#ifdef USE_ALPHAHASH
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
#endif`,w1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,E1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,T1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,R1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,C1=`#ifdef USE_AOMAP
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
#endif`,P1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,I1=`#ifdef USE_BATCHING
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
#endif`,U1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,L1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,D1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,N1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,F1=`#ifdef USE_IRIDESCENCE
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
#endif`,O1=`#ifdef USE_BUMPMAP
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
#endif`,z1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,B1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,k1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,V1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,H1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,G1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,W1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,q1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,X1=`#define PI 3.141592653589793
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
} // validated`,j1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,K1=`vec3 transformedNormal = objectNormal;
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
#endif`,Y1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,J1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Z1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Q1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$1="gl_FragColor = linearToOutputTexel( gl_FragColor );",tg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,eg=`#ifdef USE_ENVMAP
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
#endif`,ng=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ig=`#ifdef USE_ENVMAP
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
#endif`,sg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rg=`#ifdef USE_ENVMAP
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
#endif`,og=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ag=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hg=`#ifdef USE_GRADIENTMAP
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
}`,ug=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pg=`uniform bool receiveShadow;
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
#endif`,mg=`#ifdef USE_ENVMAP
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
#endif`,gg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yg=`PhysicalMaterial material;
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
#endif`,_g=`struct PhysicalMaterial {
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
}`,Sg=`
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
#endif`,bg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ag=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Eg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ig=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ug=`#if defined( USE_POINTS_UV )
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
#endif`,Lg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ng=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Og=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zg=`#ifdef USE_MORPHTARGETS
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
#endif`,Bg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,qg=`#ifdef USE_NORMALMAP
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
#endif`,Xg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$g=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,t2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,e2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,n2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,i2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,s2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,r2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,o2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,a2=`float getShadowMask() {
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
}`,l2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,c2=`#ifdef USE_SKINNING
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
#endif`,h2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,u2=`#ifdef USE_SKINNING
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
#endif`,f2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,d2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,p2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,m2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,g2=`#ifdef USE_TRANSMISSION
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
#endif`,v2=`#ifdef USE_TRANSMISSION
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
#endif`,x2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const S2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,b2=`uniform sampler2D t2D;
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
}`,A2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,E2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R2=`#include <common>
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
}`,C2=`#if DEPTH_PACKING == 3200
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
}`,P2=`#define DISTANCE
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
}`,I2=`#define DISTANCE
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
}`,U2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,L2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D2=`uniform float scale;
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
}`,N2=`uniform vec3 diffuse;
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
}`,F2=`#include <common>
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
}`,O2=`uniform vec3 diffuse;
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
}`,z2=`#define LAMBERT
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
}`,B2=`#define LAMBERT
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
}`,k2=`#define MATCAP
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
}`,V2=`#define MATCAP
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
}`,H2=`#define NORMAL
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
}`,G2=`#define NORMAL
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
}`,W2=`#define PHONG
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
}`,q2=`#define PHONG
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
}`,X2=`#define STANDARD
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
}`,j2=`#define STANDARD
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
}`,K2=`#define TOON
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
}`,Y2=`#define TOON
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
}`,J2=`uniform float size;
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
}`,Z2=`uniform vec3 diffuse;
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
}`,Q2=`#include <common>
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
}`,$2=`uniform vec3 color;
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
}`,tv=`uniform float rotation;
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
}`,ev=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:b1,alphahash_pars_fragment:A1,alphamap_fragment:w1,alphamap_pars_fragment:E1,alphatest_fragment:T1,alphatest_pars_fragment:R1,aomap_fragment:C1,aomap_pars_fragment:P1,batching_pars_vertex:I1,batching_vertex:U1,begin_vertex:L1,beginnormal_vertex:D1,bsdfs:N1,iridescence_fragment:F1,bumpmap_pars_fragment:O1,clipping_planes_fragment:z1,clipping_planes_pars_fragment:B1,clipping_planes_pars_vertex:k1,clipping_planes_vertex:V1,color_fragment:H1,color_pars_fragment:G1,color_pars_vertex:W1,color_vertex:q1,common:X1,cube_uv_reflection_fragment:j1,defaultnormal_vertex:K1,displacementmap_pars_vertex:Y1,displacementmap_vertex:J1,emissivemap_fragment:Z1,emissivemap_pars_fragment:Q1,colorspace_fragment:$1,colorspace_pars_fragment:tg,envmap_fragment:eg,envmap_common_pars_fragment:ng,envmap_pars_fragment:ig,envmap_pars_vertex:sg,envmap_physical_pars_fragment:mg,envmap_vertex:rg,fog_vertex:og,fog_pars_vertex:ag,fog_fragment:lg,fog_pars_fragment:cg,gradientmap_pars_fragment:hg,lightmap_pars_fragment:ug,lights_lambert_fragment:fg,lights_lambert_pars_fragment:dg,lights_pars_begin:pg,lights_toon_fragment:gg,lights_toon_pars_fragment:vg,lights_phong_fragment:xg,lights_phong_pars_fragment:Mg,lights_physical_fragment:yg,lights_physical_pars_fragment:_g,lights_fragment_begin:Sg,lights_fragment_maps:bg,lights_fragment_end:Ag,logdepthbuf_fragment:wg,logdepthbuf_pars_fragment:Eg,logdepthbuf_pars_vertex:Tg,logdepthbuf_vertex:Rg,map_fragment:Cg,map_pars_fragment:Pg,map_particle_fragment:Ig,map_particle_pars_fragment:Ug,metalnessmap_fragment:Lg,metalnessmap_pars_fragment:Dg,morphinstance_vertex:Ng,morphcolor_vertex:Fg,morphnormal_vertex:Og,morphtarget_pars_vertex:zg,morphtarget_vertex:Bg,normal_fragment_begin:kg,normal_fragment_maps:Vg,normal_pars_fragment:Hg,normal_pars_vertex:Gg,normal_vertex:Wg,normalmap_pars_fragment:qg,clearcoat_normal_fragment_begin:Xg,clearcoat_normal_fragment_maps:jg,clearcoat_pars_fragment:Kg,iridescence_pars_fragment:Yg,opaque_fragment:Jg,packing:Zg,premultiplied_alpha_fragment:Qg,project_vertex:$g,dithering_fragment:t2,dithering_pars_fragment:e2,roughnessmap_fragment:n2,roughnessmap_pars_fragment:i2,shadowmap_pars_fragment:s2,shadowmap_pars_vertex:r2,shadowmap_vertex:o2,shadowmask_pars_fragment:a2,skinbase_vertex:l2,skinning_pars_vertex:c2,skinning_vertex:h2,skinnormal_vertex:u2,specularmap_fragment:f2,specularmap_pars_fragment:d2,tonemapping_fragment:p2,tonemapping_pars_fragment:m2,transmission_fragment:g2,transmission_pars_fragment:v2,uv_pars_fragment:x2,uv_pars_vertex:M2,uv_vertex:y2,worldpos_vertex:_2,background_vert:S2,background_frag:b2,backgroundCube_vert:A2,backgroundCube_frag:w2,cube_vert:E2,cube_frag:T2,depth_vert:R2,depth_frag:C2,distanceRGBA_vert:P2,distanceRGBA_frag:I2,equirect_vert:U2,equirect_frag:L2,linedashed_vert:D2,linedashed_frag:N2,meshbasic_vert:F2,meshbasic_frag:O2,meshlambert_vert:z2,meshlambert_frag:B2,meshmatcap_vert:k2,meshmatcap_frag:V2,meshnormal_vert:H2,meshnormal_frag:G2,meshphong_vert:W2,meshphong_frag:q2,meshphysical_vert:X2,meshphysical_frag:j2,meshtoon_vert:K2,meshtoon_frag:Y2,points_vert:J2,points_frag:Z2,shadow_vert:Q2,shadow_frag:$2,sprite_vert:tv,sprite_frag:ev},ut={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},ci={basic:{uniforms:hn([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:hn([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new It(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:hn([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:hn([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:hn([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new It(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:hn([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:hn([ut.points,ut.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:hn([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:hn([ut.common,ut.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:hn([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:hn([ut.sprite,ut.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:hn([ut.common,ut.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:hn([ut.lights,ut.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};ci.physical={uniforms:hn([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};const oa={r:0,b:0,g:0},fs=new Mn,nv=new ee;function iv(n,t,e,i,s,r,o){const a=new It(0);let l=r===!0?0:1,c,h,u=null,f=0,d=null;function x(b){let S=b.isScene===!0?b.background:null;return S&&S.isTexture&&(S=(b.backgroundBlurriness>0?e:t).get(S)),S}function M(b){let S=!1;const w=x(b);w===null?m(a,l):w&&w.isColor&&(m(w,1),S=!0);const A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(b,S){const w=x(S);w&&(w.isCubeTexture||w.mapping===qa)?(h===void 0&&(h=new Ee(new Gn(1,1,1),new ri({name:"BackgroundCubeMaterial",uniforms:yr(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),fs.copy(S.backgroundRotation),fs.x*=-1,fs.y*=-1,fs.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(fs.y*=-1,fs.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(nv.makeRotationFromEuler(fs)),h.material.toneMapped=le.getTransfer(w.colorSpace)!==me,(u!==w||f!==w.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=w,f=w.version,d=n.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new Ee(new oi(2,2),new ri({name:"BackgroundMaterial",uniforms:yr(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=le.getTransfer(w.colorSpace)!==me,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||f!==w.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=w,f=w.version,d=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function m(b,S){b.getRGB(oa,ed(n)),i.buffers.color.setClear(oa.r,oa.g,oa.b,S,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,S=1){a.set(b),l=S,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,m(a,l)},render:M,addToRenderList:v,dispose:y}}function sv(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,o=!1;function a(p,_,E,L,I){let N=!1;const z=u(L,E,_);r!==z&&(r=z,c(r.object)),N=d(p,L,E,I),N&&x(p,L,E,I),I!==null&&t.update(I,n.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,S(p,_,E,L),I!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function l(){return n.createVertexArray()}function c(p){return n.bindVertexArray(p)}function h(p){return n.deleteVertexArray(p)}function u(p,_,E){const L=E.wireframe===!0;let I=i[p.id];I===void 0&&(I={},i[p.id]=I);let N=I[_.id];N===void 0&&(N={},I[_.id]=N);let z=N[L];return z===void 0&&(z=f(l()),N[L]=z),z}function f(p){const _=[],E=[],L=[];for(let I=0;I<e;I++)_[I]=0,E[I]=0,L[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:_,enabledAttributes:E,attributeDivisors:L,object:p,attributes:{},index:null}}function d(p,_,E,L){const I=r.attributes,N=_.attributes;let z=0;const W=E.getAttributes();for(const k in W)if(W[k].location>=0){const tt=I[k];let ht=N[k];if(ht===void 0&&(k==="instanceMatrix"&&p.instanceMatrix&&(ht=p.instanceMatrix),k==="instanceColor"&&p.instanceColor&&(ht=p.instanceColor)),tt===void 0||tt.attribute!==ht||ht&&tt.data!==ht.data)return!0;z++}return r.attributesNum!==z||r.index!==L}function x(p,_,E,L){const I={},N=_.attributes;let z=0;const W=E.getAttributes();for(const k in W)if(W[k].location>=0){let tt=N[k];tt===void 0&&(k==="instanceMatrix"&&p.instanceMatrix&&(tt=p.instanceMatrix),k==="instanceColor"&&p.instanceColor&&(tt=p.instanceColor));const ht={};ht.attribute=tt,tt&&tt.data&&(ht.data=tt.data),I[k]=ht,z++}r.attributes=I,r.attributesNum=z,r.index=L}function M(){const p=r.newAttributes;for(let _=0,E=p.length;_<E;_++)p[_]=0}function v(p){m(p,0)}function m(p,_){const E=r.newAttributes,L=r.enabledAttributes,I=r.attributeDivisors;E[p]=1,L[p]===0&&(n.enableVertexAttribArray(p),L[p]=1),I[p]!==_&&(n.vertexAttribDivisor(p,_),I[p]=_)}function y(){const p=r.newAttributes,_=r.enabledAttributes;for(let E=0,L=_.length;E<L;E++)_[E]!==p[E]&&(n.disableVertexAttribArray(E),_[E]=0)}function b(p,_,E,L,I,N,z){z===!0?n.vertexAttribIPointer(p,_,E,I,N):n.vertexAttribPointer(p,_,E,L,I,N)}function S(p,_,E,L){M();const I=L.attributes,N=E.getAttributes(),z=_.defaultAttributeValues;for(const W in N){const k=N[W];if(k.location>=0){let Z=I[W];if(Z===void 0&&(W==="instanceMatrix"&&p.instanceMatrix&&(Z=p.instanceMatrix),W==="instanceColor"&&p.instanceColor&&(Z=p.instanceColor)),Z!==void 0){const tt=Z.normalized,ht=Z.itemSize,At=t.get(Z);if(At===void 0)continue;const Ut=At.buffer,Ht=At.type,Gt=At.bytesPerElement,K=Ht===n.INT||Ht===n.UNSIGNED_INT||Z.gpuType===oh;if(Z.isInterleavedBufferAttribute){const J=Z.data,gt=J.stride,Ft=Z.offset;if(J.isInstancedInterleavedBuffer){for(let wt=0;wt<k.locationSize;wt++)m(k.location+wt,J.meshPerAttribute);p.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let wt=0;wt<k.locationSize;wt++)v(k.location+wt);n.bindBuffer(n.ARRAY_BUFFER,Ut);for(let wt=0;wt<k.locationSize;wt++)b(k.location+wt,ht/k.locationSize,Ht,tt,gt*Gt,(Ft+ht/k.locationSize*wt)*Gt,K)}else{if(Z.isInstancedBufferAttribute){for(let J=0;J<k.locationSize;J++)m(k.location+J,Z.meshPerAttribute);p.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let J=0;J<k.locationSize;J++)v(k.location+J);n.bindBuffer(n.ARRAY_BUFFER,Ut);for(let J=0;J<k.locationSize;J++)b(k.location+J,ht/k.locationSize,Ht,tt,ht*Gt,ht/k.locationSize*J*Gt,K)}}else if(z!==void 0){const tt=z[W];if(tt!==void 0)switch(tt.length){case 2:n.vertexAttrib2fv(k.location,tt);break;case 3:n.vertexAttrib3fv(k.location,tt);break;case 4:n.vertexAttrib4fv(k.location,tt);break;default:n.vertexAttrib1fv(k.location,tt)}}}}y()}function w(){R();for(const p in i){const _=i[p];for(const E in _){const L=_[E];for(const I in L)h(L[I].object),delete L[I];delete _[E]}delete i[p]}}function A(p){if(i[p.id]===void 0)return;const _=i[p.id];for(const E in _){const L=_[E];for(const I in L)h(L[I].object),delete L[I];delete _[E]}delete i[p.id]}function P(p){for(const _ in i){const E=i[_];if(E[p.id]===void 0)continue;const L=E[p.id];for(const I in L)h(L[I].object),delete L[I];delete E[p.id]}}function R(){g(),o=!0,r!==s&&(r=s,c(r.object))}function g(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:g,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfProgram:P,initAttributes:M,enableAttribute:v,disableUnusedAttributes:y}}function rv(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let x=0;x<u;x++)d+=h[x];e.update(d,i,1)}function l(c,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let x=0;x<c.length;x++)o(c[x],h[x],f[x]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let x=0;for(let M=0;M<u;M++)x+=h[M]*f[M];e.update(x,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function ov(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const P=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==Rn&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){const R=P===Fs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==dn&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==ni&&!R)}function l(P){if(P==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=x>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:x,maxTextureSize:M,maxCubemapSize:v,maxAttributes:m,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:S,vertexTextures:w,maxSamples:A}}function av(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new Xi,a=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const x=u.clippingPlanes,M=u.clipIntersection,v=u.clipShadows,m=n.get(u);if(!s||x===null||x.length===0||r&&!v)r?h(null):c();else{const y=r?0:i,b=y*4;let S=m.clippingState||null;l.value=S,S=h(x,f,b,d);for(let w=0;w!==b;++w)S[w]=e[w];m.clippingState=S,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,x){const M=u!==null?u.length:0;let v=null;if(M!==0){if(v=l.value,x!==!0||v===null){const m=d+M*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(v===null||v.length<m)&&(v=new Float32Array(m));for(let b=0,S=d;b!==M;++b,S+=4)o.copy(u[b]).applyMatrix4(y,a),o.normal.toArray(v,S),v[S+3]=o.constant}l.value=v,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,v}}function lv(n){let t=new WeakMap;function e(o,a){return a===ba?o.mapping=gr:a===uc&&(o.mapping=vr),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===ba||a===uc)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Dm(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const cr=4,Xu=[.125,.215,.35,.446,.526,.582],_s=20,Vl=new Th,ju=new It;let Hl=null,Gl=0,Wl=0,ql=!1;const gs=(1+Math.sqrt(5))/2,sr=1/gs,Ku=[new U(-gs,sr,0),new U(gs,sr,0),new U(-sr,0,gs),new U(sr,0,gs),new U(0,gs,-sr),new U(0,gs,sr),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],cv=new U;class Yu{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){const{size:o=256,position:a=cv}=r;Hl=this._renderer.getRenderTarget(),Gl=this._renderer.getActiveCubeFace(),Wl=this._renderer.getActiveMipmapLevel(),ql=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Hl,Gl,Wl),this._renderer.xr.enabled=ql,t.scissorTest=!1,aa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===gr||t.mapping===vr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Hl=this._renderer.getRenderTarget(),Gl=this._renderer.getActiveCubeFace(),Wl=this._renderer.getActiveMipmapLevel(),ql=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Tn,minFilter:Tn,generateMipmaps:!1,type:Fs,format:Rn,colorSpace:xr,depthBuffer:!1},s=Ju(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ju(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=hv(r)),this._blurMaterial=uv(r,t,e)}return s}_compileMaterial(t){const e=new Ee(this._lodPlanes[0],t);this._renderer.compile(e,Vl)}_sceneToCubeUV(t,e,i,s,r){const l=new un(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(ju),u.toneMapping=Qi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const M=new Wt({name:"PMREM.Background",side:xn,depthWrite:!1,depthTest:!1}),v=new Ee(new Gn,M);let m=!1;const y=t.background;y?y.isColor&&(M.color.copy(y),t.background=null,m=!0):(M.color.copy(ju),m=!0);for(let b=0;b<6;b++){const S=b%3;S===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[b],r.y,r.z)):S===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[b]));const w=this._cubeSize;aa(s,S*w,b>2?w:0,w,w),u.setRenderTarget(s),m&&u.render(v,l),u.render(t,l)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=y}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===gr||t.mapping===vr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zu());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ee(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;aa(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Vl)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ku[(s-r-1)%Ku.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Ee(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*_s-1),M=r/x,v=isFinite(r)?1+Math.floor(h*M):_s;v>_s&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${_s}`);const m=[];let y=0;for(let P=0;P<_s;++P){const R=P/M,g=Math.exp(-R*R/2);m.push(g),P===0?y+=g:P<v&&(y+=2*g)}for(let P=0;P<m.length;P++)m[P]=m[P]/y;f.envMap.value=t.texture,f.samples.value=v,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:b}=this;f.dTheta.value=x,f.mipInt.value=b-i;const S=this._sizeLods[s],w=3*S*(s>b-cr?s-b+cr:0),A=4*(this._cubeSize-S);aa(e,w,A,3*S,2*S),l.setRenderTarget(e),l.render(u,Vl)}}function hv(n){const t=[],e=[],i=[];let s=n;const r=n-cr+1+Xu.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>n-cr?l=Xu[o-n+cr-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,x=6,M=3,v=2,m=1,y=new Float32Array(M*x*d),b=new Float32Array(v*x*d),S=new Float32Array(m*x*d);for(let A=0;A<d;A++){const P=A%3*2/3-1,R=A>2?0:-1,g=[P,R,0,P+2/3,R,0,P+2/3,R+1,0,P,R,0,P+2/3,R+1,0,P,R+1,0];y.set(g,M*x*A),b.set(f,v*x*A);const p=[A,A,A,A,A,A];S.set(p,m*x*A)}const w=new Re;w.setAttribute("position",new Ie(y,M)),w.setAttribute("uv",new Ie(b,v)),w.setAttribute("faceIndex",new Ie(S,m)),t.push(w),s>cr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Ju(n,t,e){const i=new ns(n,t,e);return i.texture.mapping=qa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function aa(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function uv(n,t,e){const i=new Float32Array(_s),s=new U(0,1,0);return new ri({name:"SphericalGaussianBlur",defines:{n:_s,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Rh(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function Zu(){return new ri({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rh(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function Qu(){return new ri({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function Rh(){return`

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
	`}function fv(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===ba||l===uc,h=l===gr||l===vr;if(c||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Yu(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Yu(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function dv(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&go("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function pv(n,t,e,i){const s={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const x in f.attributes)t.remove(f.attributes[x]);f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const d in f)t.update(f[d],n.ARRAY_BUFFER)}function c(u){const f=[],d=u.index,x=u.attributes.position;let M=0;if(d!==null){const y=d.array;M=d.version;for(let b=0,S=y.length;b<S;b+=3){const w=y[b+0],A=y[b+1],P=y[b+2];f.push(w,A,A,P,P,w)}}else if(x!==void 0){const y=x.array;M=x.version;for(let b=0,S=y.length/3-1;b<S;b+=3){const w=b+0,A=b+1,P=b+2;f.push(w,A,A,P,P,w)}}else return;const v=new(Yf(f)?td:$f)(f,1);v.version=M;const m=r.get(u);m&&t.remove(m),r.set(u,v)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function mv(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*o),e.update(d,i,1)}function c(f,d,x){x!==0&&(n.drawElementsInstanced(i,d,r,f*o,x),e.update(d,i,x))}function h(f,d,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,x);let v=0;for(let m=0;m<x;m++)v+=d[m];e.update(v,i,1)}function u(f,d,x,M){if(x===0)return;const v=t.get("WEBGL_multi_draw");if(v===null)for(let m=0;m<f.length;m++)c(f[m]/o,d[m],M[m]);else{v.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,M,0,x);let m=0;for(let y=0;y<x;y++)m+=d[y]*M[y];e.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function gv(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function vv(n,t,e){const i=new WeakMap,s=new oe;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=i.get(a);if(f===void 0||f.count!==u){let p=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",p)};var d=p;f!==void 0&&f.texture.dispose();const x=a.morphAttributes.position!==void 0,M=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],b=a.morphAttributes.color||[];let S=0;x===!0&&(S=1),M===!0&&(S=2),v===!0&&(S=3);let w=a.attributes.position.count*S,A=1;w>t.maxTextureSize&&(A=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);const P=new Float32Array(w*A*4*u),R=new Jf(P,w,A,u);R.type=ni,R.needsUpdate=!0;const g=S*4;for(let _=0;_<u;_++){const E=m[_],L=y[_],I=b[_],N=w*A*4*_;for(let z=0;z<E.count;z++){const W=z*g;x===!0&&(s.fromBufferAttribute(E,z),P[N+W+0]=s.x,P[N+W+1]=s.y,P[N+W+2]=s.z,P[N+W+3]=0),M===!0&&(s.fromBufferAttribute(L,z),P[N+W+4]=s.x,P[N+W+5]=s.y,P[N+W+6]=s.z,P[N+W+7]=0),v===!0&&(s.fromBufferAttribute(I,z),P[N+W+8]=s.x,P[N+W+9]=s.y,P[N+W+10]=s.z,P[N+W+11]=I.itemSize===4?s.w:1)}}f={count:u,texture:R,size:new ct(w,A)},i.set(a,f),a.addEventListener("dispose",p)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let x=0;for(let v=0;v<c.length;v++)x+=c[v];const M=a.morphTargetsRelative?1:1-x;l.getUniforms().setValue(n,"morphTargetBaseInfluence",M),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function xv(n,t,e,i){let s=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const pd=new $e,$u=new ad(1,1),md=new Jf,gd=new pm,vd=new mh,tf=[],ef=[],nf=new Float32Array(16),sf=new Float32Array(9),rf=new Float32Array(4);function Cr(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=tf[s];if(r===void 0&&(r=new Float32Array(s),tf[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Xe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function je(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Za(n,t){let e=ef[t];e===void 0&&(e=new Int32Array(t),ef[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Mv(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function yv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;n.uniform2fv(this.addr,t),je(e,t)}}function _v(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;n.uniform3fv(this.addr,t),je(e,t)}}function Sv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;n.uniform4fv(this.addr,t),je(e,t)}}function bv(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(Xe(e,i))return;rf.set(i),n.uniformMatrix2fv(this.addr,!1,rf),je(e,i)}}function Av(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(Xe(e,i))return;sf.set(i),n.uniformMatrix3fv(this.addr,!1,sf),je(e,i)}}function wv(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(Xe(e,i))return;nf.set(i),n.uniformMatrix4fv(this.addr,!1,nf),je(e,i)}}function Ev(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Tv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;n.uniform2iv(this.addr,t),je(e,t)}}function Rv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;n.uniform3iv(this.addr,t),je(e,t)}}function Cv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;n.uniform4iv(this.addr,t),je(e,t)}}function Pv(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Iv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;n.uniform2uiv(this.addr,t),je(e,t)}}function Uv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;n.uniform3uiv(this.addr,t),je(e,t)}}function Lv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;n.uniform4uiv(this.addr,t),je(e,t)}}function Dv(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?($u.compareFunction=Kf,r=$u):r=pd,e.setTexture2D(t||r,s)}function Nv(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||gd,s)}function Fv(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||vd,s)}function Ov(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||md,s)}function zv(n){switch(n){case 5126:return Mv;case 35664:return yv;case 35665:return _v;case 35666:return Sv;case 35674:return bv;case 35675:return Av;case 35676:return wv;case 5124:case 35670:return Ev;case 35667:case 35671:return Tv;case 35668:case 35672:return Rv;case 35669:case 35673:return Cv;case 5125:return Pv;case 36294:return Iv;case 36295:return Uv;case 36296:return Lv;case 35678:case 36198:case 36298:case 36306:case 35682:return Dv;case 35679:case 36299:case 36307:return Nv;case 35680:case 36300:case 36308:case 36293:return Fv;case 36289:case 36303:case 36311:case 36292:return Ov}}function Bv(n,t){n.uniform1fv(this.addr,t)}function kv(n,t){const e=Cr(t,this.size,2);n.uniform2fv(this.addr,e)}function Vv(n,t){const e=Cr(t,this.size,3);n.uniform3fv(this.addr,e)}function Hv(n,t){const e=Cr(t,this.size,4);n.uniform4fv(this.addr,e)}function Gv(n,t){const e=Cr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Wv(n,t){const e=Cr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function qv(n,t){const e=Cr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Xv(n,t){n.uniform1iv(this.addr,t)}function jv(n,t){n.uniform2iv(this.addr,t)}function Kv(n,t){n.uniform3iv(this.addr,t)}function Yv(n,t){n.uniform4iv(this.addr,t)}function Jv(n,t){n.uniform1uiv(this.addr,t)}function Zv(n,t){n.uniform2uiv(this.addr,t)}function Qv(n,t){n.uniform3uiv(this.addr,t)}function $v(n,t){n.uniform4uiv(this.addr,t)}function tx(n,t,e){const i=this.cache,s=t.length,r=Za(e,s);Xe(i,r)||(n.uniform1iv(this.addr,r),je(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||pd,r[o])}function ex(n,t,e){const i=this.cache,s=t.length,r=Za(e,s);Xe(i,r)||(n.uniform1iv(this.addr,r),je(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||gd,r[o])}function nx(n,t,e){const i=this.cache,s=t.length,r=Za(e,s);Xe(i,r)||(n.uniform1iv(this.addr,r),je(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||vd,r[o])}function ix(n,t,e){const i=this.cache,s=t.length,r=Za(e,s);Xe(i,r)||(n.uniform1iv(this.addr,r),je(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||md,r[o])}function sx(n){switch(n){case 5126:return Bv;case 35664:return kv;case 35665:return Vv;case 35666:return Hv;case 35674:return Gv;case 35675:return Wv;case 35676:return qv;case 5124:case 35670:return Xv;case 35667:case 35671:return jv;case 35668:case 35672:return Kv;case 35669:case 35673:return Yv;case 5125:return Jv;case 36294:return Zv;case 36295:return Qv;case 36296:return $v;case 35678:case 36198:case 36298:case 36306:case 35682:return tx;case 35679:case 36299:case 36307:return ex;case 35680:case 36300:case 36308:case 36293:return nx;case 36289:case 36303:case 36311:case 36292:return ix}}class rx{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=zv(e.type)}}class ox{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=sx(e.type)}}class ax{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const Xl=/(\w+)(\])?(\[|\.)?/g;function of(n,t){n.seq.push(t),n.map[t.id]=t}function lx(n,t,e){const i=n.name,s=i.length;for(Xl.lastIndex=0;;){const r=Xl.exec(i),o=Xl.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){of(e,c===void 0?new rx(a,n,t):new ox(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new ax(a),of(e,u)),e=u}}}class ma{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);lx(r,o,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function af(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const cx=37297;let hx=0;function ux(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const lf=new Yt;function fx(n){le._getMatrix(lf,le.workingColorSpace,n);const t=`mat3( ${lf.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(n)){case wa:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function cf(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+ux(n.getShaderSource(t),a)}else return r}function dx(n,t){const e=fx(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function px(n,t){let e;switch(t){case Tp:e="Linear";break;case Bf:e="Reinhard";break;case Rp:e="Cineon";break;case Cp:e="ACESFilmic";break;case Ip:e="AgX";break;case Up:e="Neutral";break;case Pp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const la=new U;function mx(){le.getLuminanceCoefficients(la);const n=la.x.toFixed(4),t=la.y.toFixed(4),e=la.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qr).join(`
`)}function vx(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function xx(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Qr(n){return n!==""}function hf(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function uf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Mx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gc(n){return n.replace(Mx,_x)}const yx=new Map;function _x(n,t){let e=$t[t];if(e===void 0){const i=yx.get(t);if(i!==void 0)e=$t[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Gc(e)}const Sx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ff(n){return n.replace(Sx,bx)}function bx(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function df(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Ax(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Of?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===zf?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Si&&(t="SHADOWMAP_TYPE_VSM"),t}function wx(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case gr:case vr:t="ENVMAP_TYPE_CUBE";break;case qa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ex(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===vr&&(t="ENVMAP_MODE_REFRACTION"),t}function Tx(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ga:t="ENVMAP_BLENDING_MULTIPLY";break;case Ep:t="ENVMAP_BLENDING_MIX";break;case Wa:t="ENVMAP_BLENDING_ADD";break}return t}function Rx(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Cx(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=Ax(e),c=wx(e),h=Ex(e),u=Tx(e),f=Rx(e),d=gx(e),x=vx(r),M=s.createProgram();let v,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Qr).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Qr).join(`
`),m.length>0&&(m+=`
`)):(v=[df(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qr).join(`
`),m=[df(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qi?"#define TONE_MAPPING":"",e.toneMapping!==Qi?$t.tonemapping_pars_fragment:"",e.toneMapping!==Qi?px("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,dx("linearToOutputTexel",e.outputColorSpace),mx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Qr).join(`
`)),o=Gc(o),o=hf(o,e),o=uf(o,e),a=Gc(a),a=hf(a,e),a=uf(a,e),o=ff(o),a=ff(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===au?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===au?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const b=y+v+o,S=y+m+a,w=af(s,s.VERTEX_SHADER,b),A=af(s,s.FRAGMENT_SHADER,S);s.attachShader(M,w),s.attachShader(M,A),e.index0AttributeName!==void 0?s.bindAttribLocation(M,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function P(_){if(n.debug.checkShaderErrors){const E=s.getProgramInfoLog(M)||"",L=s.getShaderInfoLog(w)||"",I=s.getShaderInfoLog(A)||"",N=E.trim(),z=L.trim(),W=I.trim();let k=!0,Z=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,M,w,A);else{const tt=cf(s,w,"vertex"),ht=cf(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+_.name+`
Material Type: `+_.type+`

Program Info Log: `+N+`
`+tt+`
`+ht)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(z===""||W==="")&&(Z=!1);Z&&(_.diagnostics={runnable:k,programLog:N,vertexShader:{log:z,prefix:v},fragmentShader:{log:W,prefix:m}})}s.deleteShader(w),s.deleteShader(A),R=new ma(s,M),g=xx(s,M)}let R;this.getUniforms=function(){return R===void 0&&P(this),R};let g;this.getAttributes=function(){return g===void 0&&P(this),g};let p=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return p===!1&&(p=s.getProgramParameter(M,cx)),p},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=hx++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=w,this.fragmentShader=A,this}let Px=0;class Ix{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Ux(t),e.set(t,i)),i}}class Ux{constructor(t){this.id=Px++,this.code=t,this.usedTimes=0}}function Lx(n,t,e,i,s,r,o){const a=new Zf,l=new Ix,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(g){return c.add(g),g===0?"uv":`uv${g}`}function v(g,p,_,E,L){const I=E.fog,N=L.geometry,z=g.isMeshStandardMaterial?E.environment:null,W=(g.isMeshStandardMaterial?e:t).get(g.envMap||z),k=W&&W.mapping===qa?W.image.height:null,Z=x[g.type];g.precision!==null&&(d=s.getMaxPrecision(g.precision),d!==g.precision&&console.warn("THREE.WebGLProgram.getParameters:",g.precision,"not supported, using",d,"instead."));const tt=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ht=tt!==void 0?tt.length:0;let At=0;N.morphAttributes.position!==void 0&&(At=1),N.morphAttributes.normal!==void 0&&(At=2),N.morphAttributes.color!==void 0&&(At=3);let Ut,Ht,Gt,K;if(Z){const ce=ci[Z];Ut=ce.vertexShader,Ht=ce.fragmentShader}else Ut=g.vertexShader,Ht=g.fragmentShader,l.update(g),Gt=l.getVertexShaderID(g),K=l.getFragmentShaderID(g);const J=n.getRenderTarget(),gt=n.state.buffers.depth.getReversed(),Ft=L.isInstancedMesh===!0,wt=L.isBatchedMesh===!0,ne=!!g.map,Ve=!!g.matcap,F=!!W,Ce=!!g.aoMap,Xt=!!g.lightMap,zt=!!g.bumpMap,St=!!g.normalMap,Pe=!!g.displacementMap,bt=!!g.emissiveMap,Qt=!!g.metalnessMap,Ke=!!g.roughnessMap,Fe=g.anisotropy>0,D=g.clearcoat>0,T=g.dispersion>0,G=g.iridescence>0,Y=g.sheen>0,$=g.transmission>0,j=Fe&&!!g.anisotropyMap,Ct=D&&!!g.clearcoatMap,ot=D&&!!g.clearcoatNormalMap,Et=D&&!!g.clearcoatRoughnessMap,Tt=G&&!!g.iridescenceMap,it=G&&!!g.iridescenceThicknessMap,pt=Y&&!!g.sheenColorMap,Ot=Y&&!!g.sheenRoughnessMap,Rt=!!g.specularMap,ft=!!g.specularColorMap,Kt=!!g.specularIntensityMap,B=$&&!!g.transmissionMap,st=$&&!!g.thicknessMap,at=!!g.gradientMap,xt=!!g.alphaMap,et=g.alphaTest>0,Q=!!g.alphaHash,_t=!!g.extensions;let qt=Qi;g.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(qt=n.toneMapping);const Me={shaderID:Z,shaderType:g.type,shaderName:g.name,vertexShader:Ut,fragmentShader:Ht,defines:g.defines,customVertexShaderID:Gt,customFragmentShaderID:K,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:d,batching:wt,batchingColor:wt&&L._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&L.instanceColor!==null,instancingMorph:Ft&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:J===null?n.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:xr,alphaToCoverage:!!g.alphaToCoverage,map:ne,matcap:Ve,envMap:F,envMapMode:F&&W.mapping,envMapCubeUVHeight:k,aoMap:Ce,lightMap:Xt,bumpMap:zt,normalMap:St,displacementMap:f&&Pe,emissiveMap:bt,normalMapObjectSpace:St&&g.normalMapType===Op,normalMapTangentSpace:St&&g.normalMapType===Xa,metalnessMap:Qt,roughnessMap:Ke,anisotropy:Fe,anisotropyMap:j,clearcoat:D,clearcoatMap:Ct,clearcoatNormalMap:ot,clearcoatRoughnessMap:Et,dispersion:T,iridescence:G,iridescenceMap:Tt,iridescenceThicknessMap:it,sheen:Y,sheenColorMap:pt,sheenRoughnessMap:Ot,specularMap:Rt,specularColorMap:ft,specularIntensityMap:Kt,transmission:$,transmissionMap:B,thicknessMap:st,gradientMap:at,opaque:g.transparent===!1&&g.blending===As&&g.alphaToCoverage===!1,alphaMap:xt,alphaTest:et,alphaHash:Q,combine:g.combine,mapUv:ne&&M(g.map.channel),aoMapUv:Ce&&M(g.aoMap.channel),lightMapUv:Xt&&M(g.lightMap.channel),bumpMapUv:zt&&M(g.bumpMap.channel),normalMapUv:St&&M(g.normalMap.channel),displacementMapUv:Pe&&M(g.displacementMap.channel),emissiveMapUv:bt&&M(g.emissiveMap.channel),metalnessMapUv:Qt&&M(g.metalnessMap.channel),roughnessMapUv:Ke&&M(g.roughnessMap.channel),anisotropyMapUv:j&&M(g.anisotropyMap.channel),clearcoatMapUv:Ct&&M(g.clearcoatMap.channel),clearcoatNormalMapUv:ot&&M(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Et&&M(g.clearcoatRoughnessMap.channel),iridescenceMapUv:Tt&&M(g.iridescenceMap.channel),iridescenceThicknessMapUv:it&&M(g.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&M(g.sheenColorMap.channel),sheenRoughnessMapUv:Ot&&M(g.sheenRoughnessMap.channel),specularMapUv:Rt&&M(g.specularMap.channel),specularColorMapUv:ft&&M(g.specularColorMap.channel),specularIntensityMapUv:Kt&&M(g.specularIntensityMap.channel),transmissionMapUv:B&&M(g.transmissionMap.channel),thicknessMapUv:st&&M(g.thicknessMap.channel),alphaMapUv:xt&&M(g.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(St||Fe),vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!N.attributes.uv&&(ne||xt),fog:!!I,useFog:g.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:g.flatShading===!0&&g.wireframe===!1,sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:gt,skinning:L.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:At,numDirLights:p.directional.length,numPointLights:p.point.length,numSpotLights:p.spot.length,numSpotLightMaps:p.spotLightMap.length,numRectAreaLights:p.rectArea.length,numHemiLights:p.hemi.length,numDirLightShadows:p.directionalShadowMap.length,numPointLightShadows:p.pointShadowMap.length,numSpotLightShadows:p.spotShadowMap.length,numSpotLightShadowsWithMaps:p.numSpotLightShadowsWithMaps,numLightProbes:p.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&_.length>0,shadowMapType:n.shadowMap.type,toneMapping:qt,decodeVideoTexture:ne&&g.map.isVideoTexture===!0&&le.getTransfer(g.map.colorSpace)===me,decodeVideoTextureEmissive:bt&&g.emissiveMap.isVideoTexture===!0&&le.getTransfer(g.emissiveMap.colorSpace)===me,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===ke,flipSided:g.side===xn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:_t&&g.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_t&&g.extensions.multiDraw===!0||wt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Me.vertexUv1s=c.has(1),Me.vertexUv2s=c.has(2),Me.vertexUv3s=c.has(3),c.clear(),Me}function m(g){const p=[];if(g.shaderID?p.push(g.shaderID):(p.push(g.customVertexShaderID),p.push(g.customFragmentShaderID)),g.defines!==void 0)for(const _ in g.defines)p.push(_),p.push(g.defines[_]);return g.isRawShaderMaterial===!1&&(y(p,g),b(p,g),p.push(n.outputColorSpace)),p.push(g.customProgramCacheKey),p.join()}function y(g,p){g.push(p.precision),g.push(p.outputColorSpace),g.push(p.envMapMode),g.push(p.envMapCubeUVHeight),g.push(p.mapUv),g.push(p.alphaMapUv),g.push(p.lightMapUv),g.push(p.aoMapUv),g.push(p.bumpMapUv),g.push(p.normalMapUv),g.push(p.displacementMapUv),g.push(p.emissiveMapUv),g.push(p.metalnessMapUv),g.push(p.roughnessMapUv),g.push(p.anisotropyMapUv),g.push(p.clearcoatMapUv),g.push(p.clearcoatNormalMapUv),g.push(p.clearcoatRoughnessMapUv),g.push(p.iridescenceMapUv),g.push(p.iridescenceThicknessMapUv),g.push(p.sheenColorMapUv),g.push(p.sheenRoughnessMapUv),g.push(p.specularMapUv),g.push(p.specularColorMapUv),g.push(p.specularIntensityMapUv),g.push(p.transmissionMapUv),g.push(p.thicknessMapUv),g.push(p.combine),g.push(p.fogExp2),g.push(p.sizeAttenuation),g.push(p.morphTargetsCount),g.push(p.morphAttributeCount),g.push(p.numDirLights),g.push(p.numPointLights),g.push(p.numSpotLights),g.push(p.numSpotLightMaps),g.push(p.numHemiLights),g.push(p.numRectAreaLights),g.push(p.numDirLightShadows),g.push(p.numPointLightShadows),g.push(p.numSpotLightShadows),g.push(p.numSpotLightShadowsWithMaps),g.push(p.numLightProbes),g.push(p.shadowMapType),g.push(p.toneMapping),g.push(p.numClippingPlanes),g.push(p.numClipIntersection),g.push(p.depthPacking)}function b(g,p){a.disableAll(),p.supportsVertexTextures&&a.enable(0),p.instancing&&a.enable(1),p.instancingColor&&a.enable(2),p.instancingMorph&&a.enable(3),p.matcap&&a.enable(4),p.envMap&&a.enable(5),p.normalMapObjectSpace&&a.enable(6),p.normalMapTangentSpace&&a.enable(7),p.clearcoat&&a.enable(8),p.iridescence&&a.enable(9),p.alphaTest&&a.enable(10),p.vertexColors&&a.enable(11),p.vertexAlphas&&a.enable(12),p.vertexUv1s&&a.enable(13),p.vertexUv2s&&a.enable(14),p.vertexUv3s&&a.enable(15),p.vertexTangents&&a.enable(16),p.anisotropy&&a.enable(17),p.alphaHash&&a.enable(18),p.batching&&a.enable(19),p.dispersion&&a.enable(20),p.batchingColor&&a.enable(21),p.gradientMap&&a.enable(22),g.push(a.mask),a.disableAll(),p.fog&&a.enable(0),p.useFog&&a.enable(1),p.flatShading&&a.enable(2),p.logarithmicDepthBuffer&&a.enable(3),p.reversedDepthBuffer&&a.enable(4),p.skinning&&a.enable(5),p.morphTargets&&a.enable(6),p.morphNormals&&a.enable(7),p.morphColors&&a.enable(8),p.premultipliedAlpha&&a.enable(9),p.shadowMapEnabled&&a.enable(10),p.doubleSided&&a.enable(11),p.flipSided&&a.enable(12),p.useDepthPacking&&a.enable(13),p.dithering&&a.enable(14),p.transmission&&a.enable(15),p.sheen&&a.enable(16),p.opaque&&a.enable(17),p.pointsUvs&&a.enable(18),p.decodeVideoTexture&&a.enable(19),p.decodeVideoTextureEmissive&&a.enable(20),p.alphaToCoverage&&a.enable(21),g.push(a.mask)}function S(g){const p=x[g.type];let _;if(p){const E=ci[p];_=nd.clone(E.uniforms)}else _=g.uniforms;return _}function w(g,p){let _;for(let E=0,L=h.length;E<L;E++){const I=h[E];if(I.cacheKey===p){_=I,++_.usedTimes;break}}return _===void 0&&(_=new Cx(n,p,g,r),h.push(_)),_}function A(g){if(--g.usedTimes===0){const p=h.indexOf(g);h[p]=h[h.length-1],h.pop(),g.destroy()}}function P(g){l.remove(g)}function R(){l.dispose()}return{getParameters:v,getProgramCacheKey:m,getUniforms:S,acquireProgram:w,releaseProgram:A,releaseShaderCache:P,programs:h,dispose:R}}function Dx(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Nx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function pf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function mf(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,f,d,x,M,v){let m=n[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:x,renderOrder:u.renderOrder,z:M,group:v},n[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=x,m.renderOrder=u.renderOrder,m.z=M,m.group=v),t++,m}function a(u,f,d,x,M,v){const m=o(u,f,d,x,M,v);d.transmission>0?i.push(m):d.transparent===!0?s.push(m):e.push(m)}function l(u,f,d,x,M,v){const m=o(u,f,d,x,M,v);d.transmission>0?i.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function c(u,f){e.length>1&&e.sort(u||Nx),i.length>1&&i.sort(f||pf),s.length>1&&s.sort(f||pf)}function h(){for(let u=t,f=n.length;u<f;u++){const d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Fx(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new mf,n.set(i,[o])):s>=r.length?(o=new mf,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Ox(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new It};break;case"SpotLight":e={position:new U,direction:new U,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new U,halfWidth:new U,halfHeight:new U};break}return n[t.id]=e,e}}}function zx(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let Bx=0;function kx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Vx(n){const t=new Ox,e=zx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);const s=new U,r=new ee,o=new ee;function a(c){let h=0,u=0,f=0;for(let g=0;g<9;g++)i.probe[g].set(0,0,0);let d=0,x=0,M=0,v=0,m=0,y=0,b=0,S=0,w=0,A=0,P=0;c.sort(kx);for(let g=0,p=c.length;g<p;g++){const _=c[g],E=_.color,L=_.intensity,I=_.distance,N=_.shadow&&_.shadow.map?_.shadow.map.texture:null;if(_.isAmbientLight)h+=E.r*L,u+=E.g*L,f+=E.b*L;else if(_.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(_.sh.coefficients[z],L);P++}else if(_.isDirectionalLight){const z=t.get(_);if(z.color.copy(_.color).multiplyScalar(_.intensity),_.castShadow){const W=_.shadow,k=e.get(_);k.shadowIntensity=W.intensity,k.shadowBias=W.bias,k.shadowNormalBias=W.normalBias,k.shadowRadius=W.radius,k.shadowMapSize=W.mapSize,i.directionalShadow[d]=k,i.directionalShadowMap[d]=N,i.directionalShadowMatrix[d]=_.shadow.matrix,y++}i.directional[d]=z,d++}else if(_.isSpotLight){const z=t.get(_);z.position.setFromMatrixPosition(_.matrixWorld),z.color.copy(E).multiplyScalar(L),z.distance=I,z.coneCos=Math.cos(_.angle),z.penumbraCos=Math.cos(_.angle*(1-_.penumbra)),z.decay=_.decay,i.spot[M]=z;const W=_.shadow;if(_.map&&(i.spotLightMap[w]=_.map,w++,W.updateMatrices(_),_.castShadow&&A++),i.spotLightMatrix[M]=W.matrix,_.castShadow){const k=e.get(_);k.shadowIntensity=W.intensity,k.shadowBias=W.bias,k.shadowNormalBias=W.normalBias,k.shadowRadius=W.radius,k.shadowMapSize=W.mapSize,i.spotShadow[M]=k,i.spotShadowMap[M]=N,S++}M++}else if(_.isRectAreaLight){const z=t.get(_);z.color.copy(E).multiplyScalar(L),z.halfWidth.set(_.width*.5,0,0),z.halfHeight.set(0,_.height*.5,0),i.rectArea[v]=z,v++}else if(_.isPointLight){const z=t.get(_);if(z.color.copy(_.color).multiplyScalar(_.intensity),z.distance=_.distance,z.decay=_.decay,_.castShadow){const W=_.shadow,k=e.get(_);k.shadowIntensity=W.intensity,k.shadowBias=W.bias,k.shadowNormalBias=W.normalBias,k.shadowRadius=W.radius,k.shadowMapSize=W.mapSize,k.shadowCameraNear=W.camera.near,k.shadowCameraFar=W.camera.far,i.pointShadow[x]=k,i.pointShadowMap[x]=N,i.pointShadowMatrix[x]=_.shadow.matrix,b++}i.point[x]=z,x++}else if(_.isHemisphereLight){const z=t.get(_);z.skyColor.copy(_.color).multiplyScalar(L),z.groundColor.copy(_.groundColor).multiplyScalar(L),i.hemi[m]=z,m++}}v>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ut.LTC_FLOAT_1,i.rectAreaLTC2=ut.LTC_FLOAT_2):(i.rectAreaLTC1=ut.LTC_HALF_1,i.rectAreaLTC2=ut.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;const R=i.hash;(R.directionalLength!==d||R.pointLength!==x||R.spotLength!==M||R.rectAreaLength!==v||R.hemiLength!==m||R.numDirectionalShadows!==y||R.numPointShadows!==b||R.numSpotShadows!==S||R.numSpotMaps!==w||R.numLightProbes!==P)&&(i.directional.length=d,i.spot.length=M,i.rectArea.length=v,i.point.length=x,i.hemi.length=m,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=S+w-A,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=P,R.directionalLength=d,R.pointLength=x,R.spotLength=M,R.rectAreaLength=v,R.hemiLength=m,R.numDirectionalShadows=y,R.numPointShadows=b,R.numSpotShadows=S,R.numSpotMaps=w,R.numLightProbes=P,i.version=Bx++)}function l(c,h){let u=0,f=0,d=0,x=0,M=0;const v=h.matrixWorldInverse;for(let m=0,y=c.length;m<y;m++){const b=c[m];if(b.isDirectionalLight){const S=i.directional[u];S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(v),u++}else if(b.isSpotLight){const S=i.spot[d];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(v),S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(v),d++}else if(b.isRectAreaLight){const S=i.rectArea[x];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(v),o.identity(),r.copy(b.matrixWorld),r.premultiply(v),o.extractRotation(r),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),x++}else if(b.isPointLight){const S=i.point[f];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(v),f++}else if(b.isHemisphereLight){const S=i.hemi[M];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(v),M++}}}return{setup:a,setupView:l,state:i}}function gf(n){const t=new Vx(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Hx(n){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new gf(n),t.set(s,[a])):r>=o.length?(a=new gf(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const Gx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wx=`uniform sampler2D shadow_pass;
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
}`;function qx(n,t,e){let i=new vh;const s=new ct,r=new ct,o=new oe,a=new c1({depthPacking:Fp}),l=new h1,c={},h=e.maxTextureSize,u={[Ii]:xn,[xn]:Ii,[ke]:ke},f=new ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:Gx,fragmentShader:Wx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const x=new Re;x.setAttribute("position",new Ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new Ee(x,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Of;let m=this.type;this.render=function(A,P,R){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||A.length===0)return;const g=n.getRenderTarget(),p=n.getActiveCubeFace(),_=n.getActiveMipmapLevel(),E=n.state;E.setBlending(Zi),E.buffers.depth.getReversed()===!0?E.buffers.color.setClear(0,0,0,0):E.buffers.color.setClear(1,1,1,1),E.buffers.depth.setTest(!0),E.setScissorTest(!1);const L=m!==Si&&this.type===Si,I=m===Si&&this.type!==Si;for(let N=0,z=A.length;N<z;N++){const W=A[N],k=W.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);const Z=k.getFrameExtents();if(s.multiply(Z),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,k.mapSize.y=r.y)),k.map===null||L===!0||I===!0){const ht=this.type!==Si?{minFilter:Pn,magFilter:Pn}:{};k.map!==null&&k.map.dispose(),k.map=new ns(s.x,s.y,ht),k.map.texture.name=W.name+".shadowMap",k.camera.updateProjectionMatrix()}n.setRenderTarget(k.map),n.clear();const tt=k.getViewportCount();for(let ht=0;ht<tt;ht++){const At=k.getViewport(ht);o.set(r.x*At.x,r.y*At.y,r.x*At.z,r.y*At.w),E.viewport(o),k.updateMatrices(W,ht),i=k.getFrustum(),S(P,R,k.camera,W,this.type)}k.isPointLightShadow!==!0&&this.type===Si&&y(k,R),k.needsUpdate=!1}m=this.type,v.needsUpdate=!1,n.setRenderTarget(g,p,_)};function y(A,P){const R=t.update(M);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new ns(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(P,null,R,f,M,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(P,null,R,d,M,null)}function b(A,P,R,g){let p=null;const _=R.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(_!==void 0)p=_;else if(p=R.isPointLight===!0?l:a,n.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){const E=p.uuid,L=P.uuid;let I=c[E];I===void 0&&(I={},c[E]=I);let N=I[L];N===void 0&&(N=p.clone(),I[L]=N,P.addEventListener("dispose",w)),p=N}if(p.visible=P.visible,p.wireframe=P.wireframe,g===Si?p.side=P.shadowSide!==null?P.shadowSide:P.side:p.side=P.shadowSide!==null?P.shadowSide:u[P.side],p.alphaMap=P.alphaMap,p.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,p.map=P.map,p.clipShadows=P.clipShadows,p.clippingPlanes=P.clippingPlanes,p.clipIntersection=P.clipIntersection,p.displacementMap=P.displacementMap,p.displacementScale=P.displacementScale,p.displacementBias=P.displacementBias,p.wireframeLinewidth=P.wireframeLinewidth,p.linewidth=P.linewidth,R.isPointLight===!0&&p.isMeshDistanceMaterial===!0){const E=n.properties.get(p);E.light=R}return p}function S(A,P,R,g,p){if(A.visible===!1)return;if(A.layers.test(P.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&p===Si)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,A.matrixWorld);const L=t.update(A),I=A.material;if(Array.isArray(I)){const N=L.groups;for(let z=0,W=N.length;z<W;z++){const k=N[z],Z=I[k.materialIndex];if(Z&&Z.visible){const tt=b(A,Z,g,p);A.onBeforeShadow(n,A,P,R,L,tt,k),n.renderBufferDirect(R,null,L,tt,A,k),A.onAfterShadow(n,A,P,R,L,tt,k)}}}else if(I.visible){const N=b(A,I,g,p);A.onBeforeShadow(n,A,P,R,L,N,null),n.renderBufferDirect(R,null,L,N,A,null),A.onAfterShadow(n,A,P,R,L,N,null)}}const E=A.children;for(let L=0,I=E.length;L<I;L++)S(E[L],P,R,g,p)}function w(A){A.target.removeEventListener("dispose",w);for(const R in c){const g=c[R],p=A.target.uuid;p in g&&(g[p].dispose(),delete g[p])}}}const Xx={[sc]:rc,[oc]:cc,[ac]:hc,[mr]:lc,[rc]:sc,[cc]:oc,[hc]:ac,[lc]:mr};function jx(n,t){function e(){let B=!1;const st=new oe;let at=null;const xt=new oe(0,0,0,0);return{setMask:function(et){at!==et&&!B&&(n.colorMask(et,et,et,et),at=et)},setLocked:function(et){B=et},setClear:function(et,Q,_t,qt,Me){Me===!0&&(et*=qt,Q*=qt,_t*=qt),st.set(et,Q,_t,qt),xt.equals(st)===!1&&(n.clearColor(et,Q,_t,qt),xt.copy(st))},reset:function(){B=!1,at=null,xt.set(-1,0,0,0)}}}function i(){let B=!1,st=!1,at=null,xt=null,et=null;return{setReversed:function(Q){if(st!==Q){const _t=t.get("EXT_clip_control");Q?_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.ZERO_TO_ONE_EXT):_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.NEGATIVE_ONE_TO_ONE_EXT),st=Q;const qt=et;et=null,this.setClear(qt)}},getReversed:function(){return st},setTest:function(Q){Q?J(n.DEPTH_TEST):gt(n.DEPTH_TEST)},setMask:function(Q){at!==Q&&!B&&(n.depthMask(Q),at=Q)},setFunc:function(Q){if(st&&(Q=Xx[Q]),xt!==Q){switch(Q){case sc:n.depthFunc(n.NEVER);break;case rc:n.depthFunc(n.ALWAYS);break;case oc:n.depthFunc(n.LESS);break;case mr:n.depthFunc(n.LEQUAL);break;case ac:n.depthFunc(n.EQUAL);break;case lc:n.depthFunc(n.GEQUAL);break;case cc:n.depthFunc(n.GREATER);break;case hc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}xt=Q}},setLocked:function(Q){B=Q},setClear:function(Q){et!==Q&&(st&&(Q=1-Q),n.clearDepth(Q),et=Q)},reset:function(){B=!1,at=null,xt=null,et=null,st=!1}}}function s(){let B=!1,st=null,at=null,xt=null,et=null,Q=null,_t=null,qt=null,Me=null;return{setTest:function(ce){B||(ce?J(n.STENCIL_TEST):gt(n.STENCIL_TEST))},setMask:function(ce){st!==ce&&!B&&(n.stencilMask(ce),st=ce)},setFunc:function(ce,gi,li){(at!==ce||xt!==gi||et!==li)&&(n.stencilFunc(ce,gi,li),at=ce,xt=gi,et=li)},setOp:function(ce,gi,li){(Q!==ce||_t!==gi||qt!==li)&&(n.stencilOp(ce,gi,li),Q=ce,_t=gi,qt=li)},setLocked:function(ce){B=ce},setClear:function(ce){Me!==ce&&(n.clearStencil(ce),Me=ce)},reset:function(){B=!1,st=null,at=null,xt=null,et=null,Q=null,_t=null,qt=null,Me=null}}}const r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],x=null,M=!1,v=null,m=null,y=null,b=null,S=null,w=null,A=null,P=new It(0,0,0),R=0,g=!1,p=null,_=null,E=null,L=null,I=null;const N=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,W=0;const k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(k)[1]),z=W>=1):k.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),z=W>=2);let Z=null,tt={};const ht=n.getParameter(n.SCISSOR_BOX),At=n.getParameter(n.VIEWPORT),Ut=new oe().fromArray(ht),Ht=new oe().fromArray(At);function Gt(B,st,at,xt){const et=new Uint8Array(4),Q=n.createTexture();n.bindTexture(B,Q),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let _t=0;_t<at;_t++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(st,0,n.RGBA,1,1,xt,0,n.RGBA,n.UNSIGNED_BYTE,et):n.texImage2D(st+_t,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,et);return Q}const K={};K[n.TEXTURE_2D]=Gt(n.TEXTURE_2D,n.TEXTURE_2D,1),K[n.TEXTURE_CUBE_MAP]=Gt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[n.TEXTURE_2D_ARRAY]=Gt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),K[n.TEXTURE_3D]=Gt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(n.DEPTH_TEST),o.setFunc(mr),zt(!1),St(nu),J(n.CULL_FACE),Ce(Zi);function J(B){h[B]!==!0&&(n.enable(B),h[B]=!0)}function gt(B){h[B]!==!1&&(n.disable(B),h[B]=!1)}function Ft(B,st){return u[B]!==st?(n.bindFramebuffer(B,st),u[B]=st,B===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=st),B===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=st),!0):!1}function wt(B,st){let at=d,xt=!1;if(B){at=f.get(st),at===void 0&&(at=[],f.set(st,at));const et=B.textures;if(at.length!==et.length||at[0]!==n.COLOR_ATTACHMENT0){for(let Q=0,_t=et.length;Q<_t;Q++)at[Q]=n.COLOR_ATTACHMENT0+Q;at.length=et.length,xt=!0}}else at[0]!==n.BACK&&(at[0]=n.BACK,xt=!0);xt&&n.drawBuffers(at)}function ne(B){return x!==B?(n.useProgram(B),x=B,!0):!1}const Ve={[ys]:n.FUNC_ADD,[cp]:n.FUNC_SUBTRACT,[hp]:n.FUNC_REVERSE_SUBTRACT};Ve[up]=n.MIN,Ve[fp]=n.MAX;const F={[dp]:n.ZERO,[pp]:n.ONE,[mp]:n.SRC_COLOR,[nc]:n.SRC_ALPHA,[_p]:n.SRC_ALPHA_SATURATE,[Mp]:n.DST_COLOR,[vp]:n.DST_ALPHA,[gp]:n.ONE_MINUS_SRC_COLOR,[ic]:n.ONE_MINUS_SRC_ALPHA,[yp]:n.ONE_MINUS_DST_COLOR,[xp]:n.ONE_MINUS_DST_ALPHA,[Sp]:n.CONSTANT_COLOR,[bp]:n.ONE_MINUS_CONSTANT_COLOR,[Ap]:n.CONSTANT_ALPHA,[wp]:n.ONE_MINUS_CONSTANT_ALPHA};function Ce(B,st,at,xt,et,Q,_t,qt,Me,ce){if(B===Zi){M===!0&&(gt(n.BLEND),M=!1);return}if(M===!1&&(J(n.BLEND),M=!0),B!==lp){if(B!==v||ce!==g){if((m!==ys||S!==ys)&&(n.blendEquation(n.FUNC_ADD),m=ys,S=ys),ce)switch(B){case As:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case jn:n.blendFunc(n.ONE,n.ONE);break;case iu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case su:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case As:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case jn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case iu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case su:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}y=null,b=null,w=null,A=null,P.set(0,0,0),R=0,v=B,g=ce}return}et=et||st,Q=Q||at,_t=_t||xt,(st!==m||et!==S)&&(n.blendEquationSeparate(Ve[st],Ve[et]),m=st,S=et),(at!==y||xt!==b||Q!==w||_t!==A)&&(n.blendFuncSeparate(F[at],F[xt],F[Q],F[_t]),y=at,b=xt,w=Q,A=_t),(qt.equals(P)===!1||Me!==R)&&(n.blendColor(qt.r,qt.g,qt.b,Me),P.copy(qt),R=Me),v=B,g=!1}function Xt(B,st){B.side===ke?gt(n.CULL_FACE):J(n.CULL_FACE);let at=B.side===xn;st&&(at=!at),zt(at),B.blending===As&&B.transparent===!1?Ce(Zi):Ce(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);const xt=B.stencilWrite;a.setTest(xt),xt&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),bt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?J(n.SAMPLE_ALPHA_TO_COVERAGE):gt(n.SAMPLE_ALPHA_TO_COVERAGE)}function zt(B){p!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),p=B)}function St(B){B!==op?(J(n.CULL_FACE),B!==_&&(B===nu?n.cullFace(n.BACK):B===ap?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):gt(n.CULL_FACE),_=B}function Pe(B){B!==E&&(z&&n.lineWidth(B),E=B)}function bt(B,st,at){B?(J(n.POLYGON_OFFSET_FILL),(L!==st||I!==at)&&(n.polygonOffset(st,at),L=st,I=at)):gt(n.POLYGON_OFFSET_FILL)}function Qt(B){B?J(n.SCISSOR_TEST):gt(n.SCISSOR_TEST)}function Ke(B){B===void 0&&(B=n.TEXTURE0+N-1),Z!==B&&(n.activeTexture(B),Z=B)}function Fe(B,st,at){at===void 0&&(Z===null?at=n.TEXTURE0+N-1:at=Z);let xt=tt[at];xt===void 0&&(xt={type:void 0,texture:void 0},tt[at]=xt),(xt.type!==B||xt.texture!==st)&&(Z!==at&&(n.activeTexture(at),Z=at),n.bindTexture(B,st||K[B]),xt.type=B,xt.texture=st)}function D(){const B=tt[Z];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function T(){try{n.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function G(){try{n.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Y(){try{n.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function $(){try{n.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function j(){try{n.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ct(){try{n.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ot(){try{n.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Et(){try{n.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Tt(){try{n.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function it(){try{n.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function pt(B){Ut.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),Ut.copy(B))}function Ot(B){Ht.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),Ht.copy(B))}function Rt(B,st){let at=c.get(st);at===void 0&&(at=new WeakMap,c.set(st,at));let xt=at.get(B);xt===void 0&&(xt=n.getUniformBlockIndex(st,B.name),at.set(B,xt))}function ft(B,st){const xt=c.get(st).get(B);l.get(st)!==xt&&(n.uniformBlockBinding(st,xt,B.__bindingPointIndex),l.set(st,xt))}function Kt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},Z=null,tt={},u={},f=new WeakMap,d=[],x=null,M=!1,v=null,m=null,y=null,b=null,S=null,w=null,A=null,P=new It(0,0,0),R=0,g=!1,p=null,_=null,E=null,L=null,I=null,Ut.set(0,0,n.canvas.width,n.canvas.height),Ht.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:gt,bindFramebuffer:Ft,drawBuffers:wt,useProgram:ne,setBlending:Ce,setMaterial:Xt,setFlipSided:zt,setCullFace:St,setLineWidth:Pe,setPolygonOffset:bt,setScissorTest:Qt,activeTexture:Ke,bindTexture:Fe,unbindTexture:D,compressedTexImage2D:T,compressedTexImage3D:G,texImage2D:Tt,texImage3D:it,updateUBOMapping:Rt,uniformBlockBinding:ft,texStorage2D:ot,texStorage3D:Et,texSubImage2D:Y,texSubImage3D:$,compressedTexSubImage2D:j,compressedTexSubImage3D:Ct,scissor:pt,viewport:Ot,reset:Kt}}function Kx(n,t,e,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ct,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(D,T){return d?new OffscreenCanvas(D,T):mo("canvas")}function M(D,T,G){let Y=1;const $=Fe(D);if(($.width>G||$.height>G)&&(Y=G/Math.max($.width,$.height)),Y<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const j=Math.floor(Y*$.width),Ct=Math.floor(Y*$.height);u===void 0&&(u=x(j,Ct));const ot=T?x(j,Ct):u;return ot.width=j,ot.height=Ct,ot.getContext("2d").drawImage(D,0,0,j,Ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+j+"x"+Ct+")."),ot}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),D;return D}function v(D){return D.generateMipmaps}function m(D){n.generateMipmap(D)}function y(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(D,T,G,Y,$=!1){if(D!==null){if(n[D]!==void 0)return n[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let j=T;if(T===n.RED&&(G===n.FLOAT&&(j=n.R32F),G===n.HALF_FLOAT&&(j=n.R16F),G===n.UNSIGNED_BYTE&&(j=n.R8)),T===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(j=n.R8UI),G===n.UNSIGNED_SHORT&&(j=n.R16UI),G===n.UNSIGNED_INT&&(j=n.R32UI),G===n.BYTE&&(j=n.R8I),G===n.SHORT&&(j=n.R16I),G===n.INT&&(j=n.R32I)),T===n.RG&&(G===n.FLOAT&&(j=n.RG32F),G===n.HALF_FLOAT&&(j=n.RG16F),G===n.UNSIGNED_BYTE&&(j=n.RG8)),T===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(j=n.RG8UI),G===n.UNSIGNED_SHORT&&(j=n.RG16UI),G===n.UNSIGNED_INT&&(j=n.RG32UI),G===n.BYTE&&(j=n.RG8I),G===n.SHORT&&(j=n.RG16I),G===n.INT&&(j=n.RG32I)),T===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(j=n.RGB8UI),G===n.UNSIGNED_SHORT&&(j=n.RGB16UI),G===n.UNSIGNED_INT&&(j=n.RGB32UI),G===n.BYTE&&(j=n.RGB8I),G===n.SHORT&&(j=n.RGB16I),G===n.INT&&(j=n.RGB32I)),T===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),G===n.UNSIGNED_INT&&(j=n.RGBA32UI),G===n.BYTE&&(j=n.RGBA8I),G===n.SHORT&&(j=n.RGBA16I),G===n.INT&&(j=n.RGBA32I)),T===n.RGB&&(G===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),T===n.RGBA){const Ct=$?wa:le.getTransfer(Y);G===n.FLOAT&&(j=n.RGBA32F),G===n.HALF_FLOAT&&(j=n.RGBA16F),G===n.UNSIGNED_BYTE&&(j=Ct===me?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function S(D,T){let G;return D?T===null||T===Ps||T===uo?G=n.DEPTH24_STENCIL8:T===ni?G=n.DEPTH32F_STENCIL8:T===ho&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ps||T===uo?G=n.DEPTH_COMPONENT24:T===ni?G=n.DEPTH_COMPONENT32F:T===ho&&(G=n.DEPTH_COMPONENT16),G}function w(D,T){return v(D)===!0||D.isFramebufferTexture&&D.minFilter!==Pn&&D.minFilter!==Tn?Math.log2(Math.max(T.width,T.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?T.mipmaps.length:1}function A(D){const T=D.target;T.removeEventListener("dispose",A),R(T),T.isVideoTexture&&h.delete(T)}function P(D){const T=D.target;T.removeEventListener("dispose",P),p(T)}function R(D){const T=i.get(D);if(T.__webglInit===void 0)return;const G=D.source,Y=f.get(G);if(Y){const $=Y[T.__cacheKey];$.usedTimes--,$.usedTimes===0&&g(D),Object.keys(Y).length===0&&f.delete(G)}i.remove(D)}function g(D){const T=i.get(D);n.deleteTexture(T.__webglTexture);const G=D.source,Y=f.get(G);delete Y[T.__cacheKey],o.memory.textures--}function p(D){const T=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(T.__webglFramebuffer[Y]))for(let $=0;$<T.__webglFramebuffer[Y].length;$++)n.deleteFramebuffer(T.__webglFramebuffer[Y][$]);else n.deleteFramebuffer(T.__webglFramebuffer[Y]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[Y])}else{if(Array.isArray(T.__webglFramebuffer))for(let Y=0;Y<T.__webglFramebuffer.length;Y++)n.deleteFramebuffer(T.__webglFramebuffer[Y]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Y=0;Y<T.__webglColorRenderbuffer.length;Y++)T.__webglColorRenderbuffer[Y]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[Y]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const G=D.textures;for(let Y=0,$=G.length;Y<$;Y++){const j=i.get(G[Y]);j.__webglTexture&&(n.deleteTexture(j.__webglTexture),o.memory.textures--),i.remove(G[Y])}i.remove(D)}let _=0;function E(){_=0}function L(){const D=_;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),_+=1,D}function I(D){const T=[];return T.push(D.wrapS),T.push(D.wrapT),T.push(D.wrapR||0),T.push(D.magFilter),T.push(D.minFilter),T.push(D.anisotropy),T.push(D.internalFormat),T.push(D.format),T.push(D.type),T.push(D.generateMipmaps),T.push(D.premultiplyAlpha),T.push(D.flipY),T.push(D.unpackAlignment),T.push(D.colorSpace),T.join()}function N(D,T){const G=i.get(D);if(D.isVideoTexture&&Qt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&G.__version!==D.version){const Y=D.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(G,D,T);return}}else D.isExternalTexture&&(G.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+T)}function z(D,T){const G=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&G.__version!==D.version){K(G,D,T);return}e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+T)}function W(D,T){const G=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&G.__version!==D.version){K(G,D,T);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+T)}function k(D,T){const G=i.get(D);if(D.version>0&&G.__version!==D.version){J(G,D,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+T)}const Z={[Cs]:n.REPEAT,[Ss]:n.CLAMP_TO_EDGE,[Aa]:n.MIRRORED_REPEAT},tt={[Pn]:n.NEAREST,[Dp]:n.NEAREST_MIPMAP_NEAREST,[Uo]:n.NEAREST_MIPMAP_LINEAR,[Tn]:n.LINEAR,[ll]:n.LINEAR_MIPMAP_NEAREST,[ui]:n.LINEAR_MIPMAP_LINEAR},ht={[zp]:n.NEVER,[Wp]:n.ALWAYS,[Bp]:n.LESS,[Kf]:n.LEQUAL,[kp]:n.EQUAL,[Gp]:n.GEQUAL,[Vp]:n.GREATER,[Hp]:n.NOTEQUAL};function At(D,T){if(T.type===ni&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Tn||T.magFilter===ll||T.magFilter===Uo||T.magFilter===ui||T.minFilter===Tn||T.minFilter===ll||T.minFilter===Uo||T.minFilter===ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,Z[T.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,Z[T.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,Z[T.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,tt[T.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,tt[T.minFilter]),T.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,ht[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Pn||T.minFilter!==Uo&&T.minFilter!==ui||T.type===ni&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");n.texParameterf(D,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Ut(D,T){let G=!1;D.__webglInit===void 0&&(D.__webglInit=!0,T.addEventListener("dispose",A));const Y=T.source;let $=f.get(Y);$===void 0&&($={},f.set(Y,$));const j=I(T);if(j!==D.__cacheKey){$[j]===void 0&&($[j]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),$[j].usedTimes++;const Ct=$[D.__cacheKey];Ct!==void 0&&($[D.__cacheKey].usedTimes--,Ct.usedTimes===0&&g(T)),D.__cacheKey=j,D.__webglTexture=$[j].texture}return G}function Ht(D,T,G){return Math.floor(Math.floor(D/G)/T)}function Gt(D,T,G,Y){const j=D.updateRanges;if(j.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,G,Y,T.data);else{j.sort((it,pt)=>it.start-pt.start);let Ct=0;for(let it=1;it<j.length;it++){const pt=j[Ct],Ot=j[it],Rt=pt.start+pt.count,ft=Ht(Ot.start,T.width,4),Kt=Ht(pt.start,T.width,4);Ot.start<=Rt+1&&ft===Kt&&Ht(Ot.start+Ot.count-1,T.width,4)===ft?pt.count=Math.max(pt.count,Ot.start+Ot.count-pt.start):(++Ct,j[Ct]=Ot)}j.length=Ct+1;const ot=n.getParameter(n.UNPACK_ROW_LENGTH),Et=n.getParameter(n.UNPACK_SKIP_PIXELS),Tt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let it=0,pt=j.length;it<pt;it++){const Ot=j[it],Rt=Math.floor(Ot.start/4),ft=Math.ceil(Ot.count/4),Kt=Rt%T.width,B=Math.floor(Rt/T.width),st=ft,at=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Kt),n.pixelStorei(n.UNPACK_SKIP_ROWS,B),e.texSubImage2D(n.TEXTURE_2D,0,Kt,B,st,at,G,Y,T.data)}D.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ot),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Et),n.pixelStorei(n.UNPACK_SKIP_ROWS,Tt)}}function K(D,T,G){let Y=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Y=n.TEXTURE_3D);const $=Ut(D,T),j=T.source;e.bindTexture(Y,D.__webglTexture,n.TEXTURE0+G);const Ct=i.get(j);if(j.version!==Ct.__version||$===!0){e.activeTexture(n.TEXTURE0+G);const ot=le.getPrimaries(le.workingColorSpace),Et=T.colorSpace===ji?null:le.getPrimaries(T.colorSpace),Tt=T.colorSpace===ji||ot===Et?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let it=M(T.image,!1,s.maxTextureSize);it=Ke(T,it);const pt=r.convert(T.format,T.colorSpace),Ot=r.convert(T.type);let Rt=b(T.internalFormat,pt,Ot,T.colorSpace,T.isVideoTexture);At(Y,T);let ft;const Kt=T.mipmaps,B=T.isVideoTexture!==!0,st=Ct.__version===void 0||$===!0,at=j.dataReady,xt=w(T,it);if(T.isDepthTexture)Rt=S(T.format===po,T.type),st&&(B?e.texStorage2D(n.TEXTURE_2D,1,Rt,it.width,it.height):e.texImage2D(n.TEXTURE_2D,0,Rt,it.width,it.height,0,pt,Ot,null));else if(T.isDataTexture)if(Kt.length>0){B&&st&&e.texStorage2D(n.TEXTURE_2D,xt,Rt,Kt[0].width,Kt[0].height);for(let et=0,Q=Kt.length;et<Q;et++)ft=Kt[et],B?at&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,ft.width,ft.height,pt,Ot,ft.data):e.texImage2D(n.TEXTURE_2D,et,Rt,ft.width,ft.height,0,pt,Ot,ft.data);T.generateMipmaps=!1}else B?(st&&e.texStorage2D(n.TEXTURE_2D,xt,Rt,it.width,it.height),at&&Gt(T,it,pt,Ot)):e.texImage2D(n.TEXTURE_2D,0,Rt,it.width,it.height,0,pt,Ot,it.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){B&&st&&e.texStorage3D(n.TEXTURE_2D_ARRAY,xt,Rt,Kt[0].width,Kt[0].height,it.depth);for(let et=0,Q=Kt.length;et<Q;et++)if(ft=Kt[et],T.format!==Rn)if(pt!==null)if(B){if(at)if(T.layerUpdates.size>0){const _t=qu(ft.width,ft.height,T.format,T.type);for(const qt of T.layerUpdates){const Me=ft.data.subarray(qt*_t/ft.data.BYTES_PER_ELEMENT,(qt+1)*_t/ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,qt,ft.width,ft.height,1,pt,Me)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,0,ft.width,ft.height,it.depth,pt,ft.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,et,Rt,ft.width,ft.height,it.depth,0,ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?at&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,0,ft.width,ft.height,it.depth,pt,Ot,ft.data):e.texImage3D(n.TEXTURE_2D_ARRAY,et,Rt,ft.width,ft.height,it.depth,0,pt,Ot,ft.data)}else{B&&st&&e.texStorage2D(n.TEXTURE_2D,xt,Rt,Kt[0].width,Kt[0].height);for(let et=0,Q=Kt.length;et<Q;et++)ft=Kt[et],T.format!==Rn?pt!==null?B?at&&e.compressedTexSubImage2D(n.TEXTURE_2D,et,0,0,ft.width,ft.height,pt,ft.data):e.compressedTexImage2D(n.TEXTURE_2D,et,Rt,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?at&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,ft.width,ft.height,pt,Ot,ft.data):e.texImage2D(n.TEXTURE_2D,et,Rt,ft.width,ft.height,0,pt,Ot,ft.data)}else if(T.isDataArrayTexture)if(B){if(st&&e.texStorage3D(n.TEXTURE_2D_ARRAY,xt,Rt,it.width,it.height,it.depth),at)if(T.layerUpdates.size>0){const et=qu(it.width,it.height,T.format,T.type);for(const Q of T.layerUpdates){const _t=it.data.subarray(Q*et/it.data.BYTES_PER_ELEMENT,(Q+1)*et/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Q,it.width,it.height,1,pt,Ot,_t)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,pt,Ot,it.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Rt,it.width,it.height,it.depth,0,pt,Ot,it.data);else if(T.isData3DTexture)B?(st&&e.texStorage3D(n.TEXTURE_3D,xt,Rt,it.width,it.height,it.depth),at&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,pt,Ot,it.data)):e.texImage3D(n.TEXTURE_3D,0,Rt,it.width,it.height,it.depth,0,pt,Ot,it.data);else if(T.isFramebufferTexture){if(st)if(B)e.texStorage2D(n.TEXTURE_2D,xt,Rt,it.width,it.height);else{let et=it.width,Q=it.height;for(let _t=0;_t<xt;_t++)e.texImage2D(n.TEXTURE_2D,_t,Rt,et,Q,0,pt,Ot,null),et>>=1,Q>>=1}}else if(Kt.length>0){if(B&&st){const et=Fe(Kt[0]);e.texStorage2D(n.TEXTURE_2D,xt,Rt,et.width,et.height)}for(let et=0,Q=Kt.length;et<Q;et++)ft=Kt[et],B?at&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,pt,Ot,ft):e.texImage2D(n.TEXTURE_2D,et,Rt,pt,Ot,ft);T.generateMipmaps=!1}else if(B){if(st){const et=Fe(it);e.texStorage2D(n.TEXTURE_2D,xt,Rt,et.width,et.height)}at&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,pt,Ot,it)}else e.texImage2D(n.TEXTURE_2D,0,Rt,pt,Ot,it);v(T)&&m(Y),Ct.__version=j.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function J(D,T,G){if(T.image.length!==6)return;const Y=Ut(D,T),$=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+G);const j=i.get($);if($.version!==j.__version||Y===!0){e.activeTexture(n.TEXTURE0+G);const Ct=le.getPrimaries(le.workingColorSpace),ot=T.colorSpace===ji?null:le.getPrimaries(T.colorSpace),Et=T.colorSpace===ji||Ct===ot?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);const Tt=T.isCompressedTexture||T.image[0].isCompressedTexture,it=T.image[0]&&T.image[0].isDataTexture,pt=[];for(let Q=0;Q<6;Q++)!Tt&&!it?pt[Q]=M(T.image[Q],!0,s.maxCubemapSize):pt[Q]=it?T.image[Q].image:T.image[Q],pt[Q]=Ke(T,pt[Q]);const Ot=pt[0],Rt=r.convert(T.format,T.colorSpace),ft=r.convert(T.type),Kt=b(T.internalFormat,Rt,ft,T.colorSpace),B=T.isVideoTexture!==!0,st=j.__version===void 0||Y===!0,at=$.dataReady;let xt=w(T,Ot);At(n.TEXTURE_CUBE_MAP,T);let et;if(Tt){B&&st&&e.texStorage2D(n.TEXTURE_CUBE_MAP,xt,Kt,Ot.width,Ot.height);for(let Q=0;Q<6;Q++){et=pt[Q].mipmaps;for(let _t=0;_t<et.length;_t++){const qt=et[_t];T.format!==Rn?Rt!==null?B?at&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t,0,0,qt.width,qt.height,Rt,qt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t,Kt,qt.width,qt.height,0,qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t,0,0,qt.width,qt.height,Rt,ft,qt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t,Kt,qt.width,qt.height,0,Rt,ft,qt.data)}}}else{if(et=T.mipmaps,B&&st){et.length>0&&xt++;const Q=Fe(pt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,xt,Kt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(it){B?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,pt[Q].width,pt[Q].height,Rt,ft,pt[Q].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Kt,pt[Q].width,pt[Q].height,0,Rt,ft,pt[Q].data);for(let _t=0;_t<et.length;_t++){const Me=et[_t].image[Q].image;B?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t+1,0,0,Me.width,Me.height,Rt,ft,Me.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t+1,Kt,Me.width,Me.height,0,Rt,ft,Me.data)}}else{B?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Rt,ft,pt[Q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Kt,Rt,ft,pt[Q]);for(let _t=0;_t<et.length;_t++){const qt=et[_t];B?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t+1,0,0,Rt,ft,qt.image[Q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t+1,Kt,Rt,ft,qt.image[Q])}}}v(T)&&m(n.TEXTURE_CUBE_MAP),j.__version=$.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function gt(D,T,G,Y,$,j){const Ct=r.convert(G.format,G.colorSpace),ot=r.convert(G.type),Et=b(G.internalFormat,Ct,ot,G.colorSpace),Tt=i.get(T),it=i.get(G);if(it.__renderTarget=T,!Tt.__hasExternalTextures){const pt=Math.max(1,T.width>>j),Ot=Math.max(1,T.height>>j);$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?e.texImage3D($,j,Et,pt,Ot,T.depth,0,Ct,ot,null):e.texImage2D($,j,Et,pt,Ot,0,Ct,ot,null)}e.bindFramebuffer(n.FRAMEBUFFER,D),bt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,$,it.__webglTexture,0,Pe(T)):($===n.TEXTURE_2D||$>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,$,it.__webglTexture,j),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ft(D,T,G){if(n.bindRenderbuffer(n.RENDERBUFFER,D),T.depthBuffer){const Y=T.depthTexture,$=Y&&Y.isDepthTexture?Y.type:null,j=S(T.stencilBuffer,$),Ct=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=Pe(T);bt(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ot,j,T.width,T.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,ot,j,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,j,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ct,n.RENDERBUFFER,D)}else{const Y=T.textures;for(let $=0;$<Y.length;$++){const j=Y[$],Ct=r.convert(j.format,j.colorSpace),ot=r.convert(j.type),Et=b(j.internalFormat,Ct,ot,j.colorSpace),Tt=Pe(T);G&&bt(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Tt,Et,T.width,T.height):bt(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Tt,Et,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Et,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function wt(D,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,D),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=i.get(T.depthTexture);Y.__renderTarget=T,(!Y.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),N(T.depthTexture,0);const $=Y.__webglTexture,j=Pe(T);if(T.depthTexture.format===fo)bt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,$,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,$,0);else if(T.depthTexture.format===po)bt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,$,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function ne(D){const T=i.get(D),G=D.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==D.depthTexture){const Y=D.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Y){const $=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Y.removeEventListener("dispose",$)};Y.addEventListener("dispose",$),T.__depthDisposeCallback=$}T.__boundDepthTexture=Y}if(D.depthTexture&&!T.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");const Y=D.texture.mipmaps;Y&&Y.length>0?wt(T.__webglFramebuffer[0],D):wt(T.__webglFramebuffer,D)}else if(G){T.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[Y]),T.__webglDepthbuffer[Y]===void 0)T.__webglDepthbuffer[Y]=n.createRenderbuffer(),Ft(T.__webglDepthbuffer[Y],D,!1);else{const $=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=T.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,j)}}else{const Y=D.texture.mipmaps;if(Y&&Y.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Ft(T.__webglDepthbuffer,D,!1);else{const $=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,j)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ve(D,T,G){const Y=i.get(D);T!==void 0&&gt(Y.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&ne(D)}function F(D){const T=D.texture,G=i.get(D),Y=i.get(T);D.addEventListener("dispose",P);const $=D.textures,j=D.isWebGLCubeRenderTarget===!0,Ct=$.length>1;if(Ct||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=T.version,o.memory.textures++),j){G.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer[ot]=[];for(let Et=0;Et<T.mipmaps.length;Et++)G.__webglFramebuffer[ot][Et]=n.createFramebuffer()}else G.__webglFramebuffer[ot]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer=[];for(let ot=0;ot<T.mipmaps.length;ot++)G.__webglFramebuffer[ot]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(Ct)for(let ot=0,Et=$.length;ot<Et;ot++){const Tt=i.get($[ot]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=n.createTexture(),o.memory.textures++)}if(D.samples>0&&bt(D)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ot=0;ot<$.length;ot++){const Et=$[ot];G.__webglColorRenderbuffer[ot]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[ot]);const Tt=r.convert(Et.format,Et.colorSpace),it=r.convert(Et.type),pt=b(Et.internalFormat,Tt,it,Et.colorSpace,D.isXRRenderTarget===!0),Ot=Pe(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ot,pt,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ot,n.RENDERBUFFER,G.__webglColorRenderbuffer[ot])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),Ft(G.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(j){e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),At(n.TEXTURE_CUBE_MAP,T);for(let ot=0;ot<6;ot++)if(T.mipmaps&&T.mipmaps.length>0)for(let Et=0;Et<T.mipmaps.length;Et++)gt(G.__webglFramebuffer[ot][Et],D,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Et);else gt(G.__webglFramebuffer[ot],D,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);v(T)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ct){for(let ot=0,Et=$.length;ot<Et;ot++){const Tt=$[ot],it=i.get(Tt);let pt=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(pt=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(pt,it.__webglTexture),At(pt,Tt),gt(G.__webglFramebuffer,D,Tt,n.COLOR_ATTACHMENT0+ot,pt,0),v(Tt)&&m(pt)}e.unbindTexture()}else{let ot=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ot=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ot,Y.__webglTexture),At(ot,T),T.mipmaps&&T.mipmaps.length>0)for(let Et=0;Et<T.mipmaps.length;Et++)gt(G.__webglFramebuffer[Et],D,T,n.COLOR_ATTACHMENT0,ot,Et);else gt(G.__webglFramebuffer,D,T,n.COLOR_ATTACHMENT0,ot,0);v(T)&&m(ot),e.unbindTexture()}D.depthBuffer&&ne(D)}function Ce(D){const T=D.textures;for(let G=0,Y=T.length;G<Y;G++){const $=T[G];if(v($)){const j=y(D),Ct=i.get($).__webglTexture;e.bindTexture(j,Ct),m(j),e.unbindTexture()}}}const Xt=[],zt=[];function St(D){if(D.samples>0){if(bt(D)===!1){const T=D.textures,G=D.width,Y=D.height;let $=n.COLOR_BUFFER_BIT;const j=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ct=i.get(D),ot=T.length>1;if(ot)for(let Tt=0;Tt<T.length;Tt++)e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer);const Et=D.texture.mipmaps;Et&&Et.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let Tt=0;Tt<T.length;Tt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&($|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&($|=n.STENCIL_BUFFER_BIT)),ot){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ct.__webglColorRenderbuffer[Tt]);const it=i.get(T[Tt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,it,0)}n.blitFramebuffer(0,0,G,Y,0,0,G,Y,$,n.NEAREST),l===!0&&(Xt.length=0,zt.length=0,Xt.push(n.COLOR_ATTACHMENT0+Tt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Xt.push(j),zt.push(j),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,zt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Xt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ot)for(let Tt=0;Tt<T.length;Tt++){e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.RENDERBUFFER,Ct.__webglColorRenderbuffer[Tt]);const it=i.get(T[Tt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.TEXTURE_2D,it,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){const T=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Pe(D){return Math.min(s.maxSamples,D.samples)}function bt(D){const T=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Qt(D){const T=o.render.frame;h.get(D)!==T&&(h.set(D,T),D.update())}function Ke(D,T){const G=D.colorSpace,Y=D.format,$=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||G!==xr&&G!==ji&&(le.getTransfer(G)===me?(Y!==Rn||$!==dn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),T}function Fe(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=E,this.setTexture2D=N,this.setTexture2DArray=z,this.setTexture3D=W,this.setTextureCube=k,this.rebindTextures=Ve,this.setupRenderTarget=F,this.updateRenderTargetMipmap=Ce,this.updateMultisampleRenderTarget=St,this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=bt}function Yx(n,t){function e(i,s=ji){let r;const o=le.getTransfer(s);if(i===dn)return n.UNSIGNED_BYTE;if(i===ah)return n.UNSIGNED_SHORT_4_4_4_4;if(i===lh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Gf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Wf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Vf)return n.BYTE;if(i===Hf)return n.SHORT;if(i===ho)return n.UNSIGNED_SHORT;if(i===oh)return n.INT;if(i===Ps)return n.UNSIGNED_INT;if(i===ni)return n.FLOAT;if(i===Fs)return n.HALF_FLOAT;if(i===qf)return n.ALPHA;if(i===Xf)return n.RGB;if(i===Rn)return n.RGBA;if(i===fo)return n.DEPTH_COMPONENT;if(i===po)return n.DEPTH_STENCIL;if(i===ch)return n.RED;if(i===hh)return n.RED_INTEGER;if(i===jf)return n.RG;if(i===uh)return n.RG_INTEGER;if(i===fh)return n.RGBA_INTEGER;if(i===ua||i===fa||i===da||i===pa)if(o===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ua)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ua)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===fa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===da)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===pa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===fc||i===dc||i===pc||i===mc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===fc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===dc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===pc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===mc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===gc||i===vc||i===xc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===gc||i===vc)return o===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===xc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Mc||i===yc||i===_c||i===Sc||i===bc||i===Ac||i===wc||i===Ec||i===Tc||i===Rc||i===Cc||i===Pc||i===Ic||i===Uc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Mc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===yc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===_c)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Sc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===bc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ac)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===wc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ec)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Tc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Rc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Cc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Pc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ic)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Uc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Lc||i===Dc||i===Nc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Lc)return o===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Dc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Nc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Fc||i===Oc||i===zc||i===Bc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Fc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Oc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===zc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Bc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===uo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const Jx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zx=`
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

}`;class Qx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new ld(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new ri({vertexShader:Jx,fragmentShader:Zx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ee(new oi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class $x extends Er{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,x=null;const M=typeof XRWebGLBinding<"u",v=new Qx,m={},y=e.getContextAttributes();let b=null,S=null;const w=[],A=[],P=new ct;let R=null;const g=new un;g.viewport=new oe;const p=new un;p.viewport=new oe;const _=[g,p],E=new M1;let L=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let J=w[K];return J===void 0&&(J=new Cl,w[K]=J),J.getTargetRaySpace()},this.getControllerGrip=function(K){let J=w[K];return J===void 0&&(J=new Cl,w[K]=J),J.getGripSpace()},this.getHand=function(K){let J=w[K];return J===void 0&&(J=new Cl,w[K]=J),J.getHandSpace()};function N(K){const J=A.indexOf(K.inputSource);if(J===-1)return;const gt=w[J];gt!==void 0&&(gt.update(K.inputSource,K.frame,c||o),gt.dispatchEvent({type:K.type,data:K.inputSource}))}function z(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",W);for(let K=0;K<w.length;K++){const J=A[K];J!==null&&(A[K]=null,w[K].disconnect(J))}L=null,I=null,v.reset();for(const K in m)delete m[K];t.setRenderTarget(b),d=null,f=null,u=null,s=null,S=null,Gt.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&M&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",z),s.addEventListener("inputsourceschange",W),y.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(P),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let gt=null,Ft=null,wt=null;y.depth&&(wt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=y.stencil?po:fo,Ft=y.stencil?uo:Ps);const ne={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(ne),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),S=new ns(f.textureWidth,f.textureHeight,{format:Rn,type:dn,depthTexture:new ad(f.textureWidth,f.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const gt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,gt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new ns(d.framebufferWidth,d.framebufferHeight,{format:Rn,type:dn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Gt.setContext(s),Gt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function W(K){for(let J=0;J<K.removed.length;J++){const gt=K.removed[J],Ft=A.indexOf(gt);Ft>=0&&(A[Ft]=null,w[Ft].disconnect(gt))}for(let J=0;J<K.added.length;J++){const gt=K.added[J];let Ft=A.indexOf(gt);if(Ft===-1){for(let ne=0;ne<w.length;ne++)if(ne>=A.length){A.push(gt),Ft=ne;break}else if(A[ne]===null){A[ne]=gt,Ft=ne;break}if(Ft===-1)break}const wt=w[Ft];wt&&wt.connect(gt)}}const k=new U,Z=new U;function tt(K,J,gt){k.setFromMatrixPosition(J.matrixWorld),Z.setFromMatrixPosition(gt.matrixWorld);const Ft=k.distanceTo(Z),wt=J.projectionMatrix.elements,ne=gt.projectionMatrix.elements,Ve=wt[14]/(wt[10]-1),F=wt[14]/(wt[10]+1),Ce=(wt[9]+1)/wt[5],Xt=(wt[9]-1)/wt[5],zt=(wt[8]-1)/wt[0],St=(ne[8]+1)/ne[0],Pe=Ve*zt,bt=Ve*St,Qt=Ft/(-zt+St),Ke=Qt*-zt;if(J.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Ke),K.translateZ(Qt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),wt[10]===-1)K.projectionMatrix.copy(J.projectionMatrix),K.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const Fe=Ve+Qt,D=F+Qt,T=Pe-Ke,G=bt+(Ft-Ke),Y=Ce*F/D*Fe,$=Xt*F/D*Fe;K.projectionMatrix.makePerspective(T,G,Y,$,Fe,D),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function ht(K,J){J===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(J.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let J=K.near,gt=K.far;v.texture!==null&&(v.depthNear>0&&(J=v.depthNear),v.depthFar>0&&(gt=v.depthFar)),E.near=p.near=g.near=J,E.far=p.far=g.far=gt,(L!==E.near||I!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),L=E.near,I=E.far),E.layers.mask=K.layers.mask|6,g.layers.mask=E.layers.mask&3,p.layers.mask=E.layers.mask&5;const Ft=K.parent,wt=E.cameras;ht(E,Ft);for(let ne=0;ne<wt.length;ne++)ht(wt[ne],Ft);wt.length===2?tt(E,g,p):E.projectionMatrix.copy(g.projectionMatrix),At(K,E,Ft)};function At(K,J,gt){gt===null?K.matrix.copy(J.matrixWorld):(K.matrix.copy(gt.matrixWorld),K.matrix.invert(),K.matrix.multiply(J.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(J.projectionMatrix),K.projectionMatrixInverse.copy(J.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Mr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(E)},this.getCameraTexture=function(K){return m[K]};let Ut=null;function Ht(K,J){if(h=J.getViewerPose(c||o),x=J,h!==null){const gt=h.views;d!==null&&(t.setRenderTargetFramebuffer(S,d.framebuffer),t.setRenderTarget(S));let Ft=!1;gt.length!==E.cameras.length&&(E.cameras.length=0,Ft=!0);for(let F=0;F<gt.length;F++){const Ce=gt[F];let Xt=null;if(d!==null)Xt=d.getViewport(Ce);else{const St=u.getViewSubImage(f,Ce);Xt=St.viewport,F===0&&(t.setRenderTargetTextures(S,St.colorTexture,St.depthStencilTexture),t.setRenderTarget(S))}let zt=_[F];zt===void 0&&(zt=new un,zt.layers.enable(F),zt.viewport=new oe,_[F]=zt),zt.matrix.fromArray(Ce.transform.matrix),zt.matrix.decompose(zt.position,zt.quaternion,zt.scale),zt.projectionMatrix.fromArray(Ce.projectionMatrix),zt.projectionMatrixInverse.copy(zt.projectionMatrix).invert(),zt.viewport.set(Xt.x,Xt.y,Xt.width,Xt.height),F===0&&(E.matrix.copy(zt.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),Ft===!0&&E.cameras.push(zt)}const wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){u=i.getBinding();const F=u.getDepthInformation(gt[0]);F&&F.isValid&&F.texture&&v.init(F,s.renderState)}if(wt&&wt.includes("camera-access")&&M){t.state.unbindTexture(),u=i.getBinding();for(let F=0;F<gt.length;F++){const Ce=gt[F].camera;if(Ce){let Xt=m[Ce];Xt||(Xt=new ld,m[Ce]=Xt);const zt=u.getCameraImage(Ce);Xt.sourceTexture=zt}}}}for(let gt=0;gt<w.length;gt++){const Ft=A[gt],wt=w[gt];Ft!==null&&wt!==void 0&&wt.update(Ft,J,c||o)}Ut&&Ut(K,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),x=null}const Gt=new dd;Gt.setAnimationLoop(Ht),this.setAnimationLoop=function(K){Ut=K},this.dispose=function(){}}}const ds=new Mn,tM=new ee;function eM(n,t){function e(v,m){v.matrixAutoUpdate===!0&&v.updateMatrix(),m.value.copy(v.matrix)}function i(v,m){m.color.getRGB(v.fogColor.value,ed(n)),m.isFog?(v.fogNear.value=m.near,v.fogFar.value=m.far):m.isFogExp2&&(v.fogDensity.value=m.density)}function s(v,m,y,b,S){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(v,m):m.isMeshToonMaterial?(r(v,m),u(v,m)):m.isMeshPhongMaterial?(r(v,m),h(v,m)):m.isMeshStandardMaterial?(r(v,m),f(v,m),m.isMeshPhysicalMaterial&&d(v,m,S)):m.isMeshMatcapMaterial?(r(v,m),x(v,m)):m.isMeshDepthMaterial?r(v,m):m.isMeshDistanceMaterial?(r(v,m),M(v,m)):m.isMeshNormalMaterial?r(v,m):m.isLineBasicMaterial?(o(v,m),m.isLineDashedMaterial&&a(v,m)):m.isPointsMaterial?l(v,m,y,b):m.isSpriteMaterial?c(v,m):m.isShadowMaterial?(v.color.value.copy(m.color),v.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(v,m){v.opacity.value=m.opacity,m.color&&v.diffuse.value.copy(m.color),m.emissive&&v.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(v.map.value=m.map,e(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,e(m.alphaMap,v.alphaMapTransform)),m.bumpMap&&(v.bumpMap.value=m.bumpMap,e(m.bumpMap,v.bumpMapTransform),v.bumpScale.value=m.bumpScale,m.side===xn&&(v.bumpScale.value*=-1)),m.normalMap&&(v.normalMap.value=m.normalMap,e(m.normalMap,v.normalMapTransform),v.normalScale.value.copy(m.normalScale),m.side===xn&&v.normalScale.value.negate()),m.displacementMap&&(v.displacementMap.value=m.displacementMap,e(m.displacementMap,v.displacementMapTransform),v.displacementScale.value=m.displacementScale,v.displacementBias.value=m.displacementBias),m.emissiveMap&&(v.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,v.emissiveMapTransform)),m.specularMap&&(v.specularMap.value=m.specularMap,e(m.specularMap,v.specularMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest);const y=t.get(m),b=y.envMap,S=y.envMapRotation;b&&(v.envMap.value=b,ds.copy(S),ds.x*=-1,ds.y*=-1,ds.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ds.y*=-1,ds.z*=-1),v.envMapRotation.value.setFromMatrix4(tM.makeRotationFromEuler(ds)),v.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=m.reflectivity,v.ior.value=m.ior,v.refractionRatio.value=m.refractionRatio),m.lightMap&&(v.lightMap.value=m.lightMap,v.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,v.lightMapTransform)),m.aoMap&&(v.aoMap.value=m.aoMap,v.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,v.aoMapTransform))}function o(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,m.map&&(v.map.value=m.map,e(m.map,v.mapTransform))}function a(v,m){v.dashSize.value=m.dashSize,v.totalSize.value=m.dashSize+m.gapSize,v.scale.value=m.scale}function l(v,m,y,b){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.size.value=m.size*y,v.scale.value=b*.5,m.map&&(v.map.value=m.map,e(m.map,v.uvTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,e(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function c(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.rotation.value=m.rotation,m.map&&(v.map.value=m.map,e(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,e(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function h(v,m){v.specular.value.copy(m.specular),v.shininess.value=Math.max(m.shininess,1e-4)}function u(v,m){m.gradientMap&&(v.gradientMap.value=m.gradientMap)}function f(v,m){v.metalness.value=m.metalness,m.metalnessMap&&(v.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,v.metalnessMapTransform)),v.roughness.value=m.roughness,m.roughnessMap&&(v.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,v.roughnessMapTransform)),m.envMap&&(v.envMapIntensity.value=m.envMapIntensity)}function d(v,m,y){v.ior.value=m.ior,m.sheen>0&&(v.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),v.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(v.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,v.sheenColorMapTransform)),m.sheenRoughnessMap&&(v.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,v.sheenRoughnessMapTransform))),m.clearcoat>0&&(v.clearcoat.value=m.clearcoat,v.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(v.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,v.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(v.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===xn&&v.clearcoatNormalScale.value.negate())),m.dispersion>0&&(v.dispersion.value=m.dispersion),m.iridescence>0&&(v.iridescence.value=m.iridescence,v.iridescenceIOR.value=m.iridescenceIOR,v.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(v.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,v.iridescenceMapTransform)),m.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),m.transmission>0&&(v.transmission.value=m.transmission,v.transmissionSamplerMap.value=y.texture,v.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(v.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,v.transmissionMapTransform)),v.thickness.value=m.thickness,m.thicknessMap&&(v.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=m.attenuationDistance,v.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(v.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(v.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=m.specularIntensity,v.specularColor.value.copy(m.specularColor),m.specularColorMap&&(v.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,v.specularColorMapTransform)),m.specularIntensityMap&&(v.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,v.specularIntensityMapTransform))}function x(v,m){m.matcap&&(v.matcap.value=m.matcap)}function M(v,m){const y=t.get(m).light;v.referencePosition.value.setFromMatrixPosition(y.matrixWorld),v.nearDistance.value=y.shadow.camera.near,v.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function nM(n,t,e,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,b){const S=b.program;i.uniformBlockBinding(y,S)}function c(y,b){let S=s[y.id];S===void 0&&(x(y),S=h(y),s[y.id]=S,y.addEventListener("dispose",v));const w=b.program;i.updateUBOMapping(y,w);const A=t.render.frame;r[y.id]!==A&&(f(y),r[y.id]=A)}function h(y){const b=u();y.__bindingPointIndex=b;const S=n.createBuffer(),w=y.__size,A=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,w,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,S),S}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const b=s[y.id],S=y.uniforms,w=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let A=0,P=S.length;A<P;A++){const R=Array.isArray(S[A])?S[A]:[S[A]];for(let g=0,p=R.length;g<p;g++){const _=R[g];if(d(_,A,g,w)===!0){const E=_.__offset,L=Array.isArray(_.value)?_.value:[_.value];let I=0;for(let N=0;N<L.length;N++){const z=L[N],W=M(z);typeof z=="number"||typeof z=="boolean"?(_.__data[0]=z,n.bufferSubData(n.UNIFORM_BUFFER,E+I,_.__data)):z.isMatrix3?(_.__data[0]=z.elements[0],_.__data[1]=z.elements[1],_.__data[2]=z.elements[2],_.__data[3]=0,_.__data[4]=z.elements[3],_.__data[5]=z.elements[4],_.__data[6]=z.elements[5],_.__data[7]=0,_.__data[8]=z.elements[6],_.__data[9]=z.elements[7],_.__data[10]=z.elements[8],_.__data[11]=0):(z.toArray(_.__data,I),I+=W.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,E,_.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(y,b,S,w){const A=y.value,P=b+"_"+S;if(w[P]===void 0)return typeof A=="number"||typeof A=="boolean"?w[P]=A:w[P]=A.clone(),!0;{const R=w[P];if(typeof A=="number"||typeof A=="boolean"){if(R!==A)return w[P]=A,!0}else if(R.equals(A)===!1)return R.copy(A),!0}return!1}function x(y){const b=y.uniforms;let S=0;const w=16;for(let P=0,R=b.length;P<R;P++){const g=Array.isArray(b[P])?b[P]:[b[P]];for(let p=0,_=g.length;p<_;p++){const E=g[p],L=Array.isArray(E.value)?E.value:[E.value];for(let I=0,N=L.length;I<N;I++){const z=L[I],W=M(z),k=S%w,Z=k%W.boundary,tt=k+Z;S+=Z,tt!==0&&w-tt<W.storage&&(S+=w-tt),E.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),E.__offset=S,S+=W.storage}}}const A=S%w;return A>0&&(S+=w-A),y.__size=S,y.__cache={},this}function M(y){const b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),b}function v(y){const b=y.target;b.removeEventListener("dispose",v);const S=o.indexOf(b.__bindingPointIndex);o.splice(S,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(const y in s)n.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}class iM{constructor(t={}){const{canvas:e=am(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;const x=new Uint32Array(4),M=new Int32Array(4);let v=null,m=null;const y=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const S=this;let w=!1;this._outputColorSpace=ze;let A=0,P=0,R=null,g=-1,p=null;const _=new oe,E=new oe;let L=null;const I=new It(0);let N=0,z=e.width,W=e.height,k=1,Z=null,tt=null;const ht=new oe(0,0,z,W),At=new oe(0,0,z,W);let Ut=!1;const Ht=new vh;let Gt=!1,K=!1;const J=new ee,gt=new U,Ft=new oe,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ne=!1;function Ve(){return R===null?k:1}let F=i;function Ce(C,V){return e.getContext(C,V)}try{const C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${rh}`),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",xt,!1),e.addEventListener("webglcontextcreationerror",et,!1),F===null){const V="webgl2";if(F=Ce(V,C),F===null)throw Ce(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Xt,zt,St,Pe,bt,Qt,Ke,Fe,D,T,G,Y,$,j,Ct,ot,Et,Tt,it,pt,Ot,Rt,ft,Kt;function B(){Xt=new dv(F),Xt.init(),Rt=new Yx(F,Xt),zt=new ov(F,Xt,t,Rt),St=new jx(F,Xt),zt.reversedDepthBuffer&&f&&St.buffers.depth.setReversed(!0),Pe=new gv(F),bt=new Dx,Qt=new Kx(F,Xt,St,bt,zt,Rt,Pe),Ke=new lv(S),Fe=new fv(S),D=new S1(F),ft=new sv(F,D),T=new pv(F,D,Pe,ft),G=new xv(F,T,D,Pe),it=new vv(F,zt,Qt),ot=new av(bt),Y=new Lx(S,Ke,Fe,Xt,zt,ft,ot),$=new eM(S,bt),j=new Fx,Ct=new Hx(Xt),Tt=new iv(S,Ke,Fe,St,G,d,l),Et=new qx(S,G,zt),Kt=new nM(F,Pe,zt,St),pt=new rv(F,Xt,Pe),Ot=new mv(F,Xt,Pe),Pe.programs=Y.programs,S.capabilities=zt,S.extensions=Xt,S.properties=bt,S.renderLists=j,S.shadowMap=Et,S.state=St,S.info=Pe}B();const st=new $x(S,F);this.xr=st,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const C=Xt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Xt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(C){C!==void 0&&(k=C,this.setSize(z,W,!1))},this.getSize=function(C){return C.set(z,W)},this.setSize=function(C,V,q=!0){if(st.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=C,W=V,e.width=Math.floor(C*k),e.height=Math.floor(V*k),q===!0&&(e.style.width=C+"px",e.style.height=V+"px"),this.setViewport(0,0,C,V)},this.getDrawingBufferSize=function(C){return C.set(z*k,W*k).floor()},this.setDrawingBufferSize=function(C,V,q){z=C,W=V,k=q,e.width=Math.floor(C*q),e.height=Math.floor(V*q),this.setViewport(0,0,C,V)},this.getCurrentViewport=function(C){return C.copy(_)},this.getViewport=function(C){return C.copy(ht)},this.setViewport=function(C,V,q,X){C.isVector4?ht.set(C.x,C.y,C.z,C.w):ht.set(C,V,q,X),St.viewport(_.copy(ht).multiplyScalar(k).round())},this.getScissor=function(C){return C.copy(At)},this.setScissor=function(C,V,q,X){C.isVector4?At.set(C.x,C.y,C.z,C.w):At.set(C,V,q,X),St.scissor(E.copy(At).multiplyScalar(k).round())},this.getScissorTest=function(){return Ut},this.setScissorTest=function(C){St.setScissorTest(Ut=C)},this.setOpaqueSort=function(C){Z=C},this.setTransparentSort=function(C){tt=C},this.getClearColor=function(C){return C.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(C=!0,V=!0,q=!0){let X=0;if(C){let H=!1;if(R!==null){const nt=R.texture.format;H=nt===fh||nt===uh||nt===hh}if(H){const nt=R.texture.type,dt=nt===dn||nt===Ps||nt===ho||nt===uo||nt===ah||nt===lh,Mt=Tt.getClearColor(),vt=Tt.getClearAlpha(),Nt=Mt.r,Bt=Mt.g,Pt=Mt.b;dt?(x[0]=Nt,x[1]=Bt,x[2]=Pt,x[3]=vt,F.clearBufferuiv(F.COLOR,0,x)):(M[0]=Nt,M[1]=Bt,M[2]=Pt,M[3]=vt,F.clearBufferiv(F.COLOR,0,M))}else X|=F.COLOR_BUFFER_BIT}V&&(X|=F.DEPTH_BUFFER_BIT),q&&(X|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",xt,!1),e.removeEventListener("webglcontextcreationerror",et,!1),Tt.dispose(),j.dispose(),Ct.dispose(),bt.dispose(),Ke.dispose(),Fe.dispose(),G.dispose(),ft.dispose(),Kt.dispose(),Y.dispose(),st.dispose(),st.removeEventListener("sessionstart",li),st.removeEventListener("sessionend",Jh),os.stop()};function at(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function xt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const C=Pe.autoReset,V=Et.enabled,q=Et.autoUpdate,X=Et.needsUpdate,H=Et.type;B(),Pe.autoReset=C,Et.enabled=V,Et.autoUpdate=q,Et.needsUpdate=X,Et.type=H}function et(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Q(C){const V=C.target;V.removeEventListener("dispose",Q),_t(V)}function _t(C){qt(C),bt.remove(C)}function qt(C){const V=bt.get(C).programs;V!==void 0&&(V.forEach(function(q){Y.releaseProgram(q)}),C.isShaderMaterial&&Y.releaseShaderCache(C))}this.renderBufferDirect=function(C,V,q,X,H,nt){V===null&&(V=wt);const dt=H.isMesh&&H.matrixWorld.determinant()<0,Mt=K0(C,V,q,X,H);St.setMaterial(X,dt);let vt=q.index,Nt=1;if(X.wireframe===!0){if(vt=T.getWireframeAttribute(q),vt===void 0)return;Nt=2}const Bt=q.drawRange,Pt=q.attributes.position;let re=Bt.start*Nt,pe=(Bt.start+Bt.count)*Nt;nt!==null&&(re=Math.max(re,nt.start*Nt),pe=Math.min(pe,(nt.start+nt.count)*Nt)),vt!==null?(re=Math.max(re,0),pe=Math.min(pe,vt.count)):Pt!=null&&(re=Math.max(re,0),pe=Math.min(pe,Pt.count));const De=pe-re;if(De<0||De===1/0)return;ft.setup(H,X,Mt,q,vt);let be,ve=pt;if(vt!==null&&(be=D.get(vt),ve=Ot,ve.setIndex(be)),H.isMesh)X.wireframe===!0?(St.setLineWidth(X.wireframeLinewidth*Ve()),ve.setMode(F.LINES)):ve.setMode(F.TRIANGLES);else if(H.isLine){let Lt=X.linewidth;Lt===void 0&&(Lt=1),St.setLineWidth(Lt*Ve()),H.isLineSegments?ve.setMode(F.LINES):H.isLineLoop?ve.setMode(F.LINE_LOOP):ve.setMode(F.LINE_STRIP)}else H.isPoints?ve.setMode(F.POINTS):H.isSprite&&ve.setMode(F.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)go("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ve.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(Xt.get("WEBGL_multi_draw"))ve.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Lt=H._multiDrawStarts,Ue=H._multiDrawCounts,ae=H._multiDrawCount,yn=vt?D.get(vt).bytesPerElement:1,zs=bt.get(X).currentProgram.getUniforms();for(let _n=0;_n<ae;_n++)zs.setValue(F,"_gl_DrawID",_n),ve.render(Lt[_n]/yn,Ue[_n])}else if(H.isInstancedMesh)ve.renderInstances(re,De,H.count);else if(q.isInstancedBufferGeometry){const Lt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ue=Math.min(q.instanceCount,Lt);ve.renderInstances(re,De,Ue)}else ve.render(re,De)};function Me(C,V,q){C.transparent===!0&&C.side===ke&&C.forceSinglePass===!1?(C.side=xn,C.needsUpdate=!0,Io(C,V,q),C.side=Ii,C.needsUpdate=!0,Io(C,V,q),C.side=ke):Io(C,V,q)}this.compile=function(C,V,q=null){q===null&&(q=C),m=Ct.get(q),m.init(V),b.push(m),q.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),C!==q&&C.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),m.setupLights();const X=new Set;return C.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const nt=H.material;if(nt)if(Array.isArray(nt))for(let dt=0;dt<nt.length;dt++){const Mt=nt[dt];Me(Mt,q,H),X.add(Mt)}else Me(nt,q,H),X.add(nt)}),m=b.pop(),X},this.compileAsync=function(C,V,q=null){const X=this.compile(C,V,q);return new Promise(H=>{function nt(){if(X.forEach(function(dt){bt.get(dt).currentProgram.isReady()&&X.delete(dt)}),X.size===0){H(C);return}setTimeout(nt,10)}Xt.get("KHR_parallel_shader_compile")!==null?nt():setTimeout(nt,10)})};let ce=null;function gi(C){ce&&ce(C)}function li(){os.stop()}function Jh(){os.start()}const os=new dd;os.setAnimationLoop(gi),typeof self<"u"&&os.setContext(self),this.setAnimationLoop=function(C){ce=C,st.setAnimationLoop(C),C===null?os.stop():os.start()},st.addEventListener("sessionstart",li),st.addEventListener("sessionend",Jh),this.render=function(C,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(st.cameraAutoUpdate===!0&&st.updateCamera(V),V=st.getCamera()),C.isScene===!0&&C.onBeforeRender(S,C,V,R),m=Ct.get(C,b.length),m.init(V),b.push(m),J.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),Ht.setFromProjectionMatrix(J,fi,V.reversedDepth),K=this.localClippingEnabled,Gt=ot.init(this.clippingPlanes,K),v=j.get(C,y.length),v.init(),y.push(v),st.enabled===!0&&st.isPresenting===!0){const nt=S.xr.getDepthSensingMesh();nt!==null&&ol(nt,V,-1/0,S.sortObjects)}ol(C,V,0,S.sortObjects),v.finish(),S.sortObjects===!0&&v.sort(Z,tt),ne=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,ne&&Tt.addToRenderList(v,C),this.info.render.frame++,Gt===!0&&ot.beginShadows();const q=m.state.shadowsArray;Et.render(q,C,V),Gt===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=v.opaque,H=v.transmissive;if(m.setupLights(),V.isArrayCamera){const nt=V.cameras;if(H.length>0)for(let dt=0,Mt=nt.length;dt<Mt;dt++){const vt=nt[dt];Qh(X,H,C,vt)}ne&&Tt.render(C);for(let dt=0,Mt=nt.length;dt<Mt;dt++){const vt=nt[dt];Zh(v,C,vt,vt.viewport)}}else H.length>0&&Qh(X,H,C,V),ne&&Tt.render(C),Zh(v,C,V);R!==null&&P===0&&(Qt.updateMultisampleRenderTarget(R),Qt.updateRenderTargetMipmap(R)),C.isScene===!0&&C.onAfterRender(S,C,V),ft.resetDefaultState(),g=-1,p=null,b.pop(),b.length>0?(m=b[b.length-1],Gt===!0&&ot.setGlobalState(S.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?v=y[y.length-1]:v=null};function ol(C,V,q,X){if(C.visible===!1)return;if(C.layers.test(V.layers)){if(C.isGroup)q=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(V);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Ht.intersectsSprite(C)){X&&Ft.setFromMatrixPosition(C.matrixWorld).applyMatrix4(J);const dt=G.update(C),Mt=C.material;Mt.visible&&v.push(C,dt,Mt,q,Ft.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Ht.intersectsObject(C))){const dt=G.update(C),Mt=C.material;if(X&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ft.copy(C.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),Ft.copy(dt.boundingSphere.center)),Ft.applyMatrix4(C.matrixWorld).applyMatrix4(J)),Array.isArray(Mt)){const vt=dt.groups;for(let Nt=0,Bt=vt.length;Nt<Bt;Nt++){const Pt=vt[Nt],re=Mt[Pt.materialIndex];re&&re.visible&&v.push(C,dt,re,q,Ft.z,Pt)}}else Mt.visible&&v.push(C,dt,Mt,q,Ft.z,null)}}const nt=C.children;for(let dt=0,Mt=nt.length;dt<Mt;dt++)ol(nt[dt],V,q,X)}function Zh(C,V,q,X){const H=C.opaque,nt=C.transmissive,dt=C.transparent;m.setupLightsView(q),Gt===!0&&ot.setGlobalState(S.clippingPlanes,q),X&&St.viewport(_.copy(X)),H.length>0&&Po(H,V,q),nt.length>0&&Po(nt,V,q),dt.length>0&&Po(dt,V,q),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function Qh(C,V,q,X){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[X.id]===void 0&&(m.state.transmissionRenderTarget[X.id]=new ns(1,1,{generateMipmaps:!0,type:Xt.has("EXT_color_buffer_half_float")||Xt.has("EXT_color_buffer_float")?Fs:dn,minFilter:ui,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:le.workingColorSpace}));const nt=m.state.transmissionRenderTarget[X.id],dt=X.viewport||_;nt.setSize(dt.z*S.transmissionResolutionScale,dt.w*S.transmissionResolutionScale);const Mt=S.getRenderTarget(),vt=S.getActiveCubeFace(),Nt=S.getActiveMipmapLevel();S.setRenderTarget(nt),S.getClearColor(I),N=S.getClearAlpha(),N<1&&S.setClearColor(16777215,.5),S.clear(),ne&&Tt.render(q);const Bt=S.toneMapping;S.toneMapping=Qi;const Pt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),m.setupLightsView(X),Gt===!0&&ot.setGlobalState(S.clippingPlanes,X),Po(C,q,X),Qt.updateMultisampleRenderTarget(nt),Qt.updateRenderTargetMipmap(nt),Xt.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let pe=0,De=V.length;pe<De;pe++){const be=V[pe],ve=be.object,Lt=be.geometry,Ue=be.material,ae=be.group;if(Ue.side===ke&&ve.layers.test(X.layers)){const yn=Ue.side;Ue.side=xn,Ue.needsUpdate=!0,$h(ve,q,X,Lt,Ue,ae),Ue.side=yn,Ue.needsUpdate=!0,re=!0}}re===!0&&(Qt.updateMultisampleRenderTarget(nt),Qt.updateRenderTargetMipmap(nt))}S.setRenderTarget(Mt,vt,Nt),S.setClearColor(I,N),Pt!==void 0&&(X.viewport=Pt),S.toneMapping=Bt}function Po(C,V,q){const X=V.isScene===!0?V.overrideMaterial:null;for(let H=0,nt=C.length;H<nt;H++){const dt=C[H],Mt=dt.object,vt=dt.geometry,Nt=dt.group;let Bt=dt.material;Bt.allowOverride===!0&&X!==null&&(Bt=X),Mt.layers.test(q.layers)&&$h(Mt,V,q,vt,Bt,Nt)}}function $h(C,V,q,X,H,nt){C.onBeforeRender(S,V,q,X,H,nt),C.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),H.onBeforeRender(S,V,q,X,C,nt),H.transparent===!0&&H.side===ke&&H.forceSinglePass===!1?(H.side=xn,H.needsUpdate=!0,S.renderBufferDirect(q,V,X,H,C,nt),H.side=Ii,H.needsUpdate=!0,S.renderBufferDirect(q,V,X,H,C,nt),H.side=ke):S.renderBufferDirect(q,V,X,H,C,nt),C.onAfterRender(S,V,q,X,H,nt)}function Io(C,V,q){V.isScene!==!0&&(V=wt);const X=bt.get(C),H=m.state.lights,nt=m.state.shadowsArray,dt=H.state.version,Mt=Y.getParameters(C,H.state,nt,V,q),vt=Y.getProgramCacheKey(Mt);let Nt=X.programs;X.environment=C.isMeshStandardMaterial?V.environment:null,X.fog=V.fog,X.envMap=(C.isMeshStandardMaterial?Fe:Ke).get(C.envMap||X.environment),X.envMapRotation=X.environment!==null&&C.envMap===null?V.environmentRotation:C.envMapRotation,Nt===void 0&&(C.addEventListener("dispose",Q),Nt=new Map,X.programs=Nt);let Bt=Nt.get(vt);if(Bt!==void 0){if(X.currentProgram===Bt&&X.lightsStateVersion===dt)return eu(C,Mt),Bt}else Mt.uniforms=Y.getUniforms(C),C.onBeforeCompile(Mt,S),Bt=Y.acquireProgram(Mt,vt),Nt.set(vt,Bt),X.uniforms=Mt.uniforms;const Pt=X.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Pt.clippingPlanes=ot.uniform),eu(C,Mt),X.needsLights=J0(C),X.lightsStateVersion=dt,X.needsLights&&(Pt.ambientLightColor.value=H.state.ambient,Pt.lightProbe.value=H.state.probe,Pt.directionalLights.value=H.state.directional,Pt.directionalLightShadows.value=H.state.directionalShadow,Pt.spotLights.value=H.state.spot,Pt.spotLightShadows.value=H.state.spotShadow,Pt.rectAreaLights.value=H.state.rectArea,Pt.ltc_1.value=H.state.rectAreaLTC1,Pt.ltc_2.value=H.state.rectAreaLTC2,Pt.pointLights.value=H.state.point,Pt.pointLightShadows.value=H.state.pointShadow,Pt.hemisphereLights.value=H.state.hemi,Pt.directionalShadowMap.value=H.state.directionalShadowMap,Pt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Pt.spotShadowMap.value=H.state.spotShadowMap,Pt.spotLightMatrix.value=H.state.spotLightMatrix,Pt.spotLightMap.value=H.state.spotLightMap,Pt.pointShadowMap.value=H.state.pointShadowMap,Pt.pointShadowMatrix.value=H.state.pointShadowMatrix),X.currentProgram=Bt,X.uniformsList=null,Bt}function tu(C){if(C.uniformsList===null){const V=C.currentProgram.getUniforms();C.uniformsList=ma.seqWithValue(V.seq,C.uniforms)}return C.uniformsList}function eu(C,V){const q=bt.get(C);q.outputColorSpace=V.outputColorSpace,q.batching=V.batching,q.batchingColor=V.batchingColor,q.instancing=V.instancing,q.instancingColor=V.instancingColor,q.instancingMorph=V.instancingMorph,q.skinning=V.skinning,q.morphTargets=V.morphTargets,q.morphNormals=V.morphNormals,q.morphColors=V.morphColors,q.morphTargetsCount=V.morphTargetsCount,q.numClippingPlanes=V.numClippingPlanes,q.numIntersection=V.numClipIntersection,q.vertexAlphas=V.vertexAlphas,q.vertexTangents=V.vertexTangents,q.toneMapping=V.toneMapping}function K0(C,V,q,X,H){V.isScene!==!0&&(V=wt),Qt.resetTextureUnits();const nt=V.fog,dt=X.isMeshStandardMaterial?V.environment:null,Mt=R===null?S.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:xr,vt=(X.isMeshStandardMaterial?Fe:Ke).get(X.envMap||dt),Nt=X.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Bt=!!q.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Pt=!!q.morphAttributes.position,re=!!q.morphAttributes.normal,pe=!!q.morphAttributes.color;let De=Qi;X.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(De=S.toneMapping);const be=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ve=be!==void 0?be.length:0,Lt=bt.get(X),Ue=m.state.lights;if(Gt===!0&&(K===!0||C!==p)){const ln=C===p&&X.id===g;ot.setState(X,C,ln)}let ae=!1;X.version===Lt.__version?(Lt.needsLights&&Lt.lightsStateVersion!==Ue.state.version||Lt.outputColorSpace!==Mt||H.isBatchedMesh&&Lt.batching===!1||!H.isBatchedMesh&&Lt.batching===!0||H.isBatchedMesh&&Lt.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Lt.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Lt.instancing===!1||!H.isInstancedMesh&&Lt.instancing===!0||H.isSkinnedMesh&&Lt.skinning===!1||!H.isSkinnedMesh&&Lt.skinning===!0||H.isInstancedMesh&&Lt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Lt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Lt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Lt.instancingMorph===!1&&H.morphTexture!==null||Lt.envMap!==vt||X.fog===!0&&Lt.fog!==nt||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==ot.numPlanes||Lt.numIntersection!==ot.numIntersection)||Lt.vertexAlphas!==Nt||Lt.vertexTangents!==Bt||Lt.morphTargets!==Pt||Lt.morphNormals!==re||Lt.morphColors!==pe||Lt.toneMapping!==De||Lt.morphTargetsCount!==ve)&&(ae=!0):(ae=!0,Lt.__version=X.version);let yn=Lt.currentProgram;ae===!0&&(yn=Io(X,V,H));let zs=!1,_n=!1,Dr=!1;const Le=yn.getUniforms(),Dn=Lt.uniforms;if(St.useProgram(yn.program)&&(zs=!0,_n=!0,Dr=!0),X.id!==g&&(g=X.id,_n=!0),zs||p!==C){St.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Le.setValue(F,"projectionMatrix",C.projectionMatrix),Le.setValue(F,"viewMatrix",C.matrixWorldInverse);const pn=Le.map.cameraPosition;pn!==void 0&&pn.setValue(F,gt.setFromMatrixPosition(C.matrixWorld)),zt.logarithmicDepthBuffer&&Le.setValue(F,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Le.setValue(F,"isOrthographic",C.isOrthographicCamera===!0),p!==C&&(p=C,_n=!0,Dr=!0)}if(H.isSkinnedMesh){Le.setOptional(F,H,"bindMatrix"),Le.setOptional(F,H,"bindMatrixInverse");const ln=H.skeleton;ln&&(ln.boneTexture===null&&ln.computeBoneTexture(),Le.setValue(F,"boneTexture",ln.boneTexture,Qt))}H.isBatchedMesh&&(Le.setOptional(F,H,"batchingTexture"),Le.setValue(F,"batchingTexture",H._matricesTexture,Qt),Le.setOptional(F,H,"batchingIdTexture"),Le.setValue(F,"batchingIdTexture",H._indirectTexture,Qt),Le.setOptional(F,H,"batchingColorTexture"),H._colorsTexture!==null&&Le.setValue(F,"batchingColorTexture",H._colorsTexture,Qt));const Nn=q.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&it.update(H,q,yn),(_n||Lt.receiveShadow!==H.receiveShadow)&&(Lt.receiveShadow=H.receiveShadow,Le.setValue(F,"receiveShadow",H.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Dn.envMap.value=vt,Dn.flipEnvMap.value=vt.isCubeTexture&&vt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&V.environment!==null&&(Dn.envMapIntensity.value=V.environmentIntensity),_n&&(Le.setValue(F,"toneMappingExposure",S.toneMappingExposure),Lt.needsLights&&Y0(Dn,Dr),nt&&X.fog===!0&&$.refreshFogUniforms(Dn,nt),$.refreshMaterialUniforms(Dn,X,k,W,m.state.transmissionRenderTarget[C.id]),ma.upload(F,tu(Lt),Dn,Qt)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(ma.upload(F,tu(Lt),Dn,Qt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Le.setValue(F,"center",H.center),Le.setValue(F,"modelViewMatrix",H.modelViewMatrix),Le.setValue(F,"normalMatrix",H.normalMatrix),Le.setValue(F,"modelMatrix",H.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const ln=X.uniformsGroups;for(let pn=0,al=ln.length;pn<al;pn++){const as=ln[pn];Kt.update(as,yn),Kt.bind(as,yn)}}return yn}function Y0(C,V){C.ambientLightColor.needsUpdate=V,C.lightProbe.needsUpdate=V,C.directionalLights.needsUpdate=V,C.directionalLightShadows.needsUpdate=V,C.pointLights.needsUpdate=V,C.pointLightShadows.needsUpdate=V,C.spotLights.needsUpdate=V,C.spotLightShadows.needsUpdate=V,C.rectAreaLights.needsUpdate=V,C.hemisphereLights.needsUpdate=V}function J0(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(C,V,q){const X=bt.get(C);X.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),bt.get(C.texture).__webglTexture=V,bt.get(C.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:q,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,V){const q=bt.get(C);q.__webglFramebuffer=V,q.__useDefaultFramebuffer=V===void 0};const Z0=F.createFramebuffer();this.setRenderTarget=function(C,V=0,q=0){R=C,A=V,P=q;let X=!0,H=null,nt=!1,dt=!1;if(C){const vt=bt.get(C);if(vt.__useDefaultFramebuffer!==void 0)St.bindFramebuffer(F.FRAMEBUFFER,null),X=!1;else if(vt.__webglFramebuffer===void 0)Qt.setupRenderTarget(C);else if(vt.__hasExternalTextures)Qt.rebindTextures(C,bt.get(C.texture).__webglTexture,bt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Pt=C.depthTexture;if(vt.__boundDepthTexture!==Pt){if(Pt!==null&&bt.has(Pt)&&(C.width!==Pt.image.width||C.height!==Pt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Qt.setupDepthRenderbuffer(C)}}const Nt=C.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(dt=!0);const Bt=bt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Bt[V])?H=Bt[V][q]:H=Bt[V],nt=!0):C.samples>0&&Qt.useMultisampledRTT(C)===!1?H=bt.get(C).__webglMultisampledFramebuffer:Array.isArray(Bt)?H=Bt[q]:H=Bt,_.copy(C.viewport),E.copy(C.scissor),L=C.scissorTest}else _.copy(ht).multiplyScalar(k).floor(),E.copy(At).multiplyScalar(k).floor(),L=Ut;if(q!==0&&(H=Z0),St.bindFramebuffer(F.FRAMEBUFFER,H)&&X&&St.drawBuffers(C,H),St.viewport(_),St.scissor(E),St.setScissorTest(L),nt){const vt=bt.get(C.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+V,vt.__webglTexture,q)}else if(dt){const vt=V;for(let Nt=0;Nt<C.textures.length;Nt++){const Bt=bt.get(C.textures[Nt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Nt,Bt.__webglTexture,q,vt)}}else if(C!==null&&q!==0){const vt=bt.get(C.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,vt.__webglTexture,q)}g=-1},this.readRenderTargetPixels=function(C,V,q,X,H,nt,dt,Mt=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=bt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&dt!==void 0&&(vt=vt[dt]),vt){St.bindFramebuffer(F.FRAMEBUFFER,vt);try{const Nt=C.textures[Mt],Bt=Nt.format,Pt=Nt.type;if(!zt.textureFormatReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!zt.textureTypeReadable(Pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=C.width-X&&q>=0&&q<=C.height-H&&(C.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Mt),F.readPixels(V,q,X,H,Rt.convert(Bt),Rt.convert(Pt),nt))}finally{const Nt=R!==null?bt.get(R).__webglFramebuffer:null;St.bindFramebuffer(F.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(C,V,q,X,H,nt,dt,Mt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=bt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&dt!==void 0&&(vt=vt[dt]),vt)if(V>=0&&V<=C.width-X&&q>=0&&q<=C.height-H){St.bindFramebuffer(F.FRAMEBUFFER,vt);const Nt=C.textures[Mt],Bt=Nt.format,Pt=Nt.type;if(!zt.textureFormatReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!zt.textureTypeReadable(Pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const re=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,re),F.bufferData(F.PIXEL_PACK_BUFFER,nt.byteLength,F.STREAM_READ),C.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Mt),F.readPixels(V,q,X,H,Rt.convert(Bt),Rt.convert(Pt),0);const pe=R!==null?bt.get(R).__webglFramebuffer:null;St.bindFramebuffer(F.FRAMEBUFFER,pe);const De=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await lm(F,De,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,re),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,nt),F.deleteBuffer(re),F.deleteSync(De),nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,V=null,q=0){const X=Math.pow(2,-q),H=Math.floor(C.image.width*X),nt=Math.floor(C.image.height*X),dt=V!==null?V.x:0,Mt=V!==null?V.y:0;Qt.setTexture2D(C,0),F.copyTexSubImage2D(F.TEXTURE_2D,q,0,0,dt,Mt,H,nt),St.unbindTexture()};const Q0=F.createFramebuffer(),$0=F.createFramebuffer();this.copyTextureToTexture=function(C,V,q=null,X=null,H=0,nt=null){nt===null&&(H!==0?(go("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),nt=H,H=0):nt=0);let dt,Mt,vt,Nt,Bt,Pt,re,pe,De;const be=C.isCompressedTexture?C.mipmaps[nt]:C.image;if(q!==null)dt=q.max.x-q.min.x,Mt=q.max.y-q.min.y,vt=q.isBox3?q.max.z-q.min.z:1,Nt=q.min.x,Bt=q.min.y,Pt=q.isBox3?q.min.z:0;else{const Nn=Math.pow(2,-H);dt=Math.floor(be.width*Nn),Mt=Math.floor(be.height*Nn),C.isDataArrayTexture?vt=be.depth:C.isData3DTexture?vt=Math.floor(be.depth*Nn):vt=1,Nt=0,Bt=0,Pt=0}X!==null?(re=X.x,pe=X.y,De=X.z):(re=0,pe=0,De=0);const ve=Rt.convert(V.format),Lt=Rt.convert(V.type);let Ue;V.isData3DTexture?(Qt.setTexture3D(V,0),Ue=F.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Qt.setTexture2DArray(V,0),Ue=F.TEXTURE_2D_ARRAY):(Qt.setTexture2D(V,0),Ue=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,V.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,V.unpackAlignment);const ae=F.getParameter(F.UNPACK_ROW_LENGTH),yn=F.getParameter(F.UNPACK_IMAGE_HEIGHT),zs=F.getParameter(F.UNPACK_SKIP_PIXELS),_n=F.getParameter(F.UNPACK_SKIP_ROWS),Dr=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,be.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,be.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Nt),F.pixelStorei(F.UNPACK_SKIP_ROWS,Bt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Pt);const Le=C.isDataArrayTexture||C.isData3DTexture,Dn=V.isDataArrayTexture||V.isData3DTexture;if(C.isDepthTexture){const Nn=bt.get(C),ln=bt.get(V),pn=bt.get(Nn.__renderTarget),al=bt.get(ln.__renderTarget);St.bindFramebuffer(F.READ_FRAMEBUFFER,pn.__webglFramebuffer),St.bindFramebuffer(F.DRAW_FRAMEBUFFER,al.__webglFramebuffer);for(let as=0;as<vt;as++)Le&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,bt.get(C).__webglTexture,H,Pt+as),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,bt.get(V).__webglTexture,nt,De+as)),F.blitFramebuffer(Nt,Bt,dt,Mt,re,pe,dt,Mt,F.DEPTH_BUFFER_BIT,F.NEAREST);St.bindFramebuffer(F.READ_FRAMEBUFFER,null),St.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(H!==0||C.isRenderTargetTexture||bt.has(C)){const Nn=bt.get(C),ln=bt.get(V);St.bindFramebuffer(F.READ_FRAMEBUFFER,Q0),St.bindFramebuffer(F.DRAW_FRAMEBUFFER,$0);for(let pn=0;pn<vt;pn++)Le?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Nn.__webglTexture,H,Pt+pn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Nn.__webglTexture,H),Dn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ln.__webglTexture,nt,De+pn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ln.__webglTexture,nt),H!==0?F.blitFramebuffer(Nt,Bt,dt,Mt,re,pe,dt,Mt,F.COLOR_BUFFER_BIT,F.NEAREST):Dn?F.copyTexSubImage3D(Ue,nt,re,pe,De+pn,Nt,Bt,dt,Mt):F.copyTexSubImage2D(Ue,nt,re,pe,Nt,Bt,dt,Mt);St.bindFramebuffer(F.READ_FRAMEBUFFER,null),St.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Dn?C.isDataTexture||C.isData3DTexture?F.texSubImage3D(Ue,nt,re,pe,De,dt,Mt,vt,ve,Lt,be.data):V.isCompressedArrayTexture?F.compressedTexSubImage3D(Ue,nt,re,pe,De,dt,Mt,vt,ve,be.data):F.texSubImage3D(Ue,nt,re,pe,De,dt,Mt,vt,ve,Lt,be):C.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,nt,re,pe,dt,Mt,ve,Lt,be.data):C.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,nt,re,pe,be.width,be.height,ve,be.data):F.texSubImage2D(F.TEXTURE_2D,nt,re,pe,dt,Mt,ve,Lt,be);F.pixelStorei(F.UNPACK_ROW_LENGTH,ae),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,yn),F.pixelStorei(F.UNPACK_SKIP_PIXELS,zs),F.pixelStorei(F.UNPACK_SKIP_ROWS,_n),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Dr),nt===0&&V.generateMipmaps&&F.generateMipmap(Ue),St.unbindTexture()},this.initRenderTarget=function(C){bt.get(C).__webglFramebuffer===void 0&&Qt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Qt.setTextureCube(C,0):C.isData3DTexture?Qt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Qt.setTexture2DArray(C,0):Qt.setTexture2D(C,0),St.unbindTexture()},this.resetState=function(){A=0,P=0,R=null,St.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}}const Xr=new U;function On(n,t,e,i,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Xr.copy(t),Xr[i]=0,Xr.normalize();const c=.5*o/(o+a),h=1-Xr.angleTo(n)/l;return Math.sign(Xr[e])===1?h*c:a/(o+a)+c+c*(1-h)}class Ch extends Gn{constructor(t=1,e=1,i=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new U,c=new U,h=new U(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,x=u.length/6,M=new U,v=.5/o;for(let m=0,y=0;m<u.length;m+=3,y+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*v,c.y-=Math.sign(c.y)*v,c.z-=Math.sign(c.z)*v,c.normalize(),u[m+0]=h.x*Math.sign(l.x)+c.x*r,u[m+1]=h.y*Math.sign(l.y)+c.y*r,u[m+2]=h.z*Math.sign(l.z)+c.z*r,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/x)){case 0:M.set(1,0,0),d[y+0]=On(M,c,"z","y",r,i),d[y+1]=1-On(M,c,"y","z",r,e);break;case 1:M.set(-1,0,0),d[y+0]=1-On(M,c,"z","y",r,i),d[y+1]=1-On(M,c,"y","z",r,e);break;case 2:M.set(0,1,0),d[y+0]=1-On(M,c,"x","z",r,t),d[y+1]=On(M,c,"z","x",r,i);break;case 3:M.set(0,-1,0),d[y+0]=1-On(M,c,"x","z",r,t),d[y+1]=1-On(M,c,"z","x",r,i);break;case 4:M.set(0,0,1),d[y+0]=1-On(M,c,"x","y",r,t),d[y+1]=1-On(M,c,"y","x",r,e);break;case 5:M.set(0,0,-1),d[y+0]=On(M,c,"x","y",r,t),d[y+1]=1-On(M,c,"y","x",r,e);break}}static fromJSON(t){return new Ch(t.width,t.height,t.depth,t.segments,t.radius)}}const sM=9,rM="NPC 09 • MIRA",oM=[-.22,.01,2.48,.14],aM=[-2.35,-9],lM=7,cM={mira:[["assets/d0090872-ead6-48b8-8bd2-953af8904452/026eeb26-d2e6-46c7-bf9b-8c45c0c61812.bin",75e4,"e7c430f87663"],["assets/d0090872-ead6-48b8-8bd2-953af8904452/adf1fedb-4a05-4025-9f59-da6817edbe9a.bin",577062,"32a504f5b3e6"]]},hM=[["Honey brown",11046],["Eyes",2304],["Skin",66228],["Ivory",21252],["Sand",14640],["Camel",19632],["Sash",3708],["Brass",10560],["Scarf",4524]],xd={id:sM,title:rM,spawn:oM,goal:aM,pause:lM,parts:cM,groups:hM},uM=8,fM="NPC 08 • NARA",dM=[.42,.009,3.34,-.055],pM=[-1.45,-9],mM=20,gM=6,vM={},xM={id:uM,title:fM,spawn:dM,goal:pM,pause:mM,sharedWith:gM,parts:vM},MM=7,yM="NPC 07 • ARIN",_M=[-2.14,.009,-1.05,.52],SM=[2.25,4.63],bM=2.1,AM=5,wM={},EM={id:MM,title:yM,spawn:_M,goal:SM,pause:bM,sharedWith:AM,parts:wM},TM=1,RM="NPC 01 • VOLT",CM=[-1.18,.006,2.76,.38],PM=[1.7,4.45],IM=2.6,UM={base:[["assets/4934f259-1f33-4d00-a5de-085b8846ae22/4ea859cf-9e64-406c-9d04-1286dc7fbb26.bin",614181,"b17fa11b4e8d"],["assets/4934f259-1f33-4d00-a5de-085b8846ae22/df55639b-324a-48d8-a818-6531dbb98988.bin",161241,"d3a2684cb564"]]},LM={id:TM,title:RM,spawn:CM,goal:PM,pause:IM,parts:UM},DM=2,NM="NPC 02 • PALM",FM=[1.47,.006,2.16,-.32],OM=[2.7,-6.1],zM=4.1,BM={},kM=1,VM={id:DM,title:NM,spawn:FM,goal:OM,pause:zM,parts:BM,sharedWith:kM},HM=3,GM="NPC 03 • IRIS",WM=[-.35,.006,-1.4,.22],qM=[-2.35,5.65],XM=1.65,jM={body:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/43979858-9c6c-4943-93ef-457b0a670d5e.bin",85e4,"e7ff66c8f86d"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/de1e9941-8ef1-4610-a28d-bdcd7b4ebe04.bin",85e4,"2b7f8afd46bc"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/49ef90dd-47ff-47e2-9616-025f50955dbc.bin",426449,"e3ac2a04bc3d"]],eyes:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/f741c181-4f37-4a04-8ab3-46b36c24c415.bin",55325,"51597f467049"]],hair:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/08b8deb6-1137-4a63-813c-c0a43a7679c8.bin",85e4,"12d30d3753ca"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/74e02a03-c439-434c-bc75-2f7002eb5ee9.bin",294173,"87aaaed73431"]],jean:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/4678e90b-cbbb-425d-83b7-6fde7cff97c5.bin",85e4,"55b292789db9"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/67418cc5-a5b9-48a3-ac8a-a9df10c9d529.bin",575046,"929261bcffc8"]],normal:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/f2258dbe-2494-4707-9761-b7c26158e094.bin",85e4,"b3878381ede5"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/a160de54-a806-4877-bb7c-65d83d5daf70.bin",366632,"c6867eacf993"]],rough:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/754c15e5-b463-4729-b0a0-ef365bb3d5c2.bin",194252,"bbaeb34e9841"]],shirt:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/bac38896-49ec-4359-b713-bee5c480acc2.bin",502118,"1011c389370b"]],skin:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/60f369be-d6b7-4cd1-8bf5-19aabf8ab6c1.bin",85e4,"1c699d010bd8"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/f81ebb2d-27f4-4b26-8999-a3cf22f3e78c.bin",190544,"a26519c09ef7"]],ultra:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/9bbf59f1-4669-44aa-b655-aaad956ae506.bin",85e4,"57651079a661"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/5420aee8-675a-47bb-b47a-021b40d5ed5d.bin",85e4,"f935153251a0"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/fbd63ee0-41f6-433b-9e2e-a1ddfbae34db.bin",85e4,"1be9c236091e"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/049d98ce-0147-4a4e-aab0-a9ef2d578872.bin",85e4,"6558587afdf9"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/cf88f2ce-5eaa-47ff-bac5-c977d8850682.bin",85e4,"dd7b307bf87d"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/c46d7a6c-492a-4f13-a779-91b78f037649.bin",144592,"8853f416ad3c"]]},KM={id:HM,title:GM,spawn:WM,goal:qM,pause:XM,parts:jM},YM=4,JM="NPC 04 • MALI",ZM=[2.63,.006,-2.65,-.65],QM=[.78,4.85],$M=3.25,ty={},ey=3,ny={id:YM,title:JM,spawn:ZM,goal:QM,pause:$M,parts:ty,sharedWith:ey},iy=5,sy="NPC 05 • KAI",ry=[-2.72,.009,-4.9,.39],oy=[-1.5,5.4],ay=1.2,ly={brown:[["assets/c2172b97-8ddd-4fc2-9b62-a443661ac8bb/f830472c-4e26-468e-a603-2cf0e4d936b3.bin",16026,"e44a7ca08c51"]],kai:[["assets/c2172b97-8ddd-4fc2-9b62-a443661ac8bb/96fc4891-62b9-4692-915a-5b0c316c4a89.bin",579454,"432ee220992e"]],parted:[["assets/c2172b97-8ddd-4fc2-9b62-a443661ac8bb/7e0dd6dd-cdef-4ce0-8dc8-e9e6487133fd.bin",132658,"299a9574b54f"]]},cy={id:iy,title:sy,spawn:ry,goal:oy,pause:ay,parts:ly},hy=6,uy="NPC 06 • LIN",fy=[1.33,.009,-6.3,-.28],dy=[2.7,3.7],py=2.8,my={hazel:[["assets/0fc81dab-5566-4806-b80c-e17dffce5de9/91ffabd9-1aa9-4ccb-859a-1c508ccb33f6.bin",16074,"b5d87ebeebb3"]],lin:[["assets/0fc81dab-5566-4806-b80c-e17dffce5de9/1d269b10-7418-49bc-8203-d0ee0e036048.bin",540498,"2947408ff006"]],longhair:[["assets/0fc81dab-5566-4806-b80c-e17dffce5de9/33ae3627-b87d-4615-a446-1532bd798fda.bin",189230,"911397d06243"]]},gy={id:hy,title:uy,spawn:fy,goal:dy,pause:py,parts:my};class Oi extends Ee{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new un;const i=this,s=e.color!==void 0?new It(e.color):new It(8355711),r=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,l=e.shader||Oi.ReflectorShader,c=e.multisample!==void 0?e.multisample:4,h=new Xi,u=new U,f=new U,d=new U,x=new ee,M=new U(0,0,-1),v=new oe,m=new U,y=new U,b=new oe,S=new ee,w=this.camera,A=new ns(r,o,{samples:c,type:Fs}),P=new ri({name:l.name!==void 0?l.name:"unspecified",uniforms:nd.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});P.uniforms.tDiffuse.value=A.texture,P.uniforms.color.value=s,P.uniforms.textureMatrix.value=S,this.material=P,this.onBeforeRender=function(R,g,p){if(f.setFromMatrixPosition(i.matrixWorld),d.setFromMatrixPosition(p.matrixWorld),x.extractRotation(i.matrixWorld),u.set(0,0,1),u.applyMatrix4(x),m.subVectors(f,d),m.dot(u)>0===!0&&this.forceUpdate===!1)return;m.reflect(u).negate(),m.add(f),x.extractRotation(p.matrixWorld),M.set(0,0,-1),M.applyMatrix4(x),M.add(d),y.subVectors(f,M),y.reflect(u).negate(),y.add(f),w.position.copy(m),w.up.set(0,1,0),w.up.applyMatrix4(x),w.up.reflect(u),w.lookAt(y),w.far=p.far,w.updateMatrixWorld(),w.projectionMatrix.copy(p.projectionMatrix),S.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),S.multiply(w.projectionMatrix),S.multiply(w.matrixWorldInverse),S.multiply(i.matrixWorld),h.setFromNormalAndCoplanarPoint(u,f),h.applyMatrix4(w.matrixWorldInverse),v.set(h.normal.x,h.normal.y,h.normal.z,h.constant);const E=w.projectionMatrix;b.x=(Math.sign(v.x)+E.elements[8])/E.elements[0],b.y=(Math.sign(v.y)+E.elements[9])/E.elements[5],b.z=-1,b.w=(1+E.elements[10])/E.elements[14],v.multiplyScalar(2/v.dot(b)),E.elements[2]=v.x,E.elements[6]=v.y,E.elements[10]=v.z+1-a,E.elements[14]=v.w,i.visible=!1;const L=R.getRenderTarget(),I=R.xr.enabled,N=R.shadowMap.autoUpdate;R.xr.enabled=!1,R.shadowMap.autoUpdate=!1,R.setRenderTarget(A),R.state.buffers.depth.setMask(!0),R.autoClear===!1&&R.clear(),R.render(g,w),R.xr.enabled=I,R.shadowMap.autoUpdate=N,R.setRenderTarget(L);const z=p.viewport;z!==void 0&&R.state.viewport(z),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return A},this.dispose=function(){A.dispose(),i.material.dispose()}}}Oi.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};const vy="data:image/jpeg;base64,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",xy="data:image/jpeg;base64,/9j//gAQTGF2YzYxLjE5LjEwMQD/2wBDAAgGBgcGBwgICAgICAkJCQoKCgkJCQkKCgoKCgoMDAwKCgoKCgoKDAwMDA0ODQ0NDA0ODg8PDxISEREVFRUZGR//xADKAAABBQEBAAAAAAAAAAAAAAAFBgQCAQMABwEAAgMBAQEAAAAAAAAAAAAABAIFAQMABgcQAAIBAwIDBAQJBQsKBgMBAAIBAwAEESEFBjESYVFBE3EUgSKRsVJyQsGhMhWT0yOCB+GjkhZDsjNi0lREs8PRU4MlJJTj8EYX4tTENGPCVWQRAAEDAQUEBQgIBQMDBQEAAAEAAhEDElEhBDFB8GEFodGBE3EiYhRSwbHSkZLC8dMyQuEG4qIVgnLyw7KTYxYjcyRTM4P/wAARCACsAOYDARIAAhIAAxIA/9oADAMBAAIRAxEAPwBBWEjBGGF7+Hnx93Ontz9laAPTyo0pSUrRCYBbKOF80vTio1ypcuW5+riGI0ZH8p4SXsWXntzWFMqAXQmC6uq5XQuAVhXpVVyuFa5dXVS5crAlWlWoDXBb06YxlUrIIUENbdPZWOCK7oHf9VSrG5Z9Na9DVDQie5G/2q1wJuWfTU8UNC3dSTLgo1LFDEJ3thMFwVVdZlccE4CsFXirpSUpxTQrC5KpJV0qlUJhirVWqu0lK4BOArrqtUFQCZdXVa5cuKqrrlypdK5VMVVLiVyqQq6XTgY8qllLaC6FchYdLpz5TppSzK5cm2HWpLFOHJVypZ4qVMXKoWgCsBVipV0rtFwVwqSq65UrAXBdV1cpVcK1VXTSqCqEytVy51crkhanKzkWTXzX8aqR/fXofxqmBVBCVcCE1Zsx2oSh761xW2qsKNC4KPSqmlVLemySrhK8wFEYsuth9wgHDZG0IpJtkTeEkll5rMAqcy+Ua4CT2QePFdMIKvXFJpcdB+nBZlC0uVet8L8EbZHthX299DbETYmZRBbA8462mOTJYbT5aKoKYXc0pg1bLHRE4xM6XnZojw5A5HMtzclugi/bN4Fy8lt7Q55BDKHqJDl5wsvGXjXHozRnfLu0tr2eLa5CK3A35U/T0N9ofS0fJvDqx5RAQ1IOaB5V+wI4ugSlNMkkJrNw9ewSOPMJNY5EfjqtPLocc0shMzmmI3zblky/T71TtDlhONqZ4ePnISnzCszQ9DfhQNbm1OjqPfw8woqpyyjUHlN6XfEjMPC+9SjkbYMeD80Vnt1SdDQ3G+BYG7uBXZLJ/aqT9Fp0zBeOnrUc7mFV20/MdSgKn7yyrDBbHa/7pSLv2vk6hmy36Lj/ALiNrhHe1zig/Lr+zQkN53KPRXtz+Vk/tVJtZR9bocov0+px+Y6lFn96ZPbh/wBT7lSJ/aOROrWH+x33iKScKbz/AKuH8r/6aG/jW5l/jbj8of8AaqX7ujsdPz61FDmTxs6f4VGn96ZD1uir9ypEfs3l/qM+g77xOj4Z3sP5GJ+iUW/gxTN7puJaO9uvy0n9qpXuKbto6etRX9UeNAfpfwqNZ+8Mo44Hof8AdKXZ+0sg38jPoOH+4ti2XcQaRqMG+WWXx9NM3cXJPLuJ36ZZH8ZOjMxy11SzZMRNxu85BHm1bez8K7J8/wAvXwH1+P8A2xci6fIcrSMtAHha+NE3wrvaBGo4WL1/pRVNFul+v8XcvGmHKePjoTMMNHA76eKWvVNfXfTwuUpl6ZrjDfXwuWtCoaAgb6+N6lJs24RPBnbDz5yN8vmi6yd3Mb96SR+kzfxuhDmmDc9S45WnvPWj6XI8xUGH1fjVU+b5luhjsZ8C1DadzJe7HCfaEjfxinWSnnWozzh82U19dYVeYMbsn5/CrqcvpP1+t8SIH7ezDdXAfQ+8Wf8AW8363RT+BbfhG9f3I2u9YqKvr1f4y8/5iT/TWH9UoXn5P+Bd/RstcP5vjT/0aoDHeN/k+8Wf9XzG3H6HwLntu6jztiD537ma53V0X3rq6L0zn/prv6pSG7vhXDk9ATjr/l8aJHIartKgP0PvFm3nldv5elvwKA2t4WcjDnwXmYb9PuvFcpZRefNlz2nn461ZzGkR/q+Fc3l1Jgge34lbuQZkdn+H3izfzrMu4fQ+BEI+Gt8nS8m2jmb+jHMDfwEwrODedzt2vJvbqPHJjKSxTenUXaHod8KV2Spbz1oPNZGrlvxiPo8LnG9Vms1UzUWz7uFwFyK23A3E02P93lH8+aBeGf8AWPFVBxfxHHy3W5fzhhP7TjJ/bXem07/f1Iepy9j4h0RwJ+so51Qq30wE+XAPEsY59RRfNnhf2ddRD9ovEkWjvkfzre2+qJURaLk9OlYaBvql71Zlk6Yqv4pcQBz2u6foQv4idc/2n8R9YgM4GRPAiFpCZE+wUGaVhPilqvbSEudZ7JWnfhvHfwT0Mk6uYHs48Rcg+6bTum3Fm6sLmAXyIwwPw0c3bf8AiC/th/E5kEDNZh8mKMyTWq90X2aZTohkkwoOnzsPqQwWuMxs4sTNqAgE4D5qeyvIqNl3eOu2O43PSTradg5TcawLL3V2V6CcFjSJs4qOGK0qNDXEDfBY1KtSVSUBWqVXXKlysK6tLNWllVCYBdUsUyWVQCeFSqYjTKpSJ4WM2crHbWko4xTgpQ5CVsI7fYmrtmO32JuFoZfRpW7Xs1zuUwwW8eXp1H/Jgn8p+Gnw1t3gCDdac6yoJ9cMxjf5KLrd5UEBvSEmBsDWPcItcIRRNt9iSzXq0/4PwLYFLKKuL6QfdWR6yJJ/dTz0RrxdFv5hTpDEx8z9UqLzeR76mJOP6jiFP8uDc1UG0bdbneFyieW5g5RxbqXxtjQE3G9Jzb9u2nhqxLdt0kzdmkra1xk0m1oMZYyWmWT0DvpEbpuM+53B3FwTOQyZNt6LuEV4IVol3VP5XmxqthuA2nGYx4BRmQy3cU4mftPE3o393cndmaRpUTrtw1DqZ/M7hepKrmHVKYZp8r/BOt04kvt1LEshRwJJBbiT6FhvVr6RdroITqSzNQVS03TJvmFgV5zkPKavLaLmPOJs+rsLzsc71lPBSkLNZ5ppCSUrJG1Oqq65VKrVWrVcqaUkrmhO0K6unlJK5NC5VdPKWUqYhXXVxVTKoLgrqq5cmldKurxVLlUroVVLprlyYKwuq8UpXFWqldUkNUuVrhiuq8Vy5cuVVfKuSkrloKchWLqUUUk5IYw6ybS5pJZ8SbwkkubqnDBD183TpNJLsfVg3jbBWaPynL3Zh0HAX4cfOFy1RcqN7FdbJtdyyvRK8NAX6aMOqOI9EIwA2hMs5ychJDj3cvFaTZMFRTcxUzVS1ZsgcQdR4C5Qmbqd00GN8FNc25MA1rWuta4wRtb5xTjZOD7vfCw8W4adZSCXUKxnKFik8+Czjvaq934sub6P1a2zaWq5xibM5dPvTSt9RN92ccudSddxDMN8QtmuLmARHbxXjWZ9z3WWjxx/hR2W5AadRznVJ0ws64Ef/YU+3M9g4XTi2pjfXYvolkPLECX3ve5ZyuQadtIuQnq68s/L182+yXYeDbvEXL1bWBq9By3MtbTk+3HE8ELToupAiZ7P1W9xdzXcjlnkZm3nxSXzR5L2UxjjkuDQt9I9+aj8lyqhlGARaOMmXDafON6knFSdfmHeiy3DceaFFG0nWaJ7NtNhcXXlSyHLgOrQmP8ANeazGCR74Eopz5QrZLsUMotuVlbW7J24GAKToHJE/o55lnNPKHbUtIsLalTQtKtEq3lZykaFvYVJVr008pAUgamcICiA5pxBCUhIQEjItEIptt+hUyzcUhIQecrNpAY74cFmxxSu27gk1H63vE8dhaiPUSZipMduUxH7X2U5ICxe1zo2cUT3jN5XnBzAvxaMd72pGziySwuVKDfbvY244dqt5HFHznkMsyvVZ6XhpenHzVW4eL1H9w8HXoHWpysdIx19i7JvL6cv192JuS/3viHaOCbB21mIncte5AL6n1Nf0twWcpPn3vwVeFz3RzmRySFIZPJETbZPvbbeXUwabrVqEU90qBpsbZwMz7FplqApMAG+J4lPN23e53W5kurmRySyPLf0V3CA8kK5JUMIs0NB2rY4pKOTp0zajHt60YFzNvxqNIMFZCvVWuq6rVdouCsBdVqqKolWrAXVdcuXAJohUquqVqwrCtVyrlS5crq6tVK5cuVSSrlRK6FcrkOa1SriUsqoVyqQ1KrlUuhWF2KrqVXKpcArV4qk8uuJXaqiFcEnALWKEpH2Ue4f2i63pvyEEUEb6ZLmYkMQP5KfMpH4CqS0hPSWGpYBx7bpuQlfMilrvpwKH5rl6vd6dLb28UKG0zp4vkK5v0Lm6Xf4rsfBw9FtGtyvmmimk6egHz0SZfALXpoh1UNEkpTSaWmcZ7IWtLPNc4Dru/xUTkKFR7pdgR4bQbikYtinhh9Zv36jbE2hcgvzZS8BjieCy+91lue53e73R3V5J5spPTTAgvAQDkKSwtOfjUZm+bubhRHlfZ6zIvRVLl1IOL9vb4esvb5KhTqtLnHsg4YkYwQhKFY06YYMY6ybllPKi/Rwx+Tb8ul+8cmH96Unpl/JFJKsG6ByeQ9Jd31X8Q9sj8rgNlym4GxS+YzrqLWhnG7heCoqSZlWsVGqpsDBgmWjq762Lj7vYAshgp5qlXSuTQulSxmuF1dqUpCqJVqSHHLTtVaKrJSFJ3YT6J5aJW6knCYmQiOvR0PXmsZfKoQAyAx+UsL00jxIhWTHFI2ljKyq5xlL8WHz6iqmufPa6nyojY8H7xuaUkcQx2+vVPIXSKwsvCay9PHlWbGQsc1nBQgDX7OBR4fpghcnncvWk2rsIdOMjDAIKcwAuf7tFTt7Ha8gPReXKJ/pW2QRl/VXJtcu6iX+QJKhBUr5yQTAHBp6rkaJds6UY1zGQQJ+Y600g2+7uV5h4tYRess2ixjOi8cemruLue5JlKZF2eC9C5Kja3MqbIDfKJ8Rde1Xl8iynrrfjjr5yxZlS4+VhvwKapWc83b+CUW28S2WwwEO3Wg3F0XO7ufuj4PygT6scnq1l0mKqg6pVxcLPyN9yPwGxRvMOWtqPww+fC9yMIvxT3ctzu93l868nkmPwTf6MMvOI417orsVMVVBy4DVRdDlNOl49vHzipMhcbxyqiWa0auahu77vTanqbECarXyJcZ8qR+gCf2JN1IuCmRkDv8A6lAAWdsoP02kNXYbTDsOhY1q4pFzimXpikXxjUJCmjy90YD3fEjpQQz2XdpUk3WXfCs64Rmk+5b3J9owSNfDioQhbV6bqZgjpHBSAxVZUsrgFjp7Dxvi5dWjtrofvWtyPpjx8boUlYVqoZv+i1a1SOX5XWrCW4x/jxvcFFKpKOd8ref+B+7Wjigjnae89SDaxS45Jm/V6WfGqrb1K+Q9Ts7jHfgVp36lRYcg/TKe89SiiyFMjkmY2t6WfGsKonKP8iX8OJfGdHoRmep7z8KhC1TTuS5jY3pZ8akqjEruUmIWcxNY5dLWvbnFFrAZ6mdnv+FQsI6pyjMsBcWwBxZ8a1p/Fw9xBKsjs18/Qon/AJytlg/NUzH69Sj1nVD2Ejb2JoK0zRuLhHiN4/3TeL9TP2i2P21qVh6TTv8Af1LRCkv3hB8OlD/E/iJC3+E3f8EPrNVss25mnvPUikHaf4/JAOl4zR3hzhuTdb6WK9uAsoYE3MJpjJheCIkgT+c/RWkrBtS2HEbIRlqFE5ipVpvpwJm16oiAElyNskAJmT5CKZE/QlrXonEF1w/wiistihjm3DC6rrSUYst9TM3lFJjTpFpJYzV1aopiSY7P0UBmMjmc3UEvmntbDBOA2zIxC9BRompv48UuRqOYLTvl89oSUj2KeygG63O4GzjNNx2yXXcyY8BFPCzpz5UzknkupClnM5pSeWZkyfszol2KiMxzi0bFEW42/hu2OYjqHLaFKyQ2+RLuPnKRyeSEuLpwjwGupDkM7NVDoYHgOpPh3ecIXDbM7eH6K6mUgrXRE20PPXoQtvx5UOboXI5a0TUODvtF8KWLROAgLfONp1BZs4eJ4IK0e1TWfFt+lt1DqrmtwjVMFlTy7aZwwHb1rYFSdRzVAQmVWUylUc1StcuUqrNVCtcrAUs03anlkQRCRZ7qrRLUqd22V0pqeXOYqNYNTPQJvFyc5oqGzjZoSuiO6JjlW9vzz3Ga6kHtWeyqcQNTCjHZnNZolmWFs4WsWNjaPxgXFMxpdCP7vL5Ge8qWf7H+yb01sLSfcbgLeBZJvGfAdeZPwSp6cl3O+gICtoX/ACUEciFrvM2IkTxo9EqIzGcp0IEyTsxF3A3rJn7ZqsirWdJuhvh+Wp4IN2XLgTMRwn2pM3zrJOhtOrOs+RU4XsSritOG+HkITy/il8IoiihS8uN45E+rCee1kvk0m4LaeHrctvLGiBiuoCHOfHVU9OoamMQtTSayLJ7I6153M5epWfAGnhcOIuRtXN0i7WOwn2J3xFxHf7xiLrdvaPlbRPAvHgZDhnz5PTsoUQdOj8O/NZvyzKjrThpprdwKcOO1LyvJdzMm763ErVnMcuHCD0Pu/wAU3xU8jyyvhq2U2sPkhaUvKMKZY3BVRqNqNluz2lZeNadPo+FU0FEikVosnVAFHFbINNaGsrZzCFoSsDVCxSrboVYwnLJWsrA1JWTVakHKqC6LKuqYjtQ9arEb+xMC4jvNPICG1xn+h8+POfDATisdlCa9DU5tajT5dbVCheFpftdxnvazneLWD/i4L1thPZN73aQekr+48fpk+fz2dM6lv6pGwdgA+oopebp/taiwyX9lk+yovSHBO7feN0tlgL+6XokY8+wcKmqHNFZnOGud+HAXIIoXl+VbkWhrDgPbavLr0TKcHuF3M+qS6uTb5vzB+sHisMNUlWkHppUrR53VoNhrP5h7WG9RUythvroPu3Fwu/8ASvX0pYVYvlQhyDDp7fiRam//ACPMn8v/AA+7UNBuU5LqaX+kkkkw84kJmvgPqVY0F/Tm3+/4kbjf0KaH7izW9j7tQ8QtfXLtPS5kHsSjx/MrHNBjlwv6P4kcJvUz/wCSZkbs+7ULKMbTcyXN2Kvd0uIYlqyUiAspadJoHh5oP1UC7IWdu/0lICVLnnVas0tJw2iGj6guURK9Ji3izga6OIdwSX/+4fj8ivNU6jDlTv8AapKFpWdbMrIFerDxPZP/AMRX/wDzgfmK8r0qM9FO5/VSUKrIuHyTWl6pJxLZMWv4xXy9F4l9owp/bXldR7cuRv8AqpCEtgHYE4clq7bhUjI3udx1E23/AMbLq37KRWaGggYCERCTuhtWtpLNWHB65XuP9tK/83SNrBtpu2Pkti2VowpA9LP1HhH+/fv0v5ukbWYK07tbarMVEsvUuEV/jv36X83SPFUkpi2FpCUPlLD1XhH++fv0v5ukjjsqgVwThUCld6pwp/eT/Kyfm6Sgjnwq5VaLQYpNUrPVOFP7wf5WX83SVQVa4FaQFlCVXqnCn94P8rL+bpL+XXLlu0BY6JWQw8KQl1eeb/2sv5ukmhxTspsfg7Tt9iSUXSqmg60zB249qFa6F6Ta8S7RaRKG33S5twFrApeYC70hK3LSvOaKp06FCe7p2Z18px/5TehS5Y5/I1OYuLn1onzBsi4tuRbXlLe94/3SC4NWF5HPbtLpc1rHnlhp4QZ15aUiPbWmZqmPJ8npu4IZ4tKFpft+nQJ8q12Ef7hU0QdSvQbX9om83bUZhZYFM2lBJqh16WlOuf8A2qRu0k/WC1/kZf5jrNumK1jCFF1eVd5GMRwn6yknYJZf+Y90WUe37eQvmLCb65GvspA5JUjiCNEyiGchE/i/l/jUyxKi933b9wk8ybZLDOf5IpYW/SxLH2Ul+p0rHWDICtNlKBosLZOMereeB962aYSrj3ThZpebw0s98e4z5+0V8dJdSOjPSSbh09SEiVF5vKVz+F09jcNLypa1KW1vufAyX6TYrsH2XJn/APIGkT5lEvrTtHyKHsSvPjLZkD/R1qcOC9AV9+z+XnZbhB6JJl/NuCrz/qrbvRvKx7pQfo+Z3sdambWK9CGLgGRN+df6Y0Mpi555ZTpAIsc61JD1zKUKCfSrNPlfVUvXeJEidfYh5W7Hmqf+ZwwnrbbtIu4rgcfY1Sd5C865vMX6EfOn8Cy7h2/2qZ9Mpeb8qnWmkVt5j8KKWm4cKwmurZr+QcrKK9934NK9Aa4xk7/JedGT5k8/jbG0TTx/kChamXcGzv71IZrMgsgFmPmPvF71GPbEw8Ph/dpUBxTwkMYjDw4kh5dUkWfb97Ptr0Ta4dv+iwylI0m+U2T4jjcvM16/dHysNxwQ3MaBzB383jwSVLbktUs0rh4x4fjXu8NW8nYcsX1wnW5qgJajC8QGx2ytqOcDyLOO54ILLZb0aDrH68TekBNChzSpveItsuGRR8MWAJ//AJSzj9WIV8CVd6SzeepebzGQzdslr4AiTZZcL3r0uWo1Ko093Hiq5dzJuDS5wPZx/wC2UjSHFKOSY9wDzItjtLWIGiImufSm8e8gymlrjnXqGVQ4ryNGu7KPk1bZusgbDt8q9E1co9jSerrU7lWekHyhI4keyztSXdOtxkti6CgjUTfUzFIkk208LPgtUseFezCHyVU1qQccJ6yLgvKOEGFI88o08vXDWe31WXk3ppWaOilwUYqJU81HNcqK5VjcrzVVysYq1UqadclVLUU0wKoFSzXJVlC0sK5VKVbWcFxuFzHa2sJzzyF0gALOX2vwXe3pWa07o6lMMVh3xAMDSOnsWSpeXHBG28P2RT7/ALkldscx2FoQs0TXuiTfvNPTJLpFd7rNUQXAwtzghBmrTmAjWdtw8EiIY2ZKju0btsdmWZ9mGchk6h67qfGjysisA13pprsriReh+7edvuRdqyLSxzTiS1rNMZ6L0MOFxrWlJf8AFOxXAtDwxYJ+DdxMv8mgdaEidUO+g9ov6PaiqTrYwWOXcQYkiPDjwSYpzNu1gbeNlswXyRuLz85Wxk6DBRVfJZ59Qmm6BhhFMxgNpcpCmwxK3y+baxkHfE+asKcxbns3V72xhj+rf3S+qpTygof0LmFPFzp7KQ9xWfdkor01h09vUm6FvSj1pufCw4I9muBa8Q3GQl8EotOpU1EFlKNVxh31eKCqUyxpcd8VH8zzlbMDu2jDxb5p2gXIJ6vN8h0ppd64YPUrC8FeOJYSf81UY2sN/sTV6FhoIGJnbxC1fmqdOJOumuzsXlncmzFV9qSAP8Noj1gksSY6NYdP9yv9nm/+hBdxpc+sQLv+TJTd83f7FHBlcTZbrxavZ06rYkY/Nbftw5XK0Xtr+UfJj8Y/M/1ZvCH5q4/JLLOecPRZ9Xx3CqQ70Hf9EB/8gfljtYmlpCl3V+XVPwjpq9SebU/+KXaEi/eyrfafUHdRD6zOpDkQD12hdPSWhN9Ehv7ucac6PlBNr1drelvUoKrKNzzKYbNLH53i9MJE+ql2ew8G503q6H0wF9cFGqqQt6oNjohefzWcqtIER9HhwSBw+6lruXD3Dsdujs97Zm3jEsWF8KAMeNdKCzeYNAw3HouvBXpO9A2dqjOWVO+PlnAcPG6EiXlUTu9rlylao7kUuo5BhmEB78kQIcDpl58aNBQuUrOqAlwu9vAKUbVnZ2qOzvMKVCuKVJ1rWcCI8kEag+9DMrOrxUBcLimch/pRJDHF0F7+WSImeekUOFjKy80cE1PFSL6zRuepRdSrb1VFdLl0pduct9vgqzXlpG+nXGnY8p69+mlOGp0W/MAY7+5R+qdORHbg/HzDz/BDH100U4JCHgx8z2vT6qtoVgp6tW2d+pYOMJkuqnEMPWaSfP8A78cViqe4M1TJm0u8NkFYoTdKew2J35DHbQnPJplrQB+cX3fZmuMIV2Ya/TD59SQygc/nTkXhjmzO2Y2A3OvQQF7qpbbpwnY7DaDc7rf24Fj3bOAn5srz91ZSJrxeEku+iDCis/UqMgNHSMdL1LMy5qARv0p+QcxpVqgY7ybW3E2YDzsbjKS20Ws243gwwMFj+klP7kIvxLtfgudN73ejnHyoYxtbVfdgj8eSzIXMm8VtnM/ToNEGZ4EaR5pvQWX5S6r5VR0XCAR0OF21O/k1dzC6Olt/+am8zz9lAAMp96SILrVmIIOhpm/YvRZb7hbhUBkjuo92u+nRgQSG3hJ94xa5xlZVeTM06k8rYzFImZ+d58LkRl6LaLYA9/HiV82zuRzmXzIjT/8An6ovcb16bNZo5l9oiJ2TOwC4XJScScY7hxEfTOxC1AsxWsXuAPcya1N0mW6BHK6JdPxfEpUBYZDOV6DT5Uk6myy88CliFZvqdUPOlpUxTaGjZ1rRbOrGo4uccd7gsCiNtbW7iTMTZdWXhiK6e5c3ntdZwkXJOlOCezK2tCDihS5Gp7Paxs1JHbRxl5f+u6pOp/KSYrK8cJ9lDpIpOjVaUEbRdHUpKll53/VTdAU+6c4m7YbyvP1s+2g0g7fHZ/ab0xQ55UX27h7dNx96O3UMC1K5nfRH0+LDRs8d2lZspEjBHty59aOyfaj+9D3Hf2LzdP8AcWUp1LJxJ/z2D/20OCDOnN+CXN+ilNabnt/C8xHYjHul6IsfWblfoID59UUfT7xLvrmZawLTjrvsKvMFxYGWvZtBXpgUmVzFPMsJAsxG044ngLlVlwJeS2/ru6TBs1gtXJcvE8i+THC11J6aM8Z8E6E7rve47xJ519dyXMi5ZwIBnwjjHAivQvTVHMZdmFm2eBcEI1zWiLPTC1BxWPhgnX49DtzKPZYvVYsMXdFl3M39dHzDPdzpPt1Ivr0HUnNGpjHysMfBRdpGVTRLIbqdfxXoOVrNOcplJJIUshPJGZMjJ95E8tv002J5pHjyjjKfVZtohhv38U5ctXIqxrKBd0rWymaYMpQVp5lZ1kQDs6VrZWoOMpJU+qoUqaytLZCzmVPNUNIYuTEJ7ZKSYU0T73VpVlEEcExC1aVmHK8k+2tQizisy2dcVuKaI7xCudiBergyqIWVqMkiF5fLCSy237ftrBojBHMyT3Nc71Yu2nxRBeAo+vXFPDfZwWQRs3ypWjbWO3h1XUoQp6YEROX9Yk2I+xN47qBc4AwQgqr3OqlobpxG0Sju/aNfb1KCqV3n8Ps6kD2yH1e+tpSaQjKJF2JU+l3rbp5wt7e0QuUxjG4MjRPP0iDOBxy6llpeGaL7tt3vSsYcZXoW13O8hjrVrhERjtGMqEyNStTeScfo3FYzX0inIPWQ6VjLw2vbjRe10P3YlZyFPiEjVw2k2bFJPAiMaJJIca5JFR+VbTMk7PHHVBtYRo6OxE56k9ph2Py4IjM1e/1G+HAIot52a2TclrcX5I1hTz+VBpn3vJjSJp+CIk8c0s0ipr1yP3nmuzeWpveHDZ43DitQFHU6b3gNBgYzgEWPJCObxxRuO8fopZAithaY21sJRQrp+77iIsta6vvpMFM26xpUGCZMTF/Wt4CDoZAU6xM72T5yMtJ6cwqmMQSTGgBMifJLn8FdZGxO0BaudBIWGKdqcpM4zp3Ub2+SXbLfy4lEMhpM5ugSkHP0BIk0lyzprhVVlawntpAEIgAxLJC17uFnsfbTsykmnk80iMx5kTy3msiE7gnJVEohFs0wA5twf4fapLDL+ml15DGkySxrl/BT/ettv99uCub7d7ApXjx6YwFchjjHAr7X315LmHNXPhlFpe47NPVOpapGlkqLXWrOPi7rXrsjy2jRbae60bocIxI2OKiGGr3Qp2/w8BtMrcf2h3e2Wqstpiigtx+7LKHVK8/T97TL7yTdBf4oZ571tr/XL+3QPKaGakPe4eAs3OGuHuU+KuEK+fZLJV/KtY+FTzOIQpyh2mej2oVebjcbhMU9zKc0hfSMmb9GX4dlFXwphY/GNs/h/wDVp3MDtTCRtSFD5fLMoPDmYcMbjeTepj0PfcoBmjv8Vl471tY+3/rKtQ2eKz71B2pRfoe+5QKji4ZiXPftsfYsfXPWsG7pSNqShBhtRRy1nf8AVA6PLhq2/wD7e3+n3P8A3NPBuSmpCHwO1ENy4O2N/FAlSkDhrbRaZ8QbdnK0ZQ40aeMetZ15c6cA3JBVKGLZ0KL9EbfJ8D1ppsm3Xm4mlBbkQJ+9O/diDHPJY1aWuFS3W/W0dsrODcuHYokmhhhspOlZ8fd3B6+PvZoimwlZekluzf5LzfNuZMyLSCMe3zfNN6I5n+16edeHOqWuFkjY26qLlklw3sYC7iZ7hdL6CS6E/wCavaydDL7i2XbpihG12G/QCAqWTbDy+lYeWrt696xRmDAgHVe83/ReOq1q/NKg8qy0ea06jwadWr2FHk7cgIiZ8Rp/e69Y7lv91umQ8xhDr+jFdKL57yyePDLfOtrf9o5RChLYeHix8myMfjkKtnZ0jDf3KNOWe7b0DrUTkf2vQb5b32j4OF42VV6QYDRBTtPNWjSpSj+00fpcO7E/RBj/APV0XUzZv3+SHblnbfcOtZsYKIDW4b8ZWkpKSbeaTeU6VUn7SrMlg+FtjNdziH64arv99wuOVO/2qw9VJuSFMWLw6ObjxfY3jPo4X2OLP0hU4mvQ4zjXwKiaT7avK0+7OO+q0tLFxMaJP41xTqPc9t62UuzQPuUd1dAs+Geojys0WzLuO461J0s3TA06T1LS0FFZmlmDHdmL8G8L03QUXHd+H8Lq2F5/q38uP8m6EbkXnb0D4kf6eBoR9EnqUl6QLt/kvLVsnzF2jgOykhPQ6MFuXDpjptFxGXcG5EA5/WhfwqgDknDb0DrRxz4P5m/QfPvXrBVBXlqWX5jTaQTPH/0UGY0UGfasdX4dcoPB/iAtrsbcOaialIsRear03gR7eHBeqtgoLlxqM/8A2HhiPO9XsQ+KIjawm6KXUUUOSDbr23EB6ic854XUsi+hxwk0XZ4PKqOsl2i4OgyMUa82RK1zLmuZAHSbwnFrtPXroTWG0PvFq8LRa61gPEV9FaO2tyhsoieScQH5hvCz1SuXra05ZwqErZg0iBZmeMRpwKV9BznlxPuu8VHZjN93pvpwVPoB7YJ3+aIXFvYWsS885UecqODocndgvM0TzzS8FzoJcX+3GxJxXNwbgJSlLcIV6w5CakjQxdXloOldBk22udZszLy7SO0XeCLFKEVy7MNqVBbGBm/DB1wxlYU2CmIW5blIGY4cQxvUWEcAy5f9dDl+1ugfrBisCl87XPx1KszRbSi/XsPgo8Ohb80pMqVRYOAnYccG3pAns89xjqZIk86kSbeuNddOXjQ1spHjm6R4FsuiJ17BCt2KqnSA3/VbNKKbXeo90scpClcRp6+DNd+KvaNlujnjuJBcUcZiQ5xkmmsaVWqrRcArKlxHrul4OqEZ5ML9Z044hjXrvX9KWNGT7yZEm/sq10rnxsSoC48046FXKpVK4lNvLVOCHpWqpwqCVO6nZErbbR8pyS+KXSvbzfwVhb3HlSPq1B6P/T7KdpXBsrNdqE8kvJoC0w0vB1M4PMt48MZCSwzEtC7njRpvx0rSUuisFUEN9clOeWTOGbz8NaeqdD1eviq4lVKtUmChAdUKT9FOwgZJvHJZfozil7ll3v61ziKZbO2U/pD7+gdSHfUa0T1rBQ51xSmsNjmuV5cIuSRjnpEW9H391cKQu6f1R2WDKmuHz4rfvnnb0DqXnM5zunQnGI8eHmG9JtRDnHSvgpS7nwyO1Qs7q8jjleGEEY+ZJzT9/wB4eldvvUG2gDs6f1R9eiKYBB3+a9Gcw5v5ugdS8vyjnbeY1zSaC4H83lANhrnbabZmL8EFisjk5AnR+w33are3CKXZLWYxz1S+dKmbfi0+rHw0AaAu3+aLp1GiZ7NV6gZmfzx/b+i8vzDlufrvHcushszhSMyBH4nCIgpPSWvlPBDj2UpJt/2KRdL4di9Kvpw/yYa+3lQgocN/mj+8adF6n0jzp7I9i85yjl+dyr39+63asxhTEQHT+Em8JNjb9XIVSlst84cAuqfYJjfZut18WMUGyhfv0rd77l6kOICp9QODWx+Gcb5Sd9Ua+gqV1xxFwWQtBw/uQF4EN/49vUb+ylbQG/2qhVeNrfonrTd6VkklFH0TRY099UYV7w7McSHbd4EikHqJbjbdCx44dsy+1+yrdlgd/wBVZrHHSPD2rdr3nQx2BKzVNNzjJ3lwK1wboluf4RGU3lx7rHdi1qc1vPAbL7zL3ITHTXQW8qhu7CcFVVc7aZ7AlzOze5BQsyLkte6lptdzwSUSK7/G4J9E+goJQf8AWEvKHn3Y0rOdQqqEg4QhjUSNaSkgrGX5D+CvQmfAr1d1vmfmW/5l1YKytngm70hI8EaCV5nNaSjn3HXoM9twHM21f74PZ5UBf5mtSSsTWsjfqWgqyup5WrVEsbroZbjfqQvNWHfSz3LhXZ4rWK4tL+9k6yaxdR24e705ziJDjXC1rYIIZnfcJ7QO3oUQa1VmZbTreTrH4T+SfyzwSK6HRArX3yAMmxzyXgvF1IkxosGOJCmCVmzHFM0DqblEdK0LilWlpUMFOGA5zGMCjRFy8yWOIOWdZJSAB9rVNykTdXaVLoN8K5U50waFsCbES/RmMg+8KLHUORbWcPHJ5rF4riZXLgJjhPSqVlJK9esm+9vL+F5dctaQMTpnFIVHrMvvNup4rhTCsFUrWRZxpWnUA/e0VVZhWSlhOFUI5xmtQmg8C1pVypgTjBG7G42yyj6vJGSXLy9Or2Z0S9FCExN+6tXVFcVbRCsYo9Jv8j0iiSXaWfqVNIdquTDq6owT+VIC+HJKlKtcU0LHcbia6lCSYED8tJJfJy38bdKKz4SjlgcxbnZdXNgiZdP1Uq5xSQtmslJiGNyEhVGb3a1aJl6wEnd0r/tUpdCW0ny2XNUkabniiRQfTbaB93hemu6wxQ2saKQesReB0T9mFr7aHEkRZNt+mtGPVNC7PZQ0WsDj+KeiOJQlWo+oRaMxpgPYh2ep0/6Q7K3YVmEO5uy5OQmaT5U89xd1auKzlZQtIUI28Voul8qaUspLKaISgtYrCG1lj3VXtldIU44Faouv3lgWfmikiXPKWO+gAxih00oJmY7xwDh4GeHgrIhw32LDnHK69JjS03+re29yJr1XuDgTOmwcEprzjMxidrtdsNnCAoBkfS5Swkm20seH7tJhDmpKnWsaIJpK8UP2w/M1rVV5sjZDccOFSdi9es5ZZZiZTSFIfyibbq2s6Ua7MF+u/QhGkoHJcroZEEMAtYeUAWxrstEaFHLGpNUUDKyalATKq6t9FkuAVhWqnhVrKzamLkpWeK0arTBKdFdpUFcK98fSvjpzt8YnPHn5Y/HSucsXrZmoSyQE63kercrru8zC9CS0o7Lbx3C3W5NPrthlkERIkJksY8zXqx2CQ1TnwsHaJnhzjCIy3lVXzsj3FJmCzmuJQjhApTMkKCJER5bwl0inzdaw39xJYshPyBRB+jhSAXnLyTX6Qn2kTeKY1uO/yQ8YqjlKwbPd4f5Nv8V6Nzj6O8eH/JFZ9mPaTjC/lgDrSbgG4ErkcrPvxgMgh+tIuTzh0nDupXzbL5zJ/GVEuBImVdNeIyvMmVcz3Jp2Y1NonVhdpZ9qKFGnTqhzRBOuJ2DiUXKUQbIRceOS6kWV6cPWgbvJu9L0ZT+FPNYd0524RYC9Ozm+WybA1rPDyn38WG9eZc90aold7jPNhM30rvfL0N4xrrQ53kpySEvLj8zQhCONDhAl7qYvp72xw861hSoga79KIAT80qNz+Y76LPCZ/K1uvk3XLFSudzuZQCIp5Sjj6ukOt9K6vvPHbjxpgfOnY2FbVRIuhUVbkzWdXCtdKVTRVQ1UK00pVqq5UpVlMCuC7qxUwSdUuVrlSfVW4pLwrlypcsRwnqJP2U56niqXKwuWLKJYzGS9lSJ9eM99cuTBcFKKSNEmKYtdlTQCvCqK5MFS0Kbxyva6aXgLproTBNKVP4N2GHQgEv4X1PH2UJtQR886OsnBMVs1yzalFJuYXcfSMaj9Dz8OipgIDGXSPLFY2VoQjvSXOZZ318EKCpers1W8beKoLl1klaAlN/VmlTznTSqWRYVu0lCpR6c06ugWKuUqHLSFrW0TGGQU3l1g1humXIdcF//Z",My="data:image/jpeg;base64,/9j//gAQTGF2YzYxLjE5LjEwMQD/2wBDAAgGBgcGBwgICAgICAkJCQoKCgkJCQkKCgoKCgoMDAwKCgoKCgoKDAwMDA0ODQ0NDA0ODg8PDxISEREVFRUZGR//xAB1AAADAQEBAQAAAAAAAAAAAAAAAQIDBAUGAQEBAQEAAAAAAAAAAAAAAAAAAQIEEAEBAAICAgECBAQEBwEAAAAAAQIRAxIxIUEEUXEFgZFhMhMiUhSxodGCM0LhBvByEQEBAQEBAAAAAAAAAAAAAAAAARExIf/AABEIANABKgMBEgACEgADEgD/2gAMAwEAAhEDEQA/ANNo1XdiujUXvYxmgWEHTYyzmKCipjphfqN+BKDWsO9yVAXlkjrtRBFy20nGCozxbddABQwAaV6k2ACYp/q78T19/uAC+kZZgIdZ3OAqa07SI1MwVCy+p48f5spP/vt5OcPB230w7T5vmfuCovDLHOTL2vUBUGWW/E0nK9fKKqJv3/3RlJl6y8fYDUPfabK/wBQFsAMgA5T0AH3n2RoAaXKfCLiCofZHgFQ77T200KitJ/qAqCp7AqCptQBGUMAY60vKKiKg9KmgQVNBUqYoirtRtUBF8rxm6AJ9tuXivHrdx9/a7FBlsIA9Xtpe8UARl9VwceN7ZyX7e7f2j0Ppvzj6z6Dhz4vpcPpsLn55c+DHk5P0uW5P2EwHnycufH/Wz4OT+lfGVxuM/er5/qPzH623/NfWcnNLr+2zHHH9sZIC6ObHV8R04ccwShqIxlvw33/CEVRlPbQAKQWgA8o7AAs0XkEETG55e7ev+FpPQArLV+JJ8QgBGWO4rYA58uLbW0EBhh1hd/4gA5PpuPmmsvc/hdf7wTPYKjHH6LDi/lz5Z/z7/wBW+wVEY4TD3bc7PHb4UCoi5dleABKgUSoAPi45yZWZZzD1bu7+Pj1L7TsAL5T2ARekdqCofb1d/oWXsFC2ABJVUEKkqKhBUEtI1Q1C0uYqNJqNLsBU1npdgKMM5peUFBnifqIqoKWxFAFQC2i5TelQF7JUB7N1BkACFKANYntEUFVHZFBW0dkUF7Th90FQZe1AqJ0YoFpNyRQNO0AXtOxQLIrUUGeStbQFc9y+G848cbsGVLjx9L2CAK0AO3rGGXbkyxm9Y/IA1l7eBuY+AA09gA7UWgoLYi+wEPex4ADLYKhgFQioKick0EqAABGAKxh4gsRQBeoVFBplGR3wDbCMsf7ZdjK7BpNY2KoKanRqiprHm/tx22mG77npRU1lx8Opuz26KCpGXVewUeplfadgBlsAMgArb8KADxx+6ewCNWN5PQKjTLJhOTtQVGmwCgAgBOWUgAMstMM88r4gGpWsu3PfqLh5wy/RUEdcrin5lwf93bH8ccv+CjTMrtcv+f4dWy7/AEq4NJHTfTl4ss+WXOy4y+JUFGuyQQUWwAWgAK3R0ARN5VUADAAR0UVOi7IIC3SLkAmq2kFTQetgglUACAAvFAA12yABnSAFXL0gAAAE26TkAF5XjiAGAAtGosWJ0sAdulAoUhgBgAIACMpVgDHq1BFLHCQ7dAB+GVyEEXll6RMdgqJ95NdAqaymOmnUCidRrx8U5M5j2mM+cr8AmKnWNnuS/jIyz9ZWS71fP3VGRWU4/wDBj+0RjhycuXXDrcr4mWUxn730qLKi7l618DP6fm4f+rMZ/wDnPHOefvjVGk1OhtFUGjRQAQEoIFZBA0yADTKcstJyBrWUltBdQFsAPaZ7AG2PqUW+lAJNADIAUMPdACFoARbAAnsAC3Sf5gBU9iegAwAAABltRYhgGjXoaAKENgBptFA6naAGnYAradgCcrs9ACPl1cVwx8yVBBlJ6a83JhZ6mlQSs96Y3Laip1pcmQGmKuSUDUKgAIAB7IAUWwBSdgB7TQWIeygNMmm0FqHtGwBei7AA6wuyADrNIyyABvTG32ANuzHsqA17M+wA1TtQFTLqyt2AKuSQAbIAGwALx9IAGm9plAFFsAPabQA9p2agK2lQHqWo7KNpqrWVoKirWdoKitkCoogVFFsRUPadgqHckgBGAEFAAAAEEpSpggkwAjACMARbR5ADmy8CAdumaoAtIAMgBWyVAIABWGAMbG0mwBhpr19gCZi1kAGdlXVQGPuNbFQGW616xUBlGtkVAQpUBKlQEqvhQEkADZIACAABQejsgawFCoBHoAAANBACiAAAAAAAUAEAKSCoDEAgolWkewISkVqABGwSh1NqCL5AnYIumWwQFGwAAAAAAAAAAVintoAVfKO2wBW0gBkAAAAIAMgAGAEAAU1FiJsLOgCSQAEAKSqA9KzRW7aGgDYAE2iCUyAqAAuoZA0GQAYANAAAAE0Cbvj2CpoHJx54Sdsbj29zc1uTzZ+FFVNG2VRVTV5VnamoqaNp2qKGAAjBKpAGVoAIEAAGAAAAAARZXQAnKpAD2QgNJUxUBRqASLQBXZAAvsgAX2RsAXtFAFXJn5AD2QAAAGQAatUAdpW6aGk0VFqBqHUoLRe07UQWjYAtMoLqKnssctUGtSL66LLPYKFS2igPgbBMV9Dwf+2cf0fFjx8H5Xw43HHUyy5POXzldcUyu/P8z530CYtdX5h+ZfUfmvPObm646x644YTWGGP2x378+7965d6IMhZVNKAmioVUAQUBgAhqKkIgKUAEAAUgAIuAhEUbRaqIFctoVAMlQFFvQgK2lQF3JNVASagEAAAQDhxUAVFqoBb0PKoA2PCgGgQGk9tPpsO2W74x939FAaTD1/5K893fXyANSUAFsANO0FJVJ2IiqJRAyVAMKLqGQLqGAXUABdQEIuoVpAABqCgltQD0YACUQK0gWIAC1DAAACxD0YNMs8itQUTRQQQegARUgAcxUigizQyAEkigZABkqAFYgAvpOV2AJpgAhbABYLVASciKDbHKzDUv4s/1ADGwB0bR2NQDtSqKitpEUXtAAvaVAaQoogpOwBe07VAXuI2qAqpADIABACkgBhFVYVFqKiptTQRT2AT00rRQQHaiIKNcSl0AKLaoCNGAIp2bBFTJutuPERFTrQzulRBFpKAVIUASAAbFA8J2zxx+bWvDOmGXNfwx/EQC5dY/2z4ZW27ogEV3FANHYAPLym0AM+OdqqAvWoObL3qKgI2naoCi2qA3NAUAEUAAAAFJ2qAtG1AWjYApOxAUnaoC9olUBZSgBgABbFBSOwKydTsGmSpURaKhRUEMAByCUFFFsAUQACABL7aceGpuiCHl/biy5M90ARfZbFFBbUQAACVJuooJ1b4X2/o3etoAvmsxxx454n+tYdu13QAwirCDQBRnYdBBFacfHeTKSTYiUrfLhv02MuWu2Ulk/gr67kuWUm99ZMf2gIOS3d2QAAAACg//2Q==",Se=new sd,yt=new un(70,1,.045,155),tn=new iM({antialias:!0});document.body.append(tn.domElement);const de=matchMedia("(pointer: coarse)").matches,Pr=tn.extensions.has("EXT_color_buffer_float")||tn.extensions.has("EXT_color_buffer_half_float");tn.shadowMap.enabled=!0;tn.shadowMap.type=zf;tn.toneMapping=Bf;tn.toneMappingExposure=1.08;let sn=!1;function Ph(){const n=de&&innerHeight>innerWidth;n!==sn&&(sn=n,Yn());const t=sn?innerHeight:innerWidth,e=sn?innerWidth:innerHeight;de&&(Object.assign(document.body.style,{position:"fixed",left:"0",top:"0",width:t+"px",height:e+"px",transformOrigin:"0 0",transform:sn?"translateX("+e+"px) rotate(90deg)":"none"}),document.body.classList.toggle("sideways",sn));const i=Math.min(devicePixelRatio,2,Math.sqrt((de?14e5:4147200)/(innerWidth*innerHeight)));tn.setPixelRatio(i),tn.setSize(t,e),yt.aspect=t/e,yt.updateProjectionMatrix()}Se.fog=null;Se.add(new ud(16773624,13350619,1.54));const Un=new fd(11913983,1.62);Un.castShadow=!0;Un.shadow.mapSize.setScalar(de?1024:2048);Object.assign(Un.shadow.camera,{left:-18,right:18,top:18,bottom:-18,near:.5,far:63});Un.shadow.camera.updateProjectionMatrix();Un.shadow.bias=-22e-5;Un.shadow.normalBias=.028;Un.shadow.autoUpdate=!1;Se.add(Un,Un.target);let vf=1/0;function Md(n){const t=Math.round(n/6)*6;vf!==t&&(vf=t,Un.position.set(8,28,t+13),Un.target.position.set(0,0,t),Un.shadow.needsUpdate=!0)}Md(6);function Te(n,t,e){const i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"));const s=new Xm(i);return s.colorSpace=ze,s}const yy=document.querySelector("#loading"),yd=document.querySelector("#stage"),_y=document.querySelector("#meter"),Sy=document.querySelector("#percent"),Ih=!de&&tn.capabilities?.maxTextureSize>=8192&&(navigator.deviceMemory??8)>=8,_d=Ih?"8K":"4K",Sd=[];let Xn=!1;const Ia=[LM,VM,KM,ny,cy,gy,EM,xM,xd],Qa={};function bd(n,t){if(n==="harpy")return sh.parts[t].map(i=>i[0]);const e=Ia[n-1].sharedWith||n;return Ia[e-1].parts[t].map(i=>i[0])}for(const n of[...Ia,sh])for(const[t,e]of Object.entries(n.parts))if(t!==(Ih?"skin":"ultra"))for(const[i,s,r]of e)Qa[i]=[s,r];const Uh=Object.keys(Qa),xf=Uh.reduce((n,t)=>n+Qa[t][0],0);let jl=0,Kl=0;function Ua(n,t){_y.value=n,Sy.textContent=n+"%",yd.textContent=t}const Ad=(async()=>{try{return await caches.open("pattayacity-assets-v1")}catch{return null}})(),by=Ad.then(async n=>{const t=new Map;if(n)try{for(const e of await n.keys()){const i=new URL(e.url);i.pathname.endsWith(".dat")&&t.set(i.searchParams.get("v"),e)}}catch{}return t});async function Ay(n){const[t,e]=Qa[n],i="./"+n+"?v="+e,s=await Ad;let r=await s?.match(i).catch(()=>null);const o=(await by).get(e);!r&&o&&(r=await s.match(o).catch(()=>null));let a=r&&await r.text();if(a?.length===t){if(Kl++,o)try{await s.put(i,new Response(a)),await s.delete(o)}catch{}}else{if(r=await fetch(i,{cache:"no-cache"}),!r.ok)throw Error(n+" "+r.status);if(a=await r.text(),a.length!==t)throw Error("Incomplete "+n);s&&await s.put(i,new Response(a)).catch(()=>{})}return jl+=t,Ua(Math.floor(jl/xf*90),(Kl===0?"Downloading assets":Kl===Uh.length?"Loaded from cache":"Loading assets")+" · "+_d+" · "+(jl/1e6).toFixed(1)+" / "+(xf/1e6).toFixed(1)+" MB"),a}const La=new Map(Uh.map(n=>[n,Ay(n)]));async function ca(n,t=3){const e=bd(t,n);return(await Promise.all(e.map(i=>La.get(i)))).join("")}function on(n,t=1,e=1){let i,s;Sd.push(new Promise((o,a)=>{i=o,s=a}));const r=new wh().load(n,i,void 0,s);return r.colorSpace=ze,r.wrapS=r.wrapT=Aa,r.repeat.set(t,e),r.anisotropy=4,r}const Wn=new Gn,wy=new oi;let $i=new Map;const ye=new ge;let wd,we=new ge;function O(n,t,e,i,s,r,o,a=!1){ye.position.set(n,t,e),ye.scale.set(i,s,r),ye.updateMatrix(),$i.has(a)||$i.set(a,[]),$i.get(a).push([ye.matrix.clone().premultiply(we.matrix),o])}function mt(n,t,e,i,s,r,o=0){const a=new Ee(wy,new Wt({map:r,side:ke}));return a.position.set(n,t,e),a.scale.set(i,s,1),a.rotation.x=o,o===0&&t>1&&r!==wd&&(a.layers.enable(1),a.material.color.multiplyScalar(t>3?1.38:.92)),we.add(a),a}Se.add(we);let Yl=671;function _r(){return Yl=1664525*Yl+1013904223>>>0,Yl/4294967296}const is=Te(1024,1024,n=>{n.fillStyle="#47404e",n.fillRect(0,0,1024,1024);for(let e=0;e<22;e++)for(let i=-1;i<16;i++){const s=64*i+32*(e%2),r=e*32,o=92+Math.floor(_r()*14);n.fillStyle="rgb("+o+","+(o-6)+","+(o+9)+")",n.fillRect(s+1,r+1,63,31),n.fillStyle="#ffffff28",n.fillRect(s+1,r+1,62,1),n.fillStyle="#130c232b",n.fillRect(s+1,r+31,63,1)}const t=n.getImageData(0,0,1024,1024);for(let e=0;e<t.data.length;e+=4){const i=(_r()-.5)*24;for(let s=0;s<3;s++)t.data[e+s]+=i}n.putImageData(t,0,0)});is.wrapS=is.wrapT=Cs;is.repeat.set(2,19.2);is.anisotropy=8;const Ed=mt(0,0,-36,10,96,is,-Math.PI/2);Ed.material=new jt({map:is,bumpMap:is,bumpScale:.009,specular:4207432,shininess:14});const Td=mt(0,.001,-36,10,96,on(My,2,16),-Math.PI/2);Object.assign(Td.material,{transparent:!0,opacity:.17,depthWrite:!1});Td.renderOrder=-2;Ed.receiveShadow=!0;const Ey={name:"PaverReflection",uniforms:{...Oi.ReflectorShader.uniforms,blocks:{value:null}},vertexShader:`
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
  }`},Kn=new Oi(new oi(10,96),{textureWidth:de?320:576,textureHeight:de?224:384,shader:Ey,multisample:0,clipBias:2e-4});Kn.position.set(0,.003,-36);Kn.rotation.x=-Math.PI/2;Kn.material.uniforms.blocks.value=is;Object.assign(Kn.material,{transparent:!0,depthWrite:!1,blending:jn});Kn.renderOrder=-1;Pr||(Kn.getRenderTarget().texture.type=dn);Kn.camera.layers.set(1);Se.add(Kn);const Ty=Kn.onBeforeRender,Mf=new U(0,-100,0),yf=new es;let _f=0;Kn.onBeforeRender=function(...n){yt.position.distanceToSquared(Mf)<1e-5&&yf.angleTo(yt.quaternion)<.001&&_f===yt.aspect||(Ty.apply(this,n),Mf.copy(yt.position),yf.copy(yt.quaternion),_f=yt.aspect)};const Ry=Te(256,256,n=>{n.fillStyle="#302d37",n.beginPath(),n.arc(128,128,126,0,Math.PI*2),n.fill(),n.strokeStyle="#827c87",n.lineWidth=3;for(let t of[102,118,124])n.beginPath(),n.arc(128,128,t,0,Math.PI*2),n.stroke();for(let t=-90;t<=90;t+=15)for(let e=-90;e<=90;e+=15)t*t+e*e<8800&&(n.fillStyle="#605a63",n.fillRect(124+t,125+e,9,5))});for(let n=0;n<6;n++){const t=mt(n%2?2.6:-1.6,.006,-n*13,.83,.83,Ry,-Math.PI/2);t.material.alphaTest=.5}const Cy=Te(16,512,n=>{const t=n.createLinearGradient(0,0,0,512);t.addColorStop(0,"#0c1022"),t.addColorStop(.48,"#222645"),t.addColorStop(1,"#70618f"),n.fillStyle=t,n.fillRect(0,0,16,512)});Se.background=Cy;const wo=new _e;Se.add(wo);const Rd=new U(-.18,.55,-1).normalize(),Cd=rt(wo,new Ui(6.25,80),new Wt({map:on("./assets/moon/lunar.webp"),color:14478079,depthWrite:!1}),0,0,0);Cd.position.copy(Rd).multiplyScalar(104);Cd.lookAt(0,0,0);const Pd=[],Id=[];let Jl=783;function Zl(){return Jl=Math.imul(1664525,Jl)+1013904223>>>0,Jl/4294967296}for(let n=0;n<1750;n++){const t=.12+.88*Zl(),e=Zl()*Math.PI*2,i=Math.sqrt(1-t*t),s=new U(i*Math.sin(e),t,i*Math.cos(e));s.dot(Rd)>.9979||(Pd.push(s.x*109,t*109,s.z*109),Id.push(Zl()))}const Lh=new Re;Lh.setAttribute("position",new ie(Pd,3));Lh.setAttribute("seed",new ie(Id,1));const Ud=new ri({transparent:!0,depthWrite:!1,blending:jn,uniforms:{seconds:{value:0}},vertexShader:`attribute float seed;uniform float seconds;varying float lightness;
 void main(){
 lightness=(.32+.56*seed+.12*sin(seconds*(.6+seed)+seed*771.))*smoothstep(12.,35.,position.y);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 gl_PointSize=1.35+2.3*seed*seed;
 }`,fragmentShader:`varying float lightness;
 void main(){float a=1.-smoothstep(.05,.5,length(gl_PointCoord-.5));
 gl_FragColor=vec4(.81,.89,1.,a*lightness);}`});wo.add(new qm(Lh,Ud));wo.traverse(n=>n.layers.enable(6));const $a=Te(256,256,n=>{const t=n.createRadialGradient(128,128,0,128,128,128);t.addColorStop(0,"white"),t.addColorStop(.44,"#777"),t.addColorStop(1,"black"),n.fillStyle=t,n.fillRect(0,0,256,256)});wd=$a;function bs(n,t,e,i,s,r,o=!1){const a=mt(n,t,e,i,s,$a,o?-Math.PI/2:0);Object.assign(a.material,{transparent:!0,depthWrite:!1,fog:!1,blending:jn,opacity:o?.052:.026}),a.material.color.set(r)}const Ld=new Ui(.5,40);function hr(n,t,e,i,s,r){const o=new Wt({color:0,alphaMap:$a,transparent:!0,opacity:r,depthWrite:!1,blending:As,toneMapped:!1,fog:!1}),a=new Ee(Ld,o);a.position.set(n,t,e),a.rotation.x=-Math.PI/2,a.scale.set(i,s,1),a.renderOrder=1,we.add(a)}for(let n=0;n<10;n++)for(const t of[-4.18,4.18])hr(t,.008,4-n*8,1.15,10,.46);const Py=new Fi(.21,14,10),Dd=new Wt({color:16730419});Dd.color.multiplyScalar(3.6);const Iy=new Wt({color:16758585}),Uy=new fn(.1,.1,.06,12);for(const n of[-18,-39,-58]){const t=[];for(let i=-5;i<=5;i++){const s=5.47+.045*i*i;if(t.push(new U(i,s,n)),i%2!==0)continue;const r=new Ee(Py,Dd);r.layers.enable(1),r.position.set(i,s-.28,n),r.scale.y=1.26,Se.add(r);for(const o of[-.53,-.03]){const a=new Ee(Uy,Iy);a.position.set(i,s+o,n),Se.add(a)}bs(i,s-.29,n+.01,1.52,1.52,"#ff5019")}const e=new Os(new Rr(t),28,.014,5);Se.add(new Ee(e,new Wt({color:1380122})))}const dr=["#ff265e","#00edff","#ffac39","#aa53ff","#13ffba","#ff48ca"],ga=["XS","WOOD BALL","VOLT","PALM","MOON","VELVET","TIDE","NOVA","LUX","808","HALO","KISS","SALT","DUSK","MANGO","WAVE","ONYX","MINT","ECHO","GLOW"];function an(n,t,e=0){return Te(768,256,i=>{const s=i.createLinearGradient(0,0,0,256);if(s.addColorStop(0,"#393046"),s.addColorStop(.6,"#100e20"),s.addColorStop(1,"#211527"),i.fillStyle=s,i.fillRect(0,0,768,256),i.shadowColor=i.strokeStyle=t,i.lineWidth=5,i.shadowBlur=8,e%3===0&&i.strokeRect(10,10,748,236),e%3===1)for(let r=0;r<28;r++)for(const o of[13,243])i.fillStyle="#fff3cd",i.fillRect(16+r*27,o-4,8,8);i.textAlign="center",i.fillStyle=e%3===2?t:"white",i.font=["italic 900 147px sans-serif","bold 146px serif","900 156px sans-serif"][e%3];for(let r=0;r<3;r++)i.fillText(n,384,164,700);i.fillStyle="#fff3ea",i.font="bold 29px sans-serif",i.fillText(["N I G H T   C L U B","L I V E    •    S P O R T S","B A R   &   L O U N G E"][e%3],384,215)})}function Ly(n,t){return Te(512,512,e=>{e.fillStyle="#101123",e.beginPath(),e.arc(256,256,242,0,Math.PI*2),e.fill(),e.shadowBlur=9,e.shadowColor=t,e.lineWidth=12,e.strokeStyle=t,e.stroke(),e.fillStyle="white",e.textAlign="center",e.font="italic 900 232px serif",e.fillText(n,256,316,440),e.font="bold 46px sans-serif",e.fillText("PATTAYA",256,399)})}const Dy=on(xy,3,1),Ny=on(vy,2,1),Fy=on("data:image/jpeg;base64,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"),Oy=on("data:image/jpeg;base64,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"),Jt=[],zy=Te(512,512,n=>{n.fillStyle="#110e24",n.fillRect(0,0,512,512);for(let t=0;t<512;t+=64)for(let e=0;e<512;e+=64){const i=dr[Math.floor(_r()*dr.length)];n.shadowBlur=7,n.shadowColor=i,n.strokeStyle=i,n.lineWidth=2,n.strokeRect(t+3,e+3,58,58),n.fillStyle=i+"42",n.fillRect(t+4,e+4,56,56)}}),Li=Te(512,512,n=>{n.fillStyle="#231624",n.fillRect(0,0,512,512);for(let t=0;t<22;t++)n.fillStyle=["#543437","#482f35","#392732","#53373a"][t%4],n.fillRect(0,t*24,512,23),n.fillStyle="#1d1725",n.fillRect(_r()*512,t*24,2,24)});Li.wrapS=Li.wrapT=Cs;Li.repeat.set(2,2);const Ae=new Ja(16764074,0,8,1.7);Se.add(Ae);const Nd=[],By=new It(16770008),bi=Array.from({length:4},()=>{const n=new Ja(16777215,0,7,1.7);return Se.add(n),n}),Vt=new g1(16764566,0,7,1.13,.68,1.65);Vt.castShadow=!de;Vt.shadow.mapSize.setScalar(512);Vt.shadow.normalBias=.017;Vt.shadow.bias=-45e-5;Vt.shadow.camera.near=.18;Vt.shadow.autoUpdate=!1;Vt.position.set(0,3,0);Vt.shadow.needsUpdate=!0;let Sf=null;Se.add(Vt,Vt.target);function ky(n,t,e){Md(n.z);const i=Math.floor((4-n.z)/8);for(let r=0;r<4;r++){const o=bi[r],a=(i+Math.floor(r/2))*2+r%2,l=Jt[a];if(!l){o.intensity=0;continue}const c=1-Dt.smoothstep(Math.abs(n.z-l.z),3.6,8);o.position.set(3.92*l.side,1.58,l.z),o.color.set(l.name==="XS"?"#ff1336":l.name==="WOOD BALL"?"#54c6ff":l.color),o.intensity=c*9.5,o.color.lerp(By,.19)}const s=e>0&&t;if(Vt.intensity=s?16*Dt.smoothstep(e,0,2):0,s){Vt.position.set(t.side*10.58,3.08,t.z+.62);const r=t.club?Math.sin(kt*.93+t.z)*1.48:0;Vt.target.position.set(t.side*9.12,.3,t.z+r),!de&&(t!==Sf||t.club)&&(Vt.shadow.needsUpdate=!0),Vt.color.set(t.club?15059199:16764309)}Sf=s?t:null,Kn.visible=e<2.5}function Vy(){const t=new Uint8Array(1048576);let e=12917;const i=()=>(e=Math.imul(1664525,e)+1013904223>>>0,e/4294967296),s=[8,32,128,256].map(a=>({size:a,values:Float32Array.from({length:a*a},i)}));function r({size:a,values:l},c,h){const u=c*a/512,f=h*a/512,d=u|0,x=f|0,M=(m,y)=>l[m%a+a*(y%a)],v=Dt.lerp;return v(v(M(d,x),M(d+1,x),u-d),v(M(d,x+1),M(d+1,x+1),u-d),f-x)}for(let a=0;a<512;a++)for(let l=0;l<512;l++){const c=Math.min(l,a,511-l,511-a),h=Math.min(l,512-l)<Math.min(a,512-a)?a:l,u=r(s[2],l,a)*.65+r(s[3],l,a)*.35;let f=161+29*r(s[0],l,a)+20*r(s[1],l,a)+32*u+13*i();f-=Math.max(0,.38-u)*130,f-=72*Math.exp(-(((c-24)/3)**2))+35*Math.exp(-c/11),c>=15&&c<=17&&h%15<10&&(f=255);const d=(l+a*512)*4;t[d]=t[d+1]=t[d+2]=Math.min(255,f),t[d+3]=255}const o=new Tr(t,512,512);return o.colorSpace=ze,o.generateMipmaps=!0,o.minFilter=ui,o.magFilter=Tn,o.anisotropy=4,o.needsUpdate=!0,o}const bf=Vy(),Be=new vn({map:bf,bumpMap:bf,bumpScale:.0025,roughness:.47}),Ql=new vn({map:Li,roughness:.39}),Qe=new vn({metalness:.42,roughness:.25}),Ne=new Ch(1,1,1,2,.105),ue=new fn(.5,.5,1,20),ai=[];function Ir(n){const t=new Map;function e(s,r,o,a,l,c,h,u){t.has(s)||t.set(s,[]),ye.position.set(r,o,a),ye.scale.set(l,c,h),ye.updateMatrix(),t.get(s).push([ye.matrix.clone(),u])}function i(){for(const[s,r]of t){const o=new Is(s===Qe?ue:Ne,s,r.length);r.forEach(([a,l],c)=>{o.setMatrixAt(c,a),o.setColorAt(c,new It(l))}),o.receiveShadow=!0,n.add(o)}}return{place:e,finish:i}}const xe=-3.41,Fd=9.4;function Da(n){const t=Dt.clamp((n-Fd)/.36,0,20),e=Dt.clamp((n-24.1)/.35,0,3);return .19-t*.18+e*.14}function Dh(n,t){return t>27.45||n<-3.52||n>3.5?!1:t<17.15?n>=1.81&&n<=3.15:!(t>24.91&&t<26.15&&Math.abs(n)<1.62||Math.abs(t-26.23)<.42&&Math.abs(Math.abs(n)-.67)<.4||n<-2.46&&t>18.25&&t<23.52||Math.abs(n)>2.06&&t>23.82)}const Hy=["Roulette","Blackjack","Slots","Baccarat","High Low","Three Card","Lucky 7","Wheel"],Ln=2.48,vo=40,vs=(n,t)=>({x:Ln+t*Math.sin(n),d:vo-t*Math.cos(n)}),Na=Hy.map((n,t)=>{const[e,i]=[[-3.65,33.4],[3.65,33.4],[-8,38],[8,38],[-7,45],[7,45],[-3.4,49],[3.4,49]][t];return{x:Ln+e,d:i,name:n,i:t}}),Nh=[],Od=[],zd=[],xs=[];function Bd(n,t){return t<17.25?Dh(n,t):t<28.5?Math.abs(n-Ln)<1.24:Math.abs(n-Ln)>12.68||t>54.44||Math.hypot(n-Ln,t-vo)<4.41?!1:!Od.some(e=>Math.hypot(n-e.x,t-e.d)<.83)&&!Na.some(e=>Math.hypot(n-e.x,t-e.d)<1.48)&&!zd.some(e=>Math.hypot(n-e.x,t-e.d)<.49)&&!Nh.some(e=>Math.abs(n-e.x)<.71&&Math.abs(t-e.d)<.73)}function Gy(n){const t=xe,e=Ln,i=vo,s=15183201,r=3282459,o=1642262,{place:a,finish:l}=Ir(n),c=(g,p,_,E,L,I)=>a(Qe,g,t+p,-_,2*E,L,2*E,I),h=(g,p,_,E=.022)=>{const L=rt(n,new In(g,E,6,96),new Wt({color:_}),e,t+p,-i);L.rotation.x=Math.PI/2},u=(g,p=1,_=1)=>on("./assets/nova/"+g+".webp",p,_),f=u("carpet",10,10),d=u("marble",2,11),x=u("amber",14,1),M=["blue","ruby","plum"].map(g=>u(g)),v=new jt({map:Li,color:8471081,shininess:49,specular:14792842}),m=Te(1024,180,g=>{g.fillStyle="#241213",g.fillRect(0,0,1024,180),g.fillStyle="#ffdf98",g.textAlign="center",g.font="600 112px sans-serif",g.fillText("N O V A",512,130),g.strokeStyle="#ffcb71",g.lineWidth=4;for(const p of[-1,1])for(let _=0;_<4;_++)g.beginPath(),g.moveTo(512+p*250,140),g.lineTo(512+p*(302+_*34),42+_*16),g.lineTo(512+p*500,42+_*16),g.stroke()});O(e,t-.095,-22.5,3.3,.19,12,r),O(e,t+3.46,-22.55,3.3,.19,11.86,o);for(const g of[-1,1]){O(e+g*1.57,t+1.7,-22.5,.14,3.4,11.88,r);for(let p=0;p<8;p++)O(e+g*1.48,t+1.72,-17.4-p*1.42,.035,3.32,.035,s,!0),O(e+g*1.43,t+1.79,-17.4-p*1.42,.12,.62,.13,16767124,!0);O(e+g*7.38,t+2.88,-28.13,11.72,5.85,.21,r),O(e+g*13.27,t+2.89,-41.48,.22,5.85,26.87,r)}O(e,t+4.62,-28.12,3.08,2.44,.2,r),mt(e,t+2.51,-28.28,2.74,.56,an("EXIT ↑","#ffdd88",2)).rotation.y=Math.PI,O(e,t+2.88,-54.94,26.6,5.86,.22,o),O(e,t-.1,-41.5,26.6,.2,27,r),O(e,t+5.91,-41.5,26.6,.2,27,4399652),mt(e,t+.008,-41.5,26.5,26.86,f,-Math.PI/2);const y=mt(e,t+.019,-26.39,2.91,19.53,d,-Math.PI/2);y.material=new jt({map:d,specular:13346955,shininess:49,emissive:6374967,emissiveMap:d});for(const g of[-1,1])O(e+g*1.44,t+.022,-26.42,.04,.01,19.46,s,!0);for(let g=0;g<15;g++)O(e,t+.021,-17.32-g*1.28,2.83,.006,.012,11242610);for(let g=-3;g<=3;g++){const p=e+g*4.1,_=41.5+g*4.1;O(p,t+5.68,-41.5,.24,.24,26.6,r),O(p+.13,t+5.74,-41.5,.033,.028,26.6,16764291,!0),O(e,t+5.66,-_,26.4,.23,.23,r),O(e,t+5.74,-_-.13,26.4,.025,.035,16764291,!0)}for(const g of[-1,1])for(const p of[29.6,35.2,42.1,48.6,53.7]){const _=e+9.48*g;Od.push({x:_,d:p}),rt(n,ue,v,_,t+2.84,-p).scale.set(.82,5.66,.82);for(const E of[.19,.37,4.95,5.15,5.4])c(_,E,p,E>5?.6:.48,.11,s);O(_-g*.43,t+2.26,-p,.14,.72,.25,16763512,!0)}const b=(g,p,_,E)=>rt(n,new fn(g,g,_,96,1,!0),E,e,t+p,-i);c(e,.64,i,2.89,1.28,r),c(e,1.3,i,2.92,.07,s),c(e,1.36,i,2.91,.07,5253705),b(4.01,.54,.97,new Wt({map:x}));const S=rt(n,new Sh(3.64,4.13,96),new jt({map:d,color:3809316,specular:16762010,shininess:39,side:ke}),e,t+1.11,-i);S.rotation.x=-Math.PI/2,b(4.13,1.07,.083,v);for(const g of[.09,.19,.98,1.035])h(4.017,g,16763492);h(2.93,1.35,16759422);for(let g=0;g<88;g++){const{x:p,d:_}=vs(g*Math.PI/44,2.99),E=[3438932,12805906,8724763,16044181][g%4];c(p,1.075,_,.049,.225,E),c(p,1.225,_,.023,.105,E),c(p,1.074,_,.051,.084,16770737)}for(const[g,p]of[[4.41,4.81],[3.55,4.49],[2.68,4.21],[1.69,3.99]]){b(g,p,.22,v);for(const _ of[-.117,.117])h(g,p+_,16764534,.033);for(let _=0;_<Math.ceil(g*53);_++){const E=vs(_*Math.PI*2/Math.ceil(g*53),g-.07),L=.22+.24*(.5+.5*Math.sin(_*2.37));O(E.x,t+p-.12-L/2,-E.d,.043,L,.043,[16763528,16775144,11364667,16769459][_%4],!0)}}b(4.39,5.29,.74,new Wt({map:m,side:ke})).material.map.repeat.set(5,1),m.wrapS=Cs,m.offset.x=.5,h(4.4,5.66,16768146);for(let g=0;g<24;g++){const{x:p,d:_}=vs(g*Math.PI/12,4.49);c(p,4.56,_,.115,.24,o),O(p,t+4.436,-_,.135,.018,.135,[16746685,9471741,16767634][g%3],!0)}function w(g,p,_,E=.76){zd.push({x:g,d:p}),c(g,.055,p,.285,.095,s),c(g,E*.5,p,.052,E,s),c(g,E-.093,p,.305,.065,s),c(g,E-.025,p,.313,.12,9444665);const L=rt(n,Ne,Be.clone(),g-.273*Math.sin(_),t+E+.247,-p-.273*Math.cos(_));L.material.color.set(7868717),L.scale.set(.56,.48,.105),L.rotation.y=_}for(let g=0;g<28;g++){if(g===0||g===1||g===27||g%7===0)continue;const p=g*Math.PI/14,{x:_,d:E}=vs(p,4.79);w(_,E,p+Math.PI),g%3!==0?xs.push({x:_,d:E,yaw:p+Math.PI,kind:"seated"}):ai.push({sofa:!1,x:5+E,z:Jt[7].z+_,top:t+.795,yaw:p+Math.PI,angle:0,range:1.12,nova:!0})}function A(g,p,_,E){const L=Math.sin(_),I=Math.cos(_);Nh.push({x:g,d:p,i:2,name:"Slots"});const N=(k,Z,tt,ht,At,Ut,Ht,Gt=!1)=>{O(g+L*tt+I*k,t+Z,-p+I*tt-L*k,Math.abs(I)<.1?Ut:ht,At,Math.abs(I)<.1?ht:Ut,Ht,Gt)};N(0,1.24,0,1.01,2.48,.69,o),N(0,.88,.39,1,.17,.39,5318969),N(0,.98,.51,.94,.025,.117,s,!0);for(let k=0;k<5;k++)N((k-2)*.152,1.005,.49,.094,.025,.092,[14489415,2444027,16764226][k%3],!0);for(const k of[-.47,.47])N(k,1.74,.35,.027,1.51,.032,[5544959,16719972,12544767][E%3],!0);N(0,2.49,0,1.02,.055,.69,s),N(0,2.57,0,.19,.12,.12,16746542,!0),mt(g+L*.352,t+1.735,-p+I*.352,.897,1.49,M[E%3]).rotation.y=_;const z=g+L*1.02,W=p-I*1.02;w(z,W,_+Math.PI,.65),E%3===1&&xs.push({x:z,d:W,yaw:_+Math.PI,kind:"seated"})}for(const g of[-1,1])for(let p=0;p<19;p++)A(e+g*12.55,30+p*1.24,-g*Math.PI/2,p+(g+1));for(let g=0;g<18;g++)A(e+(g-8.5)*1.19,54.26,0,g);const P=Te(768,768,g=>{g.fillStyle="#075344",g.fillRect(0,0,768,768),g.strokeStyle="#eec77b",g.lineWidth=4,g.beginPath(),g.arc(384,384,346,0,7),g.stroke(),g.fillStyle="#ffd88b",g.textAlign="center",g.font="bold 59px serif",g.fillText("N O V A",384,350);for(let p=-2;p<=2;p++)g.strokeRect(346+118*p,456-15*p*p,77,117)}),R=Te(512,512,g=>{for(let p=0;p<37;p++){const _=p*2*Math.PI/37;g.save(),g.translate(256,256),g.rotate(_),g.fillStyle=p===0?"#006944":p%2?"#b70e26":"#141019",g.fillRect(-19,-255,38,120),g.fillStyle="white",g.font="bold 23px serif",g.textAlign="center",g.fillText(String(p),0,-211),g.restore()}});for(const{x:g,d:p,name:_,i:E}of Na){c(g,.1,p,.77,.17,r),c(g,.46,p,.42,.78,s),c(g,.87,p,1.21,.21,r),c(g,.98,p,1.205,.034,s);const L=rt(n,new Ui(1.17,48),new Wt({map:P}),g,t+1.002,-p);L.rotation.x=-Math.PI/2;const I=rt(n,new In(1.19,.07,8,48),Be.clone(),g,t+.99,-p);I.material.color.set(4464679),I.rotation.x=Math.PI/2;for(let z=0;z<15;z++){const W=z*.138-1,k=g+.94*Math.sin(W),Z=p+.94*Math.cos(W),tt=.04+z%5*.027;c(k,1.006+tt/2,Z,.051,tt,[15541059,1651302,16771532,3252834][z%4]),c(k,1.01+tt,Z,.031,.007,16768407)}if(E===0||E===7){c(g,1.08,p,.626,.14,r),c(g,1.16,p,.607,.025,s);const z=rt(n,new Ui(.58,60),new Wt({map:R}),g,t+1.18,-p);z.rotation.x=-Math.PI/2,c(g,1.185,p,.32,.035,r),c(g,1.31,p,.054,.29,s),c(g,1.44,p,.16,.031,s)}else if(E===2){O(g,t+1.45,-p,.42,.88,1.04,o);for(let z=-1;z<=1;z++)mt(g+.217,t+1.46,-p+z*.318,.308,.84,M[z+1]).rotation.y=Math.PI/2}else for(let z=0;z<4;z++)O(g-.315+z*.21,t+1.01,-p,.18,.012,.29,16774115),c(g-.315+z*.21,1.02,p,.039,.008,z%2?1381653:13439540);const N=Te(512,112,z=>{z.fillStyle="#27151a",z.fillRect(0,0,512,112),z.strokeStyle="#ffc968",z.strokeRect(4,4,504,104),z.fillStyle="#ffe09a",z.textAlign="center",z.font="bold 54px serif",z.fillText(_.toUpperCase(),256,76,478)});mt(g,t+1.2,-p+.78,.91,.201,N),xs.push({x:g,d:p+1.56,yaw:0,kind:"dealer"});for(const z of[-1.62,1.62,-.78,.78]){const W=g+1.68*Math.sin(z),k=p-1.68*Math.cos(z);w(W,k,z+Math.PI,.57),z!==.78&&xs.push({x:W,d:k,yaw:z+Math.PI,kind:"player"})}}for(let g=0;g<6;g++){const p=(g+.5)*Math.PI/3;xs.push({...vs(p,3.37),yaw:p,kind:"staff"})}for(let g=0;g<18;g++){const p=g*2.4,_=vs(p,6.3+g%4*.67);Math.abs(_.x-e)>1.5&&Bd(_.x,_.d)&&!Na.some(E=>Math.hypot(E.x-_.x,E.d-_.d)<2.38)&&xs.push({..._,yaw:p+1.1,kind:"guest"})}if(l(),!de){n.traverse(p=>{p.isMesh&&p.layers.enable(2)});const g=new Oi(new oi(2.8,18.7),{textureWidth:512,textureHeight:320,color:10066329,multisample:0});Pr||(g.getRenderTarget().texture.type=dn),g.camera.layers.set(2),g.rotation.x=-Math.PI/2,g.position.set(e,t+.027,-26.78),Object.assign(g.material,{transparent:!0,opacity:.24,depthWrite:!1}),g.material.fragmentShader=g.material.fragmentShader.replace("gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );","gl_FragColor = vec4( blendOverlay( base.rgb, color ), 0.23 );"),n.add(g)}}const Fh=[[1.66,19],[2.18,21.35],[1.52,23.3]];function Wy(n,t){return t<17.15?Dh(n,t):Math.abs(n)>3.48||t>27.46||n<-1.63&&t>18.1&&t<23.7||t>23.82&&Math.abs(n)>2.14||t>24.98&&t<26.97&&Math.abs(Math.abs(n)-1.06)<.86?!1:!Fh.some(([e,i])=>Math.abs(n-e)<1.07&&Math.abs(t-i)<.65)}function qy(n,t){const e=xe,i=1058122,s=13472326,r=10621755,{place:o,finish:a}=Ir(n),l=(f,d,x,M,v,m)=>o(Qe,f,e+d,-x,M,v,M,m);for(const f of[-1,1])O(f*3.94,e+2,-22.29,.15,4.1,11.42,i),O(f*3.84,e+3.47,-22.29,.12,1.08,11.4,1249826),O(f*3.81,e+.11,-22.29,.08,.2,11.4,s);for(let f=0;f<9;f++)O(0,e+3.91,-17.25-f*1.25,7.8,.16,.12,1051927);for(let f=0;f<12;f++)for(let d=0;d<18;d++)O((f-5.5)*.65,e+.006,-16.95-d*.621,.645,.014,.616,(f+d)%2?15129546:11893321);O(-2.99,e+.53,-20.9,.73,1.06,5.16,6499868),O(-2.97,e+1.11,-20.9,.97,.12,5.28,3547698);for(let f=0;f<55;f++)l(-2.6,.54,18.41+f*.092,.046,1.03,s);for(const f of[.12,1.04])O(-2.56,e+f,-20.9,.04,.034,5.13,16750634,!0);for(const f of[19.56,22.24]){const d=rt(n,new In(.9,.036,8,40,Math.PI),Oa,-3.55,e+1.99,-f);d.rotation.y=Math.PI/2;for(let x=0;x<3;x++){const M=1.24+x*.46;O(-3.68,e+M,-f,.34,.04,1.82,s),O(-3.5,e+M,-f,.02,.015,1.8,16756306,!0);for(let v=0;v<10;v++){const m=f+(v-4.5)*.166,y=.95+.11*((v+x)%3),b=[4663308,1593653,9781518,2373465][(v+x)%4];l(-3.65,M+.115*y,m,.094,.2*y,b),l(-3.65,M+.25*y,m,.041,.1*y,b),l(-3.65,M+.303*y,m,.045,.023,s),l(-3.65,M+.104*y,m,.097,.083,v%2?16765590:r)}}}mt(-3.47,e+2,-20.9,.74,.55,an("VELVET","#ffbd62",0)).rotation.y=Math.PI/2;function c(f,d,x){l(f,.76,d,.455,.07,s),l(f,.83,d,.45,.115,r);for(const v of[-1,1])for(const m of[-1,1])l(f+v*.135,.38,d+m*.135,.031,.76,s);const M=rt(n,Oh,Oa,f,e+.28,-d);M.scale.setScalar(3.55),M.rotation.x=Math.PI/2,ai.push({sofa:!1,x:5+d,z:t.z+f,top:e+.89,yaw:x,angle:-.52,range:.93})}for(let f=0;f<6;f++)c(-2.04,18.91+f*.79,Math.PI);for(const[f,d]of Fh){l(f,.035,d,.55,.05,s),l(f,.54,d,.087,1.06,s),l(f,1.065,d,.87,.05,s),l(f,1.1,d,.86,.04,2168364);for(const x of[-1,1])c(f+x*.65,d,x>0?Math.PI:0)}for(let f=0;f<3;f++){const d=24.1+f*.35;O(0,e+.07+f*.14,-(d+27.9)/2,5.15,.14,27.9-d,3478563),O(0,e+.114+f*.14,-d,5.12,.024,.021,16717622,!0)}const h=new Wt({color:16714537});for(let f=0;f<53;f++)l((f-26)*.136,2.16,27.69,.18,3.54,f%2?7343912:4327457);for(const f of[2.36,2.53]){rt(n,new In(f,.027,8,64,Math.PI),h,0,e+1.34,-27.41);for(const d of[-1,1])O(d*f,e+.88,-27.41,.05,.94,.05,16716842,!0)}mt(0,e+2.98,-27.34,2.36,.66,an("VELVET","#ffae69",2));const u=new jt({color:14541809,envMap:ii,reflectivity:.55,shininess:105});for(const f of[-1,1]){const d=f*1.06;rt(n,ue,u,d,e+2.2,-26).scale.set(.052,3.56,.052),l(d,.44,26,.25,.04,s);for(const x of[19,22,25])l(d,3.68,x,.25,.32,1643813),rt(n,ue,new Wt({color:x===25?16748718:16767650}),d,e+3.51,-x).scale.set(.19,.019,.19)}a()}function Xy(n,t){if(n.lower.visible)for(const{n:e,x:i,variant:s,rest:r}of n.troupe){const o=t+s*2.4,a=.96*t+.52*Math.sin(o*1.57)+s*Math.PI,l=e.resident,c=e.limbs[1],h=.5+.5*Math.sin(o*2.2);l.rotation.y=a,l.position.set(i-.4*Math.cos(a),xe+.43,-26+.4*Math.sin(a)),e.idleNPC(o);for(let w=0;w<2;w++){const A=e.limbs[w],P=w?.23+.96*h:.08;A.hip.rotation.x=-P*.67,A.knee.rotation.x=P,A.ankle.rotation.x=-P*.33,A.hip.rotation.z=w?.13:-.1-.23*h}const u=e.limbs[0];u.arm.rotation.z=r[0]-.84-.74*Math.sin(o*1.58),u.arm.rotation.x=-.43*Math.cos(o*1.34),u.elbow.rotation.x=-.4;const{arm:f,elbow:d}=c,x=e.reach.clone(),M=f.parent.worldToLocal(n.lower.localToWorld(new U(i,xe+2.12+.105*h,-26))).sub(f.position),v=d.position.length(),m=x.length(),y=Math.min(M.length(),v+m-.001),b=(y*y+v*v-m*m)/(2*y);M.normalize();const S=new U(0,0,-1);S.addScaledVector(M,-S.dot(M)).normalize().multiplyScalar(Math.sqrt(Math.max(0,v*v-b*b))).addScaledVector(M,b),f.quaternion.setFromUnitVectors(d.position.clone().normalize(),S.clone().normalize()),d.quaternion.setFromUnitVectors(x.normalize(),M.multiplyScalar(y).sub(S).normalize().applyQuaternion(f.quaternion.clone().invert()))}}function jy(n){const s=Te(768,200,u=>{u.fillStyle="#100e21",u.fillRect(0,0,768,200),u.strokeStyle=4479743,u.lineWidth=8,u.strokeRect(6,6,756,188),u.textAlign="center",u.fillStyle="white",u.font="900 81px sans-serif",u.fillText("UNDERGROUND",384,99,698),u.fillStyle=4479743,u.font="bold 45px sans-serif",u.fillText(n.casino?"↓   B1   •   CASINO   ↓":n.velvet?"↓   B1   •   LIVE STAGE   ↓":"↓   B1   •   PARTY   ↓",384,163)});n.casino&&mt(0,2.49,.15,2.19,.51,an("CASINO ↓","#ffcc55",2)),mt(2.48,2.765,-8.73,2.25,.56,s),mt(2.46,2.76,-6.24,2.13,.54,s);for(const u of[-1,1]){const f=2.48+u*1.035;O(f,1.46,-8.82,.125,2.6,.16,2234671),O(f,1.46,-8.725,.041,2.54,.025,4479743,!0);for(let d=0;d<7;d++)O(f,1.28,-8.61+d*.142,.033,2.15,.033,9991249);for(const d of[.26,1.18,2.34])O(f,d,-8.25,.055,.068,1.03,11831897);O(f-u*.06,.2,-7.07,.036,.014,3.4,4479743,!0)}O(2.48,.09,-9.13,2.24,.2,.58,4995920),O(2.48,2.85,-8.99,2.2,.71,.24,2234671);const r=new _e;n.front.add(r);const o=we,a=$i;we=r,$i=new Map;for(let u=0;u<20;u++){const f=.19-(u+1)*.18,d=Fd+(u+.5)*.36;O(2.48,f-.12,-d,2.3,.24,.362,u%2?4405588:3419205),O(2.48,f-.014,-d+.171,2.12,.032,.021,u%4?4479743:16713561,!0);for(const x of[-1,1])O(2.48+x*.977,f+.007,-d,.056,.017,.34,4479743,!0),u%3===0&&O(2.48+x*.96,f+.47,-d,.045,.94,.045,12226634)}for(const u of[-1,1]){O(2.48+u*1.14,-.27,-12.96,.14,6.65,8.02,2234671);const f=rt(r,Ne,Oa,2.48+u*.96,-.71,-13);f.scale.set(.074,.074,8.14),f.rotation.x=-Math.atan(.5);for(let d=0;d<6;d++){const x=9.65+1.24*d;O(2.48+u*1.06,Da(x)+1.6,-x,.04,.69,.045,d%2?16713561:4479743,!0)}}const l=rt(r,Wn,new bh({color:2234671}),2.48,1.2,-13);l.scale.set(2.37,.17,8.81),l.rotation.x=-Math.atan(.5);const c=xe;n.casino||O(0,c-.115,-22.25,8,.23,11.32,2235186),O(-1.32,c+1.98,-16.7,5.36,4,.2,2234671),n.casino||O(0,c+4.11,-22.27,8,.19,11.5,1577763),n.casino||O(0,c+2,-27.98,8.05,4.12,.2,2234671),O(2.48,c+3.54,-16.92,2.31,1.04,.16,2234671);const h=Te(512,128,u=>{u.fillStyle="#101626",u.fillRect(0,0,512,128),u.textAlign="center",u.fillStyle=4479743,u.font="bold 68px sans-serif",u.fillText("↑  STREET",256,89)});if(mt(2.48,c+3.48,-17.02,1.94,.62,h).rotation.y=Math.PI,n.casino)Gy(r);else if(n.velvet)qy(r,n);else{const u=mt(0,c+.006,-22.23,7.78,11.2,Li,-Math.PI/2);u.material=new jt({map:Li,shininess:35,specular:7427191}),u.material.color.set(4792376);for(const x of[-1,1]){O(3.94*x,c+2,-22.29,.15,4.1,11.42,2234671);for(let M=0;M<13;M++){const v=17.34+M*.831;O(x*3.82,c+2,-v,.12,3.99,.21,4534603),M%3===0&&O(x*3.73,c+3.54,-v,.13,.048,.14,13505117,!0)}O(x*3.69,c+.09,-22.25,.056,.038,11.24,16713561,!0);for(let M=0;M<3;M++)O(x*2.97,c+.46+M*.91,-25.07,1.06,.9,.94,1183515),mt(x*2.97,c+.46+M*.91,-24.588,.87,.87,Eo);bs(x*2,c+.028,-23.51,4,5,x>0?16713561:4479743,!0)}for(let x=0;x<3;x++){const M=24.1+x*.35;O(0,c+.07+x*.14,-(M+27.9)/2,5.08,.14,27.9-M,4335417),O(0,c+.11+x*.14,-M,5.05,.028,.016,x===1?16713561:4479743,!0)}mt(0,c+2.43,-27.84,4.77,1.61,an("WOOD BALL   B1",4479743,0));for(let x=0;x<17;x++){const M=.33+Math.abs(Math.sin(x*1.34))*1.53;O((x-8)*.415,c+.45+M/2,-27.87,.2,M,.037,x%3?16713561:4479743,!0)}O(0,c+.925,-25.54,2.68,1.01,.69,1445666),O(0,c+1.442,-25.54,2.78,.074,.77,2364973);for(const x of[.5,1.38])O(0,c+x,-25.18,2.69,.029,.022,16713561,!0);const f=Te(512,288,x=>{x.fillStyle="#091124",x.fillRect(0,0,512,288);for(let M=0;M<160;M++)for(let v=0;v<2;v++){x.fillStyle=v?"#ff4080":"#36ebff";const m=4+32*Math.abs(Math.sin(M*.93+v)*Math.cos(M*.21));x.fillRect(14+M*3,54+v*86-m,2,m*2)}for(let M=0;M<7;M++)x.fillStyle=M===3?"#368bba":"#607290",x.fillRect(14,191+M*13,280+100*Math.cos(M*3),6);x.fillStyle="#fff",x.font="bold 32px monospace",x.fillText("128",417,260)});for(const x of[-1,1]){const M=.94*x;O(x*1.44,c+1.4,-25.58,.19,.16,.91,2363162),O(x*1.44,c+1.49,-25.58,.035,.02,.91,16711718,!0),O(x*.675,c+1.53,-25.145,1.35,.025,.031,16713013,!0);for(let y=0;y<6;y++)for(let b=0;b<4;b++)O(x*(.27+.05*b),c+1.51,-25.82+.061*y,.038,.02,.043,[16713561,4479743,16749335,1572780][b],!0);O(M,c+1.512,-25.59,.86,.064,.55,526610),rt(r,ue,Qe,M,c+1.558,-25.59).scale.set(.325,.036,.325);const m=rt(r,Oh,new Wt({color:x<0?4479743:16713561}),M,c+1.575,-25.59);m.rotation.x=Math.PI/2,m.scale.setScalar(2.47);for(let y=0;y<4;y++)for(let b=0;b<3;b++)O(M+x*(.202+y*.047),c+1.554,-25.78+b*.057,.036,.013,.044,[4479743,16713561,16759368][b],!0);O(M,c+1.63,-25.28,.052,.3,.045,1119004),O(M,c+1.833,-25.29,.56,.33,.035,1316390),mt(M,c+1.833,-25.312,.536,.303,f).rotation.y=Math.PI;for(let y=0;y<5;y++){const b=x*(.03+y*.043);O(b,c+1.49,-25.6,.014,.016,.34,6710392),O(b,c+1.512,-25.64+.09*Math.cos(y*4),.031,.022,.061,15855342);for(let S=0;S<4;S++)O(b,c+1.5,-25.34-S*.034,.024,.014,.02,S<3?4479743:16713561,!0)}}for(const x of[-1,1])mt(3.42*x,c+3.14,-20.78,1.2,.81,an("DJ",16713561,2)).rotation.y=-x*2.39;O(-.74,c+2.62,-17.02,4.1,.13,.51,2166810),O(-.74,c+2.68,-17.29,4.1,.025,.025,10229313,!0);for(let x=0;x<13;x++)O(-2.72+x*.33,c+3,-17.22,.035,.65,.035,2234671);O(-.74,c+3.32,-17.22,4.1,.045,.05,2234671),O(-3.22,c+.55,-20.88,.86,1.1,4.5,5714246),O(-3.22,c+1.14,-20.88,1,.08,4.64,12817e3),O(-2.773,c+1.02,-20.88,.045,.045,4.5,4479743,!0);for(let x=0;x<3;x++)O(-3.68,c+1.53+x*.52,-20.88,.27,.042,4.51,7872838,!0);n.beams=[];const d=Te(64,128,x=>{const M=x.createLinearGradient(0,0,0,128);M.addColorStop(0,"#fff"),M.addColorStop(.73,"#ddd"),M.addColorStop(1,"#000"),x.fillStyle=M,x.fillRect(0,0,64,128)});for(let x=0;x<12;x++){const M=x<8?4743167:16715855,v=new _e;v.position.set(x<8?(x-3.5)*.91:(x-9.5)*2.12,c+3.97,x<8?-21.28:-19.53),r.add(v),n.beams.push(v);for(const m of[.035,.078,.166])rt(v,new fn(m,m*1.55,3.48,12,1,!0),new Wt({color:M,map:d,transparent:!0,opacity:m<.04?.54:m<.1?.2:.064,blending:jn,depthWrite:!1}),0,-1.74,0)}}oo(r),we=o,$i=a,n.lower=r}function Ky(n,t){const e=n.front;n.lounge=!0;const i=n.volt,s=i?4:3,r=10.36;i&&(n.roundStage={d:r,r:1.63}),n.lower=new _e,e.add(n.lower);const{place:o,finish:a}=Ir(e),l=15117669,c=1249563,h=8983601,u=(g,p,_,E,L,I)=>o(Qe,g,p,-_,2*E,L,2*E,I),f=new jt({color:l,envMap:ii,reflectivity:.3,shininess:85}),d=new Wt({color:16764536}),x=(g,p=1,_=1)=>on("./assets/"+(i&&g!=="shelf"&&g!=="wall"?"volt":"xs")+"/"+g+".webp",p,_),M=x("stone",3,5),v=i?x("glass",6,1):x("wall",3,1),m=x("shelf",2,1),y=new jt({map:M,specular:9997738,shininess:64});O(0,.219,-7.98,8,.44,14.14,c),O(0,5.19,-9.5,8,.22,11.1,c),O(0,2.6,-15,8,5.2,.16,c);for(const g of[-1,1]){O(g*2.78,1.7,-.1,2.01,2.96,.27,c),O(g*1.774,1.7,-.1,.04,2.96,.31,l,!0),O(g*3.945,2.54,-7.49,.11,5.1,15,c);const p=mt(g*3.88,2.66,-8,13.94,4.41,v);p.rotation.y=-g*Math.PI/2,i&&p.material.color.multiplyScalar(.19);for(let _=0;_<6;_++){const E=1.6+_*2.39;O(g*3.82,2.47,-E,.1,4,.14,c),O(g*3.754,2.43,-E,.03,3.91,.033,l,!0)}}const b=mt(0,.445,-7.9,7.81,13.98,M,-Math.PI/2);b.material=y,b.receiveShadow=!0,mt(-3.744,1.99,-4.76,6.82,2.52,m).rotation.y=Math.PI/2;for(let g=0;g<3;g++){const p=1.33+g*.62;O(-3.62,p,-4.76,.28,.039,6.83,c),O(-3.46,p-.025,-4.76,.022,.022,6.8,l,!0);for(let _=0;_<36;_++){const E=1.52+_*.184,L=.19+.034*((g+_)%4),I=[9852195,1324586,6759704,4620145][(_+2*g)%4];u(-3.602,p+.018+L/2,E,.056,L,I),u(-3.602,p+.071+L,E,.025,.112,I),u(-3.602,p+.128+L,E,.028,.022,l),u(-3.602,p+.136,E,.057,.086,_%3?15059869:3677992)}}O(-2.27,.958,-4.75,.57,1.016,6.65,c);const S=mt(-1.974,.968,-4.75,6.65,.92,i?x("glass",6,1):on("./assets/nova/amber.webp",4,1));S.rotation.y=Math.PI/2,rt(e,Ne,y,-2.25,1.49,-4.75).scale.set(.815,.102,6.8);for(const g of[.54,1.422])O(-1.96,g,-4.75,.035,.027,6.72,l,!0);t(-2.93,4.69,2.14,7.06),jc(n,-2.16,1.541,4.35);for(let g=0;g<6;g++){const p=2.02+1.04*g;u(-1.54,.486,p,.25,.064,l),u(-1.54,.84,p,.047,.72,l),u(-1.54,1.164,p,.277,.084,l),u(-1.54,1.232,p,.28,.11,c),o(Be,-1.275,1.399,-p,.091,.42,.49,3351850),t(-1.54,p,.44,.49),g%2===0&&ai.push({lounge:!0,sofa:!0,x:-5-p,z:n.z+1.54,top:1.29,yaw:0,range:1.21})}O(2.67,.531,-5,2.43,.17,7.21,4862003),O(1.45,.566,-5,.022,.038,7.22,l,!0);const w=i?new vn({map:x("velvet"),roughness:.86}):Be;for(const g of[2.62,5,7.38]){if(i&&g<7){const p=new jt({color:9721924,transparent:!0,opacity:.52,shininess:97});rt(e,Ne,p,2.97,2,-g-1.12).scale.set(1.52,1.84,.055);for(const _ of[2.21,3.73])O(_,2,-g-1.12,.036,1.84,.06,l);O(2.97,2.92,-g-1.12,1.54,.04,.06,l);for(let _=0;_<20;_++)u(2.25+.075*_,2,g+1.12,.007,1.78,10779481)}o(Be,3.09,.885,-g,1.13,.53,2.16,h);for(let p=-4;p<=4;p++){const _=p*.325;o(w,2.69+.91*Math.cos(_),1.32,-g+.98*Math.sin(_),.235,1.07,.353,i?16772846:p%2?h:7607341)}for(const p of[-.39,.39])o(w,3.04,1.135,-g+p,.887,.124,.775,i?16777215:10360884);t(3.18,g,1.29,2.15),u(2.084,.66,g,.356,.072,l),u(2.084,1.032,g,.067,.74,l),u(2.084,1.41,g,.473,.069,l),u(2.084,1.454,g,.468,.03,4204857),t(2.084,g,.87,.87),ai.push({lounge:!0,sofa:!0,x:-5-g+.375,z:n.z-3.016,top:1.2,yaw:0,range:2.12}),!(i&&g>7)&&(u(1.58,1.08,g+.97,.029,.98,l),u(2.51,1.08,g+.97,.029,.98,l),O(2.045,1.56,-g-.97,.966,.034,.034,l))}jc(n,2.23,1.469,5),O(0,.834,-13.571,7.66,.776,2.713,c),O(0,1.191,-12.202,7.68,.035,.031,l,!0),t(0,13.55,7.9,2.76),mt(0,3.196,-14.847,6.58,3.59,x("led")).material.color.multiplyScalar(1.36),O(0,1.751,-13.255,3.19,1.045,.72,c),O(0,2.29,-13.255,3.22,.066,.804,4341076),O(0,2.27,-12.844,3.23,.02,.019,i?16717874:4968447,!0);for(const g of[-1,1]){i||u(g*2.22,1.36,12.61,.694,.278,l),i||u(g*2.22,1.513,12.61,.677,.046,c);for(let p=0;p<4;p++)O(g*3.335,1.601+p*.794,-13.44,.94,.775,1,526352),mt(g*3.335,1.601+p*.794,-12.93,.704,.704,Eo);O(g*.995,2.51,-13.065,.54,.34,.038,3420995),O(g*.995,2.52,-13.04,.072,.056,.005,12447487,!0),u(g*.55,2.337,13.295,.195,.04,1382176);for(let p=0;p<6;p++)for(let _=0;_<4;_++)O(g*(.03+.043*p),2.36,-13.115-_*.068,.027,.034,.039,[l,1436671,12470509,15144e3][_],!0)}if(i){let g=function(E,L){const I=rt(e,new In(E,.018,8,96),_,0,L,-r);I.rotation.x=Math.PI/2};const p=new jt({color:14475759,specular:16777215,shininess:105,envMap:ii,reflectivity:.57}),_=new Wt({color:16715810});_.color.multiplyScalar(2);for(const[E,L]of[[n.roundStage.r,.545],[1.49,.745]])rt(e,new fn(E,E,.2,96),y,0,L,-r).receiveShadow=!0,g(E,L+.071),g(E,L-.073);for(const E of[-1,1])rt(e,ue,p,E*.96,2.65,-r).scale.set(.046,3.61,.046),u(E*.96,.862,r,.1,.033,12500670);for(let E=0;E<5;E++){const L=1.12+.53*E,I=4.45+.075*E;rt(e,new fn(L,L,.36,96,1,!0),new jt({color:6685717,side:ke,shininess:47}),0,I+.18,-r),g(L,I)}for(const E of[3.1,4.8,6.5])O(0,E<4?3.14:4.94,-E,6.6,.028,.038,16715814,!0)}else{for(let p=0;p<4;p++){const _=new _e;e.add(_),_.position.set(0,4.88-.105*p,-8.05),_.rotation.y=.18*(p-1.5);const E=5.55-.84*p,L=6.7-.95*p;for(const I of[-1,1])for(const N of[0,1]){const z=N?I*E/2:0,W=N?0:I*L/2;rt(_,Wn,f,z,0,W).scale.set(N?.106:E,.141,N?L:.106),rt(_,Wn,d,z,-.074,W).scale.set(N?.052:E,.018,N?L:.052)}}const g=Te(512,256,p=>{for(let _=0;_<64;_++)for(let E=0;E<32;E++)p.fillStyle=["#544775","#fff2c3","#8297d7","#392e51","#dddafa","#655875","#fdd37f"][Math.floor(Math.random()*7)],p.fillRect(_*8,E*8,7,7)});n.ball=rt(e,new Fi(.438,48,32),new jt({map:g,envMap:ii,reflectivity:.3,shininess:64,emissiveMap:g,emissive:8681355}),0,3.966,-7.95),u(0,4.73,7.95,.02,.68,c)}n.beams=[];const P=Te(16,128,g=>{const p=g.createLinearGradient(0,0,0,128);p.addColorStop(0,"white"),p.addColorStop(1,"black"),g.fillStyle=p,g.fillRect(0,0,16,128)});for(let g=0;g<8;g++){const p=g%2?1:-1,_=5.25+Math.floor(g/2)*2.36,E=i?g%3?16714779:14805759:g%4===0||g%4===3?122879:11416319,L=new _e;e.add(L),L.position.set(p*2.79,4.67,-_),rt(L,ue,f,0,0,0).scale.set(.253,.29,.253),rt(L,ue,new Wt({color:E}),0,-.158,0).scale.set(.211,.026,.211);for(const I of[.18,.37])rt(L,new fn(.049,I,5.9,12,1,!0),new Wt({map:P,color:E,transparent:!0,blending:jn,opacity:I<.2?.245:.082,depthWrite:!1}),0,-3.1,0);n.beams.push(L)}a(),e.traverse(g=>{g.isMesh&&g.layers.enable(s)});const R=new Oi(new oi(7.73,13.7),{textureWidth:de?256:512,textureHeight:de?144:288,multisample:0});R.camera.layers.set(s),Pr||(R.getRenderTarget().texture.type=dn),R.rotation.x=-Math.PI/2,R.position.set(0,.449,-7.85),R.material.transparent=!0,R.material.depthWrite=!1,R.material.fragmentShader=R.material.fragmentShader.replace("color ), 1.0 );","color ), 0.24 );"),R.visible=!1,e.add(R),n.mirror=R}function Yy(n,t){const e=n.front;n.yard=!0,n.lower=new _e,e.add(n.lower);const{place:i,finish:s}=Ir(e),r=16760680,o=4849611,a=(I,N=1,z=1)=>on("./assets/palm/"+I+".webp",N,z),l=a("green",5,1),c=a("rock"),h=a("tile",1,3),u=new jt({map:a("deck",3,7),shininess:35,specular:10057562}),f=new jt({map:c,shininess:50}),d=new Wt({map:on("./assets/nova/amber.webp",5,1)});function x(I,N,z,W,k,Z){const tt=mt(I,k,-N,z,W,null,-Math.PI/2);tt.material=Z,tt.receiveShadow=!0}const M=(I,N,z,W,k,Z)=>i(Qe,I,N,-z,W*2,k,W*2,Z),v=an("POOL PARTY","#59ffce",0);mt(0,2.58,.19,2.15,.53,v),mt(2.53,2.72,-7,1.91,.52,v),mt(2.5,2.72,-9.24,1.94,.56,an("EXIT","#59ffce",0)).rotation.y=Math.PI;for(const I of[1.42,3.54])O(I,1.66,-9,.065,2.49,.1,o,!0);O(2.48,2.9,-9,2.18,.063,.1,o,!0),O(0,5.68,-9.05,8,4.8,.24,3615034);for(const I of[-1,1])O(3.97*I,2.13,-18.55,.09,5.8,19.1,1586475),mt(I*3.91,2.53,-18.54,18.95,4.46,l).rotation.y=-I*Math.PI/2,O(3.85*I,.49,-18.6,.04,.04,18.7,r,!0);O(0,2.46,-28,8,5.5,.25,599067),mt(0,2.84,-27.85,7.8,4.88,a("green",2)).material.color.set(4547412),x(0,11,7.92,4,.44,u),x(0,24,7.92,8,.44,u),x(-3,16.5,2,7,.44,u),x(2.2,16.5,3.6,7,.44,u),x(-.8,16.5,2.4,7,-.73,new Wt({map:h}));for(const I of[-2,.4])O(I,-.16,-16.5,.045,1.19,7,1605240),O(I,.44,-16.5,.105,.032,7,15129797);O(-.8,-.16,-20,2.4,1.19,.05,1605240);for(let I=0;I<6;I++){const N=.44-.167*(I+1);O(-.8,N-.1,-13.15-.3*I,2.39,.2,.3,5424571),O(-.8,N,-13.02-.3*I,2.39,.018,.02,13303787,!0)}for(const I of[-1.83,.23]){const N=new Rr([[.44,12.64],[1.06,12.8],[.87,13.5],[.35,14.42],[-.54,14.64]].map(([z,W])=>new U(I,z,-W)));rt(e,new Os(N,28,.031,8),Qe,0,0,0)}const m={value:0};n.waterClock=m;const y=new ri({uniforms:{tick:m},transparent:!0,depthWrite:!1,side:ke,vertexShader:`varying vec2 st; uniform float tick;
   void main(){st=uv;vec3 p=position;p.z+=.013*sin(uv.x*24.+tick*2.)*cos(uv.y*54.-tick);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`varying vec2 st; uniform float tick;
   void main(){vec2 p=st*vec2(18.,54.);float t=tick*.78;
    float a=sin(p.x+t+cos(p.y*1.31+t))+cos(p.y-t+sin(p.x*1.5-t));
    float f=pow(max(0.,1.-abs(a)*.83),6.);
    float b=pow(max(0.,sin(p.y*2.7+a*3.+t)),12.);
    gl_FragColor=vec4(vec3(.005,.51,.46)+vec3(.52,.47,.38)*(f+.55*b),.45+.26*f);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`}),b=rt(e,new oi(2.4,7,32,64),y,-.8,.386,-16.5);b.rotation.x=-Math.PI/2,b.renderOrder=2;const S=new Oi(new oi(2.39,6.99),{textureWidth:de?256:512,textureHeight:de?192:384,multisample:0});S.camera.layers.set(5),Pr||(S.getRenderTarget().texture.type=dn),S.rotation.x=-Math.PI/2,S.position.set(-.8,.361,-16.5),S.material.transparent=!0,S.material.depthWrite=!1,S.material.fragmentShader=S.material.fragmentShader.replace("color ), 1.0 );","color ), 0.52 );"),S.visible=!1,n.waterMirror=S,e.add(S);const w=new yh(.58,1);for(let I=0;I<4;I++)for(let N=0;N<4;N++){const z=rt(e,w,f,-2.95,.63+I*.56,-12.66-N*.67);z.scale.set(1.46,.83,.99),z.rotation.y=I*7+N}const A=new Wt({color:13303540,transparent:!0,opacity:.51,depthWrite:!1});n.falls=new Is(ue,A,128),e.add(n.falls),t(-2.95,13.6,1.79,2.91);const P=[],R=[];for(let I=0;I<16;I++){const N=I*2.4,z=1.24+.59*Math.sin(I*4),W=.45+.35*Math.cos(I*3);for(let k=0;k<=16;k++){const Z=k/16,tt=.21*Math.sin(Z*Math.PI)*(k%2?.69:1),ht=Z*z;for(const At of[-1,0,1]){const Ut=P.length/3;P.push(Math.cos(N)*ht+Math.sin(N)*At*tt,W*Math.sin(Z*2.8)-Z*Z*.62-Math.abs(At*tt)*.69,Math.sin(N)*ht-Math.cos(N)*At*tt),k&&At!==-1&&R.push(Ut-4,Ut-3,Ut,Ut,Ut-1,Ut-4)}}}const g=new Re;g.setAttribute("position",new ie(P,3)),g.setIndex(R),g.computeVertexNormals();const p=new jt({color:4358965,side:ke,specular:7968317});for(const[I,N]of[[-3.3,11.4],[3.27,11],[-3.52,15.24],[3.52,20.83],[-3.45,21.3],[3.46,26.8],[-3.46,26.8]]){const z=3.7+.52*Math.sin(N*2);for(let W=0;W<23;W++)M(I,.48+W*z/23,N,.16-W*.002,z/22,W%2?7950377:10052931);rt(e,g,p,I,z+.45,-N).rotation.y=N,M(I,.71,N,.39,.54,9529409),t(I,N,.66,.66)}for(const I of[16.85,19.37]){M(-2.78,1.05,I-.93,.205,.168,8740932),i(Be,-3.24,.71,-I,1.08,.55,2.2,16639165),i(Be,-3.69,1.17,-I,.22,.82,2.27,16639165);for(const z of[-1,1])M(-2.61,1.91,I+z*1.13,.046,2.91,9131827),i(Be,-3.32,1.15,-I+z*.89,.58,.41,.26,2407590);O(-3.2,3.38,-I,1.54,.12,2.42,9724215),O(-3.2,3.31,-I,1.46,.026,2.3,r,!0),t(-3.27,I,1.08,2.23),ai.push({yard:!0,sofa:!0,x:5+I-.41,z:n.z-3.12,top:.99,yaw:0,range:1.25})}const _=mt(3.82,1.99,-16.36,7.02,2.81,on("./assets/xs/shelf.webp",2,1));_.rotation.y=-Math.PI/2,O(2.56,.96,-16.36,.67,1.04,7.04,8405799);const E=mt(2.21,.96,-16.36,7,.96,null);E.material=d,E.rotation.y=-Math.PI/2,O(2.56,1.49,-16.36,.91,.104,7.15,1198915),O(2.1,1.43,-16.36,.018,.023,7.15,r,!0),t(3.05,16.36,1.88,7.2);for(let I=0;I<6;I++){const N=13.48+I*1.14;M(1.79,.84,N,.057,.78,12288574),M(1.79,1.23,N,.27,.14,16107133),t(1.79,N,.45,.45),ai.push({yard:!0,sofa:!0,x:5+N,z:n.z+1.79,top:1.3,yaw:0,range:1.03}),M(2.45,3.84,N,.014,1.68,3745048),rt(e,new Fi(.23,16,12),new Wt({color:r,wireframe:!0}),2.45,3,-N).scale.y=1.39,O(2.45,3,-N,.175,.29,.175,16772015,!0)}O(2.45,4.68,-16.36,.18,.18,7.36,7424303),O(0,.54,-24.96,7.77,.2,5.96,6371618),x(0,24.96,7.75,5.95,.648,u),O(0,.623,-21.975,7.72,.032,.037,r,!0),O(0,1.19,-26.35,3.76,1.08,.73,1060132),O(0,1.75,-26.35,3.87,.065,.79,r,!0);for(const I of[-1,1]){M(I*.58,1.81,26.32,.23,.06,1447720),O(I*2.48,1.55,-26.24,.9,1.8,.9,1447194);for(const N of[1.1,1.98])mt(I*2.48,N,-25.77,.74,.74,Eo)}const L=Te(1024,384,I=>{I.fillStyle="#062619",I.fillRect(0,0,1024,384),I.fillStyle="#fff1c6",I.shadowBlur=17,I.shadowColor="#ffac41",I.font="bold 197px sans-serif",I.textAlign="center",I.fillText("PALM",512,325),I.strokeStyle="#59ffbc",I.shadowColor="#20ff99",I.lineWidth=6;for(let N=0;N<8;N++)I.beginPath(),I.moveTo(354+N*33,142-N*10),I.lineTo(437+N*25,75-N*6),I.lineTo(650,44),I.stroke()});mt(0,3.57,-27.79,5.13,1.94,L),n.rays=[];for(const I of[22.2,25.8]){O(0,5.18,-I,8,.15,.18,2103335);for(const N of[-3,-1,1,3]){const z=new _e;e.add(z),z.position.set(N,5.07,-I),rt(z,new fn(.033,.24,4.5,12,1,!0),new Wt({color:Math.abs(N)>2?650201:10700543,transparent:!0,opacity:.18,blending:jn,depthWrite:!1}),0,-2.25,0),n.rays.push(z)}}s(),e.traverse(I=>{I.isMesh&&I!==S&&I.layers.enable(5)})}function Jy(n,t){n.waterClock.value=t,n.rays.forEach((e,i)=>{e.rotation.z=.53*Math.sin(t*1.4+i),e.rotation.x=.27*Math.cos(t+i)});for(let e=0;e<128;e++){const i=(t*.89+e*.618)%1;ye.position.set(-2.39+.83*i,2.36-1.92*i*i,-13.59+.71*Math.cos(e*17)),ye.rotation.z=Math.atan2(.83,3.84*i),ye.scale.set(.015+e%4*.009,.24+i*.56,.028),ye.updateMatrix(),n.falls.setMatrixAt(e,ye.matrix)}ye.rotation.z=0,n.falls.instanceMatrix.needsUpdate=!0}const ss=10.69;function Fa(n,t){return n<-33&&n>-42&&t>-11.65&&t<-8.32}function kd(n,t){const e=-n-5;return e<25.7?.19+10.5*Dt.clamp((e-9.5)/16.2,0,1):Fa(n,t)?ss-1.17*Math.min(1,(e-28)/1.89):ss+.42*Dt.smoothstep(e,37,37.86)}function Zy(n,t){const e=ss,i=n.front,s=16759397,r=16773845,o=1581116;n.skyBar=!0,n.lower=new _e,i.add(n.lower);const{place:a,finish:l}=Ir(i),c=(p,_=1,E=1)=>on("./assets/moon/"+p+".webp",_,E),h=new Wt({map:c("onyx",4,1)}),u=new jt({map:c("teak",3,4),specular:8937804,shininess:29}),f=new jt({color:8893666,transparent:!0,opacity:.13,depthWrite:!1,shininess:105}),d=(p,_,E,L,I,N)=>a(Qe,p,_,-E,2*L,I,2*L,N),x=(p,_,E,L,I,N)=>{const z=mt(p,_,-E,L,I,null,-Math.PI/2);z.material=N,z.receiveShadow=!0},M=an("ROOFTOP ↑","#ffd399",0);mt(0,2.67,.21,2.48,.58,M),mt(2.48,2.59,-6.36,2.12,.59,M),mt(2.48,2.6,-8.85,2.12,.59,M),O(0,7.16,-9.14,8,7.7,.27,o),O(-1.27,e/2,-17.41,5.45,e,16.62,o),O(3.8,e/2,-17.41,.42,e,16.62,o),O(2.48,.09,-9.25,2.24,.19,.56,o);for(let p=0;p<60;p++){const _=.19+.175*(p+1),E=9.635+p*.27;if(O(2.48,_/2,-E,2.24,_,.274,6374709),O(2.48,_-.036,-E+.139,2.12,.018,.012,p%3?12093015:s,!0),p%4===0)for(const L of[1.51,3.45])d(L,_+.42,E,.021,.9,s)}for(const p of[1.51,3.45]){const _=rt(i,ue,Qe,p,6.4,-17.6);_.scale.set(.062,Math.hypot(16.2,10.5),.062),_.rotation.x=-Math.atan2(16.2,10.5)}mt(.35,e+1.1,-25.84,1.83,.52,an("EXIT ↓","#ffdd9c",0)).rotation.y=Math.PI;for(const p of[-.51,1.21])d(p,e+.62,25.84,.018,1.24,s);O(0,(e-1.3)/2,-34.85,8,e-1.3,18.3,o);for(const[p,_,E,L]of[[0,26.85,8,2.3],[1.825,32.5,4.35,9],[-3.84,32.5,.32,9],[0,40.5,8,7]])O(p,e-.658,-_,E,1.3,L,1585226),x(p,e,_,E,L,u);for(let p=0;p<3;p++){const _=37.145+p*.29,E=.14*(p+1);O(0,e+E/2,-_,8,E,.29,7753011),O(0,e+E-.04,-_+.147,7.93,.021,.013,s,!0)}O(0,e+.202,-40.935,8,.414,6.13,o),x(0,e+.42,40.935,8,6.13,u);for(const p of[-1,1]){rt(i,Wn,f,p*3.91,e+.58,-31.84).scale.set(.026,1.16,12.2),rt(i,Wn,f,p*3.91,e+1,-40.94).scale.set(.026,1.16,6.12);for(let _=0;_<=12;_++){const E=25.8+_*1.5;d(3.91*p,e+.58+(E>37.7?.42:0),E,.018,1.16,12498860)}O(3.91*p,e+1.16,-31.84,.024,.025,12.2,13160922),O(3.91*p,e+1.58,-40.94,.024,.025,6.12,13160922)}rt(i,Wn,f,-1.28,e+.58,-25.82).scale.set(5.4,1.16,.022),rt(i,Wn,f,0,e+1,-43.91).scale.set(8,1.16,.022);const v=new fn(57,57,59,120,1,!0);v.scale(-1,1,1);const m=c("bay",2,1);n.bay=rt(i,v,new Wt({map:m,side:ke,fog:!1,depthWrite:!1}),0,e+5.9,-34),n.bay.renderOrder=-100,n.bay.rotation.y=-.89,n.bay.visible=!1;const y=rt(i,new Ui(59,96),new Wt({color:270411}),0,-12,-34);y.rotation.x=-Math.PI/2,y.visible=!1,n.horizon=y;const b=c("water",1,3);x(-2.015,e-1.17,32.5,3.33,9,new Wt({map:b}));for(let p=0;p<7;p++){const _=e-.167*(p+1);O(-2.015,_-.09,-28.135-p*.27,3.33,.18,.27,1400970),O(-2.015,_,-28.014-p*.27,3.3,.017,.024,9101055,!0)}const S=new Oi(new oi(3.33,9),{textureWidth:de?320:640,textureHeight:de?192:384,multisample:0});S.camera.layers.set(6),Pr||(S.getRenderTarget().texture.type=dn),S.rotation.x=-Math.PI/2,S.position.set(-2.015,e-.045,-32.5),S.visible=!1,n.seaMirror=S,i.add(S),S.material.transparent=!0,S.material.depthWrite=!1;const w={value:0};n.tide=w,S.material.uniforms.tide=w,S.material.fragmentShader=`uniform float tide;
`+S.material.fragmentShader.replace("texture2DProj( tDiffuse, vUv )","texture2DProj( tDiffuse, vUv + vec4(.005*sin(vUv.y/vUv.w*156.+tide),.003*cos(vUv.x/vUv.w*124.+tide*1.3),0.,0.)*vUv.w )").replace("color ), 1.0 );","color ), 0.55 );");const A=mt(-2.015,e-.032,-32.5,3.33,9,c("water",1.4,3.4),-Math.PI/2);A.material.transparent=!0,A.material.opacity=.43,A.material.depthWrite=!1,A.renderOrder=3,n.wave=A.material.map;for(const p of[-3.47,-.56]){const _=new Rr([[0,27.7],[.72,27.92],[.41,28.68],[-.55,29.6]].map(([E,L])=>new U(p,e+E,-L)));rt(i,new Os(_,24,.026,8),Qe,0,0,0)}const P=new jt({color:r,shininess:90,specular:14544639}),R=mt(2.17,e+.53,-30.6,4.66,1.02,null);R.material=h,R.rotation.y=-Math.PI/2,rt(i,Wn,P,2.58,e+1.06,-30.6).scale.set(.94,.09,4.66);for(const p of[28.27,32.93])rt(i,ue,h,2.58,e+.52,-p).scale.set(.82,1.04,.82),rt(i,ue,P,2.58,e+1.06,-p).scale.set(.94,.09,.94);O(2.13,e+.064,-30.6,.026,.052,4.69,s,!0),mt(3.84,e+1.63,-30.6,5.7,2.94,on("./assets/xs/shelf.webp",2,1)).rotation.y=-Math.PI/2;for(let p=0;p<4;p++)O(3.68,e+.82+p*.66,-30.6,.29,.04,5.7,s,!0);t(3.06,30.6,1.85,5.54);for(let p=0;p<4;p++){const _=28.79+p*1.19;d(1.68,e+.05,_,.24,.07,s),d(1.68,e+.41,_,.05,.79,s),d(1.68,e+.81,_,.28,.15,r),t(1.68,_,.46,.46),ai.push({roof:!0,sofa:!0,x:-5-_,z:n.z-1.68,top:e+.89,yaw:Math.PI,range:1.21})}for(const p of[34.62,36.65]){for(const _ of[1.66,3.75])for(const E of[-1,1])d(_,e+1.34,p+.95*E,.023,2.68,s),a(Be,_,e+1.36,-p-.83*E,.13,2.57,.23,r);a(Be,2.69,e+2.69,-p,2.23,.084,2.01,r),a(Be,3.08,e+.26,-p,1.19,.52,1.88,r),a(Be,3.64,e+.7,-p,.22,.86,1.86,r),a(Be,3.34,e+.72,-p+.7,.24,.39,.38,o),d(2.04,e+.29,p,.061,.58,s),d(2.04,e+.61,p,.365,.07,s),d(2.12,e+.73,p,.064,.17,r),t(3.09,p,1.32,1.94),t(2.04,p,.68,.7),ai.push({roof:!0,sofa:!0,x:-5-p+.36,z:n.z-3.02,top:e+.52,yaw:0,range:1.95})}rt(i,new Ui(2.36,96),new Wt({map:c("lunar")}),0,e+3.36,-43.76).material.color.multiplyScalar(1.12),O(0,e+1.01,-42.42,3.32,1.17,.84,o),O(0,e+.48,-41.98,3.35,.05,.034,s,!0),mt(0,e+1.04,-41.98,2.27,.84,an("MOON","#ffcb89",0));for(const p of[-1,1]){d(p*.66,e+1.63,42.4,.24,.065,1119013),O(p*2.76,e+1.3,-42.5,1.02,1.76,.8,o);for(const _ of[.89,1.69])mt(p*2.76,e+_,-42.08,.73,.73,Eo)}n.spots=[];for(const p of[-3.45,-2,2,3.45]){const _=new _e;i.add(_),_.position.set(p,e+2.87,-42.64),d(p,e+1.64,42.64,.033,2.45,o),rt(_,ue,Qe,0,0,0).scale.set(.22,.27,.22),rt(_,new fn(.036,.189,4.5,12,1,!0),new Wt({color:Math.abs(p)>3?5742079:11224575,transparent:!0,opacity:.15,blending:jn,depthWrite:!1}),0,-2.36,0),n.spots.push(_)}l(),i.traverse(p=>{p.isMesh&&p!==S&&p!==A&&p.layers.enable(6)})}function Qy(n,t,e,i,s,r){const o=t%3===0||t===2,a=!o&&t%2===0,l=o?.44:.19,c=[],{place:h,finish:u}=Ir(we),f=o?12669799:a?3639171:12415046,d=n===7,x=n===5,M=n===3||x||d,v=M||n===19||n===1||n===4,m={rearPassage:v,casino:d,underground:M,velvet:x,front:we,instances:new _e,side:s,z:r,name:ga[t],club:o,pool:a,color:e,obstacles:c};Jt.push(m),Se.add(m.instances);function y(w,A,P,R){c.push([w-P/2-.24,w+P/2+.24,A-R/2-.24,A+R/2+.24])}function b(w,A,P,R,g,p,_){O(w,l+A,-P,R,g,p,_),y(w,P,R,p),hr(w,l+.01,-P,R*1.58,p*1.5,.68)}if(t===0||t===2){m.volt=t===2,Ky(m,y);return}O(0,l/2,o?-5:-6.5,8,l,o?8.14:5.1,3219762),O(0,3.32,-6.5,8,.3,5,3682379),v?(O(-1.31,1.66,-9.02,5.38,3.32,.2,4798803),O(3.79,1.66,-9.02,.42,3.32,.2,4798803),n===4?Zy(m,y):n===1?Yy(m,y):M?jy(m):(mt(2.47,2.68,-8.74,2.12,.52,an("SPA ↑","#ffd390",2)),mt(2.47,2.63,-6.12,2.1,.5,an("BAAN MALI ↑","#ffd390",2)),mt(0,2.57,.19,2.34,.54,an("SPA INSIDE ↑","#ffd390",2)))):O(0,1.66,-9.02,8,3.32,.2,4798803);const S=mt(0,l+.004,-5,7.78,7.88,Li,-Math.PI/2);S.material=new jt({map:Li,specular:4994885,shininess:24}),S.receiveShadow=!0;for(const w of[-1,1]){O(w*3.94,1.65,-4.5,.12,3.3,9,5325920);for(const P of[l+.09,3.03])O(w*3.84,P,-4.48,.044,.036,8.8,e,!0);for(let P=0;P<6;P++)O(w*3.83,1.79,-2-P*1.24,.085,2.45,.09,7229527);y(w*2.63,0,2.7,.4),o&&y(w*2.65,1.15,2.78,.4);const A=o?4.35:3.33;y(w*3.22,A,1.08,2.76),hr(w*3.22,l+.01,-A,1.68,3.5,.72),h(Ql,w*3.21,l+.14,-A,1,.26,2.72,11964791),h(Be,w*3.21,l+.31,-A,1.06,.21,2.76,f);for(let P=-1;P<=1;P++){const R=A+P*.87;h(Be,w*3.11,l+.46,-R,.84,.15,.85,f),h(Be,w*3.63,l+.8,-R,.23,.88,.86,f);for(const g of[.74,1.04])for(const p of[-.21,.21])h(Be,w*3.516,l+g,-R+p,.025,.045,.045,5452344);ai.push({sofa:!0,x:s*(5+R),z:r+s*w*3.14,top:l+.535,yaw:s*w>0?Math.PI:0,range:1.98})}for(const P of[-1,1])h(Be,w*3.2,l+.56,-A+P*1.34,1,.49,.11,f);O(w*2.05,l+.39,-A,.095,.78,.095,13476976),y(w*2.05,A,.79,1.26),h(Ql,w*2.05,l+.8,-A,.79,.075,1.26,16772570),jc(m,w*2.05,l+.8375,A),O(w*2.05,2.84,-A,.026,.62,.026,5391443),O(w*2.05,2.52,-A,.46,.09,.46,16766358,!0)}if(o){const w=mt(0,l+.014,-4.22,3.04,4.04,zy,-Math.PI/2);Nd.push({tile:w,venue:m});for(let A=0;A<6;A++)O(0,3.11,-2.32-A*.88,3.35-A*.19,.036,.046,A%2?e:16766461,!0);b(0,.61,7.32,4.2,1.22,1.14,4272972),O(0,l+1.25,-7.32,4.32,.07,1.24,6374507);for(let A=-8;A<=8;A++){const P=.18+_r()*.72;O(A*.22,l+.13+P/2,-6.73,.13,P,.035,A%2?e:16749275,!0)}for(const A of[-1,1])if(!(n===1&&A===1)){b(A*2.92,1,7.38,1.08,2,1.14,1052183);for(const P of[.56,1.44])mt(A*2.92,l+P,-6.798,.79,.79,Eo).material.alphaTest=.4;O(A*.74,l+1.32,-7.25,1.03,.1,.62,1512486);for(let P=0;P<6;P++)O(A*(.4+.12*P),l+1.39,-7.14,.05,.03,.16,dr[P],!0)}mt(n===1?-.97:0,2.35,-8.88,4.63,1.43,i)}else{const w=v?-1.23:0,A=v?2.46:0;mt(w,1.72,-8.9,7.73-A,2.87,Oy),b(w,.58,7.12,7.4-A,1.16,.78,5714246),O(w,1.38,-7.12,7.57-A,.1,.98,11835267),O(w,1.27,-6.71,7.42-A,.042,.04,e,!0);const P=n===4?[-3,-2]:v?[-3.26,-2.62,-1.98,-1.34,-.7,.72]:a?[-3,-2,2,3]:[-3,-2,-1,1,2,3];for(const R of P){y(R,5.96,.56,.57),hr(R,l+.012,-5.96,.94,.82,.72),h(Qe,R,l+.038,-5.96,.51,.076,.51,5854305),h(Qe,R,l+.39,-5.96,.085,.72,.085,13873290),h(Qe,R,l+.24,-6.14,.36,.035,.36,11573632),h(Ql,R,l+.7,-5.96,.54,.09,.52,11897446),h(Be,R,l+.79,-5.96,.56,.14,.53,f);for(const g of[-.18,.18])h(Qe,R+g,l+.89,-5.725,.035,.42,.035,14729102);h(Be,R,l+1.12,-5.71,.55,.39,.115,f),ai.push({sofa:!1,x:s*10.96,z:r+s*R,top:l+.86,yaw:s*Math.PI/2,angle:Math.PI-Math.sign(R)*.73,range:1.38})}a&&(y(0,4.75,1.34,2.36),hr(0,l+.01,-4.75,1.93,3.1,.78),s3(m,l))}u()}const Sr=1.07,Pi=.535,Ze=.019,Vd=[-Sr,0,Sr].flatMap(n=>[-Pi,Pi].map(t=>({x:n,z:t}))),$y=["White","Red","Yellow","Green","Brown","Blue","Pink","Black"],t3=[16774876,13961761,16764169,33600,9388060,1199831,16742828,1118233],e3=t3.map(n=>new jt({color:n,shininess:95,specular:16777215})),Hd=new Fi(Ze,24,16);function Gd(n){const e=new Uint8Array(4194304);let i=701;const s=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296-.5,r=Float32Array.from({length:2048},s);for(let a=0;a<1024;a++)for(let l=0;l<1024;l++){const c=a+7*Math.sin(l*.008+a*.017)+4*Math.sin(l*.015-a*.013),h=17*Math.sin(c*.12)+9*Math.sin(c*.8)+23*r[(c+1024|0)%2048]+12*s(),u=35*s()+6*Math.sin(l*2.1+a*1.4)+4*Math.sin(a*.09)+3*Math.sin(l*.03+a*.017),f=(a*1024+l)*4;e[f]=n?119+h:17+u*.5,e[f+1]=n?53+h*.59:121+u,e[f+2]=n?26+h*.33:80+u*.72,e[f+3]=255}const o=new Tr(e,1024,1024);return o.colorSpace=ze,o.generateMipmaps=!0,o.minFilter=ui,o.magFilter=Tn,o.anisotropy=4,o.needsUpdate=!0,new jt({map:o,bumpMap:o,bumpScale:n?7e-4:.0012,shininess:n?35:4,specular:n?7361862:395527})}const $l=Gd(!1),jr=Gd(!0),Kr=new jt({color:14332534,specular:16772559,shininess:48}),n3=new Wt({color:525833}),Wd=new Wt({color:15727317,transparent:!0,opacity:.68}),i3=new Wt({color:5393,transparent:!0,opacity:.49,depthWrite:!1}),Oh=new In(.055,.007,8,32),qd=new Ui(1,32);function rt(n,t,e,i,s,r){const o=new Ee(t,e);return o.position.set(i,s,r),n.add(o),o}function tc(n,t,e,i,s,r){const o=rt(n,qd,t,e,i,s);return o.rotation.x=-Math.PI/2,o.scale.setScalar(r),o}function Wc(n,t,e){const i=new Gm(new Re().setFromPoints(t),e);return n.add(i),i}function s3(n,t){const e=new _e;e.position.set(0,t+.92,-4.75),e.rotation.y=Math.PI/2,n.front.add(e);const i=(a,l,c,h,u,f,d)=>rt(e,Ne,a,l,c,h).scale.set(u,f,d);i(jr,0,-.153,0,2.34,.22,1.26),i(Kr,0,-.223,0,2.345,.014,1.265),i($l,0,-.04,0,2.21,.08,1.14);for(const a of[-1,1]){for(const l of[-1,1]){for(const[c,h,u,f]of[[-.57,.67,.091,jr],[-.87,.1,.12,Kr],[-.37,.043,.112,Kr],[-.31,.09,.124,jr]])rt(e,ue,f,a*.93,c,l*.43).scale.set(u*2,h,u*2);i($l,a*.532,.009,l*(Pi+.018),.96,.038,.036),i(jr,a*.545,-.014,l*.606,1.016,.091,.085),i(Kr,a*.545,.033,l*.606,.995,.003,.004);for(const c of[.264,.533,.803])tc(e,Wd,a*c,.034,l*.606,.007)}i($l,a*(Sr+.018),.009,0,.036,.038,.965),i(jr,a*1.142,-.014,0,.086,.091,1.04),i(Kr,a*1.142,.033,0,.004,.003,.99)}for(const{x:a,z:l}of Vd)tc(e,n3,a,.012,l,.056),rt(e,Oh,Be,a,.017,l).rotation.x=Math.PI/2;const s=new xh({color:14937558,transparent:!0,opacity:.68});Wc(e,[new U(-.65,.001,-Pi),new U(-.65,.001,Pi)],s),Wc(e,Array.from({length:65},(a,l)=>new U(-.65-.17*Math.sin(l*Math.PI/64),.001,.17*Math.cos(l*Math.PI/64))),s);const r=[];function o(a,l,c){const h=rt(e,Hd,e3[a],l,Ze,c),u=tc(e,i3,l,.002,c,Ze*1.15);r.push({value:a,mesh:h,shade:u,x:l,z:c,hx:l,hz:c,vx:0,vz:0,out:!1})}o(0,-.736,.08),o(2,-.65,.17),o(3,-.65,-.17),o(4,-.65,0),o(5,0,0),o(6,.525,0),o(7,.877,0);for(let a=0;a<5;a++)for(let l=0;l<=a;l++)o(1,.569+a*.0335,(l-a/2)*.0386);n.table={root:e,balls:r,venue:n,score:0,target:1,shots:0,message:"Drag to aim"}}function Xd(n){for(const t of n.balls)t.mesh.visible=t.shade.visible=!t.out,t.mesh.position.set(t.x,Ze,t.z),t.shade.position.set(t.x,.002,t.z)}function r3(n,t){const e=(r,o)=>!n.balls.some(a=>!a.out&&a!==t&&Math.hypot(r-a.x,o-a.z)<2*Ze+1e-4);let i=t.hx,s=t.hz;if(!e(i,s)){const r=t.value&&n.balls.slice(1,7).reverse().find(o=>e(o.hx,o.hz));if(r)i=r.hx,s=r.hz;else for(let o=0;o<100;o++){const a=t.value?-.99+o*.02:-.68-.02*(o%5),l=t.value?s:((o/5|0)-10)*.012;if((t.value||Math.hypot(a+.65,l)<.17)&&e(a,l)){i=a,s=l;break}}}Object.assign(t,{x:i,z:s,out:!1,vx:0,vz:0})}function o3(n){const t=n.balls.some(r=>r.value===1&&!r.out),e=r=>n.target===0?r>=2:r===n.target,i=!n.first||!e(n.first)||n.pots.some(r=>!e(r.value))||n.target!==1&&n.pots.length>1,s=i?-Math.max(4,n.target,n.first,...n.pots.map(r=>r.value)):n.pots.reduce((r,o)=>r+o.value,0);for(const r of n.pots)(!r.value||r.value>1&&(i||n.target===0))&&r3(n,r);n.score+=s,n.message=i?"Foul  "+s:s?"Potted  +"+s:"Miss",!i&&s&&n.target===1?n.target=0:t?n.target=1:n.target=n.balls.slice(1,7).find(r=>!r.out)?.value??8,n.target===8&&(n.message="Table cleared"),n.rolling=!1}function a3(n,t){const e=n.balls;for(const i of e){if(i.out)continue;if(i.x+=i.vx*t,i.z+=i.vz*t,Math.abs(i.z)>Pi-.055&&Vd.some(r=>Math.hypot(i.x-r.x,i.z-r.z)<.049)){i.out=!0,i.vx=i.vz=0,n.pots.push(i);continue}Math.abs(i.x)>Sr-Ze&&(i.x=Math.sign(i.x)*(Sr-Ze),i.vx=-Math.sign(i.x)*Math.abs(i.vx)*.82),Math.abs(i.z)>Pi-Ze&&(i.z=Math.sign(i.z)*(Pi-Ze),i.vz=-Math.sign(i.z)*Math.abs(i.vz)*.82);const s=Math.hypot(i.vx,i.vz);if(s){const r=Math.max(0,1-t*(.38/s+.19));i.vx*=r,i.vz*=r}}for(let i=0;i<e.length;i++){const s=e[i];if(!s.out)for(let r=i+1;r<e.length;r++){const o=e[r];if(o.out)continue;const a=o.x-s.x,l=o.z-s.z,c=a*a+l*l;if(c>=4*Ze*Ze)continue;const h=Math.sqrt(c)||1e-8,u=a/h,f=l/h,d=Ze-h/2;s.x-=d*u,s.z-=d*f,o.x+=d*u,o.z+=d*f;const x=.975*((s.vx-o.vx)*u+(s.vz-o.vz)*f);x<=0||(!i&&!n.first&&(n.first=o.value),s.vx-=x*u,s.vz-=x*f,o.vx+=x*u,o.vz+=x*f)}}e.some(i=>i.vx||i.vz)||o3(n)}const Us=[["Singha","LAGER","#fff0c2","#8c5418",10375966,15967783,0],["Chang","LAGER","#115741","#f9e6a7",1800251,16756261,0],["Leo","BEER","#a42018","#ffe6b0",9258007,14783e3,0],["Heineken","LAGER","#107248","#fff5da",2467144,15381295,0],["Guinness","STOUT","#161519","#ebc577",5253654,3347721,0],["Jameson","WHISKEY","#f6e4b8","#7a2f24",2253638,13071388,1],["Bacardi","RUM","#f6ede1","#92252b",15203327,14874623,1],["Absolut","VODKA","#e7f4fa","#164395",11197934,14874879,2],["Gordon’s","GIN","#19462d","#ffd986",3507784,13102010,2],["Patrón","TEQUILA","#ebddbf","#372414",14873070,16509127,2],["Chivas","SCOTCH","#481626","#fbd285",14861208,12870153,2],["Merlot","RED WINE","#412437","#fce7bf",3492644,7343664,1],["Draught","PINT","#ffeac4","#643921",15990783,16029966,3],["Whisky","ON ICE","#ffeac4","#643921",15990783,13000722,4],["Water","SPARKLING","#c6efff","#074364",13168127,12840191,1]],qc=Te(2048,1024,n=>{Us.forEach(([t,e,i,s],r)=>{n.save(),n.translate(r%4*512,Math.floor(r/4)*256),n.fillStyle=i,n.fillRect(0,0,512,256),n.textAlign="center",n.strokeStyle=n.fillStyle=s,n.lineWidth=5,n.strokeRect(10,10,492,236),n.lineWidth=1,n.strokeRect(19,19,474,218),n.font="bold 29px Georgia",n.fillText("◆",256,60),n.font="bold 78px Georgia",n.fillText(t,256,142,405),n.font="bold 24px system-ui",n.fillText(e.split("").join(" "),256,191,420),n.font="16px system-ui",n.fillText("•   PATTAYA   /   06   •",256,224),n.restore()})});qc.anisotropy=4;const ii=new mh(Array.from({length:6},(n,t)=>Te(128,128,e=>{e.fillStyle=t===2?"#c4a787":"#16132b",e.fillRect(0,0,128,128);for(const[i,s,r]of[[9,4,"#61eaff"],[32,12,"#fff4e1"],[48,2,"#ffffff"],[98,7,"#fc5898"]])e.fillStyle=r,e.fillRect(i,9,s,94);e.fillStyle="#fff4d2",e.fillRect(0,12,128,6)}).image));ii.colorSpace=ze;ii.needsUpdate=!0;const jd=[[[0,.002],[.029,.002],[.034,.009],[.034,.145],[.032,.157],[.021,.18],[.013,.205],[.012,.246],[.015,.249],[.015,.256],[.01,.256],[.01,.239]],[[0,.002],[.036,.002],[.042,.014],[.042,.185],[.04,.2],[.016,.225],[.014,.287],[.017,.289],[.017,.299],[.011,.299],[.011,.28]],[[0,.002],[.041,.002],[.049,.015],[.049,.147],[.045,.167],[.027,.187],[.017,.192],[.016,.239],[.02,.24],[.02,.252],[.012,.252],[.012,.231]],[[0,0],[.032,0],[.034,.01],[.046,.165],[.043,.165],[.031,.012],[0,.012]],[[0,0],[.041,0],[.043,.009],[.045,.102],[.042,.102],[.04,.016],[0,.016]]],Kd=[.256,.299,.252,.165,.102],Yd=[.034,.042,.049,.046,.045],Ur=(n,t=36)=>new Ka(n.map(([e,i])=>new ct(e,i)),t),l3=jd.map(n=>Ur(n)),Jd=new jt({map:qc,emissiveMap:qc,emissive:6710886,shininess:22}),c3=Us.map((n,t)=>{const e=Yd[n[6]]+7e-4,i=new fn(e,e,.087,24,1,!0,-1.29,2.58),s=i.attributes.uv;for(let r=0;r<s.count;r++)s.setXY(r,(t%4+.007+s.getX(r)*.986)/4,(3-Math.floor(t/4)+.007+s.getY(r)*.986)/4);return i}),tl=(n,t)=>new jt({color:n,transparent:!0,opacity:t,envMap:ii,combine:Wa,reflectivity:.76,shininess:115,specular:16777215,depthWrite:!1}),h3=tl(15335423,.64),Af=new jt({color:16773067}),Zd=tl(16777215,.61),Qd=new In(1,.038,6,36),u3=new jt({color:3612970,specular:8938571}),xo=Us.map((n,t)=>{const e=n[6],i=Yd[e],s=Kd[e],r=e>=3,o=new _e,a=rt(o,l3[e],tl(n[4],r?.19:.42),0,0,0);a.renderOrder=4;const l=rt(o,Qd,Zd,0,s,0);l.rotation.x=Math.PI/2,l.scale.setScalar(r?i-.001:e===0?.013:.016),l.renderOrder=5;const c=new _e;o.add(c),c.position.y=r?.014:.009;const h=[.166,.199,.164,.136,.052][e],u=rt(c,new fn(i-.005,e===3?.031:i-.005,h,32),new jt({color:n[5],emissive:n[5],emissiveIntensity:.16,shininess:70,transparent:!0,opacity:t===14?.36:.89}),0,h/2,0);if(u.renderOrder=2,!r)rt(o,c3[t],Jd,0,.084,0),rt(o,ue,new jt({color:n[3],shininess:75}),0,s-.034,0).scale.set(e===0?.027:.034,.012,e===0?.027:.034);else if(e===3){rt(c,ue,Af,0,h+.005,0).scale.set(.083,.012,.083);for(let f=0;f<12;f++){const d=f*2.4,x=rt(c,Hd,Af,.035*Math.sin(d),.05+f*.007,.035*Math.cos(d));x.scale.setScalar(.05+f%3*.024),x.renderOrder=3}}else for(let f=0;f<3;f++){const d=rt(c,Ne,h3,.018*Math.cos(f*2.1),.054+f*.004,.018*Math.sin(f*2.1));d.scale.setScalar(.028),d.rotation.set(.3*f,.5*f,.18),d.renderOrder=3}return{group:o,liquid:o.children.indexOf(c)}}),f3=Ur(jd[0],12),d3=new jt({envMap:ii,combine:Wa,reflectivity:.35,shininess:85});function p3(n,t){const e=new _e;n.front.add(e);const i=new Is(f3,d3,44),s=new Is(ue,Qe,44),r=[],o=[],a=[];e.add(i,s);for(let h=0;h<(n.club?0:2);h++){O(n.rearPassage?-1.23:0,1.42+h*.48,-8.76,n.rearPassage?5.04:7.5,.048,.44,16759671,!0);for(let u=0;u<22;u++){const f=h*22+u,d=(t+u+h*5)%12,x=Us[d],M=-3.34+u*(n.rearPassage?.21:.31),v=1.444+h*.48,m=1.15+d%4*.11,y=.047*m;ye.position.set(M,v,-8.74),ye.scale.set(m*1.5,m,m*1.5),ye.updateMatrix(),i.setMatrixAt(f,ye.matrix),i.setColorAt(f,new It(x[4])),ye.position.y+=.256*m,ye.scale.set(.052,.021,.052),ye.updateMatrix(),s.setMatrixAt(f,ye.matrix),s.setColorAt(f,new It(x[3]));const b=r.length/3;for(let S=0;S<=6;S++){const w=(S-3)*.38;for(const P of[0,1])r.push(M+(y+.005)*Math.sin(w),v+m*(.034+.093*P),-8.74+(y+.005)*Math.cos(w)),o.push((d%4+.01+.98*S/6)/4,(3-Math.floor(d/4)+.01+.98*P)/4);const A=b+2*S;S<6&&a.push(A,A+2,A+1,A+1,A+2,A+3)}}}const l=new Re;l.setAttribute("position",new ie(r,3)),l.setAttribute("uv",new ie(o,2)),l.setIndex(a),l.computeVertexNormals(),n.club?e.clear():e.add(new Ee(l,Jd)),n.stock=e,n.servings=[];function c(h,u,f,d){const x=xo[h].group.clone();x.position.set(u,f+.007,-d),n.front.add(x);const M=rt(n.front,ue,u3,u,f+.003,-d);M.scale.set(.132,.006,.132),M.visible=x.visible=!1,n.servings.push({id:h,item:x,base:M,x:n.side*(5+d),z:n.z+n.side*u,remaining:3})}if(n.lounge){for(let h=0;h<12;h++)c(h,-2.028,1.541,1.96+h*.505);for(const h of[2.62,5,7.38])for(const u of[-1,1])c(u===1?12:13,2.013,1.47,h+u*.196);return}for(const h of[-1,1]){const u=n.club?4.35:3.33,f=(n.club?.44:.19)+.8375;c(12,h*2.05,f,u-.36),c((t+(h+1)*3)%12,h*1.82,f,u),c(13,h*2.05,f,u+.36)}if(n.skyBar){for(let h=0;h<10;h++)c(h,2.25,ss+1.105,28.5+h*.46);for(const h of[34.62,36.65])c(12,1.95,ss+.646,h-.17)}if(n.yard)for(const h of[16.85,19.37])c(12,-2.78,1.134,h-.93);if(n.yard)for(let h=0;h<12;h++)c(h,2.23,1.542,13.27+h*.56);if(!n.club)for(let h=0;h<Us.length;h++)c(h,n.rearPassage?-3.4+h*.32:(h-7)*.43,1.43,6.78);if(n.casino)for(let h=0;h<32;h++){const{x:u,d:f}=vs(h*Math.PI/16,3.975);c(h%14,u,xe+1.11,f)}if(n.velvet)for(const[h,u]of Fh)c(12,h,xe+1.12,u);if(n.velvet)for(let h=0;h<10;h++)c(h,-2.72,xe+1.17,18.77+h*.47);if(t===3)for(let h=0;h<12;h++)c(h,-2.92,xe+1.18,18.98+h*.345)}const Xc=[],va=new Ja(16753748,0,.82,2);Se.add(va);const $d=tl(16768939,.19);$d.reflectivity=.44;const m3=Ur([[.048,.009],[.053,.016],[.054,.028],[.057,.154],[.056,.157],[.053,.157],[.052,.154],[.049,.026],[.046,.014]]),g3=Ur([[0,0],[.059,0],[.062,.004],[.062,.009],[.056,.012],[.055,.019],[.052,.019],[.05,.011],[0,.011]]),Oa=new jt({color:11495205,specular:16768672,shininess:72,envMap:ii,reflectivity:.32,combine:Wa}),v3=Ur([[0,0],[.038,0],[.039,.003],[.039,.075],[.037,.078],[.028,.077],[.016,.073],[0,.072]]),x3=new jt({color:16768941,emissive:9061654,shininess:17}),M3=new Wt({color:2627591}),wf=Ur([[0,0],[.006,.002],[.009,.009],[.008,.016],[.004,.026],[0,.043]],16),y3=new Wt({color:16750635,toneMapped:!1,transparent:!0,opacity:.8,depthWrite:!1}),_3=new Wt({color:16774588,toneMapped:!1}),t0=Te(128,128,n=>{const t=n.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,203,115,.85)"),t.addColorStop(.28,"rgba(255,135,39,.32)"),t.addColorStop(1,"rgba(255,92,8,0)"),n.fillStyle=t,n.fillRect(0,0,128,128)}),S3=new Wt({map:t0,transparent:!0,blending:jn,opacity:.48,depthWrite:!1}),b3=new gh({map:t0,transparent:!0,blending:jn,opacity:.54,depthWrite:!1});function jc(n,t,e,i){const s=new _e;s.position.set(t,e,-i),n.front.add(s),rt(s,g3,Oa,0,0,0),rt(s,v3,x3,0,.011,0),rt(s,ue,M3,0,.09,0).scale.set(.003,.015,.003),rt(s,m3,$d,0,0,0).renderOrder=4;const r=rt(s,Qd,Zd,0,.156,0);r.scale.setScalar(.055),r.rotation.x=Math.PI/2,r.renderOrder=5;const o=rt(s,wf,y3,0,.094,0);o.renderOrder=2,rt(o,wf,_3,0,.001,0).scale.set(.58,.67,.58);const a=new od(b3);a.position.y=.11,a.renderOrder=3,s.add(a);const l=rt(s,qd,S3,0,.001,0);l.rotation.x=-Math.PI/2,Xc.push({holder:s,flame:o,halo:a,spill:l,x:n.side*(5+i),z:n.z+n.side*t,phase:Xc.length*2.31})}function A3(n,t){let e=2.7;va.intensity=0;for(const i of Xc){const s=Math.hypot(i.x-n.x,i.z-n.z);if(i.holder.visible=s<12,!i.holder.visible)continue;const r=t+i.phase,o=1+.071*Math.sin(r*12.7)+.046*Math.sin(r*19.1)+.038*Math.sin(r*5.3);i.flame.scale.y=o,i.flame.rotation.z=.12*Math.sin(r*4.2)+.055*Math.sin(r*16),i.halo.scale.setScalar(.18*o),i.spill.scale.setScalar(.34*o),s<e&&(e=s,va.position.set(i.x,i.holder.position.y+.117,i.z),va.intensity=.042*o*(1-Dt.smoothstep(s,1.35,2.7)))}}const Eo=Te(128,128,n=>{for(const[t,e]of[[63,"#857886"],[58,"#0d0c10"],[49,"#292838"],[26,"#151421"],[18,"#403549"]])n.fillStyle=e,n.beginPath(),n.arc(64,64,t,0,Math.PI*2),n.fill()});for(let n=0;n<20;n++){const t=n%2?1:-1,e=4-8*Math.floor(n/2);we=new ge,we.position.set(t*5,0,e),we.rotation.y=-t*Math.PI/2,we.updateMatrix(),Se.add(we);const i=n<2?n+2:n===2?0:n===3?1:n,s=i===0?"#ffb933":i===2?"#ff162b":dr[i%6],r=8+n*7%5;n!==4&&n!==1&&i!==0&&i!==2&&O(0,r/2+(n===19?7.6:n===3||n===5||n===7?3.23:1),-10.6,8,r,3.2,3482424),O(0,0,-2,8,.38,4.8,5523803),O(0,.09,.54,8,.18,.3,7365752),O(0,.191,.406,8,.035,.04,s,!0);const o=i===1?2.05:.24+i%4*.28;O(0,3.3,(o-4)/2,8,.26,4+o,4800599),O(0,3.3,o+.01,8,.08,.06,s,!0),O(0,(r+3.43)/2,-2,7.98,r-3.43,4,[6509427,6640742,4670812][n%3]);for(let u=-3;u<4;u+=2)O(u,7.32,.02,1.53,1.66,.09,2169137),O(u,7.32,.08,1.34,1.49,.04,(n+u)%4?2371654:16758884,!0),O(u,7.32,.12,.055,1.5,.06,1512225),O(u,6.45,.18,1.75,.1,.48,8680836);for(const u of[-3.84,3.84])O(u,1.7,.01,.24,3.3,.32,5325659);if(O(0,r,.1,8,.24,.44,9734032),O(0,6.34,.12,8,.14,.42,2367541),n%3!==0){O(0,6.43,.51,7.62,.16,1.04,8550787),O(0,7.33,1,7.65,.058,.06,11645102);for(let u=0;u<33;u++)O(-3.78+u*.236,6.9,1,.033,.86,.038,5261656)}if(r>9)for(let u=-3;u<=3;u+=2){O(u,9,.07,1.45,1.16,.16,2367280);for(let f=0;f<6;f++)O(u,8.54+f*.176,.17,1.44,.047,.1,7431026)}const a=an(ga[i],s,i);Qy(n,i,s,a,t,e),p3(Jt[n],n);const l=Ly(i===1?"WB":ga[i],i===0?"#00fdff":s);if(i===0){mt(0,4.88,.07,7.96,2.93,Ny);for(let u=0;u<15;u++){const f=3.52+u*.19;for(let d=-3;d<=3;d++){const x=.15+.15*_r();O(1.12*d,f,x,1.1,.06,x,9920546),O(1.12*d,f+.027,x*1.5+.01,1.1,.024,.025,u%3?16768869:16775646,!0)}}for(const u of[-2,2])mt(u,4.95,.51,2.54,2.54,l).material.alphaTest=.3}else if(i===2){O(0,4.9,.14,7.98,2.94,.24,3421514);for(let u=0;u<5;u++)for(const f of[-1,1]){const d=new Ee(Wn,new Wt({color:u%2?16736586:16716083}));d.layers.enable(1),d.material.color.multiplyScalar(3.1),d.position.set(-2.8+u*.54,4.89+f*.48,.36),d.rotation.z=-f*.8,d.scale.set(1.38,.15,.16),we.add(d)}mt(1.65,4.87,.29,4.35,1.93,a)}else{const u=i%3*.24;if(mt(0,4.63+u,.15,i%2?7.8:5.8,i%2?2.28:1.83,a),i%2===0)for(let f=0;f<9;f++)O(-3.87+f*.96,4.93,.064,.08,2.85,.12,s,!0)}if(i%3===1){const u=mt(0,3.155,o-1.93,7.9,3.8,Dy,Math.PI/2);u.material.color.multiplyScalar(1.55),u.layers.enable(1);for(let f=-3;f<4;f+=2)for(let d=0;d<2;d++){const x=o-.95-d*1.88;for(let M=0;M<8;M++)for(const v of[-1,1])O(f-.7+M*.2,3.13,x+v*.8,.201,.028,.035,dr[(M+d+3)%6],!0),O(f+v*.8,3.13,x-.7+M*.2,.035,.028,.2,dr[(M+f+5)%6],!0)}}const c=t*(2.7-.4*(i%4)),h=mt(c,4.55+i%3*.43,1.39,i%2?1.96:2.48,i%2?1.96:1.16,i%2?l:a);if(h.material.alphaTest=.35,h.rotation.y=t*Math.PI/2,O(c,5.64+i%3*.43,1.29,.08,.09,2.58,1052184),O(c,5.22+i%3*.43,1.39,.07,.85,.07,1052696),bs(0,.014,1.48,11,8,i===0?"#ff1625":s,!0),i%3===0||i===2){for(let f=0;f<3;f++)O(0,.22+f*.09,-.15-f*.32,7.64,.08,.35,5326422),O(0,.244+f*.09,.032-f*.32,7.61,.028,.018,i===0||f===1?16768648:16716860,!0);if(i===0||i===2){oo(Jt[n].instances),Jt[n].instances.children.forEach(f=>f.layers.enable(i===2?4:3));continue}const u=Te(768,432,f=>{const d=f.createLinearGradient(0,0,768,432);d.addColorStop(0,"#514266"),d.addColorStop(.55,"#241e38"),d.addColorStop(1,"#513043"),f.fillStyle=d,f.fillRect(0,0,768,432),f.strokeStyle=s;for(let x=0;x<11;x++)f.lineWidth=3+x*.34,f.globalAlpha=.18+x*.065,f.beginPath(),f.moveTo(0,12+x*8),f.lineTo(768,12+x*4),f.stroke(),f.beginPath(),f.moveTo(0,420-x*4),f.lineTo(768,420-x*8),f.stroke();f.globalAlpha=1,f.fillStyle="#ede8ff",f.textAlign="center",f.font="italic 900 142px sans-serif",f.fillText(ga[i],384,245,658),f.fillStyle=s,f.font="bold 28px sans-serif",f.fillText("P A T T A Y A    /    N I G H T S",384,316)});u.anisotropy=4;for(const f of[-1,1]){O(f*2.64,1.75,-1.16,2.41,2.96,.24,6639979);for(const d of[-.68,.68])O(f*2.64+d,3.15,-.51,.24,.032,.18,16770236,!0),bs(f*2.64+d,2.99,-1.01,1.57,1.46,"#ffbc83");for(let d=-5;d<=5;d++)O(f*2.64+d*.2,.84,-1.019,.048,.72,.04,11239522);mt(f*2.64,1.94,-1.02,2.38,1.35,u);for(let d=0;d<4;d++)O(f*(1.5+d*.74),.91,.1,.045,1.13,.045,12360550);O(f*2.62,1.36,.1,2.34,.05,.05,16764531,!0),O(f*1.31,1.75,-1,.068,2.63,.08,s,!0)}bs(0,.024,.88,8,2.7,"#ff0022",!0),oo(Jt[n].instances);continue}for(let u of[-2.55,2.55])O(u,2.48,-7.9,1.68,.99,.14,1052440),mt(u,2.48,-7.81,1.56,.87,Fy);for(let u of[-2,2])O(u,2.95,-.26,.025,.54,.025,2299938),O(u,2.67,-.26,.34,.12,.34,16771771,!0),bs(u,2.66,-.21,1.54,1.34,"#ffaf55");if(i%3!==0){for(let u=-3.6;u<=3.61;u+=.9)Math.abs(u)>1.2&&O(u,.82,.18,.046,1.26,.046,1841704);for(let u of[.6,1.4])for(const f of[-1,1])O(f*2.48,u,.18,2.3,.053,.06,11183278)}oo(Jt[n].instances)}function oo(n){for(const[t,e]of $i){const i=new Is(Wn,t?new Wt:new bh({emissive:1117720}),e.length);e.forEach(([s,r],o)=>{i.setMatrixAt(o,s),i.setColorAt(o,new It(r))}),t?(i.material.color.multiplyScalar(1.92),i.layers.enable(1)):(i.castShadow=!0,i.receiveShadow=!0),n.add(i)}$i.clear()}for(let n=0;n<12;n++){const t=5-n*7,e=new Rr([new U(-5,8,t),new U(0,6.4,t+.6),new U(5,8,t+1)]);Se.add(new Ee(new Os(e,24,.027,5),new Wt({color:1248800})))}for(const n of[10,-74])we=new ge,Se.add(we),we.position.z=n,we.rotation.y=n>0?Math.PI:0,mt(0,4,0,15,9,an("PATTAYA","#f369aa"));const Lr=6.4,el=Jt[19].z+2.48,Ls=(n,t)=>n>13.55&&t<-58.9&&t>-72;function e0(n){return new U(el-n.z,n.y,n.x-Lr)}function Yr(n,t,e){return new U(Lr+e,t,el-n)}const Ge=new _e,To=3.84,n0=[],i0=[],zh=[],s0=[],ws=document.querySelector("#spaButton"),pi=document.querySelector("#spaMenu"),w3=document.querySelector("#spaTitle"),E3=[0,1,2,3,4].map(n=>document.querySelector("#spa"+n));let Ms=null,Cn=null,Ro=!1,br=0,$r=[],Kc,xa,Ma;const r0=(To-.19)/8,o0=n=>Dt.clamp(.19+(n-8)*r0,.19,To);function T3(n,t){const e=Math.abs(n);return t<16.36?e<(t<8.3?.8:1.1):t>36.55||e>6.13||t>26.7&&e<.34||Math.abs(t-26.8)<.36&&(Math.abs(e-2.08)>.59||br===Math.sign(n))?!1:!n0.some(([i,s,r,o])=>n>i&&n<s&&t>r&&t<o)}function R3(){Se.add(Ge);const n=we;we=Ge;const t=To,e=12683847,i=16773076,s=5857341,r=(g,p=1,_=1)=>on("./assets/spa/"+g+".webp",p,_),o=new jt({map:r("teak",2,1),shininess:32,specular:9791300}),a=new vn({color:i,roughness:.87}),l=new jt({map:r("silk",2,1)}),c=r("night"),h=r("lotus"),u=new Wt({map:r("lamp")}),f=new jt({transparent:!0,opacity:.37,color:14742772,shininess:92,depthWrite:!1}),d=new jt({color:e,envMap:ii,reflectivity:.23,shininess:85}),x=new Map;function M(g,p,_,E,L,I,N,z=0,W=Wn){const k=new ge;k.position.set(p,t+_,E),k.scale.set(L,I,N),k.rotation.y=z,k.updateMatrix(),x.has(g)||x.set(g,new Map);const Z=x.get(g);Z.has(W)||Z.set(W,[]),Z.get(W).push(k.matrix)}function v(g,p,_,E){n0.push([g-_/2-.21,g+_/2+.21,p-E/2-.21,p+E/2+.21])}function m(g,p,_,E,L=o){M(L,g,1.78,p,_,3.56,E),v(g,p,_,E)}const y=(g,p,_,E,L=1.42)=>s0.push({x:g,z:p,label:_,type:E,range:L});function b(g,p,_){M(d,g,(3.55+_)/2,p,.027,3.55-_,.027),M(u,g,_,p,.51,.59,.51,0,ue);for(const E of[-1,1])M(d,g,_+E*.28,p,.535,.03,.535,0,ue);bs(g,t+.03,p,2.7,2.7,16759381,!0)}function S(g,p){M(o,g,.285,p,.49,.56,.49,0,ue);const _=new Fi(1,8,6),E=new jt({color:4548152});for(let L=0;L<11;L++){const I=L*2.4,N=rt(Ge,_,E,g+Math.sin(I)*.18,t+.91,p+Math.cos(I)*.18);N.scale.set(.093,.55+L%4*.077,.039),N.rotation.set(0,I,.25+.65*L/11,"YXZ")}}function w(g,p,_,E,L,I=!1){const N=Te(768,162,z=>{z.fillStyle="#39251b",z.fillRect(0,0,768,162),z.strokeStyle="#ffcd81",z.lineWidth=5,z.strokeRect(8,8,752,146),z.textAlign="center",z.fillStyle="#ffe1a1",z.font="bold 84px serif",z.fillText(L,384,112,706)});mt(g,t+p,_,E,E*.211,N).rotation.y=I?0:Math.PI}M(o,3.99,-.085,11.76,4.68,7.49,8.44),M(o,-1.88,-.085,11.76,.46,7.49,8.44),M(o,0,-t+.092,7.56,2.82,.192,.92),M(o,0,-t/2-.055,26.5,12.94,t-.12,20.95),M(o,0,3.61,11.63,3.28,.2,8.94),M(o,0,1.33,7.61,3.22,4.49,.18),M(o,0,2.99,16,3.18,1.12,.16),w(0,2.84,16.12,2.48,"GLOW  ↓",!0);for(let g=0;g<24;g++){const p=.19+(g+1)*(t-.19)/24,_=8+(g+.5)/3;if(M(o,0,p-t-.095,_,2.84,.19,.338),O(0,p-.025,_-.166,2.76,.023,.016,16759896,!0),g%3===0)for(const E of[-1,1])M(d,1.26*E,p-t+.47,_,.055,.94,.055)}for(const g of[-1,1]){const p=rt(Ge,Ne,d,g*1.26,3.035,12);p.rotation.x=-Math.atan(r0),p.scale.set(.077,.077,8.86),M(o,g*1.57,-.15,11.72,.2,7.53,8.64),M(o,g*4.05,1.78,16,4.94,3.56,.2),M(o,g*1.55,-.43,8.25,.24,6.95,.24);for(let _=1;_<5;_++)O(g*1.55,_,8.1,.29,.43,.2,16760946,!0);S(5.7*g,17.15)}w(0,-.64,8.11,3.14,"BAAN MALI"),w(0,-1.12,8.12,2.43,"THAI SPA  ↑"),M(o,0,-.14,26.48,12.96,.28,21),M(o,0,3.64,26.48,13,.17,21.1);for(let g=0;g<43;g++)M(o,g*.3-6.3,3.49,26.48,.238,.09,21);m(0,36.96,13,.16),m(0,31.87,.17,10.18);for(const g of[-1,1]){m(g*6.44,26.5,.16,21,a),M(o,g*4.63,1.78,26.8,3.5,3.56,.17),M(o,g*.63,1.78,26.8,1.26,3.56,.17),M(o,g*2.08,3,26.8,1.67,1.11,.18);const p=rt(Ge,Wn,o,g*2.08,t+1.22,26.69);p.scale.set(1.68,2.44,.1),i0.push({door:p,s:g}),w(g*2.08,2.82,26.68,1.51,g===1?"SUITE 01":"SUITE 02"),y(g*2.08,27.47,"Privacy lock","lock",1.05)}mt(0,t+1.86,25.61,2.59,3.14,h).rotation.y=Math.PI,m(0,25.74,2.61,.14),M(o,0,.5,23.92,2.54,1,.74,0,Ne),v(0,23.92,2.54,.74),M(a,0,1.04,23.92,2.59,.08,.8,0,Ne),w(0,.62,23.536,1.77,"BAAN MALI"),y(0,23.08,"Reception","desk",1.61);for(const g of[-1,1])S(g*1.66,24.66),b(g*1.68,22.88,2.73);for(let g=0;g<3;g++){const p=18.31+g*2.03;b(4.31,p,2.76);const _=new jt({color:s});M(_,5.11,.48,p,1.15,.43,1.13,0,Ne),M(_,5.58,1.02,p,.3,1.18,1.13,0,Ne),M(_,4.1,.32,p,.63,.62,.97,0,Ne);for(const L of[-1,1])M(_,5.06,.79,p+L*.51,1.03,.23,.166,0,Ne);v(4.83,p,2.1,1.26),y(3.48,p,"Foot massage","foot",1.18),M(o,3.23,.21,p,.48,.4,.48,0,ue);const E=new jt({color:2306633,specular:12692868,shininess:54});M(E,6.326,1.89,p,.046,2.66,1.92),mt(6.289,t+1.91,p,1.863,2.59,c).rotation.y=-Math.PI/2,M(d,6.26,1.91,p-.41,.04,2.62,.036),M(o,4.36,.29,p-.77,.61,.57,.39,0,Ne),M(u,4.36,.7,p-.77,.19,.25,.19,0,ue);for(let L=0;L<3;L++)M(a,3.99,.636+L*.066,p,.4,.065,.66,0,Ne);for(let L=0;L<10;L++)M(o,6.26,3.14-L*.057,p,.087,.046,1.94);M(o,-4.62,.1,p,3.39,.19,1.9),v(-4.62,p,3.39,1.9),A(-4.57,p,.2,Math.PI/2),y(-2.8,p,"Thai massage","thai",1.23),b(-4.6,p,2.82);for(let L=0;L<12;L++)M(a,-6.12+L*.197,1.77,p+.95,.23,3.31,.065,L%2?.39:-.39);O(-2.91,t+.132,p,.017,.032,1.87,16758087,!0)}function A(g,p,_,E){M(a,g,_+.11,p,1.04,.218,2.23,E,Ne),M(l,g-.67*Math.sin(E),_+.225,p-.67*Math.cos(E),1.052,.021,.58,E),M(a,g+.85*Math.sin(E),_+.28,p+.85*Math.cos(E),.69,.128,.4,E,Ne)}const P=new jt({color:8833987,transparent:!0,opacity:.77,envMap:ii,reflectivity:.19,shininess:97}),R=new jt({map:on("./assets/nova/marble.webp",3,3),shininess:39});for(const g of[-1,1]){const p=I=>g*I;M(o,p(.57),1.04,29.24,.82,2.07,1.85),v(p(.57),29.24,.82,1.85);for(const I of[-.09,.09])M(d,p(1.01),1.17,29.24+I,.052,.46,.041);y(p(1.22),29.24,"Wardrobe","change",1.58),m(p(3),28.02,.13,2.44,a),m(p(3),31.1,.13,1.03,a),m(p(4.71),31.55,3.42,.16),mt(p(4.72),t+1.89,31.454,2.44,2.64,h).rotation.y=Math.PI,M(o,p(4.72),.33,29.6,1,.66,2.18),v(p(4.72),29.6,1.1,2.29),A(p(4.72),29.6,.66,0),y(p(4.03),29.6,"Private massage","private",1.62),S(p(5.91),30.89),b(p(4.72),29.42,2.94),M(R,p(3.25),.012,34.27,6.22,.024,5.18),m(p(2.71),35.37,.14,3.06),m(p(.47),33.85,.85,.12),M(f,p(2.315),1.39,33.85,.76,2.75,.085),v(p(2.315),33.85,.76,.085);for(let I=0;I<2;I++)M(o,p(1.41),.23+I*.26,35.79+I*.64,2.48,.44+I*.52,.65),O(p(1.41),t+.39+I*.52,35.45+I*.64,2.39,.029,.023,16752938,!0);v(p(1.41),36.11,2.48,1.36);for(let I=0;I<13;I++)M(o,p(.21+.195*I),1.54,36.79,.184,3.27,.09);M(o,p(2.29),.4,34.36,.54,.77,.57);for(let I=0;I<8;I++)M(C3,p(2.16+I%3*.13),.81,34.21+.135*Math.floor(I/3),.149,.145,.15,I,Ne);y(p(1.42),35.19,"Sauna","sauna",1.26),b(p(1.45),34.74,2.84);const _=rt(Ge,new Ka([[0,.05],[.42,.05],[.56,.61],[.55,.65],[.48,.65],[.38,.19],[0,.19]].map(([I,N])=>new ct(I,N)),48),a,p(4.8),t,32.94);_.scale.x=1.97,v(p(4.8),32.94,2.14,1.12),y(p(3.58),32.94,"Soaking bath","bath",1.43);const E=rt(Ge,ue,P,p(4.8),t+.51,32.94);E.scale.set(1.79,.015,.899),M(d,p(5.88),.5,32.94,.047,.93,.047),M(d,p(5.73),.941,32.94,.35,.042,.042),M(f,p(3.78),1.29,36.07,.066,2.55,1.54),v(p(3.78),36.07,.066,1.54),M(f,p(5.75),1.29,34.68,1.23,2.55,.08),v(p(5.75),34.68,1.23,.08),M(d,p(4.95),3.01,35.83,.041,.99,.041),M(d,p(4.95),2.53,35.83,.55,.055,.55,0,ue),y(p(4.95),35.83,"Rain shower","shower",1.55);for(let I=0;I<3;I++){const N=p(4.48+I*.37),z=32.91+.135*Math.cos(I*4);for(let W=0;W<5;W++)M(a,N+.045*Math.sin(1.257*W),.536,z+.045*Math.cos(1.257*W),.043,.017,.074,1.257*W,Ne);M(d,N,.547,z,.041,.022,.04)}M(o,p(5.91),.172,28.12,.67,.34,.55);for(let I=0;I<2;I++)M(a,p(6.19),1.49,28.7+I*.23,.16,1.09,.265,0,Ne),M(d,p(6.14),2.04,28.7+I*.23,.055,.085,.048);M(l,p(6.075),1.423,28.814,.082,.073,.526);const L=new Is(ue,P,62);L.visible=!1,Ge.add(L),zh.push({rain:L,water:E,s:g});for(let I=0;I<3;I++)M(a,p(5.91),.39+I*.138,28.12,.57,.13,.4,0,Ne),M(d,p(5.29+I*.18),.24,36.62,.096,.31,.096,0,ue);b(p(3.3),32.76,2.79)}for(const[g,p]of x)for(const[_,E]of p){const L=new Is(_,g,E.length);E.forEach((I,N)=>L.setMatrixAt(N,I)),L.receiveShadow=!0,Ge.add(L)}oo(Ge),we=n,Ge.position.set(Lr,0,el),Ge.rotation.y=Math.PI/2,Ge.updateMatrixWorld(!0)}const C3=new bh({color:3748402});R3();const za=rt(Ge,new Fi(.087,16,12),new jt({color:14004072}),0,0,0);za.visible=!1;const a0=Array.from({length:10},()=>{const n=new od(new gh({map:$a,transparent:!0,blending:jn,depthWrite:!1,opacity:.08,color:16770746}));return n.visible=!1,Ge.add(n),n});let l0="Choose a treatment";function P3(){Kc=te.resident.children.find(n=>n.name==="arin-kai"),xa=Kc.material,Ma=xa.clone(),Ma.customProgramCacheKey=()=>"mali-spa-wrap",Ma.onBeforeCompile=n=>{xa.onBeforeCompile(n),n.fragmentShader=n.fragmentShader.replace("vec3 dye=h>0.985?jacket:charcoal;",`
   float belt=abs(h-1.084);
   vec3 dye=(belt<.028 || abs(h-.623)<.012 || abs(ax-.625)<.014 || (frontPanel>.5 && abs(vCut.x-.41*(h-1.18))<.013 && h>1.1))?vec3(.17,.19,.23):vec3(.97,.89,.72);
   if(h<.61 || ax>.64)coverage=0.;
  `).replace("if(h<0.138)","if(h<0.0)")};for(let n=0;n<5;n++){const t=gn[5].resident.children.filter(i=>i.isSkinnedMesh).map(i=>{const s=i.material.clone();if(i.name==="lin"){W0(s,!0);const o=s.onBeforeCompile;s.customProgramCacheKey=()=>"mali-staff",s.onBeforeCompile=a=>{o(a),a.fragmentShader=a.fragmentShader.replace("float hem=0.80;","float hem=0.075;").replace("vec3(0.93,0.09,0.055)","vec3(.18,.235,.116)").replace("vec3(0.021,0.078,0.18)","vec3(.092,.114,.074)")}}if(/hair/i.test(i.name)&&s.color.set([2561298,3875096,1643285,9064746,1248782][n]),n>=3&&i.name==="lin"){const o=s.onBeforeCompile;s.customProgramCacheKey=()=>"mali-guest",s.onBeforeCompile=a=>{o(a),a.fragmentShader=a.fragmentShader.replace("vec3(.18,.235,.116)","vec3(.79,.59,.46)").replace("vec3(.092,.114,.074)","vec3(.44,.32,.29)")}}const r=new Ci(i.geometry,s);return r.name=i.name,r.frustumCulled=!1,r}),e=$n(t,!1,!0,!1,Yi[1]);Ge.add(e.resident),$r.push(e),e.resident.position.set(n===0?0:n===1?3.23:-4.1,To,n===0?24.83:n===1?18.31:21.23),e.resident.rotation.y=n===0?Math.PI:n===1?Math.PI/2:-Math.PI/2,e.walkPose(0,0)}}function nl(n){Ro=n,Kc.material=n?Ma:xa}function ya(){const n=e0(lt);if(!Ls(lt.x,lt.z)||n.z<16||se||We||qn){Ms=null,ws.hidden=!0;return}let t=1/0;Ms=null;for(const e of s0){if(n.z>26.8!=e.z>26.8||e.z>26.8&&e.x*n.x<0||e.type==="lock"&&n.z<27.18||e.type==="sauna"&&n.z<33.82)continue;const i=Math.hypot(n.x-e.x,n.z-e.z);i<e.range&&i<t&&(t=i,Ms=e)}if(ws.hidden=!Ms||!pi.hidden,Ms){const e=Ms,i=e.type==="lock"?br?"Unlock suite":"Lock suite":e.type==="change"?Ro?"Wear street clothes":"Change into spa wrap":e.label;ws.textContent=i+(de?"":" [E]")}}function Bh(){if(pi.hidden=!0,Yn(),!Cn)return;const{saved:n,angle:t,wasDressed:e,wet:i}=Cn;Se.add(te.resident),te.resident.rotation.set(0,t,0),lt.copy(n),yt.rotation.copy(Cn.view),i&&nl(e),Cn=null,za.visible=!1;for(const s of a0)s.visible=!1;for(const s of zh)s.rain.visible=!1;qh.style.display="",te.walkPose(0,0),hi(0,0,0)}function c0(){if(Cn||!pi.hidden){Bh();return}ya();const n=Ms;if(!n)return;if(n.type==="lock"){br=br?0:Math.sign(n.x),ya();return}if(n.type==="change"){nl(!Ro),ya();return}const t=n.type==="desk"?["Thai • right mats","Foot • left chairs","Oil • private suites","Bath & sauna • suites"]:n.type==="private"?["Oil massage","Aromatherapy","Herbal compress","Head & shoulders"]:n.type==="thai"?["Traditional Thai","Back & shoulders","Leg massage"]:n.type==="foot"?["Foot massage","Reflexology"]:null;if(Yn(),document.pointerLockElement===En&&document.exitPointerLock(),!t){Ef(n,n.label);return}w3.textContent=n.type==="desk"?"BAAN MALI  •  Treatment guide":n.label,ws.hidden=!0,pi.hidden=!1,E3.forEach((e,i)=>{e.hidden=i>=t.length,e.textContent=t[i]||"",e.onclick=()=>{pi.hidden=!0,n.type==="desk"?l0=t[i]:Ef(n,t[i])}})}function Ef(n,t){const e=["bath","shower","sauna"].includes(n.type);Cn={...n,name:t,wet:e,wasDressed:Ro,saved:lt.clone(),view:yt.rotation.clone(),angle:te.resident.rotation.y,start:kt},Ge.add(te.resident),e&&nl(!0),qh.style.display="none",ws.hidden=!1,ws.textContent="Finish • "+t}ws.onclick=c0;document.querySelector("#spaClose").onclick=Bh;function Tf(n,t,e){const{arm:i,elbow:s}=n.limbs[t],r=t?1:-1,o=n.reach.clone();o.x*=r;const a=i.parent.worldToLocal(e).sub(i.position),l=s.position.length(),c=o.length(),h=Dt.clamp(a.length(),.14,l+c-.001);a.normalize();const u=(h*h+l*l-c*c)/(2*h),f=new U(r,-.3,0);f.addScaledVector(a,-f.dot(a)).normalize().multiplyScalar(Math.sqrt(Math.max(0,l*l-u*u))).addScaledVector(a,u),i.quaternion.setFromUnitVectors(s.position.clone().normalize(),f.clone().normalize()),s.quaternion.setFromUnitVectors(o.normalize(),a.multiplyScalar(h).sub(f).normalize().applyQuaternion(i.quaternion.clone().invert()))}function I3(){const n=e0(lt),t=To;if(Ge.visible=lt.z<-42,!Ls(lt.x,lt.z))return;const e=Cn;n.z<26.4&&Ro&&nl(!1);for(const{s:h,door:u}of i0){const f=br!==h&&Math.abs(n.z-26.8)<1.72&&Math.abs(n.x-h*2.08)<1.48;u.position.x=h*(f?3.86:2.08)}Ds.textContent=se?"BAAN MALI  /  Return drink to use spa":e?"BAAN MALI  /  "+e.name:n.z<16?"BAAN MALI  /  SPA ↑":n.z<26.8?"BAAN MALI  /  "+l0:"SUITE 0"+(n.x>0?1:2)+(br?"  •  Locked":""),Kn.visible=!1,Ae.position.set(lt.x,n.y+.92,lt.z),Ae.color.set(16768942),Ae.intensity=4,bi.forEach((h,u)=>{h.position.copy(Yr(u%2?3.45:-3.45,t+2.79,[19.4,22.5,29.8,34][u])),h.color.set(16760952),h.intensity=9}),Vt.intensity=0;for(const{s:h,water:u,rain:f}of zh)if(u.position.y=t+.51+.008*Math.sin(kt*2.7),f.visible=e?.type==="shower"&&Math.sign(e.x)===h,f.visible){for(let d=0;d<f.count;d++)ye.position.set(h*4.95+.213*Math.sin(d*23),t+2.45-(kt*3.72+d*.357)%2.35,35.83+.211*Math.cos(d*3.45)),ye.scale.set(.009,.15,.009),ye.updateMatrix(),f.setMatrixAt(d,ye.matrix);f.instanceMatrix.needsUpdate=!0,f.frustumCulled=!1}for(let h=0;h<$r.length;h++){const u=$r[h];if(u.idleNPC(kt+h),h>=3){const f=h===3;if(u.resident.visible=n.z<26.7&&(!e||(f?e.type!=="foot":e.type!=="thai")),!u.resident.visible)continue;const d=u.resident;if(u.footShadow&&(u.footShadow.visible=!1),f){d.position.set(5.19,t-.24,18.31),d.rotation.set(0,-Math.PI/2,0),u.sitPose();for(const x of u.limbs)x.knee.rotation.x=.31,x.hip.rotation.x=-1.56}else d.position.set(-5.52,t+.564,20.34),d.rotation.set(Math.PI/2,Math.PI/2,0,"YXZ");for(let x=0;x<2;x++){const M=.073*Math.cos(kt*2+x);Tf($r[h-2],x,f?Yr(4.13+M,t+.74,18.31+.08*(x?1:-1)):d.localToWorld(new U(x?.08:-.08,1.23+M,-.14)))}continue}if(h){if(u.resident.visible=n.z<26.7,u.resident.position.set(h===1?3.23:-4.17,t+(h===1?-.47:0),h===1?18.31:20.88),u.resident.rotation.set(0,h===1?Math.PI/2:-Math.PI/2,0),u.walkPose(0,0),h===1&&u.sitPose(),u.footShadow&&(u.footShadow.visible=!1),h===2){u.resident.position.y=t-.42;for(const f of u.limbs)f.hip.rotation.x=-.92,f.knee.rotation.x=2.18}for(const[f,d]of u.limbs.entries())d.arm.rotation.z=f?-1.36:1.36,d.elbow.rotation.z=f?-.112:.112}}if(!e)return;const{type:i,name:s}=e,r=Math.sign(e.x),o=e.z,a=kt-e.start;e.wet&&a0.forEach((h,u)=>{const f=(a*.34+u*.179)%1;h.visible=!0,h.position.set(r*((i==="bath"?4.59:i==="sauna"?2.3:4.94)+.27*Math.sin(u*4+a)),t+(i==="bath"?.52:i==="sauna"?.89:.08)+f*1.22,i==="sauna"?34.37:i==="bath"?32.94:35.81),h.scale.setScalar(.27+.69*f),h.material.opacity=.12*Math.sin(f*Math.PI)});const l=te.resident;l.visible=!0,te.footShadow.visible=!1,te.walkPose(0,0);const c=(h,u,f,d,x,M)=>{yt.position.copy(Yr(h,t+u,f)),yt.lookAt(Yr(d,t+x,M))};if(i==="shower"){l.position.set(r*4.95,t+.03,35.83),l.rotation.set(0,Math.PI,0);for(const h of te.limbs)h.arm.rotation.x=-1.5+.25*Math.sin(a*2),h.elbow.rotation.x=-1.23;c(r*4.47,1.73,33.65,r*4.95,1.15,35.82)}else if(i==="bath"||i==="sauna"){const h=i==="bath";if(te.sitPose(),l.position.set(r*(h?5.26:1.44),t+(h?-.69:-.44),h?32.94:35.79),l.rotation.set(0,h?-r*Math.PI/2:Math.PI,0),h){for(const u of te.limbs)u.knee.rotation.x=.35,u.hip.rotation.x=-1.73;c(r*3.14,1.91,34.15,r*4.9,.65,32.94)}else c(r*1.27,1.77,33.95,r*1.39,.78,35.67)}else{const h=i==="foot",u=i==="private",f=$r[h?1:2];if(f.resident.visible=!0,f.walkPose(0,0),h){f.sitPose(),l.position.set(5.19,t-.21,o),l.rotation.set(0,-Math.PI/2,0),te.sitPose();for(const d of te.limbs)d.knee.rotation.x=.29,d.hip.rotation.x=-1.55;f.resident.position.set(3.23,t-.47,o),c(3.25,1.74,o-1.56,4.33,.91,o)}else{const d=u?.89:.428,x=s.includes("Leg")?-.46:s.includes("Head")?.55:.23;if(l.position.set(u?r*4.72:-5.52,t+d+.142,u?28.65:o),l.rotation.set(Math.PI/2,u?0:Math.PI/2,0,"YXZ"),f.resident.position.set(u?r*4.23:-4.57+x,t+(u?0:-.42),u?29.6+x:o+.49),f.resident.rotation.set(0,u?r*Math.PI/2:Math.PI,0),!u)for(const M of f.limbs)M.hip.rotation.x=-.92,M.knee.rotation.x=2.18;u?c(r*3.26,2.26,28.12,r*4.6,1.11,29.6):c(-2.78,1.88,o-.86,-4.55,.86,o)}for(let d=0;d<2;d++){const x=s.includes("Oil")?1.5:s.includes("Aroma")?1.13:s.includes("Herbal")?1.94:s.includes("Reflex")?4.1:2.85,M=Math.sin(a*x+d*(s.includes("Thai")?.28:2.4)),v=h?.09:s.includes("Leg")?.53:s.includes("Head")?1.51:1.2,m=new U((d?1:-1)*.086,v+.095*M,h?.08:-.139-.02*M);s==="Herbal compress"&&d===0&&(za.visible=!0,m.z-=.09,za.position.copy(Ge.worldToLocal(l.localToWorld(m.clone())))),Tf(f,d,h?Yr(4.13+.06*M,t+.74,o+(d?1:-1)*.09):l.localToWorld(m))}}}const h0=document.querySelector("#pad"),kh=document.querySelector("i"),Es=new ct,Ei=new Set;let Mo=-1,yo=-1,Yc=0,Jc=0;const lt=new U,ao=document.querySelector("#djMusic");let wn,Ki,u0,Zc=!1,ts=!1,Vh=0;function Hh(){ts||!window.AudioContext||(wn||(wn=new AudioContext,Ki=wn.createGain(),Ki.gain.value=0,Ki.connect(wn.destination)),wn.state!=="running"&&wn.resume().catch(()=>{}))}for(const n of["pointerdown","touchend","keydown"])document.addEventListener(n,Hh,{passive:!0});async function U3(){Zc=!0;try{const n=await fetch("./assets/moon/night.mp3");if(!n.ok)throw Error("DJ audio unavailable");const t=await wn.decodeAudioData(await n.arrayBuffer()),e=wn.createBufferSource();e.buffer=t,e.loop=!0,e.loopEnd=Math.min(30,t.duration),e.connect(Ki),e.start(),u0=e}catch(n){console.warn(n),ts=!0}finally{Zc=!1}}function Gh(n){Vh=n,ao.hidden=n<=0;const t=wn?.state!=="running",e=ts||t?"Play DJ":"Mute DJ";if(ao.textContent!==e&&(ao.textContent=e),!Ki)return;n>0&&!u0&&!Zc&&!ts&&U3();const i=ts||document.hidden?0:n;Ki.level!==i&&(Ki.level=i,Ki.gain.setTargetAtTime(i,wn.currentTime,.12))}ao.onclick=()=>{ts=!ts&&wn?.state==="running",Hh(),Gh(Vh),ao.blur()};document.addEventListener("visibilitychange",()=>{document.hidden?wn?.suspend().catch(()=>{}):!ts&&wn&&Hh(),Gh(Vh)});const Qc=document.querySelector("#viewMode"),Rf=document.querySelector("#jump"),Ts=document.querySelector("#sprint");let te,ei=!1,We=0,qn=0,to=3.05,Wh=-1;const lo=document.querySelector("#seat"),qh=document.querySelector("#actions");let he=null;const Cf=new U,Pf=new Mn;function f0(){if(We||qn)return null;let n=null,t=1/0;for(const e of ai){const i=e.x-lt.x,s=e.z-lt.z,r=i*i+s*s;r>e.range*e.range||r>=t||!e.roof&&!e.yard&&!e.lounge&&e.sofa&&s*Math.cos(e.yaw)>0||!e.nova&&!e.sofa&&i*Math.sin(e.yaw)<0||(t=r,n=e)}return n}const Co=new sd;Co.background=new It(464152);const Bn=new Th(-1,1,1,-1,.01,5);Bn.position.y=2;Bn.up.set(0,0,-1);Bn.lookAt(0,0,0);const d0=new Ja(16774109,5.2,5);d0.position.set(-.28,1.45,-.24);const p0=new fd(14282495,1.1);p0.position.set(1,2,.45);Co.add(d0,p0,new ud(16775922,11714244,1.34));const Ti=new _e;Co.add(Ti);const L3=new jt({color:15121272}),$c=rt(Ti,new fn(.006,.014,.97,16),L3,-.53,.052,0);$c.rotation.z=-Math.PI/2;const m0=rt(Ti,ue,new Wt({color:7458798}),-.039,.052,0);m0.scale.set(.012,.013,.012);const g0=Wc(Ti,[new U(0,.043,0),new U(1,.043,0)],new u1({color:16775646,dashSize:.024,gapSize:.015}));g0.computeLineDistances();const v0=rt(Ti,new In(Ze,.0017,6,32),Wd,0,.043,0);v0.rotation.x=Math.PI/2;const x0=document.querySelector("#snooker"),Xh=document.querySelector("#playCue"),il=document.querySelector("#power"),M0=document.querySelector("#strike"),D3=document.querySelector("#score"),N3=document.querySelector("#notice");let qe=null,si=0,Ar=-1;function y0(){const n=kn(lt.x,lt.z);if(!n?.table||se||he||We||qn)return null;const t=Math.max(0,Math.abs(Math.abs(lt.x)-9.75)-1.18),e=Math.max(0,Math.abs(lt.z-n.z)-.67);return Math.hypot(t,e)<.87?n.table:null}function _0(){if(!Xn||qe)return;const n=y0();n&&(Yn(),document.pointerLockElement===En&&document.exitPointerLock(),qe=n,n.saved=n.root.position.clone(),Co.add(n.root),n.root.position.set(0,0,0),n.root.rotation.y=0,si=-.03,il.value="65",document.body.classList.add("atTable"),x0.hidden=!1,Ds.style.display="none",sl())}function S0(){if(!qe)return;const n=qe;n.venue.front.add(n.root),n.root.position.copy(n.saved),n.root.rotation.y=Math.PI/2,qe=null,Ar=-1,Yn(),document.body.classList.remove("atTable"),x0.hidden=!0,Ds.style.display=""}function sl(){const n=qe;D3.textContent="Score "+n.score+"   ·   Shots "+n.shots+"   ·   "+(n.target===8?"Finished":"On "+(n.target?$y[n.target]:"any colour")),N3.textContent=n.rolling?"Balls in motion":n.message,M0.disabled=n.rolling||n.target===8}function b0(){const n=qe;if(!n||n.rolling||n.target===8)return;const t=.16+Number(il.value)*.037;Object.assign(n,{first:0,pots:[],rolling:!0,remainder:0}),n.shots++,n.balls[0].vx=Math.cos(si)*t,n.balls[0].vz=Math.sin(si)*t,sl()}function F3(){const n=qe;if(n){for(const t of n.balls)Object.assign(t,{x:t.hx,z:t.hz,vx:0,vz:0,out:!1});Object.assign(n,{target:1,score:0,shots:0,rolling:!1,message:"Drag to aim"}),si=-.03,Xd(n),sl()}}document.querySelector("#ccw").onclick=()=>{si-=.004};document.querySelector("#cw").onclick=()=>{si+=.004};de&&(Xh.textContent="Play snooker");Xh.onclick=_0;M0.onclick=b0;document.querySelector("#rack").onclick=F3;document.querySelector("#leaveCue").onclick=S0;function A0(n){if(!qe||qe.rolling)return;const t=sn?n.clientY:n.clientX,e=sn?innerWidth-n.clientX:n.clientY,i=sn?innerHeight:innerWidth,s=sn?innerWidth:innerHeight,r=qe.balls[0],o=(2*t/i-1)*Bn.right-r.x,a=(2*e/s-1)*Bn.top-r.z;Math.hypot(o,a)>.012&&(si=Math.atan2(a,o))}function O3(n){const t=qe,e=sn?innerHeight:innerWidth,i=sn?innerWidth:innerHeight,s=Math.max(2.48*i/e,1.35*i/Math.max(100,i-112));if(Bn.top=s/2,Bn.bottom=-s/2,Bn.right=s*e/i/2,Bn.left=-Bn.right,Bn.updateProjectionMatrix(),t.rolling){for(t.remainder+=n;t.rolling&&t.remainder>=1/300;)a3(t,1/300),t.remainder-=1/300;Xd(t),t.rolling||sl()}if(Ti.visible=!t.rolling&&t.target!==8,Ti.visible){$c.position.x=-.533-Number(il.value)*.0012,m0.position.x=$c.position.x+.49;const r=t.balls[0],o=Math.cos(si),a=Math.sin(si);Ti.position.set(r.x,0,r.z),Ti.rotation.y=-si;let l=Math.min((Sr-Ze-Math.sign(o)*r.x)/Math.abs(o),(Pi-Ze-Math.sign(a)*r.z)/Math.abs(a));for(const c of t.balls){if(c===r||c.out)continue;const h=c.x-r.x,u=c.z-r.z,f=h*o+u*a,d=h*a-u*o;f>0&&Math.abs(d)<2*Ze&&(l=Math.min(l,f-Math.sqrt(4*Ze*Ze-d*d)))}g0.scale.x=v0.position.x=Math.max(.001,l)}tn.render(Co,Bn)}const w0=document.querySelector("#drinks"),_a=document.querySelector("#grab"),E0=document.querySelector("#cycleDrink"),th=document.querySelector("#putBack"),Je=new _e;Se.add(Je);let se=null,Vn=[],Rs=null,mn=0,ha=null;function _o(){const n=kn(lt.x,lt.z);if(ha!==n){if(ha)for(const s of ha.servings)s.item.visible=s===se,s.base.visible=!1;ha=n}if(Vn=[],n)for(const s of n.servings){const r=Math.hypot(lt.x-s.x,lt.z-s.z);s.base.visible=r<7,s.item.visible=s===se||r<7,r<1.56&&!We&&!qn&&(s.dist=r,Vn.push(s))}Vn.sort((s,r)=>s.dist-r.dist),Vn.includes(Rs)||(Rs=null);const t=se||Rs||Vn[0];if(w0.hidden=!t,!t)return;const e=Us[t.id][0],i=(se?mn?"Drinking…":se.remaining?"Drink · "+e+"  "+se.remaining+"/3":"Empty · "+e:"Pick up · "+e)+(de?"":" [G]");_a.textContent!==i&&(_a.textContent=i),_a.disabled=!!se&&(!se.remaining||!!mn),E0.hidden=!!se||Vn.length<2,th.hidden=!se,th.disabled=!!mn}function T0(){if(!(!Xn||qe||mn)){if(se)se.remaining&&(mn=1.48);else{if(_o(),se=Rs||Vn[0],!se)return;se.item.visible=!1,Je.add(se.item),se.item.visible=!0,se.item.position.set(0,0,0),Rs=null,P0(0)}_o(),se&&(se.item.visible=!0)}}function R0(){if(!se||mn||qe)return;const n=se;n.base.parent.add(n.item),n.item.position.copy(n.base.position),n.item.position.y+=.004,n.item.rotation.set(0,0,0),n.remaining=3,n.item.children[xo[n.id].liquid].scale.y=1,n.item.children[xo[n.id].liquid].visible=!0;const{arm:t,elbow:e}=te.limbs[0];t.rotation.set(0,0,1.37),e.rotation.set(0,0,.112),n.item.visible=n.base.visible,se=null,Je.visible=!1,_o()}function C0(){!se&&Vn.length>1&&(Rs=Vn[(Vn.indexOf(Rs||Vn[0])+1)%Vn.length],_o())}_a.onclick=T0;E0.onclick=C0;th.onclick=R0;function P0(n){if(!se)return;const t=Us[se.id][6],e=Kd[t],i=mn;mn=Math.max(0,mn-n),i>.58&&mn<=.58&&se.remaining--;const s=Dt.smoothstep,r=s(1.48-mn,0,.55)*s(mn,0,.5),o=se.item.children[xo[se.id].liquid];o.scale.y=Dt.damp(o.scale.y,se.remaining/3,12,n),o.visible=o.scale.y>.018,Je.visible=!0,se.item.visible=!0;const{resident:a,limbs:l}=te,c=-r*(t>=3?1.08:1.4),h=e*.38;if(ei||!a.visible){Je.position.set(.176-.15*r,-.236+(.17-e*Math.cos(c*.82))*r-.04*Math.sin(r*Math.PI),-.39+(.267-e*Math.sin(-c*.82))*r),Je.position.applyQuaternion(yt.quaternion).add(yt.position),Je.quaternion.copy(yt.quaternion),Je.rotateX(-c*.82),Je.rotateY(-.25*(1-r));return}const{arm:u,elbow:f}=l[0],d=u.parent,x=new U(-.26,he?1.27:1.136,.315),M=new U(-.01,1.558,.114);x.lerp(M.add(new U(0,-e*Math.cos(c),-e*Math.sin(c))),r);const m=x.clone().add(new U(-.024,h*Math.cos(c),h*Math.sin(c))).sub(u.position),y=m.length(),b=f.position.length(),S=.338;m.normalize();const w=(b*b+y*y-S*S)/(2*y),A=new U(-.65,-1,0);A.addScaledVector(m,-m.dot(A)).normalize();const P=A.multiplyScalar(Math.sqrt(Math.max(0,b*b-w*w))).addScaledVector(m,w);u.quaternion.setFromUnitVectors(f.position.clone().normalize(),P.clone().normalize());const R=m.multiplyScalar(y).sub(P).normalize().applyQuaternion(u.quaternion.clone().invert());f.quaternion.setFromUnitVectors(new U(-1,0,0),R),Je.position.copy(x).add(d.position).multiply(a.scale).applyQuaternion(a.quaternion).add(a.position),Je.quaternion.copy(a.quaternion),Je.rotateX(c),Je.rotateY(.36)}function I0(){_o(),Xh.hidden=!y0();const n=he||f0();if(lo.hidden=!n,!n)return;const t=(he?"Stand up":n.sofa?"Sit on sofa":"Sit on chair")+(de?"":"  [E]");lo.textContent!==t&&(lo.textContent=t)}function U0(){if(Xn){if(he)he=null,lt.copy(Cf),yt.rotation.copy(Pf),te.resident.rotation.y=yt.rotation.y+Math.PI;else{const n=f0();if(!n)return;Cf.copy(lt),Pf.copy(yt.rotation),he=n,to=3.05,lt.set(n.x,n.top+1.6-.88,n.z),te.resident.rotation.y=n.yaw,yt.rotation.set(ei?-.08:-.22,n.yaw+(ei?Math.PI:n.sofa?-.72:n.angle),0,"YXZ")}qh.style.display=he?"none":"",Yn(),I0(),hi(0,0,0)}}lo.onclick=()=>{lo.blur(),U0()};function L0(){rn&&rl(),Xn&&(ei=!ei,he&&(yt.rotation.y=he.yaw+(ei?Math.PI:he.sofa?-.72:he.angle)),Qc.textContent=ei?"Third person":"First person",yt.rotation.x=Dt.clamp(yt.rotation.x,-1.1,ei?1.3:.34),hi(0,0,0))}function D0(){Xn&&!Cn&&pi.hidden&&!he&&We===0&&qn===0&&(qn=4.85)}Qc.onclick=()=>{Qc.blur(),L0()};Rf.onclick=()=>{Rf.blur(),D0()};Ts.onpointerdown=n=>{Xn&&(Ts.setPointerCapture(n.pointerId),Wh=n.pointerId,Ts.classList.add("active"))};function N0(){Wh=-1,Ts.classList.remove("active")}Ts.onlostpointercapture=Ts.onpointercancel=Ts.onpointerup=N0;const Jr=new U,rr=new U;function hi(n,t,e){Ns&&j0(Ns);const{resident:i,walkPose:s,idleNPC:r,footShadow:o}=te,a=Math.hypot(t,e),l=a/Math.max(.001,n);if(a>1e-5){const h=Math.atan2(t,e)-i.rotation.y;i.rotation.y+=Math.atan2(Math.sin(h),Math.cos(h))*(1-Math.exp(-18*n))}if((qn||We)&&(We+=n*(qn-7.5*n),qn-=15*n,We<=0&&(qn=We=0)),i.position.set(lt.x,lt.y-1.6+We,lt.z),o.position.y=.009-We/i.scale.y,o.material.opacity=.81-.39*We,o.visible=!he,he?te.sitPose():s(a,l,We),r(kt),ei){i.visible=!1,yt.position.copy(lt),yt.position.y+=We;return}rr.copy(lt),rr.y+=We*.68-.42,Jr.set(0,0,1).applyQuaternion(yt.quaternion);let c=3.05;for(let h=.12;h<=3.12;h+=.1){const u=rr.x+Jr.x*h,f=rr.y+Jr.y*h,d=rr.z+Jr.z*h;if(lt.x<-13.5&&kn(lt.x,lt.z)?.skyBar){if(Math.abs(d+12)>3.68||u<-48.58||f<kd(u,d)+.08||!he&&!eo(u,d)||u>-14&&f>3.03){c=Math.max(0,h-.14);break}continue}if(he?.yard){if(Math.abs(d-4)>3.68||u<14||f<.56||f>3.8){c=Math.max(0,h-.12);break}continue}if(he?.nova){if(Math.hypot(u-45,d-Jt[7].z-Ln)<4.25||f>xe+5.5){c=Math.max(0,h-.12);break}continue}if(he&&he.top<0){if(Math.abs(d-kn(he.x,he.z).z)>3.45||u<22||u>32.4||f>xe+3.8){c=Math.max(0,h-.12);break}continue}if(he){if(Math.abs(u)>13.6||Math.abs(d-kn(he.x,he.z).z)>3.55||f<.65||f>3.05){c=Math.max(0,h-.12);break}continue}if(lt.x>14.5&&kn(lt.x,lt.z)?.yard&&f<.52){c=Math.max(0,h-.13);break}if(u>13.55&&kn(u,d)?.underground){const x=u-5,M=kn(u,d)?.casino&&x>28.5?xe+5.58:x<17?Da(x)+2.77:xe+3.87;if(!eo(u,d)||f<(kn(u,d)?.casino&&x>=17?xe:Da(x))+.16||f>M){c=Math.max(0,h-.17);break}continue}if(Ls(u,d)||Ls(lt.x,lt.z)){const x=o0(u-Lr);if(!eo(u,d)||f>x+3.34||f<x+.1){c=Math.max(0,h-.12);break}continue}if(d>9.8||d<-73.8||f<lt.y-1.28||Math.abs(u)>4.55&&(f>3.02||!eo(u,d))){c=Math.max(0,h-.16);break}}to=Math.min(c,Dt.damp(to,c,9,n)),i.visible=to>.76,yt.position.copy(rr).addScaledVector(Jr,to)}yt.rotation.order="YXZ";function Yn(){N0(),Ei.clear(),yo=Mo=-1,Es.set(0,0),kh.style.transform=""}function F0(){Yn(),lt.set(.25,1.61,6.78),yt.position.copy(lt),yt.rotation.set(-.16,.064,0,"YXZ"),We=qn=0,te&&(te.resident.rotation.y=Math.PI+.064,hi(0,0,0))}F0();const En=tn.domElement,z3=document.querySelector("footer");let Ba=!En.requestPointerLock;function jh(){const n=document.pointerLockElement===En?"Mouse to look　 /　 Esc to release":Ba?"Drag to look":"Click to enable mouse look";z3.textContent="WASD to walk　 /　 "+n+"　 /　 Shift to run　 /　 Space to jump　 /　 V for view"}function O0(n,t,e){rn||Cn||!pi.hidden||(yt.rotation.y-=n*e,yt.rotation.x=Dt.clamp(yt.rotation.x-t*e,-1.3,ei?1.3:.34))}function eh(){Ba=!0,jh()}document.addEventListener("pointerlockchange",()=>{Yn(),jh()});document.addEventListener("pointerlockerror",eh);document.addEventListener("mousemove",n=>{document.pointerLockElement===En&&O0(n.movementX,n.movementY,.0023)});jh();Ph();window.onresize=Ph;if(de){let n=function(){document.fullscreenElement||document.webkitFullscreenElement?e():t?.unlock?.(),i()};const t=window.screen?.orientation;async function e(){try{await t?.lock?.("landscape")}catch{}}const i=()=>requestAnimationFrame(Ph);document.addEventListener("fullscreenchange",n),document.addEventListener("webkitfullscreenchange",n),t?.addEventListener?.("change",i),window.visualViewport?.addEventListener("resize",i),e()}window.onblur=()=>{Yn(),document.pointerLockElement===En&&document.exitPointerLock()};const B3=document.querySelector("#novaReels"),k3=[0,1,2].map(n=>document.querySelector("#reel"+n));function z0(n){k3.forEach((t,e)=>{t.textContent="♦♣♥♠7"[n[e]],t.style.color=["#a30d26","#1d3155","#b51d35","#132544","#ae5511"][n[e]],t.animate?.([{transform:"translateY(-12%)",filter:"blur(7px)"},{transform:"translateY(5%)",offset:.8},{transform:"none",filter:"none"}],240+125*e)})}const So=document.querySelector("#pitPlay"),B0=document.querySelector("#casinoUI"),ka=document.querySelector("#pitResult"),V3=document.querySelector("#balance"),k0=document.querySelector("#betA"),nh=document.querySelector("#betB");let wr=200,Oe=-1,bo=[],An=[],or=[],pr=0;const If=[["Red","Black"],["Deal"],["Spin"],["Player","Banker"],["Higher","Lower"],["Deal"],["Seven","Other"],["Spin"]],ur=n=>n%13+1,Ai=n=>"A23456789TJQK"[n%13]+"♠♥♦♣"[Math.floor(n/13)],zn=()=>bo.splice(Math.floor(Math.random()*bo.length),1)[0],ps=n=>Math.floor(Math.random()*n);function ar(n){let t=n.reduce((e,i)=>e+Math.min(10,ur(i)),0);return t<=11&&n.some(e=>ur(e)===1)&&(t+=10),t}function Sa(n,t=""){k0.textContent=n,nh.hidden=!t,nh.textContent=t,V3.textContent=wr+" chips  •  Free play"}function Kh(){if(wr<10){Sa("Refill 200 free chips");return}Oe===4?(pr=zn(),Sa("Higher than "+Ai(pr),"Lower than "+Ai(pr))):Sa(If[Oe][0],If[Oe][1])}function Wi(n,t){wr+=t,ka.textContent=n+"  ·  "+(t>0?"+"+t:t===0?"Push":t),An=[],Kh()}function V0(n){if(Oe<0)return;if(wr<10){wr=200,ka.textContent="Free refill",Kh();return}const t=(e,i)=>Wi(e,i?10:-10);if(An.length||(bo=Array.from({length:52},(e,i)=>i)),Oe===0){const e=ps(37),i=[1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36].includes(e);t(e+(e?i?" Red":" Black":" Green"),e!==0&&i!==n)}else if(Oe===1){if(An.length?n||An.push(zn()):(An=[zn(),zn()],or=[zn(),zn()]),!n&&ar(An)<21){ka.textContent=An.map(Ai).join(" ")+" ("+ar(An)+")  •  Dealer "+Ai(or[0]),Sa("Hit","Stand");return}for(;ar(or)<17&&ar(An)<=21;)or.push(zn());const e=ar(An),i=ar(or);Wi(An.map(Ai).join(" ")+" ("+e+") vs "+or.map(Ai).join(" ")+" ("+i+")",e>21?-10:i>21?10:10*Math.sign(e-i))}else if(Oe===2){const e=[ps(5),ps(5),ps(5)];z0(e),Wi(e.map(i=>"♦♣♥♠7"[i]).join("   "),[0,70,5,-10][new Set(e).size])}else if(Oe===3){const e=()=>{const r=ur(zn());return r<10?r:0};let i=(e()+e())%10,s=(e()+e())%10;if(Math.max(i,s)<8){const r=i<=5?e():-1;r>=0&&(i=(i+r)%10),(r<0?s<=5:s<=2||s===3&&r!==8||s===4&&r>=2&&r<=7||s===5&&r>=4&&r<=7||s===6&&r>=6&&r<=7)&&(s=(s+e())%10)}Wi("Player "+i+"  /  Banker "+s,10*Math.sign(i-s)*(n?-1:1))}else if(Oe===4){bo.splice(pr,1);const e=zn();Wi(Ai(pr)+" → "+Ai(e),10*Math.sign(ur(e)-ur(pr))*(n?-1:1))}else if(Oe===5){const e=[zn(),zn(),zn()],i=e.map(ur).sort((o,a)=>o-a),s=e.every(o=>Math.floor(o/13)===Math.floor(e[0]/13)),r=new Set(i).size===3&&(i[2]-i[0]===2||i.join()==="1,12,13");Wi(e.map(Ai).join("  "),r&&s?400:i[0]===i[2]?300:r?60:s?30:new Set(i).size===2?10:-10)}else if(Oe===6){const e=ps(6)+1,i=ps(6)+1;Wi(e+" + "+i+" = "+(e+i),e+i===7?n?-10:50:n?2:-10)}else{const e=[0,5,0,10,0,15,0,50][ps(8)];Wi("Wheel landed on "+e,e-10)}}function Yh(){if(lt.x<22.2||he||We)return;const n=t=>Math.hypot(lt.x-5-t.d,lt.z-Jt[7].z-t.x)<2.45;return Na.find(n)||Nh.find(n)}function H0(){const n=Yh();!n||Oe>=0||(Yn(),document.pointerLockElement===En&&document.exitPointerLock(),Oe=n.i,B3.hidden=Oe!==2,Oe===2&&z0([4,4,4]),B0.hidden=!1,So.hidden=!0,document.querySelector("#pitName").textContent=n.name,ka.textContent=["Pick a colour • zero loses","Reach 21 without going over","Pair +5 • triple +70","Closest to nine wins","Ace low • ties push","Pair or better wins","Seven +50 • Other +2","Spin for up to 50 chips"][Oe],bo=Array.from({length:52},(t,e)=>e),Kh())}function G0(){An.length&&(wr-=10),Oe=-1,An=[],B0.hidden=!0,Yn()}k0.onclick=()=>V0(!1);nh.onclick=()=>V0(!0);So.onclick=H0;document.querySelector("#pitExit").onclick=G0;window.onkeydown=n=>{if(Cn||!pi.hidden){!n.repeat&&(n.code==="Escape"||n.code==="KeyE")&&Bh();return}if(Xn&&Ls(lt.x,lt.z)&&n.code==="KeyE"&&!n.repeat){c0();return}if(Oe>=0){n.code==="Escape"&&G0();return}if(Xn&&n.code==="KeyP"&&!n.repeat&&Yh()){H0();return}if(!(!Xn||n.altKey||n.ctrlKey||n.metaKey)){if(qe){if(n.code==="Escape")S0();else{if(n.target===il)return;n.code==="Space"&&n.target?.tagName!=="BUTTON"?(n.preventDefault(),n.repeat||b0()):(n.code==="ArrowLeft"||n.code==="ArrowRight")&&(si+=n.code==="ArrowLeft"?-.004:.004)}return}if(n.code==="KeyG"||n.code==="KeyB"||n.code==="KeyR"){n.repeat||(n.code==="KeyG"?T0:n.code==="KeyB"?C0:R0)();return}if(n.code==="KeyC"&&!n.repeat){rl();return}if(n.code==="KeyP"){n.repeat||_0();return}if(n.code==="KeyE"){n.repeat||U0();return}if(n.code==="Space"){if(n.target?.tagName==="BUTTON"&&document.pointerLockElement!==En)return;n.preventDefault(),n.repeat||D0()}else n.code==="KeyV"?n.repeat||L0():Ei.add(n.code)}};window.onkeyup=n=>Ei.delete(n.code);window.onpointerdown=n=>{if(!(Cn||!pi.hidden)&&!(Oe>=0)){if(qe){n.target===En&&(Ar=n.pointerId,En.setPointerCapture(Ar),A0(n));return}if(Xn&&!n.target.closest("button")){if(n.pointerType==="mouse"&&n.target===En&&!Ba){if(n.button!==0||document.pointerLockElement===En)return;try{Promise.resolve(En.requestPointerLock()).catch(eh)}catch{eh()}if(!Ba)return}h0.contains(n.target)?yo=n.pointerId:(Mo=n.pointerId,Yc=n.clientX,Jc=n.clientY),n.target.setPointerCapture(n.pointerId)}}};window.onpointermove=n=>{if(qe){n.pointerId===Ar&&A0(n);return}if(n.pointerId===Mo){const t=n.clientX-Yc,e=n.clientY-Jc;O0(sn?e:t,sn?-t:e,.005),Yc=n.clientX,Jc=n.clientY}if(n.pointerId===yo){const t=h0.getBoundingClientRect(),e=n.clientX-t.x-54,i=n.clientY-t.y-54;Es.set(sn?i:e,sn?-e:i).divideScalar(42).clampLength(0,1),kh.style.transform="translate("+Es.x*42+"px,"+Es.y*42+"px)"}};window.onpointercancel=window.onpointerup=n=>{n.pointerId===Ar&&(Ar=-1),n.pointerId===Mo&&(Mo=-1),n.pointerId===yo&&(yo=-1,Es.set(0,0),kh.style.transform="")};const Ds=document.createElement("div");Ds.style.cssText="position:fixed;left:5%;top:calc(6% + 51px);font:600 12px system-ui;color:white;text-shadow:0 1px 4px black;pointer-events:none";document.body.append(Ds);function kn(n,t){if(n>=33.1&&t<-3.7&&t>-31.3||n>=22.15&&t<-16.01&&t>-24)return Jt[7];if(Math.abs(n)<4.3)return null;const e=Math.floor((8-t)/8);return Jt[e*2+(n>0?1:0)]}async function Uf(n){const[t,e]=(await La.get(bd(1,"base")[n])).trim().split("."),i=Uint8Array.from(atob(t),w=>w.charCodeAt(0)),s=new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip")),r=new Uint8Array(await new Response(s).arrayBuffer()),o=new DataView(r.buffer),a=o.getUint32(0,!0),l=o.getUint32(4,!0);if(8+13*a+l*2!==r.length||a>65535)throw Error("Invalid NPC data");const c=new Re,h=new Float32Array(a*3),u=new Float32Array(a*3),f=new Float32Array(a*2),d=new Float32Array(a*3),x=new Float32Array(a*3),M=(w,A)=>r[8+w*a+A]+256*r[8+(w+1)*a+A],v=(w,A)=>w>=2**(A-1)?w-2**A:w;for(let w=0;w<a;w++){const A=w*3;for(let E=0;E<3;E++)h[A+E]=v(M(2*E,w),16)/12e3,u[A+E]=v(r[8+(10+E)*a+w],8)/127;f[w*2]=M(6,w)/65535,f[w*2+1]=M(8,w)/65535;const P=h[A],R=h[A+1],g=h[A+2],p=Dt.smoothstep(R,1.43,1.53),_=Dt.smoothstep(R,1.02,1.4);d[A+1]=.005*_,d[A+2]=.006*_*(1-p),x[A]=p*(.12*g-.0072*P),x[A+2]=p*(-.12*P-.0072*g)}const m=new Uint16Array(l);let y=0;for(let w=0;w<l;w++){if(y=y+o.getUint16(8+a*13+w*2,!0)&65535,y>=a)throw Error("NPC triangle outside vertex range");m[w]=y}c.setIndex(new Ie(m,1)),c.setAttribute("position",new Ie(h,3)),c.setAttribute("normal",new Ie(u,3)),c.setAttribute("uv",new Ie(f,2)),c.morphTargetsRelative=!0,c.morphAttributes.position=[new Ie(d,3),new Ie(x,3)];const b=await new wh().loadAsync("data:image/webp;base64,"+e);b.colorSpace=ze;const S=new Ee(c,new vn({map:b,side:n?ke:Ii,alphaTest:n?.42:0,roughness:.78,emissiveMap:b,emissive:7630968}));return S.receiveShadow=!0,S}function H3(n,t){const e=n.geometry.clone(),{position:i,uv:s,normal:r}=e.attributes,o=Dt.smoothstep;for(let a=0;a<i.count;a++){const l=i.getX(a),c=i.getY(a),h=i.getZ(a),u=o(c,1.485,1.545),f=Math.exp(-(((c-1.59)/.04)**2));i.setXYZ(a,l*(1+u*(.035+.09*f)),c-.012*u,h*(1-.052*u))}if(!t){let a=function(v,m,y){const b=f.length/3,S=24;m.forEach(([w,A,P,R,g],p)=>{for(let _=0;_<=S;_++){const E=_/S*Math.PI*2,L=Math.sin(E),I=Math.cos(E);if(f.push(v*A+R*L,w,P+g*I),x.push(L,0,I),d.push(y?.3+.04*L:.776+.02*L,y?.31+(w-l)*.8:.14+(w-.06)*.093),_<S&&p>0){const N=b+p*(S+1)+_;c.push(N-S-1,N-S,N,N-S,N+1,N)}}})};const l=.689,c=[],h=new Set,u=e.index.array;for(let v=0;v<u.length;v+=3){const m=[u[v],u[v+1],u[v+2]];if(m.every(y=>y<4500)){if(m.every(y=>i.getY(y)<.689))continue;for(const y of m)i.getY(y)<.689&&h.add(y)}c.push(...m)}for(const v of h)i.setY(v,.689);const f=Array.from(i.array),d=Array.from(s.array),x=Array.from(r.array),M=[[.064,.092,-.022,.029,.033],[.105,.092,-.025,.03,.035],[.15,.092,-.024,.029,.033],[.215,.094,-.026,.035,.039],[.285,.095,-.029,.043,.047],[.345,.096,-.027,.048,.053],[.395,.096,-.019,.046,.049],[.45,.095,-.008,.041,.044],[.485,.094,.001,.043,.047],[.52,.092,.008,.046,.049],[.56,.092,.009,.048,.051],[.61,.091,.009,.054,.057],[.664,.09,.01,.059,.061],[.714,.089,.01,.062,.065]];for(const v of[-1,1])a(v,M,!1),a(v,[[.69,.09,.011,.057,.059],[.681,.09,.011,.073,.077],[.685,.09,.011,.074,.078],[.709,.09,.011,.074,.078],[.712,.09,.011,.066,.068]],!0);e.setIndex(c);for(const[v,m,y]of[["position",f,3],["uv",d,2],["normal",x,3]])e.setAttribute(v,new ie(m,y));e.morphAttributes.position=e.morphAttributes.position.map(v=>{const m=new Float32Array(f.length);return m.set(v.array),new Ie(m,3)})}return new Ee(e,n.material)}function G3(n,t){const e=new vn({color:15316848,metalness:.35,roughness:.38}),i=new vn({color:1475718,roughness:.63}),s=new vn({color:3153434,roughness:.63}),r=new vn({color:1384748});function o(h,u,f,d,x,M){const v=new Ee(u,f);return v.position.set(d,x,M),h.add(v),v}o(n,new Fi(.067,24,16),s,0,1.758,-.023).scale.set(1.06,.84,.96),o(n,new In(.048,.008,8,32),i,0,1.719,-.016).rotation.x=Math.PI/2;for(let h=0;h<6;h++){const u=o(n,new In(.059,.009,7,28),s,0,1.758,-.023);u.rotation.y=h*.53,u.scale.y=.84}for(const h of[-1,1])o(n,new In(.031,.0028,8,32),r,h*.037,1.619,.153).scale.y=.87,o(n,new Gn(.004,.004,.137),e,h*.071,1.622,.089).rotation.y=-h*.15;o(n,new Gn(.015,.003,.003),e,0,1.626,.155);const l=new Rr([[-.112,1.02,.147],[0,1.19,.181],[.102,1.419,.068],[.108,1.449,0],[.095,1.399,-.077],[-.118,1.025,-.092],[-.147,.99,.062],[-.112,1.02,.147]].map(h=>new U(...h)));o(t,new Os(l,48,.013,8),r,0,0,0);const c=o(t,new Gn(.179,.143,.07),i,-.088,1.018,.146);o(c,new Gn(.18,.066,.012),i,0,.033,.041),o(c,new Gn(.033,.023,.012),e,0,.002,.052),c.rotation.z=.14}const gn=[];function W3(){const e=new Uint16Array(131072);for(let s=0;s<128;s++)for(let r=0;r<256;r++){const o=2*Math.PI*(r/256-.5),a=Math.PI*(s/128-.5),l=(d,x,M,v)=>Math.exp(-(((o-d)/M)**2+((a-x)/v)**2)),c=l(-2.7,.19,.13,.53)*6,h=l(.25,.27,.14,.46)*5,u=l(1.98,.52,.32,.15)*7+l(-.9,.65,.4,.1)*4,f=[u+c+.14*h,u*.89+c*.14+h*.73,u*.8+.4*c+h,1];for(let d=0;d<4;d++)e[(s*256+r)*4+d]=Em.toHalfFloat(f[d])}const i=new Tr(e,256,128,Rn,Fs);return i.mapping=ba,i.needsUpdate=!0,i}const Zr=Pr?W3():null;async function qi(n,t=3,e=null){const[i,s,r]=(await ca(n,t)).split("."),o=Uint8Array.from(atob(i),b=>b.charCodeAt(0)),a=new Blob([o]).stream().pipeThrough(new DecompressionStream("gzip")),l=await new Response(a).arrayBuffer(),[c,h]=new Uint32Array(l,0,2);if(c>65535||8+c*21+h*2!==l.byteLength)throw Error("Invalid FBX part "+n);const u=new Uint8Array(l,8),f=new Re;let d=0;function x(b,S,w,A=1,P=!1){const R=new w(c*S);for(let g=0;g<S;g++){const p=d*c;for(let _=0;_<c;_++){let E=u[p+_];w===Float32Array&&(E+=256*u[p+c+_],b==="position"&&E>=32768&&(E-=65536)),R[_*S+g]=E/A}d+=w===Float32Array?2:1}f.setAttribute(b,new Ie(R,S,P))}x("position",3,Float32Array,16e3),x("uv",2,Float32Array,65535),x("normal",3,Int8Array,1,!0),x("skinIndex",4,Uint8Array),x("skinWeight",4,Uint8Array,1,!0),f.setIndex(new Ie(new Uint16Array(l.slice(8+c*21)),1));const M=async b=>{const S=await new wh().loadAsync("data:image/webp;base64,"+b);return S.anisotropy=de?2:4,S};if(t==="harpy"){const[b,S]=await Promise.all([M(s),M(r)]);b.colorSpace=ze;const w=new Ci(f,new vn({map:b,normalMap:S,normalScale:new ct(.48,.48),side:ke,roughness:.57,envMap:Zr,envMapIntensity:.54}));return w.name="harpy",w.receiveShadow=!0,w.frustumCulled=!1,w}if(t===9){const[b,S]=await Promise.all([M(s),M(r)]);b.colorSpace=S.colorSpace=ze;const w={Skin:{map:e[0].material.map,normalMap:e[0].material.normalMap,normalScale:new ct(.5,.5)},Eyes:{map:e[1].material.map,roughness:.21},"Honey brown":{color:8737586},Ivory:{map:b,roughness:.39},Sand:{map:S,roughness:.72},Camel:{color:10844245,roughness:.32},Sash:{color:7357222},Brass:{color:16235878,metalness:.78,roughness:.23},Scarf:{color:15911835}};let A=0;const P=xd.groups.map(([g,p],_)=>(f.addGroup(A,p,_),A+=p,new vn({side:ke,roughness:.55,envMap:Zr,envMapIntensity:.5,...w[g]})));if(A!==h)throw Error("Invalid Mira material groups");const R=new Ci(f,P);return R.name="mira",R.receiveShadow=!0,R.frustumCulled=!1,R}const v=await M(n==="body"?await ca(Ih?"ultra":"skin"):s);v.colorSpace=ze;const m=n==="body"?new l1({map:v,normalMap:await M(await ca("normal")),normalScale:new ct(.85,.85),roughnessMap:await M(await ca("rough")),roughness:.52,ior:1.46,specularIntensity:1,clearcoat:.13,clearcoatRoughness:.28,envMap:Zr,envMapIntensity:.86,side:ke}):new vn({map:v,roughness:n==="eyes"?.24:.76,side:ke});r&&(m.normalMap=await M(r),m.normalScale.setScalar(.55)),(n==="eyes"||n==="hair")&&(m.envMap=Zr,m.envMapIntensity=n==="eyes"?1.1:.35,m.roughness=n==="eyes"?.16:.42),n==="hair"&&(m.alphaTest=.37,m.alphaToCoverage=!0),t!==3&&(m.envMap=Zr,m.envMapIntensity=.43,m.roughness=.52,n==="kai"||n==="lin"?W0(m,t===6):n==="brown"||n==="hazel"?m.roughness=.16:(m.alphaTest=.32,m.color.set(t===5?4731178:6564150)));const y=new Ci(f,m);return y.name=n,y.receiveShadow=!0,y.frustumCulled=!1,y}function q3(n){return n.filter(t=>["body","eyes","hair"].includes(t.name)).map(t=>{const e=t.name==="body",i=e?t.geometry.clone():t.geometry,s=t.material.clone();if(t.name==="hair"&&s.color.set(4597046),e){const o=i.attributes.position,a=new Float32Array(o.count),l=Dt.smoothstep;for(let c=0;c<o.count;c++){const h=Math.abs(o.getX(c)),u=o.getY(c),f=o.getZ(c),d=l(f,-.05,.09),x=1.334+d*(.076+.03*l(h,0,.078))-.075*l(h,.115,.18),M=Math.min(u-1.229,x-u,.184-h),v=Math.min(u-1.292,1.517-u,.013-Math.abs(h-.092-.019*l(u,1.32,1.5))),m=1.043+.033*l(h,.04,.175),y=.802+(.136+.044*d)*l(h,.032,.192),b=Math.min(m-u,u-y,.218-h);if(a[c]=Math.max(M,v,b),M>0&&f>.17){const S=l(M,0,.028);o.setZ(c,f+S*(.003-.84*Math.max(0,f-.246)))}u>1.505&&u<1.623&&o.setX(c,o.getX(c)*(1-.084*Math.sin((u-1.505)*Math.PI/.118)))}i.setAttribute("fabricDistance",new Ie(a,1)),s.color.set(16769743),s.customProgramCacheKey=()=>"mali-swimwear-v1",s.onBeforeCompile=c=>{c.vertexShader=`attribute float fabricDistance; varying float vFit; varying vec2 vWeave;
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
     `)}}const r=new Ci(i,s);return r.name=t.name,r.receiveShadow=!0,r.frustumCulled=!1,r})}const Yi=[{id:5,parts:["kai","brown","parted"],hip:[.97,-.003],knee:[-.471,-.027],foot:[-.436,-.026],shoulder:[.184,1.425,-.055],elbow:[.282,-.013],neck:[1.6,-.017]},{id:6,parts:["lin","hazel","longhair"],hip:[1.007,-.036],knee:[-.444,-.012],foot:[-.507,-.024],shoulder:[.131,1.4,-.082],elbow:[.244,-.017],neck:[1.534,-.064]}];function W0(n,t){n.customProgramCacheKey=()=>t?"lin-coral":"kai-navy",n.onBeforeCompile=e=>{e.vertexShader=`varying vec3 vGarment;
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
  `)}}function q0(n){const t=n.getAttribute("normal");n.deleteAttribute("normal"),n.computeVertexNormals();const e=n.getAttribute("normal"),i=new U;for(let s=0;s<e.count;s++)i.fromBufferAttribute(e,s),i.lengthSq()<.5&&(i.fromBufferAttribute(t,s),i.lengthSq()<.5&&i.set(0,1,0),i.normalize(),e.setXYZ(s,i.x,i.y,i.z))}function X0(n){const e=new Uint8Array(262144);for(let s=0;s<256;s++)for(let r=0;r<256;r++){const o=(s*256+r)*4,a=(r*157+s*97+r*s*17)%113/113,l=n?(r+s)%8<4:(r>>2^s>>2)&1,c=n?r%64<3||s%64<3:(r+s)%128<3,h=Math.floor(180+l*38+a*30-(c?43:0));e[o]=e[o+1]=e[o+2]=h,e[o+3]=255}const i=new Tr(e,256,256);return i.wrapS=i.wrapT=Cs,i.generateMipmaps=!0,i.minFilter=ui,i.magFilter=Tn,i.needsUpdate=!0,i}function X3(n){return n.map(t=>{const e=t.geometry.clone(),i=t.material.clone(),s=e.attributes.position,r=Dt.smoothstep;for(let a=0;a<s.count;a++){let l=s.getX(a),c=s.getY(a),h=s.getZ(a);const u=r(c,1.535,1.58)*(1-r(c,1.595,1.67));if(l*=1+.135*u,h+=.008*u*r(h,.01,.06),t.name==="parted"){const f=r(c,1.71,1.8);c+=f*(.03+.012*Math.cos(72*l)),l+=.026*f,h+=.021*f}if(t.name==="kai"){const f=r(c,.89,1.04)*(1-r(c,1.43,1.52))*(1-r(Math.abs(l),.17,.24));l*=1+.115*f,h*=1+.15*f;const d=r(c,.095,.2)*(1-r(c,.73,.92));if(l+=(l-Math.sign(l)*.082)*d*.17,h*=1+.15*d,c<.15){const x=1-r(c,.085,.15);l+=(l-Math.sign(l)*.082)*x*.17,h*=1+x*.095,c+=.012*x*r(c,.014,.045)}}s.setXYZ(a,l,c,h)}if(q0(e),t.name==="parted"&&i.color.set(16768957),t.name==="kai"){i.color.set(16777215);const a=X0(!1);i.envMapIntensity=.64,i.customProgramCacheKey=()=>"arin-woven-2",i.onBeforeCompile=l=>{l.uniforms.uTextile={value:a},l.vertexShader=`varying vec3 vCut;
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
    `)}}const o=new Ci(e,i);return o.name="arin-"+t.name,o.receiveShadow=!0,o.frustumCulled=!1,o})}function j3(n){return n.map(t=>{const e=t.geometry.clone(),i=t.material.clone(),s=e.attributes.position,r=Dt.smoothstep;for(let a=0;a<s.count;a++){let l=s.getX(a),c=s.getY(a),h=s.getZ(a);const u=r(c,1.46,1.52)*(1-r(c,1.53,1.59));if(l*=1+.09*u,h+=u*.006*r(h,-.04,.01),t.name==="longhair"){const f=r(c,1.64,1.735);l-=.022*f,c+=.018*f;const d=1-r(h,-.115,-.06);c+=d*.055*(1-r(c,1.49,1.64)),h-=.018*d}if(t.name==="lin"){const f=r(c,.96,1.09)*(1-r(c,1.4,1.49))*(1-r(Math.abs(l),.13,.21));l*=1+.105*f,h+=.12*f*(h+.065);const d=r(c,.085,.19)*(1-r(c,.68,.92));l+=(l-Math.sign(l)*.082)*.24*d,h+=(h+.05)*.25*d;const x=1-r(c,.06,.13);l+=(l-Math.sign(l)*.082)*.135*x,h+=.012*x*r(h,-.025,.05)}s.setXYZ(a,l,c,h)}if(q0(e),t.name==="longhair"&&i.color.set(16762018),t.name==="lin"){i.color.set(16777215);const a=X0(!0);i.envMapIntensity=.64,i.customProgramCacheKey=()=>"nara-teal-twill-v2",i.onBeforeCompile=l=>{l.uniforms.uTextile={value:a},l.vertexShader=`varying vec3 vTailor;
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
    `)}}const o=new Ci(e,i);return o.name="nara-"+t.name,o.receiveShadow=!0,o.frustumCulled=!1,o})}function $n(n,t,e=!1,i=!1,s=null){const r=new _e,o=s?.profile??Ia[(s?.id??(i?4:e?3:t?2:1))-1];r.name=o.title,r.visible=!1,Se.add(r);const a=[],l=new _e;r.add(l);const c=new Vc,h=[];function u(R,g,p,_){const E=new Vc;return E.position.set(g,p,_),R.add(E),E}const f=[c];for(const R of[-1,1]){const g=u(c,R*.09,.94,0),p=u(g,0,-.42,0),_=u(p,0,-.42,0),E=u(c,R*.156,1.406,0),L=u(E,R*.064,-.25,-.025);h.push({hip:g,knee:p,ankle:_,arm:E,elbow:L}),f.push(g,p,_,E,L)}let d;if(e){for(const[R,g]of[-1,1].entries()){const{hip:p,knee:_,ankle:E,arm:L,elbow:I}=h[R];if(s){p.position.set(g*.082,...s.hip),_.position.set(0,...s.knee),E.position.set(0,...s.foot),L.position.set(g*s.shoulder[0],s.shoulder[1],s.shoulder[2]),I.position.set(g*s.elbow[0],0,s.elbow[1]);continue}p.position.set(g*.055,.961,-.003),_.position.set(g*.061,-.46,.015),E.position.set(g*.011,-.395,-.019),L.position.set(g*.162,1.404,.02),I.position.set(g*.143,-.21,-.008)}d=u(c,0,...s?s.neck:[1.5,.008]),f.push(d)}function x(R){const g=R.geometry,p=g.attributes.position,_=new Uint16Array(p.count*4),E=new Float32Array(p.count*4),L=Dt.smoothstep;for(let N=0;N<p.count;N++){const z=p.getX(N),W=p.getY(N),k=4*N,Z=z<0?1:6,tt=L(Math.abs(z),.149,.172)*L(W,t?.72:.65,t?.748:.72)*(1-L(W,1.32,1.47)),ht=(1-tt)*(1-L(W,.83,1.03))*L(Math.abs(z),0,.05),At=1-L(W,.45,.58),Ut=1-L(W,.065,.15),Ht=1-L(W,1.1,1.21);_[k+1]=Z,_[k+2]=Z+1,_[k+3]=Z+2,E[k]=1-ht,E[k+1]=ht*(1-At),E[k+2]=ht*(At-Ut),E[k+3]=ht*Ut,tt>0&&(_[k+2]=Z+3,_[k+3]=Z+4,E[k]=1-tt-ht,E[k+2]=tt*(1-Ht),E[k+3]=tt*Ht)}g.setAttribute("skinIndex",new Ie(_,4)),g.setAttribute("skinWeight",new Ie(E,4));const I=new Ci(g,R.material);return I.add(c),I.bind(new Ra(f)),I.receiveShadow=!0,I.frustumCulled=!1,I}const M={phase:0,speed:0,pause:o.pause,goal:new U(o.goal[0],0,o.goal[1]),pace:1.04,blocked:0};function v(){const R=r.position,g=M.goal;do g.set((Math.random()-.5)*7.3,0,Dt.clamp(R.z+(Math.random()-.5)*42,-70.6,6.5));while(Math.hypot(g.x-R.x,g.z-R.z)<4);M.pace=(t?.77:.86)+Math.random()*.4}function m(R,g,p=0){const _=s?.id===7?Dt.smoothstep(g,2.4,5):0,E=s?.id===7?1.48+.92*_:t?.99:1.08;M.phase=(M.phase+R/E)%1;const L=Dt.smoothstep(g,0,.79),I=Math.sin(M.phase*Math.PI*2),N=L*(.012+.037*(1-I*I));c.position.set(.021*I*L,-N,0);for(let z=0;z<2;z++){const{hip:W,knee:k,ankle:Z,arm:tt,elbow:ht}=h[z],At=(M.phase+z*.5)%1,Ut=Math.max(0,At*2-1),Ht=L*Math.min(.405,E*.25)*(At<.5?1-4*At:-Math.cos(Math.PI*Ut)),Gt=L*(.096+.085*_)*Math.sin(Math.PI*Ut)**2,K=.84-N-Gt,J=Math.acos(Math.min(1,Math.hypot(K,Ht)/.84));W.rotation.x=-Math.atan2(Ht,K)-J,k.rotation.x=2*J,Z.rotation.x=-W.rotation.x-k.rotation.x,tt.rotation.x=Ht*.94,ht.rotation.x=-L*.13-Ht*.23-_*.55,p>0&&(W.rotation.x-=p*(z?.34:.67),k.rotation.x+=p*.8,tt.rotation.x+=p*(z?-.4:.4))}l.position.copy(c.position)}function y(){c.position.set(0,0,0);for(const{hip:R,knee:g,ankle:p,arm:_,elbow:E}of h)R.rotation.x=-1.52,g.rotation.x=1.66,p.rotation.x=-.14,_.rotation.x=-.32,E.rotation.x=-.91}function b(R){if(!r.visible)return;const g=r.position,p=M,_=p.goal,E=_.x-g.x,L=_.z-g.z,I=Math.hypot(E,L);if(p.pause>0){p.pause-=R,p.pause<=0&&I<.35&&v(),m(0,0);return}if(I<.05){p.pause=1+Math.random()*3,p.speed=0,m(0,0);return}const N=lt.x-g.x,z=lt.z-g.z,W=(N*E+z*L)/I,k=(N*L-z*E)/I;let Z=Math.atan2(E,L);if(W>0&&W<1.75&&Math.abs(k)<.98){const J=Math.abs(g.x)>2.9?-Math.sign(g.x*L||1):k>=0?-1:1;Z+=J*1.29*(1-Math.abs(k))*(1-W/2.4)}for(const J of gn){if(J.resident===r)continue;const gt=J.resident.position,Ft=gt.x-g.x,wt=gt.z-g.z,ne=(Ft*E+wt*L)/I,Ve=(Ft*L-wt*E)/I;ne>0&&ne<2&&Math.abs(Ve)<.94&&(Z+=(Ve>.04?-1:1)*1.38*(1-Math.abs(Ve))*(1-ne/2.5))}const tt=Z-r.rotation.y,ht=Math.atan2(Math.sin(tt),Math.cos(tt));r.rotation.y+=Dt.clamp(ht,-R*3.3,R*3.3);const At=Math.min(p.pace,I*2.6)*Math.max(0,Math.cos(ht));p.speed+=Dt.clamp(At-p.speed,-R*3,R*1.8);const Ut=Dt.clamp(g.x+Math.sin(r.rotation.y)*R*p.speed,-3.88,3.88),Ht=Dt.clamp(g.z+Math.cos(r.rotation.y)*R*p.speed,-71,7);let Gt=Math.hypot(Ut-g.x,Ht-g.z);const K=Math.hypot(Ut-lt.x,Ht-lt.z);K<.66&&K<Math.hypot(N,z)&&(Gt=0);for(const J of gn){if(J.resident===r)continue;const gt=J.resident.position;Math.hypot(Ut-gt.x,Ht-gt.z)<.76&&(Gt=0)}Gt>0&&g.set(Ut,g.y,Ht),p.blocked=Gt<R*.08?p.blocked+R:0,p.blocked>1.15&&(v(),p.blocked=0),m(Gt,Gt/Math.max(R,1e-4))}if(e){r.add(c),c.updateMatrixWorld(!0);const R=new Ra(f);for(const g of n)g.bind(R),r.add(g);for(const[g,p]of[-1,1].entries())if(s?.id!=="harpy"){if(s){h[g].arm.rotation.z=-p*(s.id===9?1.24:s.id===8?1.32:s.id===6?1.36:s.id===7?1.37:1.43),h[g].elbow.rotation.z=-p*.112;continue}h[g].arm.rotation.z=-p*.352,h[g].elbow.rotation.z=-p*.15}s?.id===8&&r.scale.set(1.035,.987,1.06),s?.id===7&&r.scale.set(1.055,1.032,1.055),i&&(r.scale.set(.965,.943,.97),M.pace=.94)}else{const R=x(n[0]);a.push(R,n[1]),r.add(R),l.add(n[1])}r.position.set(...o.spawn.slice(0,3)),r.rotation.y=o.spawn[3],r.visible=!0,Un.shadow.needsUpdate=!0;const S=we;we=r,hr(0,.009,0,.83,.62,.81),we=S;function w(R){if(e){s&&(R+=o.pause*2),i&&(R+=3.4),d.rotation.y=Math.sin(R*.67)*.16,d.rotation.x=Math.cos(R*1.52)*.024;return}t&&(R+=2.19);for(const g of a)g.morphTargetInfluences[0]=Math.sin(R*1.78)*.5+.5,g.morphTargetInfluences[1]=Math.sin(R*.64)*.65+.18*Math.sin(R*1.17)}const A=new _e;t&&(r.scale.set(.98,.916,.97),l.add(A),G3(A,l));const P=s?.id==="harpy"?[1.517,.088]:e?s?s.id===5?[1.645,.106]:[1.568,.063]:[1.616,.144]:[1.562,.15];return{resident:r,limbs:h,walker:l,lip:new U(0,...P),reach:Q3(s?.id??(e?3:1)),stroll:M,animatedParts:a,roam:b,idleNPC:w,head:A,walkPose:m,sitPose:y,footShadow:r.children.find(R=>R.geometry===Ld)}}async function K3(){const n=await qi("harpy","harpy"),e=$n([n],!1,!0,!1,{id:"harpy",profile:sh,hip:[.891,-.014],knee:[-.414,-.009],foot:[-.387,-.026],shoulder:[.132,1.365,.016],elbow:[.093,-.248,-.021],neck:[1.46,.018]});gn.push(e)}const ec=new WeakMap;function Y3(n){if(n.index.count<4500)return n;if(ec.has(n))return ec.get(n);const{position:t,uv:e}=n.attributes,i=new Map,s=new Uint32Array(t.count),r=[];for(let l=0;l<t.count;l++){const c=t.getY(l)>1.48?.018:.034,h=Math.round(t.getX(l)/c)+128*Math.round(t.getZ(l)/c)+16384*Math.round(t.getY(l)/c);let u=i.get(h);u===void 0&&(i.set(h,l),u=l),s[l]=Math.abs(e.getX(l)-e.getX(u))+Math.abs(e.getY(l)-e.getY(u))<.072?u:l}const o=n.index.array;for(let l=0;l<o.length;l+=3){const c=s[o[l]],h=s[o[l+1]],u=s[o[l+2]];c!==h&&c!==u&&h!==u&&r.push(c,h,u)}const a=new Re;for(const[l,c]of Object.entries(n.attributes))a.setAttribute(l,c);return a.setIndex(r),ec.set(n,a),a}function ms(n){const t=[],e=[16777215,16748203,8760063,14263039,16764816,9306111];function i(a,l,c,h,u){const d=gn[a].resident.children.filter(y=>y.isSkinnedMesh).map(y=>{const b=y.material.clone();if(b.onBeforeCompile=y.material.onBeforeCompile,b.customProgramCacheKey=y.material.customProgramCacheKey,/body|eye|kai|lin|hair/i.test(y.name)||b.color.multiply(new It(e[u%6])),(n.casino||n.lounge)&&a>=4){const w=h==="staff"||h==="dealer",A=n.lounge?h==="performer":h==="dancer",P=b.onBeforeCompile,R=b.customProgramCacheKey(),g=[".022,.04,.095",".123,.014,.033",".018,.014,.017",".7,.59,.41",".06,.23,.23",".23,.11,.32"][u%6];b.customProgramCacheKey=()=>R+(n.lounge?"-xs-":"-nova-")+(w?"vest":A?n.volt&&u===4?"red":"glitter":g),b.onBeforeCompile=function(p,_){P.call(this,p,_);const E=w?"(high>waist && (across>.205 || (high>1.25 && across<(high-1.25)*.31)) ? vec3(.91,.82,.7) : vec3(.017,.011,.02))":A?"vec3(.58,.008,.035)*(0.78+1.7*pow(abs(sin(278.*vGarment.x)*cos(311.*vGarment.y)),9.))":"high>waist?vec3("+g+"):vec3(.025,.021,.034)";p.fragmentShader=p.fragmentShader.replace("high>waist?topDye:shortsDye",E).replace("h>1.056?jacket:suit",A?"vec3(.65,.006,.038)*(0.88+2.1*pow(abs(sin(220.*vTailor.x)*cos(310.*vTailor.y)),8.))":"h>1.056?jacket:suit").replace("float hem=0.635;","float hem=0.105;"),n.lounge&&A&&(!n.volt||u===2)&&(p.fragmentShader=p.fragmentShader.replace("vec3(.58,.008,.035)","vec3(.75,.8,.92)"))},A&&/hair/i.test(y.name)&&b.color.set([3938322,2626596,2168865,10906696,4595481][u-1]),A&&(b.roughness=.32,b.metalness=.13)}else if(h==="dj"){const w=b.onBeforeCompile,A=b.customProgramCacheKey();b.customProgramCacheKey=()=>A+"-b1-shirt",b.onBeforeCompile=function(P,R){w.call(this,P,R),P.fragmentShader=P.fragmentShader.replace("vec3(0.012,0.044,0.14)","vec3(.012,.009,.016)")}}else!n.lounge&&!n.casino&&h==="dancer"&&b.emissive&&b.map&&(b.emissiveMap=b.map,b.emissive.set(10686520));const S=new Ci(y.geometry,b);return S.name=y.name,S.frustumCulled=!1,S.userData.detail=y.geometry,S.userData.far=h==="dj"?y.geometry:Y3(y.geometry),S}),x=a===4?Yi[0]:a===5?Yi[1]:a===6?{...Yi[1],id:8}:null,M=$n(d,!1,!0,a===3,x);n.lower.add(M.resident),M.resident.position.set(l,xe+(h==="dj"?.428:.023),-c);const v=u*2.39996;M.resident.scale.multiplyScalar(h==="dj"?u===1?.94:1:.98+.063*Math.sin(v));const m=h==="dj"?0:Math.PI+.52*Math.cos(v);M.resident.rotation.y=m,M.resident.name="B1 "+h+" "+u,t.push({n:M,x:l,d:c,yaw:m,phase:v,kind:h,variant:u,rest:M.limbs.map(y=>y.arm.rotation.z)})}if(n.lounge||n.yard||n.skyBar){let a=function(h,u,f,d,x,M,v){i(h,u,f,M,v);const m=t[t.length-1],y=m.n;return m.yaw=x,(M==="performer"||M==="dj")&&y.resident.traverse(b=>{b.isSkinnedMesh&&b.layers.enable(n.skyBar?6:n.yard?5:n.volt?4:3)}),y.resident.position.y=d,y.resident.rotation.y=x,M==="seated"&&(y.resident.position.y+=.09-y.limbs[0].hip.position.y*y.resident.scale.y,y.sitPose(),y.footShadow&&(y.footShadow.visible=!1)),y};if(n.skyBar){const h=ss;a(4,0,43.17,h+.43,0,"dj",2),a(4,3.39,30.64,h+.01,-Math.PI/2,"staff",3);for(const u of[34.62,36.65])a(u<36?5:6,3.04,u+.4,h+.52,-Math.PI/2,"seated",4);for(let u=0;u<3;u++)for(let f=0;f<6;f++){const d=u*6+f;a([5,4,6,2,3][d%5],(f-2.5)*1.08+.13*Math.sin(d),38.56+u*1.29+.11*Math.cos(d),h+.43,Math.PI+1.62*Math.sin(d*5),"dancer",d)}for(let u=0;u<2;u++){const f=a(4+u,-2.84+u*1.24,32.58+u*.47,h-1.17,u?-1.95:1.19,"bather",u);f.footShadow&&(f.footShadow.visible=!1)}n.troupe=t;return}if(n.yard){a(4,0,27,.65,0,"dj",2),a(5,3.26,16,.45,-Math.PI/2,"staff",1);for(const h of[16.85,19.37])a(h<18?4:5,-3.13,h+.41,.99,Math.PI/2,"seated",3);for(let h=0;h<3;h++)for(let u=0;u<6;u++){const f=h*6+u;a([4,5,6,2,3][f%5],(u-2.5)*1.09+.15*Math.sin(f),22.7+h*1.13+.13*Math.cos(f),.66,Math.PI+1.58*Math.sin(f*3.4),"dancer",f)}for(let h=0;h<4;h++){const u=a([4,5,6,4][h],h%2?-.12:-1.51,15.85+h*.96,-.73,h%2?-1.1:1.51,"bather",h);u.footShadow&&(u.footShadow.visible=!1)}n.troupe=t;return}a(4,0,13.91,1.23,0,"dj",2);for(const h of[-1,1])a(5,h*(n.volt?.65:2.22),n.roundStage?.d??12.61,n.volt?.85:1.54,0,"performer",h+3);a(n.volt?4:5,-3.05,4.78,.45,Math.PI/2,"staff",3);const l=a(5,1.1,5,.45,0,"server",4);rt(l.resident,ue,Qe,0,1.12,.33).scale.set(.41,.014,.41);const c=xo[12].group.clone();c.position.set(0,1.128,.33),l.resident.add(c);for(let h=0;h<3;h++)a(4+h,-1.54,3.06+h*2.08,1.29,-Math.PI/2,"seated",h),a(6-h,3.016,3.01+h*2.38,1.2,-Math.PI/2,"seated",h+3);if(n.volt){for(const h of[-1,1])for(let u=0;u<4;u++)for(let f=0;f<2;f++){const d=u*2+f+(h>0?8:0);a([4,6,3,5,2][d%5],h*(2.24+.85*f+.08*Math.sin(d)),8.98+u*.885+.09*Math.cos(d),.455,-h*1.5+.79*Math.sin(d*4),"dancer",d)}for(let h=0;h<2;h++)a([6,4][h],(h-.5)*3.28,11.77,.455,.65*Math.cos(h*4),"dancer",16+h)}else for(let h=0;h<4;h++)for(let u=0;u<7;u++){if(u===3&&h%2===0||u===6&&h===0)continue;const f=h*7+u;a([4,5,6,3,2][f%5],(u-3)*.94+.126*Math.sin(f*5),8.63+h*.91+.13*Math.cos(f*3),.455,Math.PI+1.74*Math.sin(f*7),"dancer",f)}n.troupe=t;return}if(n.casino){for(let a=0;a<5;a++){const l=Ln+(a-2)*1.048,c=vo-.77+.27*Math.abs(a-2);i(a%2?6:5,l,c,"dancer",a+1);const h=t[a];h.yaw=(a-2)*.19,h.n.resident.position.y=xe+1.41,h.n.resident.scale.setScalar(1+.025*Math.sin(a*7)),h.n.resident.traverse(u=>{u.isSkinnedMesh&&u.layers.enable(2)})}xs.forEach(({x:a,d:l,kind:c,yaw:h},u)=>{if(de&&c==="seated"&&u%3===0)return;i(c==="dealer"||c==="staff"?4:[4,5,6,4,4,5,6][u%7],a,l,c,7+u);const d=t[t.length-1];d.yaw=h,(c==="seated"||c==="player")&&(d.n.resident.position.y=xe+(c==="player"?.615:Math.hypot(a-Ln,l-vo)<5?.81:.705)-d.n.limbs[0].hip.position.y*d.n.resident.scale.y+.09,d.n.sitPose(),d.n.footShadow&&(d.n.footShadow.visible=!1))}),n.troupe=t;return}if(n.velvet){i(5,-1.06,26,"performer",1),i(6,1.06,26,"performer",2),n.troupe=t;return}i(4,-.44,26.15,"dj",1),i(4,.44,26.14,"dj",2);const s=[5,4,6,3,4,5,6,4,5,2,6,4,5],r=de?[-2.06,-1.33,-.6,.13,.86,1.59,2.32,3.05]:[-2.13,-1.53,-.93,-.33,.27,.87,1.47,2.07,2.67,3.27],o=de?7:9;for(let a=0;a<o;a++)for(let l=0;l<r.length;l++){const c=a*r.length+l,h=17.87+a*(5.98/(o-1))+.11*Math.sin(c*2.47);!a&&r[l]>1.4||i(s[(c+4*a)%s.length],r[l]-(l===0?.17:0)+.085*Math.cos(c*1.84),h,"dancer",c+3)}n.troupe=t}function lr(n,t,e){const i=n.lower.visible&&(n.lounge||n.yard||n.skyBar||e.x>18),s=t*2*Math.PI*128/60;for(const{n:r,x:o,d:a,yaw:l,phase:c,kind:h,variant:u,rest:f}of n.troupe){const d=r.resident;if(d.visible=i,!i)continue;if(n.casino&&h!=="dancer"){const A=5+a-e.x,P=n.z+o-e.z;if(!rn&&A*Math.sin(yt.rotation.y)+P*Math.cos(yt.rotation.y)>3.6){d.visible=!1;continue}}const x=h==="dj",M=s+c,v=Math.sin(M*.5+c),m=.5+.5*Math.sin(M),y=r.limbs[0].hip.parent,b=h==="server"?2.16*Math.sin(t*.54):0,S=Math.hypot(e.x-n.side*(5+a+b),e.z-n.z-n.side*o);for(const A of d.children)A.isSkinnedMesh&&(A.geometry=!rn&&S<1.65?A.userData.detail:A.userData.far);if(h==="bather"){d.visible=S>.53,d.position.y=(n.skyBar?ss-1.17:-.73)+.025*v,d.rotation.y=l+.17*v,r.idleNPC(t+c);for(const{arm:A,elbow:P}of r.limbs)A.rotation.x=-.92+.14*v,P.rotation.x=-.57;continue}if(n.lounge&&h==="server"){d.position.z=-a-b,d.rotation.y=Math.PI/2+1.57*Math.tanh(5*Math.cos(t*.54)),d.visible=S>.55,r.walkPose(Math.abs(d.position.z-(r.lastZ??d.position.z)),1.17*Math.abs(Math.cos(t*.54))),r.lastZ=d.position.z;for(const{arm:A,elbow:P}of r.limbs)A.rotation.x=-.36,P.rotation.x=-1.19;continue}if(n.casino&&h!=="dancer"||(n.lounge||n.yard||n.skyBar)&&(h==="staff"||h==="seated")){if(d.visible=S>.45,!d.visible)continue;const A=h==="staff"||h==="dealer";d.rotation.y=l+.058*v,r.idleNPC(t+c),y.rotation.z=.018*v;for(let P=0;P<2;P++){const{arm:R,elbow:g}=r.limbs[P];R.rotation.z=f[P]+(2*P-1)*.09,R.rotation.x=A?-.48+.33*Math.sin(t*1.6+c+P):-.22+.08*v,g.rotation.x=A?-.78+.24*v:-.74+.24*Math.cos(t+c+P)}continue}const w=x||rn?0:Math.sign(o-n.side*(e.z-n.z))*.43*(1-Dt.smoothstep(S,.18,.7));if(d.position.x=o+w,!rn&&!x&&Math.hypot(e.x-n.side*(5+a),e.z-n.z-n.side*d.position.x)<.36){d.visible=!1;continue}if(d.rotation.y=l+.17*v,n.casino||h==="performer"){const A=Dt.smoothstep((t+u*.56)%8,6.4,7.95);d.rotation.y+=2*Math.PI*A+.15*Math.sin(t*2.4)}y.position.set(.033*v,-(x?.016:.044)*m,0),y.rotation.z=.042*v,r.idleNPC(t+c);for(let A=0;A<2;A++){const{arm:P,elbow:R,hip:g,knee:p,ankle:_}=r.limbs[A],E=2*A-1,L=x?0:Dt.smoothstep(Math.sin(.164*M+E*2+c),-.22,.67),I=.08+(x?.1:.24)*m;g.rotation.x=-I+.043*v*E,p.rotation.x=I*2,_.rotation.x=-I,P.rotation.z=f[A]+E*(x?.04:.16+.13*L),P.rotation.x=x?-.59+.16*Math.sin(M*.43+E):-.17-L*2.36+.13*v*E,R.rotation.x=x?-.85+.21*Math.cos(M*.43+E):-.84+.51*L+.17*Math.cos(M+E)}}}const Ji=document.querySelector("#djView");let rn=!1;const Lf=new Mn;function rl(){!rn&&Ji.hidden||(rn?(yt.rotation.copy(Lf),yt.fov=70,yt.updateProjectionMatrix()):Lf.copy(yt.rotation),rn=!rn,Ji.textContent=rn?"Exit DJ view":"DJ view",Ji.blur())}Ji.onclick=rl;function J3(n){const t=Jt[3],e=kn(lt.x,lt.z),i=e?.casino&&lt.x>32&&!he&&So.hidden&&(w0.hidden||!!se);Ji.hidden=!i&&(lt.x<22.1||e!==t),rn&&(n||Ji.hidden||We)&&rl();const s=i?rn?"Exit casino view":"Casino view":rn?"Exit DJ view":"DJ view";if(Ji.textContent!==s&&(Ji.textContent=s),!rn)return;if(te.resident.visible=!1,Je.visible=!1,i){yt.fov=Math.max(55,2*Math.atan(.86/yt.aspect)*180/Math.PI),yt.updateProjectionMatrix(),yt.position.set(34.15,xe+2.48,e.z+Ln),yt.rotation.set(.012,-Math.PI/2,0,"YXZ");return}const r=Math.max(52,2*Math.atan(.73/yt.aspect)*180/Math.PI);yt.fov!==r&&(yt.fov=r,yt.updateProjectionMatrix()),yt.position.set(32.77,xe+2.55,t.z),yt.rotation.set(-.23,Math.PI/2,0,"YXZ")}const Z3=Promise.all([...La.values(),...Sd]).then(async()=>{Ua(92,"Preparing characters · "+_d);const n=await Promise.all([Uf(0),Uf(1)]),t=n.map((a,l)=>H3(a,l===1));gn.push($n(n,!1),$n(t,!0));const e=await Promise.all([qi("body"),qi("jean"),qi("shirt"),qi("eyes"),qi("hair")]);gn.push($n(e,!1,!0),$n(q3(e),!1,!0,!0));let i,s,r;for(const a of Yi){const l=await Promise.all(a.parts.map(c=>qi(c,a.id)));a.id===5&&(i=X3(l)),a.id===6&&(r=l,s=j3(l)),gn.push($n(l,!1,!0,!1,a))}te=$n(i,!1,!0,!1,{...Yi[0],id:7}),F0(),gn.push($n(s,!1,!0,!1,{...Yi[1],id:8}));const o=await qi("mira",9,r);gn.push($n([o],!1,!0,!1,{...Yi[1],id:9})),await K3(),ms(Jt[4]),typeof location<"u"&&location.hash==="#moon"&&(lt.set(-1,1.61,Jt[4].z),yt.rotation.set(-.04,Math.PI/2,0,"YXZ"),te.resident.rotation.y=-Math.PI/2,hi(0,0,0)),ms(Jt[1]),typeof location<"u"&&location.hash==="#palm"&&(lt.set(1.05,1.61,Jt[1].z),yt.rotation.set(-.04,-Math.PI/2,0,"YXZ"),te.resident.rotation.y=Math.PI/2,hi(0,0,0)),ms(Jt[0]),typeof location<"u"&&location.hash==="#volt"&&(lt.set(-1,1.61,Jt[0].z),yt.rotation.set(-.02,Math.PI/2,0,"YXZ"),te.resident.rotation.y=-Math.PI/2,hi(0,0,0)),ms(Jt[2]),typeof location<"u"&&location.hash==="#xs"&&(lt.set(-1,1.61,Jt[2].z),yt.rotation.set(-.02,Math.PI/2,0,"YXZ"),te.resident.rotation.y=-Math.PI/2,hi(0,0,0)),ms(Jt[3]),ms(Jt[5]),ms(Jt[7]),P3(),typeof location<"u"&&location.hash==="#spa"&&(lt.set(1.05,1.61,Jt[19].z),yt.rotation.set(-.055,-Math.PI/2,0,"YXZ"),te.resident.rotation.y=Math.PI/2,hi(0,0,0)),La.clear()});function Q3(n){return n==="harpy"?new U(.069,-.264,-.024):n<=2?new U(.012,-.362,.152):n<=4?new U(.198,-.345,0):n===5?new U(.441,0,.061):new U(.36,0,.057)}const ih=1.55,Df=.52;let Ns=null;function $3(n){if(!n.bag.length){n.bag=["hand","arm","shoulder"];for(let t=2;t>0;t--){const e=Math.floor(Math.random()*(t+1));[n.bag[t],n.bag[e]]=[n.bag[e],n.bag[t]]}n.bag[2]===n.spot&&([n.bag[0],n.bag[2]]=[n.bag[2],n.bag[0]])}n.spot=n.bag.pop(),n.from=n.to??0,n.to=n.spot==="hand"?1:n.spot==="arm"?.26+Math.random()*.24:0,n.start=n.tap,n.next=n.tap+2.1+Math.random()*.85}function Ao(n,t,e,i){const s=n.limbs[0].arm.parent,r=n.limbs[0].hip.position.y;s.quaternion.setFromAxisAngle(t,e),s.position.set(0,-r,0).applyQuaternion(s.quaternion),s.position.y+=r-i;const o=Math.acos(Math.max(0,1-i/.91));for(const a of n.limbs)a.hip.quaternion.copy(s.quaternion).invert(),a.hip.rotateX(-o),a.knee.rotation.x=2*o,a.ankle.rotation.x=-o;n.walker.position.copy(s.position),n.walker.quaternion.copy(s.quaternion)}const Va=new U(1,0,0);function j0(n){n.leaning&&(Ao(n.npc,Va,0,0),Ao(te,Va,0,0),n.leaning=!1)}function t_(n,t){const e=n.npc.resident,i=te.resident,s=n.npc.lip,r=new U(.081*n.sign,1.635,.043);i.localToWorld(r);const o=e.position.clone().sub(r);o.y=0;const a=o.length();o.normalize().applyQuaternion(i.quaternion.clone().invert());const l=new U(o.z,0,-o.x),c=n.npc.limbs[0].hip.position.y,h=s.y-c,u=a-s.z*e.scale.z-.008,f=Math.min(.42,Math.max(0,u*.64)),d=(h*Math.sin(f)+s.z*Math.cos(f))*e.scale.z,x=new U(.081*n.sign,0,.043).dot(o);let M=Math.asin(Dt.clamp((a-d-.005)/.69,0,.58));for(let w=0;w<2;w++){const A=.665*Math.sin(M)+x*(1-Math.cos(M));M+=Dt.clamp((a-d-.005)/i.scale.x-A,-.035,.035)}const v=Math.atan2(r.x-e.position.x,r.z-e.position.z),m=Math.atan2(i.position.x-e.position.x,i.position.z-e.position.z),y=v-m;e.rotation.y=m+t*Math.atan2(Math.sin(y),Math.cos(y));const b=(c+h*Math.cos(f)-s.z*Math.sin(f))*e.scale.y,S=r.y-i.scale.y*(.665*(1-Math.cos(M))+x*Math.sin(M))-b;if(Ao(n.npc,Va,f*t,Math.max(0,-S)*t),Ao(te,l,M*t,Dt.clamp(S/te.resident.scale.y,0,.23)*t),se&&i.visible&&!ei){const w=te.limbs[0].arm.parent;i.worldToLocal(Je.position),Je.position.applyQuaternion(w.quaternion).add(w.position),i.localToWorld(Je.position),Je.quaternion.premultiply(i.quaternion.clone().invert()).premultiply(w.quaternion).premultiply(i.quaternion)}n.leaning=!0}function e_(n){n.tap>=n.next&&$3(n);const t=te.limbs[n.sign>0?1:0],e=t.arm.getWorldPosition(new U),i=t.elbow.getWorldPosition(new U),s=t.elbow.localToWorld(new U(.345*n.sign,0,.045)),r=Dt.smoothstep(n.tap-n.start,0,.72);let o=Dt.lerp(n.from,n.to,r);se&&n.sign<0&&mn&&(o=Math.min(o,.42));const a=o<.5?e.lerp(i,o*2):i.lerp(s,2*o-1),l=n.npc.resident.position.clone().sub(a);return l.y=0,a.addScaledVector(l.normalize(),.077-.038*o),a.y+=.035*(1-o),a}function Nf(n){n.limb.arm.quaternion.copy(n.restArm),n.limb.elbow.quaternion.copy(n.restElbow),n.npc.stroll.speed=0,n.npc.stroll.pause=.25,n.npc.stroll.blocked=0,n.npc.passed=n.tap>0&&Math.hypot(lt.x-n.npc.resident.position.x,lt.z-n.npc.resident.position.z)<=ih,n.npc.retry=n.npc.passed?0:1.25,Ns=null}function n_(n){const e=n.resident.position.clone().sub(te.resident.position),i=new U(1,0,0).applyQuaternion(te.resident.quaternion),s=i.dot(e)>=0?1:-1,o=new U(-e.z,0,e.x).dot(i)*s>=0?1:-1,a=n.limbs[o===1?1:0],l=a.arm.quaternion.clone(),c=a.elbow.quaternion.clone(),h=n.reach.clone();h.x*=o,Ns={npc:n,limb:a,restArm:l,restElbow:c,side:o,sign:s,reach:h,age:0,tap:0,withdraw:0,bag:[],next:0,kiss:0}}function i_(n,t,e){const{npc:i,limb:s,restArm:r,restElbow:o,side:a,sign:l,reach:c}=n,h=i.resident,u=h.position,{arm:f,elbow:d}=s,x=lt.x-u.x,M=lt.z-u.z,v=Math.hypot(x,M);if(j0(n),n.age+=t,!n.withdraw&&(!e||v>1.92||!n.tap&&n.age>4||n.tap&&(v>.79||Math.hypot(lt.x-n.anchor.x,lt.z-n.anchor.z)>.018))&&(n.withdraw=1),n.withdraw){const k=1-Math.exp(-18*t);f.quaternion.slerp(r,k),d.quaternion.slerp(o,k),n.withdraw+=t,n.withdraw>=1.27&&Nf(n);return}const m=Math.atan2(x,M)-h.rotation.y,y=Math.atan2(Math.sin(m),Math.cos(m));if(h.rotation.y+=Dt.clamp(y,-t*5,t*5),!n.tap){const k=Math.min(Math.max(0,v-.66),t*.94*Math.max(0,Math.cos(y))),Z=l*(-x*Math.cos(te.resident.rotation.y)+M*Math.sin(te.resident.rotation.y)),tt=Z<.54&&v<1.28&&Math.abs(y)<.42,ht=tt?Math.min(k,.36*t):k,At=tt?Math.min(.72*t,.55-Z)*a:0,Ut=u.x+(x*ht+M*At)/(v||1),Ht=u.z+(M*ht-x*At)/(v||1);if((k>0||At)&&(Math.abs(Ut)>3.88||Ht>7||Ht<-71||gn.some(K=>{const J=K.resident.position;return K!==i&&Math.hypot(J.x-Ut,J.z-Ht)<.76}))){Nf(n);return}u.set(Ut,u.y,Ht);const Gt=Math.hypot(ht,At);if(i.walkPose(Gt,Gt/Math.max(t,.001)),tt||v>.674||Math.abs(y)>.12)return;n.anchor=lt.clone(),i.walkPose(0,0),r.copy(f.quaternion),o.copy(d.quaternion)}n.tap+=t,n.tap>=Df+10.1&&n.kiss<2.25&&(n.kiss||!mn)&&(n.kiss+=t);const b=Dt.smoothstep(n.kiss,0,.85)*(1-Dt.smoothstep(n.kiss,1.35,2.2)),S=e_(n);h.worldToLocal(S);const w=S.sub(f.position),A=d.position.length(),P=c.length(),R=Math.sqrt(Math.max(0,(A+P-.006)**2-w.x**2-w.z**2)),g=Dt.clamp(-w.y-R,0,.195);b>0?t_(n,b):g>0&&(Ao(i,Va,0,g),n.leaning=!0,w.y+=g);const p=w.length();w.normalize();const _=Math.min(A+P-.002,Math.max(.16,p)),E=(_*_+A*A-P*P)/(2*_),L=new U(a*.68,-1,0);L.addScaledVector(w,-L.dot(w)).normalize(),L.multiplyScalar(Math.sqrt(Math.max(0,A*A-E*E))).addScaledVector(w,E);const I=new es().setFromUnitVectors(d.position.clone().normalize(),L.clone().normalize()),N=w.multiplyScalar(_).sub(L).normalize().applyQuaternion(I.clone().invert()),z=new es().setFromUnitVectors(c.clone().normalize(),N),W=Dt.smoothstep(n.tap,.07,Df)*(1-.98*b);f.quaternion.copy(r).slerp(I,W),d.quaternion.copy(o).slerp(z,W)}function s_(n){const t=lt.z<7.5&&Xn&&!!te&&!qe&&!he&&!We&&!qn&&Math.abs(lt.x)<4.12;let e=null,i=ih;for(const s of gn){const r=s.resident.position,o=Math.hypot(lt.x-r.x,lt.z-r.z);if(o>ih&&(s.passed=!1,s.retry=0),s.retry>0){s.retry-=n;continue}!t||Ns||s.passed||!s.resident.visible||o>i||(e=s,i=o)}return e&&n_(e),t}function r_(n,t){const e=s_(n);for(const i of gn)Ns?.npc===i?i_(Ns,n,e):i.roam(n),i.idleNPC(t),i.animatedParts.length&&(i.head.rotation.y=.12*i.animatedParts[1].morphTargetInfluences[1],i.head.position.y=.005*i.animatedParts[1].morphTargetInfluences[0])}function Ha(n,t){return n>18&&n<25&&t>2&&t<4.4}function Ff(n,t){if(Fa(n,t)!==Fa(lt.x,lt.z)&&(n<-33.12||t<-11.31||t>-8.68)||Ha(n,t)!==Ha(lt.x,lt.z)&&(n>18.12||t<2.31||t>4.09))return!1;for(const{resident:e}of gn)if(Math.hypot(n-e.position.x,t-e.position.z)<.49)return!1;return eo(n,t)}function eo(n,t){if(Ls(n,t))return T3(el-t,n-Lr);if(t>7.5||t<-71.5)return!1;const e=kn(n,t);if(!e)return!0;const i=Math.abs(n)-5,s=e.side*(t-e.z);return i<-.46?!0:e.underground&&i>8.55?e.casino?Bd(s,i):e.velvet?Wy(s,i):Dh(s,i):e.skyBar&&i>8.55?i<26?s>1.72&&s<3.24:i>41.56||Math.abs(s)>3.54||i<26.23&&s<1.72?!1:!e.obstacles.some(([r,o,a,l])=>s>r&&s<o&&i>a&&i<l):e.yard&&i>8.55?i<9.45?s>1.68&&s<3.28:i>25.46||Math.abs(s)>3.49?!1:!e.obstacles.some(([r,o,a,l])=>s>r&&s<o&&i>a&&i<l):e.roundStage&&Math.hypot(s,i-e.roundStage.d)<e.roundStage.r+.26||e.lounge&&i<.56&&Math.abs(s)>1.53||i>(e.lounge?12:8.58)||Math.abs(s)>3.52?!1:!e.obstacles.some(([r,o,a,l])=>s>r&&s<o&&i>a&&i<l)}let kt=0;function o_(n){kt+=n;const t=lt,e=he||Cn||!pi.hidden?0:n*(Wh!==-1||Ei.has("ShiftLeft")||Ei.has("ShiftRight")?5:2.4),i=Math.ceil(e/.09)||1;for(let v=0;v<i;v++){const m=t.x+co.x*e/i,y=t.z+co.z*e/i;Ff(m,t.z)&&(t.x=m),Ff(t.x,y)&&(t.z=y)}for(const v of Jt){const m=Math.abs(t.z-v.z)<85&&(Math.abs(t.x)<6.5||v.side===Math.sign(t.x)||Math.abs(t.z-v.z)<26);v.stock.visible=Math.abs(t.z-v.z)<18,v.front.visible=v.instances.visible=m}const s=kn(t.x,t.z),r=Math.abs(t.x)-5,o=s?.lounge&&r>1.4&&r<8.6?.17*Dt.smoothstep(s.z-t.z,1.25,1.55):0,l=(s?.yard?Ha(t.x,t.z)?-1.17*Dt.clamp((r-13)/1.8,0,1):.21*Dt.smoothstep(r,21.75,22.25):0)+o+.19*Dt.smoothstep(r,-.7,-.24)+(s?.club?.25*Dt.smoothstep(r,-.09,.95):0),c=s?.underground&&r>8.55;he||(s?.skyBar&&r>8.55?t.y=1.61+kd(t.x,t.z):Ls(t.x,t.z)?t.y=1.61+o0(t.x-Lr):c?t.y=1.61+(s.casino&&r>=17?xe:Da(r)):t.y=Dt.damp(t.y,1.61+l,13,n));for(const v of[Jt[0],Jt[2]])v.lower.visible=s===v||Math.abs(t.z-v.z)<5.5&&t.x>=-5&&t.x<4,v.mirror.visible=s===v&&r>0,v.lower.visible&&(v.ball&&(v.ball.rotation.y=kt*.63),v.beams.forEach((m,y)=>{m.rotation.z=(y%2?-1:1)*(.54+.24*Math.sin(kt*1.5+y*.76)),m.rotation.x=.35*Math.sin(kt*1.1+y)}),lr(v,kt,t));const h=Jt[4];Gh(s===h?Dt.smoothstep(r,10,26)*(.22+.43*Dt.smoothstep(r,26,42)):0),h.horizon.visible=h.bay.visible=s===h&&r>10,h.lower.visible=s===h&&r>19,h.seaMirror.visible=s===h&&r>22,h.lower.visible&&(h.tide.value=kt*1.75,h.wave.offset.set(.032*Math.sin(kt),kt*.024),h.spots.forEach((v,m)=>{v.rotation.x=-.96+.24*Math.sin(kt+m),v.rotation.z=.48*Math.sin(kt*1.4+m)}),lr(h,kt,t));const u=Jt[1];u.lower.visible=s===u&&r>3,u.waterMirror.visible=s===u&&r>8.2,u.lower.visible&&(Jy(u,kt),lr(u,kt,t));const f=Jt[3];f.lower.visible=s===f&&r>0,f.lower.visible&&f.beams.forEach((v,m)=>{v.rotation.x=.11+.16*Math.sin(kt*.87+m*.73),v.rotation.z=(m<8?-.184*(m-3.5):-.48*(m-9.5))+.14*Math.sin(kt*1.23+m*.47)}),lr(f,kt,t),Jt[5].lower.visible=s===Jt[5]&&r>0,Xy(Jt[5],kt),Jt[7].lower.visible=s===Jt[7]&&r>0,lr(Jt[7],kt,t);const d=Oe<0&&Yh();So.hidden=!d,d&&(So.textContent="Play "+d.name+(de?"":" [P]"));const x=s&&r>0,M=s===h&&x?r<9?"MOON  /  ROOFTOP ↗ BACK RIGHT":r<25.7?"MOON  /  SKY BAR STAIRS":Fa(t.x,t.z)?"MOON  /  POOL • EXIT VIA STEPS":"MOON  /  ROOFTOP SKY BAR":s===u&&x?r<9?"PALM  /  POOL PARTY ↗ BACK RIGHT":Ha(t.x,t.z)?"PALM  /  POOL • EXIT VIA STEPS":"PALM  /  BACKYARD POOL CLUB":s===Jt[19]&&x?"GLOW  /  BAAN MALI ↑ BACK RIGHT":s?.casino&&x?c?r<16.6?"NOVA  /  CASINO STAIRS":"NOVA  /  CASINO   •   ROUND BAR":"NOVA  /  CASINO → BACK RIGHT":s?.velvet&&x?c?r<16.6?"VELVET  /  B1 STAIRS":"VELVET  /  LIVE STAGE":"VELVET  /  B1 → BACK RIGHT":c?r<16.6?"WOOD BALL  /  B1 STAIRS":"WOOD BALL  /  UNDERGROUND PARTY":s?.underground&&x?"WOOD BALL  /  B1 → BACK RIGHT":x?s.name+"  /  "+(s.club?"DJ CLUB":s.pool?"SNOOKER LOUNGE":"SPORTS BAR"):"";if(Ds.textContent!==M&&(Ds.textContent=M),ky(t,s,r),A3(t,kt),Ae.intensity=x?Math.min(1,r/3)*9:0,x&&(Ae.position.set(s.side*9.3,2.8,s.z+(s.club?Math.cos(kt*.93)*.86:0)),Ae.color.set(s.club?s.color:16764315)),s===h&&r>8){const v=ss;Ae.position.set(-35.46,v+2.18,h.z-2.37),Ae.color.set(16763024),Vt.position.set(-44.9,v+4.6,h.z),Vt.target.position.set(-46.14,v+.57,h.z+1.41*Math.sin(kt)),Vt.color.set(16772310),Vt.intensity=32,bi.forEach((m,y)=>{m.position.set(-5-[30.58,35.5,39.16,41.58][y],v+[.82,2.32,2.47,2.91][y],h.z+[2,-2.03,2.15,-1.87][y]),m.color.set([2146303,16760187,4946687,11556351][y]),m.intensity=[6,8,14,11][y]}),r<26&&(Ae.position.set(t.x,t.y+1,t.z),Ae.intensity=5)}if(s===u&&r>8&&(Ae.position.set(21,2.8,6.34),Ae.color.set(16761200),Vt.position.set(28.7,4.91,4),Vt.target.position.set(29.6,.7,4+Math.sin(kt)*1.86),Vt.color.set(16768445),Vt.intensity=33,bi.forEach((v,m)=>{v.position.set(18.5+3.82*m,m<2?1.4:3.24,4+[-1.38,-.51,-2.67,1.46][m]),v.color.set([4915183,1302527,16757075,9653247][m]),v.intensity=m<2?5:14})),s?.volt&&x&&(Ae.position.set(-9.6,2.74,s.z+2),Ae.color.set(16763790),Vt.position.set(-12.65,4.72,s.z),Vt.target.position.set(-15.36,1.53,s.z+.53*Math.sin(kt)),Vt.color.set(16772325),Vt.intensity=31,bi.forEach((v,m)=>{v.position.set(m<2?-14.77:m===2?-10:-17.1,m<2?2.9:3.2,s.z+[2.43,-2.43,-2.3,0][m]),v.color.set(m===2?16755833:m===3?16768967:16716329),v.intensity=m<2?13+3*Math.sin(kt*5+m):8})),s===Jt[2]&&x){const v=s;Ae.position.set(-10,2.73,v.z+1.68),Ae.color.set(16763783),Vt.position.set(-15,4.75,v.z),Vt.target.position.set(-17.5,1.45,v.z+1.1*Math.sin(kt)),Vt.color.set(16772576),Vt.intensity=35,bi.forEach((m,y)=>{m.position.set(-14.45-2.9*(y>>1),3.63,v.z+(y%2?-2.1:2.1)),m.color.set(y%2?10046207:2612991),m.intensity=10+3*Math.sin(kt*6+y)})}if(c){const v=r>16.55;Ae.position.set(t.x,t.y+1.01,t.z),Ae.color.set(v?16725622:16765357),Ae.intensity=v?20:8,Vt.intensity=v?65+9*Math.sin(kt*13.4):0,v&&s.casino?(Ae.color.set(16769202),Ae.intensity=5,bi.forEach((m,y)=>{const b=y*Math.PI/2+kt*.19;m.position.set(45+2.6*Math.cos(b),xe+3.96,s.z+Ln+2.6*Math.sin(b)),m.color.set([16746666,11314175,16763794,16768681][y]),m.intensity=17}),Vt.position.set(42.2,1.11,s.z+Ln),Vt.target.position.set(45,xe+1.35,s.z+Ln+.6*Math.cos(kt)),Vt.color.set(16772047),Vt.intensity=27,Vt.shadow.needsUpdate=!de):v&&s.velvet?(Ae.color.set(16768693),Ae.intensity=6,bi.forEach((m,y)=>{m.position.set(y<2?24.5+y*3:30.37,xe+2.75,s.z+[-1.8,1.4,-1.22,1.22][y]),m.color.set([16755529,16772558,16728679,8490239][y]),m.intensity=y<2?13:9+2*Math.sin(kt*1.82+y)}),Vt.position.set(29,.19,s.z),Vt.target.position.set(31,xe+.65,s.z+.82*Math.sin(kt)),Vt.color.set(16768959),Vt.intensity=28,Vt.shadow.needsUpdate=!de):v&&(rn&&Ae.position.set(27,xe+2.93,s.z),bi.forEach((m,y)=>{m.position.set(y<2?25.3:28.8,xe+2.63,s.z+(y%2?1.67:-1.67)),m.color.set([16711745,16717641,16713266,6638335][y]),m.intensity=18+4*Math.sin(kt*6.7+y)}),Vt.position.set(29.9,.22,s.z),Vt.target.position.set(27.6+1.6*Math.sin(kt),xe,s.z+2.2*Math.sin(kt*1.3)),Vt.color.set(16716890),Vt.shadow.needsUpdate=!de)}for(const{tile:v,venue:m}of Nd){const y=1.65+.27*Math.sin(kt*2.2+m.z);v.material.color.setRGB(y,y,y)}}const a_=new y1,co=new U;Z3.then(async()=>{Ua(96,"Preparing lights and reflections"),await new Promise(n=>requestAnimationFrame(()=>n())),await tn.compileAsync?.(Se,yt),tn.render(Se,yt),Ua(100,"Ready"),requestAnimationFrame(()=>{yy.remove(),Yn(),Xn=!0,tn.setAnimationLoop(l_)})}).catch(n=>{console.error(n),yd.textContent="Could not load the street. Check your connection and retry.",document.querySelector("#retry").hidden=!1});function l_(){const n=Math.min(a_.getDelta(),.06);if(qe){O3(n);return}if(Oe>=0){kt+=n,lr(Jt[7],kt,lt),tn.render(Se,yt);return}co.set(Es.x+Number(Ei.has("KeyD"))-Number(Ei.has("KeyA")),0,Es.y+Number(Ei.has("KeyS"))-Number(Ei.has("KeyW"))),co.clampLength(0,1).applyAxisAngle(yt.up,yt.rotation.y);const t=lt.x,e=lt.z;o_(n),hi(n,lt.x-t,lt.z-e),P0(n),I0(),r_(n,kt),J3(co.lengthSq()>.001),Cn||ya(),I3(),wo.position.copy(yt.position),Ud.uniforms.seconds.value=kt,tn.render(Se,yt)}
