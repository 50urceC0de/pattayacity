(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=e(r);fetch(r.href,s)}})();const Th=8,wh="NPC 08 • NARA",Rh=[.42,.009,3.34,-.055],Ch=[-1.45,-9],Ph=20,Uh=6,Lh={},Dh={id:Th,title:wh,spawn:Rh,goal:Ch,pause:Ph,sharedWith:Uh,parts:Lh},Ih=7,Nh="NPC 07 • ARIN",Fh=[-2.14,.009,-1.05,.52],Oh=[2.25,4.63],Bh=2.1,zh=5,Vh={},kh={id:Ih,title:Nh,spawn:Fh,goal:Oh,pause:Bh,sharedWith:zh,parts:Vh},Hh=1,Gh="NPC 01 • VOLT",Wh=[-1.18,.006,2.76,.38],Xh=[1.7,4.45],qh=2.6,jh={base:[["assets/4934f259-1f33-4d00-a5de-085b8846ae22/4ea859cf-9e64-406c-9d04-1286dc7fbb26.bin",614181,"b17fa11b4e8d"],["assets/4934f259-1f33-4d00-a5de-085b8846ae22/df55639b-324a-48d8-a818-6531dbb98988.bin",161241,"d3a2684cb564"]]},Kh={id:Hh,title:Gh,spawn:Wh,goal:Xh,pause:qh,parts:jh},Yh=2,Jh="NPC 02 • PALM",Zh=[1.47,.006,2.16,-.32],Qh=[2.7,-6.1],$h=4.1,tu={},eu=1,nu={id:Yh,title:Jh,spawn:Zh,goal:Qh,pause:$h,parts:tu,sharedWith:eu},iu=3,ru="NPC 03 • IRIS",su=[-.35,.006,-1.4,.22],au=[-2.35,5.65],ou=1.65,lu={body:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/43979858-9c6c-4943-93ef-457b0a670d5e.bin",85e4,"e7ff66c8f86d"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/de1e9941-8ef1-4610-a28d-bdcd7b4ebe04.bin",85e4,"2b7f8afd46bc"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/49ef90dd-47ff-47e2-9616-025f50955dbc.bin",426449,"e3ac2a04bc3d"]],eyes:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/f741c181-4f37-4a04-8ab3-46b36c24c415.bin",55325,"51597f467049"]],hair:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/08b8deb6-1137-4a63-813c-c0a43a7679c8.bin",85e4,"12d30d3753ca"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/74e02a03-c439-434c-bc75-2f7002eb5ee9.bin",294173,"87aaaed73431"]],jean:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/4678e90b-cbbb-425d-83b7-6fde7cff97c5.bin",85e4,"55b292789db9"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/67418cc5-a5b9-48a3-ac8a-a9df10c9d529.bin",575046,"929261bcffc8"]],normal:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/f2258dbe-2494-4707-9761-b7c26158e094.bin",85e4,"b3878381ede5"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/a160de54-a806-4877-bb7c-65d83d5daf70.bin",366632,"c6867eacf993"]],rough:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/754c15e5-b463-4729-b0a0-ef365bb3d5c2.bin",194252,"bbaeb34e9841"]],shirt:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/bac38896-49ec-4359-b713-bee5c480acc2.bin",502118,"1011c389370b"]],skin:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/60f369be-d6b7-4cd1-8bf5-19aabf8ab6c1.bin",85e4,"1c699d010bd8"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/f81ebb2d-27f4-4b26-8999-a3cf22f3e78c.bin",190544,"a26519c09ef7"]],ultra:[["assets/e70f2552-cb03-4b9e-acf8-196086444034/9bbf59f1-4669-44aa-b655-aaad956ae506.bin",85e4,"57651079a661"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/5420aee8-675a-47bb-b47a-021b40d5ed5d.bin",85e4,"f935153251a0"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/fbd63ee0-41f6-433b-9e2e-a1ddfbae34db.bin",85e4,"1be9c236091e"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/049d98ce-0147-4a4e-aab0-a9ef2d578872.bin",85e4,"6558587afdf9"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/cf88f2ce-5eaa-47ff-bac5-c977d8850682.bin",85e4,"dd7b307bf87d"],["assets/e70f2552-cb03-4b9e-acf8-196086444034/c46d7a6c-492a-4f13-a779-91b78f037649.bin",144592,"8853f416ad3c"]]},cu={id:iu,title:ru,spawn:su,goal:au,pause:ou,parts:lu},hu=4,uu="NPC 04 • MALI",fu=[2.63,.006,-2.65,-.65],du=[.78,4.85],pu=3.25,mu={},gu=3,vu={id:hu,title:uu,spawn:fu,goal:du,pause:pu,parts:mu,sharedWith:gu},xu=5,_u="NPC 05 • KAI",Mu=[-2.72,.009,-4.9,.39],Su=[-1.5,5.4],yu=1.2,Au={brown:[["assets/c2172b97-8ddd-4fc2-9b62-a443661ac8bb/f830472c-4e26-468e-a603-2cf0e4d936b3.bin",16026,"e44a7ca08c51"]],kai:[["assets/c2172b97-8ddd-4fc2-9b62-a443661ac8bb/96fc4891-62b9-4692-915a-5b0c316c4a89.bin",579454,"432ee220992e"]],parted:[["assets/c2172b97-8ddd-4fc2-9b62-a443661ac8bb/7e0dd6dd-cdef-4ce0-8dc8-e9e6487133fd.bin",132658,"299a9574b54f"]]},bu={id:xu,title:_u,spawn:Mu,goal:Su,pause:yu,parts:Au},Eu=6,Tu="NPC 06 • LIN",wu=[1.33,.009,-6.3,-.28],Ru=[2.7,3.7],Cu=2.8,Pu={hazel:[["assets/0fc81dab-5566-4806-b80c-e17dffce5de9/91ffabd9-1aa9-4ccb-859a-1c508ccb33f6.bin",16074,"b5d87ebeebb3"]],lin:[["assets/0fc81dab-5566-4806-b80c-e17dffce5de9/1d269b10-7418-49bc-8203-d0ee0e036048.bin",540498,"2947408ff006"]],longhair:[["assets/0fc81dab-5566-4806-b80c-e17dffce5de9/33ae3627-b87d-4615-a446-1532bd798fda.bin",189230,"911397d06243"]]},Uu={id:Eu,title:Tu,spawn:wu,goal:Ru,pause:Cu,parts:Pu};const Ao="180",Lu=0,el=1,Du=2,Mc=1,Sc=2,Sn=3,bn=0,Fe=1,ke=2,Bn=0,si=1,gs=2,nl=3,il=4,Iu=5,ei=100,Nu=101,Fu=102,Ou=103,Bu=104,zu=200,Vu=201,ku=202,Hu=203,Pa=204,Ua=205,Gu=206,Wu=207,Xu=208,qu=209,ju=210,Ku=211,Yu=212,Ju=213,Zu=214,La=0,Da=1,Ia=2,Bi=3,Na=4,Fa=5,Oa=6,Ba=7,Ps=0,Qu=1,$u=2,zn=0,tf=1,yc=2,ef=3,nf=4,rf=5,sf=6,af=7,rl="attached",of="detached",Ac=300,zi=301,Vi=302,vs=303,za=304,Us=306,ki=1e3,ii=1001,xs=1002,Ge=1003,lf=1004,Dr=1005,en=1006,Vs=1007,Nn=1008,sn=1009,bc=1010,Ec=1011,vr=1012,bo=1013,ci=1014,nn=1015,hi=1016,Eo=1017,To=1018,xr=1020,Tc=35902,wc=35899,Rc=1021,Cc=1022,He=1023,_r=1026,Mr=1027,wo=1028,Ro=1029,Pc=1030,Co=1031,Po=1033,cs=33776,hs=33777,us=33778,fs=33779,Va=35840,ka=35841,Ha=35842,Ga=35843,Wa=36196,Xa=37492,qa=37496,ja=37808,Ka=37809,Ya=37810,Ja=37811,Za=37812,Qa=37813,$a=37814,to=37815,eo=37816,no=37817,io=37818,ro=37819,so=37820,ao=37821,oo=36492,lo=36494,co=36495,ho=36283,uo=36284,fo=36285,po=36286,cf=3200,hf=3201,Ls=0,uf=1,In="",we="srgb",Hi="srgb-linear",_s="linear",Qt="srgb",di=7680,sl=519,ff=512,df=513,pf=514,Uc=515,mf=516,gf=517,vf=518,xf=519,mo=35044,al="300 es",fn=2e3,Ms=2001;class qi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const r=n[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}}const Ee=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ol=1234567;const hr=Math.PI/180,Gi=180/Math.PI;function dn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ee[i&255]+Ee[i>>8&255]+Ee[i>>16&255]+Ee[i>>24&255]+"-"+Ee[t&255]+Ee[t>>8&255]+"-"+Ee[t>>16&15|64]+Ee[t>>24&255]+"-"+Ee[e&63|128]+Ee[e>>8&255]+"-"+Ee[e>>16&255]+Ee[e>>24&255]+Ee[n&255]+Ee[n>>8&255]+Ee[n>>16&255]+Ee[n>>24&255]).toLowerCase()}function Dt(i,t,e){return Math.max(t,Math.min(e,i))}function Uo(i,t){return(i%t+t)%t}function _f(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function Mf(i,t,e){return i!==t?(e-i)/(t-i):0}function ur(i,t,e){return(1-e)*i+e*t}function Sf(i,t,e,n){return ur(i,t,1-Math.exp(-e*n))}function yf(i,t=1){return t-Math.abs(Uo(i,t*2)-t)}function Af(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function bf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Ef(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Tf(i,t){return i+Math.random()*(t-i)}function wf(i){return i*(.5-Math.random())}function Rf(i){i!==void 0&&(ol=i);let t=ol+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Cf(i){return i*hr}function Pf(i){return i*Gi}function Uf(i){return(i&i-1)===0&&i!==0}function Lf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Df(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function If(i,t,e,n,r){const s=Math.cos,a=Math.sin,o=s(e/2),l=a(e/2),c=s((t+n)/2),u=a((t+n)/2),h=s((t-n)/2),f=a((t-n)/2),d=s((n-t)/2),g=a((n-t)/2);switch(r){case"XYX":i.set(o*u,l*h,l*f,o*c);break;case"YZY":i.set(l*f,o*u,l*h,o*c);break;case"ZXZ":i.set(l*h,l*f,o*u,o*c);break;case"XZX":i.set(o*u,l*g,l*d,o*c);break;case"YXY":i.set(l*d,o*u,l*g,o*c);break;case"ZYZ":i.set(l*g,l*d,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function $e(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Jt(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const ge={DEG2RAD:hr,RAD2DEG:Gi,generateUUID:dn,clamp:Dt,euclideanModulo:Uo,mapLinear:_f,inverseLerp:Mf,lerp:ur,damp:Sf,pingpong:yf,smoothstep:Af,smootherstep:bf,randInt:Ef,randFloat:Tf,randFloatSpread:wf,seededRandom:Rf,degToRad:Cf,radToDeg:Pf,isPowerOfTwo:Uf,ceilPowerOfTwo:Lf,floorPowerOfTwo:Df,setQuaternionFromProperEuler:If,normalize:Jt,denormalize:$e};class pt{constructor(t=0,e=0){pt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Dt(this.x,t.x,e.x),this.y=Dt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Dt(this.x,t,e),this.y=Dt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Dt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Dt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*r+t.x,this.y=s*r+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ji{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,a,o){let l=n[r+0],c=n[r+1],u=n[r+2],h=n[r+3];const f=s[a+0],d=s[a+1],g=s[a+2],v=s[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=v;return}if(h!==v||l!==f||c!==d||u!==g){let m=1-o;const p=l*f+c*d+u*g+h*v,R=p>=0?1:-1,E=1-p*p;if(E>Number.EPSILON){const w=Math.sqrt(E),A=Math.atan2(w,p*R);m=Math.sin(m*A)/w,o=Math.sin(o*A)/w}const y=o*R;if(l=l*m+f*y,c=c*m+d*y,u=u*m+g*y,h=h*m+v*y,m===1-o){const w=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=w,c*=w,u*=w,h*=w}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,r,s,a){const o=n[r],l=n[r+1],c=n[r+2],u=n[r+3],h=s[a],f=s[a+1],d=s[a+2],g=s[a+3];return t[e]=o*g+u*h+l*d-c*f,t[e+1]=l*g+u*f+c*h-o*d,t[e+2]=c*g+u*d+o*f-l*h,t[e+3]=u*g-o*h-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(r/2),h=o(s/2),f=l(n/2),d=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"YZX":this._x=f*u*h+c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h-f*d*g;break;case"XZY":this._x=f*u*h-c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],r=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=n+o+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(a-r)*d}else if(n>o&&n>h){const d=2*Math.sqrt(1+n-o-h);this._w=(u-l)/d,this._x=.25*d,this._y=(r+a)/d,this._z=(s+c)/d}else if(o>h){const d=2*Math.sqrt(1+o-n-h);this._w=(s-c)/d,this._x=(r+a)/d,this._y=.25*d,this._z=(l+u)/d}else{const d=2*Math.sqrt(1+h-n-o);this._w=(a-r)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Dt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,r=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-n*c,this._z=s*u+a*c+n*l-r*o,this._w=a*u-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,r=this._y,s=this._z,a=this._w;let o=a*t._w+n*t._x+r*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*r+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-e)*u)/c,f=Math.sin(e*u)/c;return this._w=a*h+this._w*f,this._x=n*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(t=0,e=0,n=0){U.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ll.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ll.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,r=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*r-o*n),u=2*(o*e-s*r),h=2*(s*n-a*e);return this.x=e+l*c+a*h-o*u,this.y=n+l*u+o*c-s*h,this.z=r+l*h+s*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Dt(this.x,t.x,e.x),this.y=Dt(this.y,t.y,e.y),this.z=Dt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Dt(this.x,t,e),this.y=Dt(this.y,t,e),this.z=Dt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Dt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,r=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ks.copy(this).projectOnVector(t),this.sub(ks)}reflect(t){return this.sub(ks.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Dt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ks=new U,ll=new ji;class Bt{constructor(t,e,n,r,s,a,o,l,c){Bt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c)}set(t,e,n,r,s,a,o,l,c){const u=this.elements;return u[0]=t,u[1]=r,u[2]=o,u[3]=e,u[4]=s,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],v=r[0],m=r[3],p=r[6],R=r[1],E=r[4],y=r[7],w=r[2],A=r[5],b=r[8];return s[0]=a*v+o*R+l*w,s[3]=a*m+o*E+l*A,s[6]=a*p+o*y+l*b,s[1]=c*v+u*R+h*w,s[4]=c*m+u*E+h*A,s[7]=c*p+u*y+h*b,s[2]=f*v+d*R+g*w,s[5]=f*m+d*E+g*A,s[8]=f*p+d*y+g*b,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*s*u+n*o*l+r*s*c-r*a*l}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=u*a-o*c,f=o*l-u*s,d=c*s-a*l,g=e*h+n*f+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=h*v,t[1]=(r*c-u*n)*v,t[2]=(o*n-r*a)*v,t[3]=f*v,t[4]=(u*e-r*l)*v,t[5]=(r*s-o*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-r*c,r*l,-r*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Hs.makeScale(t,e)),this}rotate(t){return this.premultiply(Hs.makeRotation(-t)),this}translate(t,e){return this.premultiply(Hs.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Hs=new Bt;function Lc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Sr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Nf(){const i=Sr("canvas");return i.style.display="block",i}const cl={};function yr(i){i in cl||(cl[i]=!0,console.warn(i))}function Ff(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}const hl=new Bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ul=new Bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Of(){const i={enabled:!0,workingColorSpace:Hi,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Qt&&(r.r=An(r.r),r.g=An(r.g),r.b=An(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Qt&&(r.r=Oi(r.r),r.g=Oi(r.g),r.b=Oi(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===In?_s:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return yr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return yr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Hi]:{primaries:t,whitePoint:n,transfer:_s,toXYZ:hl,fromXYZ:ul,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:we},outputColorSpaceConfig:{drawingBufferColorSpace:we}},[we]:{primaries:t,whitePoint:n,transfer:Qt,toXYZ:hl,fromXYZ:ul,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:we}}}),i}const Kt=Of();function An(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Oi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let pi;class Bf{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{pi===void 0&&(pi=Sr("canvas")),pi.width=t.width,pi.height=t.height;const r=pi.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=pi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Sr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=An(s[a]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(An(e[n]/255)*255):e[n]=An(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let zf=0;class Lo{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=dn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Gs(r[a].image)):s.push(Gs(r[a]))}else s=Gs(r);n.url=s}return e||(t.images[this.uuid]=n),n}}function Gs(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Bf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Vf=0;const Ws=new U;class Ae extends qi{constructor(t=Ae.DEFAULT_IMAGE,e=Ae.DEFAULT_MAPPING,n=ii,r=ii,s=en,a=Nn,o=He,l=sn,c=Ae.DEFAULT_ANISOTROPY,u=In){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=dn(),this.name="",this.source=new Lo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Bt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ws).x}get height(){return this.source.getSize(Ws).y}get depth(){return this.source.getSize(Ws).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ac)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ki:t.x=t.x-Math.floor(t.x);break;case ii:t.x=t.x<0?0:1;break;case xs:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ki:t.y=t.y-Math.floor(t.y);break;case ii:t.y=t.y<0?0:1;break;case xs:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ae.DEFAULT_IMAGE=null;Ae.DEFAULT_MAPPING=Ac;Ae.DEFAULT_ANISOTROPY=1;class qt{constructor(t=0,e=0,n=0,r=1){qt.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*r+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s;const l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const E=(c+1)/2,y=(d+1)/2,w=(p+1)/2,A=(u+f)/4,b=(h+v)/4,C=(g+m)/4;return E>y&&E>w?E<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(E),r=A/n,s=b/n):y>w?y<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),n=A/r,s=C/r):w<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),n=b/s,r=C/s),this.set(n,r,s,e),this}let R=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(R)<.001&&(R=1),this.x=(m-g)/R,this.y=(h-v)/R,this.z=(f-u)/R,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Dt(this.x,t.x,e.x),this.y=Dt(this.y,t.y,e.y),this.z=Dt(this.z,t.z,e.z),this.w=Dt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Dt(this.x,t,e),this.y=Dt(this.y,t,e),this.z=Dt(this.z,t,e),this.w=Dt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Dt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class kf extends qi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new qt(0,0,t,e),this.scissorTest=!1,this.viewport=new qt(0,0,t,e);const r={width:t,height:e,depth:n.depth},s=new Ae(r);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const r=Object.assign({},t.textures[e].image);this.textures[e].source=new Lo(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class kn extends kf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Dc extends Ae{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Hf extends Ae{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Gn{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Je.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Je.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Je.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Je):Je.fromBufferAttribute(s,a),Je.applyMatrix4(t.matrixWorld),this.expandByPoint(Je);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ir.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ir.copy(n.boundingBox)),Ir.applyMatrix4(t.matrixWorld),this.union(Ir)}const r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Je),Je.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Qi),Nr.subVectors(this.max,Qi),mi.subVectors(t.a,Qi),gi.subVectors(t.b,Qi),vi.subVectors(t.c,Qi),wn.subVectors(gi,mi),Rn.subVectors(vi,gi),jn.subVectors(mi,vi);let e=[0,-wn.z,wn.y,0,-Rn.z,Rn.y,0,-jn.z,jn.y,wn.z,0,-wn.x,Rn.z,0,-Rn.x,jn.z,0,-jn.x,-wn.y,wn.x,0,-Rn.y,Rn.x,0,-jn.y,jn.x,0];return!Xs(e,mi,gi,vi,Nr)||(e=[1,0,0,0,1,0,0,0,1],!Xs(e,mi,gi,vi,Nr))?!1:(Fr.crossVectors(wn,Rn),e=[Fr.x,Fr.y,Fr.z],Xs(e,mi,gi,vi,Nr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Je).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Je).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const gn=[new U,new U,new U,new U,new U,new U,new U,new U],Je=new U,Ir=new Gn,mi=new U,gi=new U,vi=new U,wn=new U,Rn=new U,jn=new U,Qi=new U,Nr=new U,Fr=new U,Kn=new U;function Xs(i,t,e,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Kn.fromArray(i,s);const o=r.x*Math.abs(Kn.x)+r.y*Math.abs(Kn.y)+r.z*Math.abs(Kn.z),l=t.dot(Kn),c=e.dot(Kn),u=n.dot(Kn);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Gf=new Gn,$i=new U,qs=new U;class ui{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Gf.setFromPoints(t).getCenter(n);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$i.subVectors(t,this.center);const e=$i.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector($i,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(qs.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($i.copy(t.center).add(qs)),this.expandByPoint($i.copy(t.center).sub(qs))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const vn=new U,js=new U,Or=new U,Cn=new U,Ks=new U,Br=new U,Ys=new U;class Ic{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,vn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=vn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(vn.copy(this.origin).addScaledVector(this.direction,e),vn.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){js.copy(t).add(e).multiplyScalar(.5),Or.copy(e).sub(t).normalize(),Cn.copy(this.origin).sub(js);const s=t.distanceTo(e)*.5,a=-this.direction.dot(Or),o=Cn.dot(this.direction),l=-Cn.dot(Or),c=Cn.lengthSq(),u=Math.abs(1-a*a);let h,f,d,g;if(u>0)if(h=a*l-o,f=a*o-l,g=s*u,h>=0)if(f>=-g)if(f<=g){const v=1/u;h*=v,f*=v,d=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=s,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-a*s+o)),f=h>0?-s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(h=Math.max(0,-(a*s+o)),f=h>0?s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c);else f=a>0?-s:s,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(js).addScaledVector(Or,f),d}intersectSphere(t,e){vn.subVectors(t.center,this.origin);const n=vn.dot(this.direction),r=vn.dot(vn)-n*n,s=t.radius*t.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,r=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,r=(t.min.x-f.x)*c),u>=0?(s=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(s=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(o=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,vn)!==null}intersectTriangle(t,e,n,r,s){Ks.subVectors(e,t),Br.subVectors(n,t),Ys.crossVectors(Ks,Br);let a=this.direction.dot(Ys),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Cn.subVectors(this.origin,t);const l=o*this.direction.dot(Br.crossVectors(Cn,Br));if(l<0)return null;const c=o*this.direction.dot(Ks.cross(Cn));if(c<0||l+c>a)return null;const u=-o*Cn.dot(Ys);return u<0?null:this.at(u/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ht{constructor(t,e,n,r,s,a,o,l,c,u,h,f,d,g,v,m){Ht.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c,u,h,f,d,g,v,m)}set(t,e,n,r,s,a,o,l,c,u,h,f,d,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ht().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,r=1/xi.setFromMatrixColumn(t,0).length(),s=1/xi.setFromMatrixColumn(t,1).length(),a=1/xi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,r=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){const f=a*u,d=a*h,g=o*u,v=o*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=d+g*c,e[5]=f-v*c,e[9]=-o*l,e[2]=v-f*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){const f=l*u,d=l*h,g=c*u,v=c*h;e[0]=f+v*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*h,e[5]=a*u,e[9]=-o,e[2]=d*o-g,e[6]=v+f*o,e[10]=a*l}else if(t.order==="ZXY"){const f=l*u,d=l*h,g=c*u,v=c*h;e[0]=f-v*o,e[4]=-a*h,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*u,e[9]=v-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const f=a*u,d=a*h,g=o*u,v=o*h;e[0]=l*u,e[4]=g*c-d,e[8]=f*c+v,e[1]=l*h,e[5]=v*c+f,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,d=a*c,g=o*l,v=o*c;e[0]=l*u,e[4]=v-f*h,e[8]=g*h+d,e[1]=h,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=d*h+g,e[10]=f-v*h}else if(t.order==="XZY"){const f=a*l,d=a*c,g=o*l,v=o*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+v,e[5]=a*u,e[9]=d*h-g,e[2]=g*h-d,e[6]=o*u,e[10]=v*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Wf,t,Xf)}lookAt(t,e,n){const r=this.elements;return ze.subVectors(t,e),ze.lengthSq()===0&&(ze.z=1),ze.normalize(),Pn.crossVectors(n,ze),Pn.lengthSq()===0&&(Math.abs(n.z)===1?ze.x+=1e-4:ze.z+=1e-4,ze.normalize(),Pn.crossVectors(n,ze)),Pn.normalize(),zr.crossVectors(ze,Pn),r[0]=Pn.x,r[4]=zr.x,r[8]=ze.x,r[1]=Pn.y,r[5]=zr.y,r[9]=ze.y,r[2]=Pn.z,r[6]=zr.z,r[10]=ze.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],v=n[6],m=n[10],p=n[14],R=n[3],E=n[7],y=n[11],w=n[15],A=r[0],b=r[4],C=r[8],S=r[12],_=r[1],P=r[5],D=r[9],B=r[13],W=r[2],V=r[6],G=r[10],K=r[14],k=r[3],nt=r[7],st=r[11],ft=r[15];return s[0]=a*A+o*_+l*W+c*k,s[4]=a*b+o*P+l*V+c*nt,s[8]=a*C+o*D+l*G+c*st,s[12]=a*S+o*B+l*K+c*ft,s[1]=u*A+h*_+f*W+d*k,s[5]=u*b+h*P+f*V+d*nt,s[9]=u*C+h*D+f*G+d*st,s[13]=u*S+h*B+f*K+d*ft,s[2]=g*A+v*_+m*W+p*k,s[6]=g*b+v*P+m*V+p*nt,s[10]=g*C+v*D+m*G+p*st,s[14]=g*S+v*B+m*K+p*ft,s[3]=R*A+E*_+y*W+w*k,s[7]=R*b+E*P+y*V+w*nt,s[11]=R*C+E*D+y*G+w*st,s[15]=R*S+E*B+y*K+w*ft,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],d=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+s*l*h-r*c*h-s*o*f+n*c*f+r*o*d-n*l*d)+v*(+e*l*d-e*c*f+s*a*f-r*a*d+r*c*u-s*l*u)+m*(+e*c*h-e*o*d-s*a*h+n*a*d+s*o*u-n*c*u)+p*(-r*o*u-e*l*h+e*o*f+r*a*h-n*a*f+n*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],d=t[11],g=t[12],v=t[13],m=t[14],p=t[15],R=h*m*c-v*f*c+v*l*d-o*m*d-h*l*p+o*f*p,E=g*f*c-u*m*c-g*l*d+a*m*d+u*l*p-a*f*p,y=u*v*c-g*h*c+g*o*d-a*v*d-u*o*p+a*h*p,w=g*h*l-u*v*l-g*o*f+a*v*f+u*o*m-a*h*m,A=e*R+n*E+r*y+s*w;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/A;return t[0]=R*b,t[1]=(v*f*s-h*m*s-v*r*d+n*m*d+h*r*p-n*f*p)*b,t[2]=(o*m*s-v*l*s+v*r*c-n*m*c-o*r*p+n*l*p)*b,t[3]=(h*l*s-o*f*s-h*r*c+n*f*c+o*r*d-n*l*d)*b,t[4]=E*b,t[5]=(u*m*s-g*f*s+g*r*d-e*m*d-u*r*p+e*f*p)*b,t[6]=(g*l*s-a*m*s-g*r*c+e*m*c+a*r*p-e*l*p)*b,t[7]=(a*f*s-u*l*s+u*r*c-e*f*c-a*r*d+e*l*d)*b,t[8]=y*b,t[9]=(g*h*s-u*v*s-g*n*d+e*v*d+u*n*p-e*h*p)*b,t[10]=(a*v*s-g*o*s+g*n*c-e*v*c-a*n*p+e*o*p)*b,t[11]=(u*o*s-a*h*s-u*n*c+e*h*c+a*n*d-e*o*d)*b,t[12]=w*b,t[13]=(u*v*r-g*h*r+g*n*f-e*v*f-u*n*m+e*h*m)*b,t[14]=(g*o*r-a*v*r-g*n*l+e*v*l+a*n*m-e*o*m)*b,t[15]=(a*h*r-u*o*r+u*n*l-e*h*l-a*n*f+e*o*f)*b,this}scale(t){const e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),r=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,u=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+n,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,a){return this.set(1,n,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){const r=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,u=a+a,h=o+o,f=s*c,d=s*u,g=s*h,v=a*u,m=a*h,p=o*h,R=l*c,E=l*u,y=l*h,w=n.x,A=n.y,b=n.z;return r[0]=(1-(v+p))*w,r[1]=(d+y)*w,r[2]=(g-E)*w,r[3]=0,r[4]=(d-y)*A,r[5]=(1-(f+p))*A,r[6]=(m+R)*A,r[7]=0,r[8]=(g+E)*b,r[9]=(m-R)*b,r[10]=(1-(f+v))*b,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){const r=this.elements;let s=xi.set(r[0],r[1],r[2]).length();const a=xi.set(r[4],r[5],r[6]).length(),o=xi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],Ze.copy(this);const c=1/s,u=1/a,h=1/o;return Ze.elements[0]*=c,Ze.elements[1]*=c,Ze.elements[2]*=c,Ze.elements[4]*=u,Ze.elements[5]*=u,Ze.elements[6]*=u,Ze.elements[8]*=h,Ze.elements[9]*=h,Ze.elements[10]*=h,e.setFromRotationMatrix(Ze),n.x=s,n.y=a,n.z=o,this}makePerspective(t,e,n,r,s,a,o=fn,l=!1){const c=this.elements,u=2*s/(e-t),h=2*s/(n-r),f=(e+t)/(e-t),d=(n+r)/(n-r);let g,v;if(l)g=s/(a-s),v=a*s/(a-s);else if(o===fn)g=-(a+s)/(a-s),v=-2*a*s/(a-s);else if(o===Ms)g=-a/(a-s),v=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,r,s,a,o=fn,l=!1){const c=this.elements,u=2/(e-t),h=2/(n-r),f=-(e+t)/(e-t),d=-(n+r)/(n-r);let g,v;if(l)g=1/(a-s),v=a/(a-s);else if(o===fn)g=-2/(a-s),v=-(a+s)/(a-s);else if(o===Ms)g=-1/(a-s),v=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const xi=new U,Ze=new Ht,Wf=new U(0,0,0),Xf=new U(1,1,1),Pn=new U,zr=new U,ze=new U,fl=new Ht,dl=new ji;class Ye{constructor(t=0,e=0,n=0,r=Ye.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const r=t.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],h=r[2],f=r[6],d=r[10];switch(e){case"XYZ":this._y=Math.asin(Dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Dt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Dt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Dt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return fl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(fl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return dl.setFromEuler(this),this.setFromQuaternion(dl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ye.DEFAULT_ORDER="XYZ";class Nc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let qf=0;const pl=new U,_i=new ji,xn=new Ht,Vr=new U,tr=new U,jf=new U,Kf=new ji,ml=new U(1,0,0),gl=new U(0,1,0),vl=new U(0,0,1),xl={type:"added"},Yf={type:"removed"},Mi={type:"childadded",child:null},Js={type:"childremoved",child:null};class re extends qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=dn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=re.DEFAULT_UP.clone();const t=new U,e=new Ye,n=new ji,r=new U(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ht},normalMatrix:{value:new Bt}}),this.matrix=new Ht,this.matrixWorld=new Ht,this.matrixAutoUpdate=re.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return _i.setFromAxisAngle(t,e),this.quaternion.multiply(_i),this}rotateOnWorldAxis(t,e){return _i.setFromAxisAngle(t,e),this.quaternion.premultiply(_i),this}rotateX(t){return this.rotateOnAxis(ml,t)}rotateY(t){return this.rotateOnAxis(gl,t)}rotateZ(t){return this.rotateOnAxis(vl,t)}translateOnAxis(t,e){return pl.copy(t).applyQuaternion(this.quaternion),this.position.add(pl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ml,t)}translateY(t){return this.translateOnAxis(gl,t)}translateZ(t){return this.translateOnAxis(vl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(xn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Vr.copy(t):Vr.set(t,e,n);const r=this.parent;this.updateWorldMatrix(!0,!1),tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xn.lookAt(tr,Vr,this.up):xn.lookAt(Vr,tr,this.up),this.quaternion.setFromRotationMatrix(xn),r&&(xn.extractRotation(r.matrixWorld),_i.setFromRotationMatrix(xn),this.quaternion.premultiply(_i.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(xl),Mi.child=t,this.dispatchEvent(Mi),Mi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Yf),Js.child=t,this.dispatchEvent(Js),Js.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),xn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),xn.multiply(t.parent.matrixWorld)),t.applyMatrix4(xn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(xl),Mi.child=t,this.dispatchEvent(Mi),Mi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,t,jf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,Kf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(t.shapes,h)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),h=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const r=t.children[n];this.add(r.clone())}return this}}re.DEFAULT_UP=new U(0,1,0);re.DEFAULT_MATRIX_AUTO_UPDATE=!0;re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Qe=new U,_n=new U,Zs=new U,Mn=new U,Si=new U,yi=new U,_l=new U,Qs=new U,$s=new U,ta=new U,ea=new qt,na=new qt,ia=new qt;class Ke{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),Qe.subVectors(t,e),r.cross(Qe);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){Qe.subVectors(r,e),_n.subVectors(n,e),Zs.subVectors(t,e);const a=Qe.dot(Qe),o=Qe.dot(_n),l=Qe.dot(Zs),c=_n.dot(_n),u=_n.dot(Zs),h=a*c-o*o;if(h===0)return s.set(0,0,0),null;const f=1/h,d=(c*l-o*u)*f,g=(a*u-o*l)*f;return s.set(1-d-g,g,d)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,Mn)===null?!1:Mn.x>=0&&Mn.y>=0&&Mn.x+Mn.y<=1}static getInterpolation(t,e,n,r,s,a,o,l){return this.getBarycoord(t,e,n,r,Mn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Mn.x),l.addScaledVector(a,Mn.y),l.addScaledVector(o,Mn.z),l)}static getInterpolatedAttribute(t,e,n,r,s,a){return ea.setScalar(0),na.setScalar(0),ia.setScalar(0),ea.fromBufferAttribute(t,e),na.fromBufferAttribute(t,n),ia.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(ea,s.x),a.addScaledVector(na,s.y),a.addScaledVector(ia,s.z),a}static isFrontFacing(t,e,n,r){return Qe.subVectors(n,e),_n.subVectors(t,e),Qe.cross(_n).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Qe.subVectors(this.c,this.b),_n.subVectors(this.a,this.b),Qe.cross(_n).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ke.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ke.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return Ke.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return Ke.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ke.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,r=this.b,s=this.c;let a,o;Si.subVectors(r,n),yi.subVectors(s,n),Qs.subVectors(t,n);const l=Si.dot(Qs),c=yi.dot(Qs);if(l<=0&&c<=0)return e.copy(n);$s.subVectors(t,r);const u=Si.dot($s),h=yi.dot($s);if(u>=0&&h<=u)return e.copy(r);const f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(n).addScaledVector(Si,a);ta.subVectors(t,s);const d=Si.dot(ta),g=yi.dot(ta);if(g>=0&&d<=g)return e.copy(s);const v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(yi,o);const m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return _l.subVectors(s,r),o=(h-u)/(h-u+(d-g)),e.copy(r).addScaledVector(_l,o);const p=1/(m+v+f);return a=v*p,o=f*p,e.copy(n).addScaledVector(Si,a).addScaledVector(yi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Fc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Un={h:0,s:0,l:0},kr={h:0,s:0,l:0};function ra(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class It{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=we){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Kt.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=Kt.workingColorSpace){if(t=Uo(t,1),e=Dt(e,0,1),n=Dt(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=ra(a,s,t+1/3),this.g=ra(a,s,t),this.b=ra(a,s,t-1/3)}return Kt.colorSpaceToWorking(this,r),this}setStyle(t,e=we){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=we){const n=Fc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=An(t.r),this.g=An(t.g),this.b=An(t.b),this}copyLinearToSRGB(t){return this.r=Oi(t.r),this.g=Oi(t.g),this.b=Oi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=we){return Kt.workingToColorSpace(Te.copy(this),t),Math.round(Dt(Te.r*255,0,255))*65536+Math.round(Dt(Te.g*255,0,255))*256+Math.round(Dt(Te.b*255,0,255))}getHexString(t=we){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.workingToColorSpace(Te.copy(this),e);const n=Te.r,r=Te.g,s=Te.b,a=Math.max(n,r,s),o=Math.min(n,r,s);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-n)/h+2;break;case s:l=(n-r)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Kt.workingColorSpace){return Kt.workingToColorSpace(Te.copy(this),e),t.r=Te.r,t.g=Te.g,t.b=Te.b,t}getStyle(t=we){Kt.workingToColorSpace(Te.copy(this),t);const e=Te.r,n=Te.g,r=Te.b;return t!==we?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(Un),this.setHSL(Un.h+t,Un.s+e,Un.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Un),t.getHSL(kr);const n=ur(Un.h,kr.h,e),r=ur(Un.s,kr.s,e),s=ur(Un.l,kr.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Te=new It;It.NAMES=Fc;let Jf=0;class Wn extends qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=dn(),this.name="",this.type="Material",this.blending=si,this.side=bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pa,this.blendDst=Ua,this.blendEquation=ei,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=Bi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=di,this.stencilZFail=di,this.stencilZPass=di,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==si&&(n.blending=this.blending),this.side!==bn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Pa&&(n.blendSrc=this.blendSrc),this.blendDst!==Ua&&(n.blendDst=this.blendDst),this.blendEquation!==ei&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Bi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==sl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==di&&(n.stencilFail=this.stencilFail),this.stencilZFail!==di&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==di&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(e){const s=r(t.textures),a=r(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class pn extends Wn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ye,this.combine=Ps,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const yn=Zf();function Zf(){const i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(n[l]=0,n[l|256]=32768,r[l]=24,r[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,r[l]=-c-1,r[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,r[l]=13,r[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,r[l]=24,r[l|256]=24):(n[l]=31744,n[l|256]=64512,r[l]=13,r[l|256]=13)}const s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,s[l]=c|u}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}function Qf(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Dt(i,-65504,65504),yn.floatView[0]=i;const t=yn.uint32View[0],e=t>>23&511;return yn.baseTable[e]+((t&8388607)>>yn.shiftTable[e])}function $f(i){const t=i>>10;return yn.uint32View[0]=yn.mantissaTable[yn.offsetTable[t]+(i&1023)]+yn.exponentTable[t],yn.floatView[0]}class td{static toHalfFloat(t){return Qf(t)}static fromHalfFloat(t){return $f(t)}}const pe=new U,Hr=new pt;let ed=0;class oe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ed++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=mo,this.updateRanges=[],this.gpuType=nn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Hr.fromBufferAttribute(this,e),Hr.applyMatrix3(t),this.setXY(e,Hr.x,Hr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)pe.fromBufferAttribute(this,e),pe.applyMatrix3(t),this.setXYZ(e,pe.x,pe.y,pe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)pe.fromBufferAttribute(this,e),pe.applyMatrix4(t),this.setXYZ(e,pe.x,pe.y,pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)pe.fromBufferAttribute(this,e),pe.applyNormalMatrix(t),this.setXYZ(e,pe.x,pe.y,pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)pe.fromBufferAttribute(this,e),pe.transformDirection(t),this.setXYZ(e,pe.x,pe.y,pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=$e(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Jt(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=$e(e,this.array)),e}setX(t,e){return this.normalized&&(e=Jt(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=$e(e,this.array)),e}setY(t,e){return this.normalized&&(e=Jt(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=$e(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Jt(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=$e(e,this.array)),e}setW(t,e){return this.normalized&&(e=Jt(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Jt(e,this.array),n=Jt(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=Jt(e,this.array),n=Jt(n,this.array),r=Jt(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=Jt(e,this.array),n=Jt(n,this.array),r=Jt(r,this.array),s=Jt(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==mo&&(t.usage=this.usage),t}}class Oc extends oe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Bc extends oe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ue extends oe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let nd=0;const je=new Ht,sa=new re,Ai=new U,Ve=new Gn,er=new Gn,Se=new U;class Ie extends qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nd++}),this.uuid=dn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Lc(t)?Bc:Oc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Bt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return je.makeRotationFromQuaternion(t),this.applyMatrix4(je),this}rotateX(t){return je.makeRotationX(t),this.applyMatrix4(je),this}rotateY(t){return je.makeRotationY(t),this.applyMatrix4(je),this}rotateZ(t){return je.makeRotationZ(t),this.applyMatrix4(je),this}translate(t,e,n){return je.makeTranslation(t,e,n),this.applyMatrix4(je),this}scale(t,e,n){return je.makeScale(t,e,n),this.applyMatrix4(je),this}lookAt(t){return sa.lookAt(t),sa.updateMatrix(),this.applyMatrix4(sa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ai).negate(),this.translate(Ai.x,Ai.y,Ai.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let r=0,s=t.length;r<s;r++){const a=t[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ue(n,3))}else{const n=Math.min(t.length,e.count);for(let r=0;r<n;r++){const s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){const s=e[n];Ve.setFromBufferAttribute(s),this.morphTargetsRelative?(Se.addVectors(this.boundingBox.min,Ve.min),this.boundingBox.expandByPoint(Se),Se.addVectors(this.boundingBox.max,Ve.max),this.boundingBox.expandByPoint(Se)):(this.boundingBox.expandByPoint(Ve.min),this.boundingBox.expandByPoint(Ve.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ui);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const n=this.boundingSphere.center;if(Ve.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const o=e[s];er.setFromBufferAttribute(o),this.morphTargetsRelative?(Se.addVectors(Ve.min,er.min),Ve.expandByPoint(Se),Se.addVectors(Ve.max,er.max),Ve.expandByPoint(Se)):(Ve.expandByPoint(er.min),Ve.expandByPoint(er.max))}Ve.getCenter(n);let r=0;for(let s=0,a=t.count;s<a;s++)Se.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(Se));if(e)for(let s=0,a=e.length;s<a;s++){const o=e[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Se.fromBufferAttribute(o,c),l&&(Ai.fromBufferAttribute(t,c),Se.add(Ai)),r=Math.max(r,n.distanceToSquared(Se))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new oe(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<n.count;C++)o[C]=new U,l[C]=new U;const c=new U,u=new U,h=new U,f=new pt,d=new pt,g=new pt,v=new U,m=new U;function p(C,S,_){c.fromBufferAttribute(n,C),u.fromBufferAttribute(n,S),h.fromBufferAttribute(n,_),f.fromBufferAttribute(s,C),d.fromBufferAttribute(s,S),g.fromBufferAttribute(s,_),u.sub(c),h.sub(c),d.sub(f),g.sub(f);const P=1/(d.x*g.y-g.x*d.y);isFinite(P)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(P),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(P),o[C].add(v),o[S].add(v),o[_].add(v),l[C].add(m),l[S].add(m),l[_].add(m))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let C=0,S=R.length;C<S;++C){const _=R[C],P=_.start,D=_.count;for(let B=P,W=P+D;B<W;B+=3)p(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const E=new U,y=new U,w=new U,A=new U;function b(C){w.fromBufferAttribute(r,C),A.copy(w);const S=o[C];E.copy(S),E.sub(w.multiplyScalar(w.dot(S))).normalize(),y.crossVectors(A,S);const P=y.dot(l[C])<0?-1:1;a.setXYZW(C,E.x,E.y,E.z,P)}for(let C=0,S=R.length;C<S;++C){const _=R[C],P=_.start,D=_.count;for(let B=P,W=P+D;B<W;B+=3)b(t.getX(B+0)),b(t.getX(B+1)),b(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new oe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const r=new U,s=new U,a=new U,o=new U,l=new U,c=new U,u=new U,h=new U;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)r.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Se.fromBufferAttribute(t,e),Se.normalize(),t.setXYZ(e,Se.x,Se.y,Se.z)}toNonIndexed(){function t(o,l){const c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u);let d=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*u;for(let p=0;p<u;p++)f[g++]=c[d++]}return new oe(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ie,n=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=t(l,n);e.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,h=c.length;u<h;u++){const f=c[u],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){const d=c[h];u.push(d.toJSON(t.data))}u.length>0&&(r[l]=u,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const r=t.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(e))}const s=t.morphAttributes;for(const c in s){const u=[],h=s[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ml=new Ht,Yn=new Ic,Gr=new ui,Sl=new U,Wr=new U,Xr=new U,qr=new U,aa=new U,jr=new U,yl=new U,Kr=new U;class le extends re{constructor(t=new Ie,e=new pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(r,t);const o=this.morphTargetInfluences;if(s&&o){jr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=o[l],h=s[l];u!==0&&(aa.fromBufferAttribute(h,t),a?jr.addScaledVector(aa,u):jr.addScaledVector(aa.sub(e),u))}e.add(jr)}return e}raycast(t,e){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Gr.copy(n.boundingSphere),Gr.applyMatrix4(s),Yn.copy(t.ray).recast(t.near),!(Gr.containsPoint(Yn.origin)===!1&&(Yn.intersectSphere(Gr,Sl)===null||Yn.origin.distanceToSquared(Sl)>(t.far-t.near)**2))&&(Ml.copy(s).invert(),Yn.copy(t.ray).applyMatrix4(Ml),!(n.boundingBox!==null&&Yn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Yn)))}_computeIntersections(t,e,n){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=a[m.materialIndex],R=Math.max(m.start,d.start),E=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let y=R,w=E;y<w;y+=3){const A=o.getX(y),b=o.getX(y+1),C=o.getX(y+2);r=Yr(this,p,t,n,c,u,h,A,b,C),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const g=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const R=o.getX(m),E=o.getX(m+1),y=o.getX(m+2);r=Yr(this,a,t,n,c,u,h,R,E,y),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=a[m.materialIndex],R=Math.max(m.start,d.start),E=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=R,w=E;y<w;y+=3){const A=y,b=y+1,C=y+2;r=Yr(this,p,t,n,c,u,h,A,b,C),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const R=m,E=m+1,y=m+2;r=Yr(this,a,t,n,c,u,h,R,E,y),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}}function id(i,t,e,n,r,s,a,o){let l;if(t.side===Fe?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,t.side===bn,o),l===null)return null;Kr.copy(o),Kr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Kr);return c<e.near||c>e.far?null:{distance:c,point:Kr.clone(),object:i}}function Yr(i,t,e,n,r,s,a,o,l,c){i.getVertexPosition(o,Wr),i.getVertexPosition(l,Xr),i.getVertexPosition(c,qr);const u=id(i,t,e,n,Wr,Xr,qr,yl);if(u){const h=new U;Ke.getBarycoord(yl,Wr,Xr,qr,h),r&&(u.uv=Ke.getInterpolatedAttribute(r,o,l,c,h,new pt)),s&&(u.uv1=Ke.getInterpolatedAttribute(s,o,l,c,h,new pt)),a&&(u.normal=Ke.getInterpolatedAttribute(a,o,l,c,h,new U),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new U,materialIndex:0};Ke.getNormal(Wr,Xr,qr,f.normal),u.face=f,u.barycoord=h}return u}class tn extends Ie{constructor(t=1,e=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],u=[],h=[];let f=0,d=0;g("z","y","x",-1,-1,n,e,t,a,s,0),g("z","y","x",1,-1,n,e,-t,a,s,1),g("x","z","y",1,1,t,n,e,r,a,2),g("x","z","y",1,-1,t,n,-e,r,a,3),g("x","y","z",1,-1,t,e,n,r,s,4),g("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(u,3)),this.setAttribute("uv",new ue(h,2));function g(v,m,p,R,E,y,w,A,b,C,S){const _=y/b,P=w/C,D=y/2,B=w/2,W=A/2,V=b+1,G=C+1;let K=0,k=0;const nt=new U;for(let st=0;st<G;st++){const ft=st*P-B;for(let Ct=0;Ct<V;Ct++){const Gt=Ct*_-D;nt[v]=Gt*R,nt[m]=ft*E,nt[p]=W,c.push(nt.x,nt.y,nt.z),nt[v]=0,nt[m]=0,nt[p]=A>0?1:-1,u.push(nt.x,nt.y,nt.z),h.push(Ct/b),h.push(1-st/C),K+=1}}for(let st=0;st<C;st++)for(let ft=0;ft<b;ft++){const Ct=f+ft+V*st,Gt=f+ft+V*(st+1),te=f+(ft+1)+V*(st+1),kt=f+(ft+1)+V*st;l.push(Ct,Gt,kt),l.push(Gt,te,kt),k+=6}o.addGroup(d,k,S),d+=k,f+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Wi(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function Pe(i){const t={};for(let e=0;e<i.length;e++){const n=Wi(i[e]);for(const r in n)t[r]=n[r]}return t}function rd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function zc(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}const Vc={clone:Wi,merge:Pe};var sd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ad=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class En extends Wn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sd,this.fragmentShader=ad,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Wi(t.uniforms),this.uniformsGroups=rd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class kc extends re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ht,this.projectionMatrix=new Ht,this.projectionMatrixInverse=new Ht,this.coordinateSystem=fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ln=new U,Al=new pt,bl=new pt;class Ue extends kc{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Gi*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(hr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Gi*2*Math.atan(Math.tan(hr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ln.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ln.x,Ln.y).multiplyScalar(-t/Ln.z),Ln.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ln.x,Ln.y).multiplyScalar(-t/Ln.z)}getViewSize(t,e){return this.getViewBounds(t,Al,bl),e.subVectors(bl,Al)}setViewOffset(t,e,n,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(hr*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,e-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const bi=-90,Ei=1;class od extends re{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Ue(bi,Ei,t,e);r.layers=this.layers,this.add(r);const s=new Ue(bi,Ei,t,e);s.layers=this.layers,this.add(s);const a=new Ue(bi,Ei,t,e);a.layers=this.layers,this.add(a);const o=new Ue(bi,Ei,t,e);o.layers=this.layers,this.add(o);const l=new Ue(bi,Ei,t,e);l.layers=this.layers,this.add(l);const c=new Ue(bi,Ei,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,r,s,a,o,l]=e;for(const c of e)this.remove(c);if(t===fn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ms)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,r),t.render(e,s),t.setRenderTarget(n,1,r),t.render(e,a),t.setRenderTarget(n,2,r),t.render(e,o),t.setRenderTarget(n,3,r),t.render(e,l),t.setRenderTarget(n,4,r),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,r),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Hc extends Ae{constructor(t=[],e=zi,n,r,s,a,o,l,c,u){super(t,e,n,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ld extends kn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new Hc(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new tn(5,5,5),s=new En({name:"CubemapFromEquirect",uniforms:Wi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Fe,blending:Bn});s.uniforms.tEquirect.value=e;const a=new le(r,s),o=e.minFilter;return e.minFilter===Nn&&(e.minFilter=en),new od(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,r);t.setRenderTarget(s)}}class Fn extends re{constructor(){super(),this.isGroup=!0,this.type="Group"}}const cd={type:"move"};class oa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(cd)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Fn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class hd extends re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ye,this.environmentIntensity=1,this.environmentRotation=new Ye,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class ud{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=mo,this.updateRanges=[],this.version=0,this.uuid=dn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[n+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=dn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=dn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ce=new U;class Ss{constructor(t,e,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=$e(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Jt(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Jt(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Jt(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Jt(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Jt(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=$e(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=$e(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=$e(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=$e(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Jt(e,this.array),n=Jt(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Jt(e,this.array),n=Jt(n,this.array),r=Jt(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Jt(e,this.array),n=Jt(n,this.array),r=Jt(r,this.array),s=Jt(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new oe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ss(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Gc extends Wn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ti;const nr=new U,wi=new U,Ri=new U,Ci=new pt,ir=new pt,Wc=new Ht,Jr=new U,rr=new U,Zr=new U,El=new pt,la=new pt,Tl=new pt;class fd extends re{constructor(t=new Gc){if(super(),this.isSprite=!0,this.type="Sprite",Ti===void 0){Ti=new Ie;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ud(e,5);Ti.setIndex([0,1,2,0,2,3]),Ti.setAttribute("position",new Ss(n,3,0,!1)),Ti.setAttribute("uv",new Ss(n,2,3,!1))}this.geometry=Ti,this.material=t,this.center=new pt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),wi.setFromMatrixScale(this.matrixWorld),Wc.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ri.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&wi.multiplyScalar(-Ri.z);const n=this.material.rotation;let r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));const a=this.center;Qr(Jr.set(-.5,-.5,0),Ri,a,wi,r,s),Qr(rr.set(.5,-.5,0),Ri,a,wi,r,s),Qr(Zr.set(.5,.5,0),Ri,a,wi,r,s),El.set(0,0),la.set(1,0),Tl.set(1,1);let o=t.ray.intersectTriangle(Jr,rr,Zr,!1,nr);if(o===null&&(Qr(rr.set(-.5,.5,0),Ri,a,wi,r,s),la.set(0,1),o=t.ray.intersectTriangle(Jr,Zr,rr,!1,nr),o===null))return;const l=t.ray.origin.distanceTo(nr);l<t.near||l>t.far||e.push({distance:l,point:nr.clone(),uv:Ke.getInterpolation(nr,Jr,rr,Zr,El,la,Tl,new pt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Qr(i,t,e,n,r,s){Ci.subVectors(i,e).addScalar(.5).multiply(n),r!==void 0?(ir.x=s*Ci.x-r*Ci.y,ir.y=r*Ci.x+s*Ci.y):ir.copy(Ci),i.copy(t),i.x+=ir.x,i.y+=ir.y,i.applyMatrix4(Wc)}const wl=new U,Rl=new qt,Cl=new qt,dd=new U,Pl=new Ht,$r=new U,ca=new ui,Ul=new Ht,ha=new Ic;class Tr extends le{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=rl,this.bindMatrix=new Ht,this.bindMatrixInverse=new Ht,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Gn),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,$r),this.boundingBox.expandByPoint($r)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ui),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,$r),this.boundingSphere.expandByPoint($r)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ca.copy(this.boundingSphere),ca.applyMatrix4(r),t.ray.intersectsSphere(ca)!==!1&&(Ul.copy(r).invert(),ha.copy(t.ray).applyMatrix4(Ul),!(this.boundingBox!==null&&ha.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,ha)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new qt,e=this.geometry.attributes.skinWeight;for(let n=0,r=e.count;n<r;n++){t.fromBufferAttribute(e,n);const s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===rl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===of?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,r=this.geometry;Rl.fromBufferAttribute(r.attributes.skinIndex,t),Cl.fromBufferAttribute(r.attributes.skinWeight,t),wl.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){const a=Cl.getComponent(s);if(a!==0){const o=Rl.getComponent(s);Pl.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(dd.copy(wl).applyMatrix4(Pl),a)}}return e.applyMatrix4(this.bindMatrixInverse)}}class go extends re{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Ds extends Ae{constructor(t=null,e=1,n=1,r,s,a,o,l,c=Ge,u=Ge,h,f){super(null,a,o,l,c,u,r,s,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ll=new Ht,pd=new Ht;class ys{constructor(t=[],e=[]){this.uuid=dn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new Ht)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new Ht;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,a=t.length;s<a;s++){const o=t[s]?t[s].matrixWorld:pd;Ll.multiplyMatrices(o,e[s]),Ll.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new ys(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new Ds(e,t,t,He,nn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const r=this.bones[e];if(r.name===t)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,r=t.bones.length;n<r;n++){const s=t.bones[n];let a=e[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new go),this.bones.push(a),this.boneInverses.push(new Ht().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let r=0,s=e.length;r<s;r++){const a=e[r];t.bones.push(a.uuid);const o=n[r];t.boneInverses.push(o.toArray())}return t}}class Dl extends oe{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Pi=new Ht,Il=new Ht,ts=[],Nl=new Gn,md=new Ht,sr=new le,ar=new ui;class gd extends le{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Dl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,md)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Gn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Pi),Nl.copy(t.boundingBox).applyMatrix4(Pi),this.boundingBox.union(Nl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ui),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Pi),ar.copy(t.boundingSphere).applyMatrix4(Pi),this.boundingSphere.union(ar)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(t,e){const n=this.matrixWorld,r=this.count;if(sr.geometry=this.geometry,sr.material=this.material,sr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ar.copy(this.boundingSphere),ar.applyMatrix4(n),t.ray.intersectsSphere(ar)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Pi),Il.multiplyMatrices(n,Pi),sr.matrixWorld=Il,sr.raycast(t,ts);for(let a=0,o=ts.length;a<o;a++){const l=ts[a];l.instanceId=s,l.object=this,e.push(l)}ts.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Dl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ds(new Float32Array(r*this.count),r,this.count,wo,nn));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=r*t;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ua=new U,vd=new U,xd=new Bt;class Dn{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const r=ua.subVectors(n,e).cross(vd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ua),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||xd.getNormalMatrix(t),r=this.coplanarPoint(ua).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Jn=new ui,_d=new pt(.5,.5),es=new U;class Do{constructor(t=new Dn,e=new Dn,n=new Dn,r=new Dn,s=new Dn,a=new Dn){this.planes=[t,e,n,r,s,a]}set(t,e,n,r,s,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=fn,n=!1){const r=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],h=s[5],f=s[6],d=s[7],g=s[8],v=s[9],m=s[10],p=s[11],R=s[12],E=s[13],y=s[14],w=s[15];if(r[0].setComponents(c-a,d-u,p-g,w-R).normalize(),r[1].setComponents(c+a,d+u,p+g,w+R).normalize(),r[2].setComponents(c+o,d+h,p+v,w+E).normalize(),r[3].setComponents(c-o,d-h,p-v,w-E).normalize(),n)r[4].setComponents(l,f,m,y).normalize(),r[5].setComponents(c-l,d-f,p-m,w-y).normalize();else if(r[4].setComponents(c-l,d-f,p-m,w-y).normalize(),e===fn)r[5].setComponents(c+l,d+f,p+m,w+y).normalize();else if(e===Ms)r[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Jn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Jn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Jn)}intersectsSprite(t){Jn.center.set(0,0,0);const e=_d.distanceTo(t.center);return Jn.radius=.7071067811865476+e,Jn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Jn)}intersectsSphere(t){const e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const r=e[n];if(es.x=r.normal.x>0?t.max.x:t.min.x,es.y=r.normal.y>0?t.max.y:t.min.y,es.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(es)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Md extends Ae{constructor(t,e,n,r,s,a,o,l,c){super(t,e,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Xc extends Ae{constructor(t,e,n=ci,r,s,a,o=Ge,l=Ge,c,u=_r,h=1){if(u!==_r&&u!==Mr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:h};super(f,r,s,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Lo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class qc extends Ae{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Io extends Ie{constructor(t=1,e=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:r},e=Math.max(3,e);const s=[],a=[],o=[],l=[],c=new U,u=new pt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){const d=n+h/e*r;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[f]/t+1)/2,u.y=(a[f+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new ue(a,3)),this.setAttribute("normal",new ue(o,3)),this.setAttribute("uv",new ue(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Io(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class No extends Ie{constructor(t=1,e=1,n=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],h=[],f=[],d=[];let g=0;const v=[],m=n/2;let p=0;R(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new ue(h,3)),this.setAttribute("normal",new ue(f,3)),this.setAttribute("uv",new ue(d,2));function R(){const y=new U,w=new U;let A=0;const b=(e-t)/n;for(let C=0;C<=s;C++){const S=[],_=C/s,P=_*(e-t)+t;for(let D=0;D<=r;D++){const B=D/r,W=B*l+o,V=Math.sin(W),G=Math.cos(W);w.x=P*V,w.y=-_*n+m,w.z=P*G,h.push(w.x,w.y,w.z),y.set(V,b,G).normalize(),f.push(y.x,y.y,y.z),d.push(B,1-_),S.push(g++)}v.push(S)}for(let C=0;C<r;C++)for(let S=0;S<s;S++){const _=v[S][C],P=v[S+1][C],D=v[S+1][C+1],B=v[S][C+1];(t>0||S!==0)&&(u.push(_,P,B),A+=3),(e>0||S!==s-1)&&(u.push(P,D,B),A+=3)}c.addGroup(p,A,0),p+=A}function E(y){const w=g,A=new pt,b=new U;let C=0;const S=y===!0?t:e,_=y===!0?1:-1;for(let D=1;D<=r;D++)h.push(0,m*_,0),f.push(0,_,0),d.push(.5,.5),g++;const P=g;for(let D=0;D<=r;D++){const W=D/r*l+o,V=Math.cos(W),G=Math.sin(W);b.x=S*G,b.y=m*_,b.z=S*V,h.push(b.x,b.y,b.z),f.push(0,_,0),A.x=V*.5+.5,A.y=G*.5*_+.5,d.push(A.x,A.y),g++}for(let D=0;D<r;D++){const B=w+D,W=P+D;y===!0?u.push(W,W+1,B):u.push(W+1,W,B),C+=3}c.addGroup(p,C,y===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new No(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Tn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,r=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let r=0;const s=n.length;let a;e?a=e:a=t*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===a)return r/(s-1);const u=n[r],f=n[r+1]-u,d=(a-u)/f;return(r+d)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);const a=this.getPoint(r),o=this.getPoint(s),l=e||(a.isVector2?new pt:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new U,r=[],s=[],a=[],o=new U,l=new Ht;for(let d=0;d<=t;d++){const g=d/t;r[d]=this.getTangentAt(g,new U)}s[0]=new U,a[0]=new U;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(r[d-1],r[d]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Dt(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(r[d],s[d])}if(e===!0){let d=Math.acos(Dt(s[0].dot(s[t]),-1,1));d/=t,r[0].dot(o.crossVectors(s[0],s[t]))>0&&(d=-d);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],d*g)),a[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class jc extends Tn{constructor(t=0,e=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new pt){const n=e,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);const o=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Sd extends jc{constructor(t,e,n,r,s,a){super(t,e,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Fo(){let i=0,t=0,e=0,n=0;function r(s,a,o,l){i=s,t=o,e=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,u,h){let f=(a-s)/c-(o-s)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+h)+(l-o)/h;f*=u,d*=u,r(a,o,f,d)},calc:function(s){const a=s*s,o=a*s;return i+t*s+e*a+n*o}}}const ns=new U,fa=new Fo,da=new Fo,pa=new Fo;class Is extends Tn{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new U){const n=e,r=this.points,s=r.length,a=(s-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,u;this.closed||o>0?c=r[(o-1)%s]:(ns.subVectors(r[0],r[1]).add(r[0]),c=ns);const h=r[o%s],f=r[(o+1)%s];if(this.closed||o+2<s?u=r[(o+2)%s]:(ns.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=ns),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),fa.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,g,v,m),da.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,g,v,m),pa.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,g,v,m)}else this.curveType==="catmullrom"&&(fa.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),da.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),pa.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(fa.calc(l),da.calc(l),pa.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(new U().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Fl(i,t,e,n,r){const s=(n-t)*.5,a=(r-e)*.5,o=i*i,l=i*o;return(2*e-2*n+s+a)*l+(-3*e+3*n-2*s-a)*o+s*i+e}function yd(i,t){const e=1-i;return e*e*t}function Ad(i,t){return 2*(1-i)*i*t}function bd(i,t){return i*i*t}function fr(i,t,e,n){return yd(i,t)+Ad(i,e)+bd(i,n)}function Ed(i,t){const e=1-i;return e*e*e*t}function Td(i,t){const e=1-i;return 3*e*e*i*t}function wd(i,t){return 3*(1-i)*i*i*t}function Rd(i,t){return i*i*i*t}function dr(i,t,e,n,r){return Ed(i,t)+Td(i,e)+wd(i,n)+Rd(i,r)}class Cd extends Tn{constructor(t=new pt,e=new pt,n=new pt,r=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new pt){const n=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(dr(t,r.x,s.x,a.x,o.x),dr(t,r.y,s.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Pd extends Tn{constructor(t=new U,e=new U,n=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new U){const n=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(dr(t,r.x,s.x,a.x,o.x),dr(t,r.y,s.y,a.y,o.y),dr(t,r.z,s.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ud extends Tn{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ld extends Tn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Dd extends Tn{constructor(t=new pt,e=new pt,n=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new pt){const n=e,r=this.v0,s=this.v1,a=this.v2;return n.set(fr(t,r.x,s.x,a.x),fr(t,r.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Kc extends Tn{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){const n=e,r=this.v0,s=this.v1,a=this.v2;return n.set(fr(t,r.x,s.x,a.x),fr(t,r.y,s.y,a.y),fr(t,r.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Id extends Tn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){const n=e,r=this.points,s=(r.length-1)*t,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],u=r[a>r.length-2?r.length-1:a+1],h=r[a>r.length-3?r.length-1:a+2];return n.set(Fl(o,l.x,c.x,u.x,h.x),Fl(o,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(new pt().fromArray(r))}return this}}var Nd=Object.freeze({__proto__:null,ArcCurve:Sd,CatmullRomCurve3:Is,CubicBezierCurve:Cd,CubicBezierCurve3:Pd,EllipseCurve:jc,LineCurve:Ud,LineCurve3:Ld,QuadraticBezierCurve:Dd,QuadraticBezierCurve3:Kc,SplineCurve:Id});class Ki extends Ie{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};const s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(r),c=o+1,u=l+1,h=t/o,f=e/l,d=[],g=[],v=[],m=[];for(let p=0;p<u;p++){const R=p*f-a;for(let E=0;E<c;E++){const y=E*h-s;g.push(y,-R,0),v.push(0,0,1),m.push(E/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let R=0;R<o;R++){const E=R+c*p,y=R+c*(p+1),w=R+1+c*(p+1),A=R+1+c*p;d.push(E,y,A),d.push(y,w,A)}this.setIndex(d),this.setAttribute("position",new ue(g,3)),this.setAttribute("normal",new ue(v,3)),this.setAttribute("uv",new ue(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ki(t.width,t.height,t.widthSegments,t.heightSegments)}}class wr extends Ie{constructor(t=1,e=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const u=[],h=new U,f=new U,d=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const R=[],E=p/n;let y=0;p===0&&a===0?y=.5/e:p===n&&l===Math.PI&&(y=-.5/e);for(let w=0;w<=e;w++){const A=w/e;h.x=-t*Math.cos(r+A*s)*Math.sin(a+E*o),h.y=t*Math.cos(a+E*o),h.z=t*Math.sin(r+A*s)*Math.sin(a+E*o),g.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),m.push(A+y,1-E),R.push(c++)}u.push(R)}for(let p=0;p<n;p++)for(let R=0;R<e;R++){const E=u[p][R+1],y=u[p][R],w=u[p+1][R],A=u[p+1][R+1];(p!==0||a>0)&&d.push(E,y,A),(p!==n-1||l<Math.PI)&&d.push(y,w,A)}this.setIndex(d),this.setAttribute("position",new ue(g,3)),this.setAttribute("normal",new ue(v,3)),this.setAttribute("uv",new ue(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wr(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class pr extends Ie{constructor(t=1,e=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);const a=[],o=[],l=[],c=[],u=new U,h=new U,f=new U;for(let d=0;d<=n;d++)for(let g=0;g<=r;g++){const v=g/r*s,m=d/n*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(v),h.y=(t+e*Math.cos(m))*Math.sin(v),h.z=e*Math.sin(m),o.push(h.x,h.y,h.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(g/r),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=r;g++){const v=(r+1)*d+g-1,m=(r+1)*(d-1)+g-1,p=(r+1)*(d-1)+g,R=(r+1)*d+g;a.push(v,m,R),a.push(m,p,R)}this.setIndex(a),this.setAttribute("position",new ue(o,3)),this.setAttribute("normal",new ue(l,3)),this.setAttribute("uv",new ue(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pr(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Rr extends Ie{constructor(t=new Kc(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:r,closed:s};const a=t.computeFrenetFrames(e,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new U,l=new U,c=new pt;let u=new U;const h=[],f=[],d=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new ue(h,3)),this.setAttribute("normal",new ue(f,3)),this.setAttribute("uv",new ue(d,2));function v(){for(let E=0;E<e;E++)m(E);m(s===!1?e:0),R(),p()}function m(E){u=t.getPointAt(E/e,u);const y=a.normals[E],w=a.binormals[E];for(let A=0;A<=r;A++){const b=A/r*Math.PI*2,C=Math.sin(b),S=-Math.cos(b);l.x=S*y.x+C*w.x,l.y=S*y.y+C*w.y,l.z=S*y.z+C*w.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,h.push(o.x,o.y,o.z)}}function p(){for(let E=1;E<=e;E++)for(let y=1;y<=r;y++){const w=(r+1)*(E-1)+(y-1),A=(r+1)*E+(y-1),b=(r+1)*E+y,C=(r+1)*(E-1)+y;g.push(w,A,C),g.push(A,b,C)}}function R(){for(let E=0;E<=e;E++)for(let y=0;y<=r;y++)c.x=E/e,c.y=y/r,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Rr(new Nd[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class ri extends Wn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new It(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ls,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ye,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Fd extends ri{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Dt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new It(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new It(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new It(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class vo extends Wn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new It(16777215),this.specular=new It(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ls,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ye,this.combine=Ps,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Od extends Wn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ls,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ye,this.combine=Ps,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Bd extends Wn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class zd extends Wn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const ma={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Vd{constructor(t,e,n){const r=this;let s=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){const d=c[h],g=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const kd=new Vd;class Oo{constructor(t){this.manager=t!==void 0?t:kd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Oo.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ui=new WeakMap;class Hd extends Oo{constructor(t){super(t)}load(t,e,n,r){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,a=ma.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(a),s.manager.itemEnd(t)},0);else{let h=Ui.get(a);h===void 0&&(h=[],Ui.set(a,h)),h.push({onLoad:e,onError:r})}return a}const o=Sr("img");function l(){u(),e&&e(this);const h=Ui.get(this)||[];for(let f=0;f<h.length;f++){const d=h[f];d.onLoad&&d.onLoad(this)}Ui.delete(this),s.manager.itemEnd(t)}function c(h){u(),r&&r(h),ma.remove(`image:${t}`);const f=Ui.get(this)||[];for(let d=0;d<f.length;d++){const g=f[d];g.onError&&g.onError(h)}Ui.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ma.add(`image:${t}`,o),s.manager.itemStart(t),o.src=t,o}}class Bo extends Oo{constructor(t){super(t)}load(t,e,n,r){const s=new Ae,a=new Hd(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){s.image=o,s.needsUpdate=!0,e!==void 0&&e(s)},n,r),s}}class Ns extends re{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Gd extends Ns{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(re.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ga=new Ht,Ol=new U,Bl=new U;class zo{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.mapType=sn,this.map=null,this.mapPass=null,this.matrix=new Ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Do,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Ol.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ol),Bl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Bl),e.updateMatrixWorld(),ga.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ga,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ga)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Wd extends zo{constructor(){super(new Ue(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=Gi*2*t.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||e.far;(n!==e.fov||r!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=r,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Xd extends Ns{constructor(t,e,n=0,r=Math.PI/3,s=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(re.DEFAULT_UP),this.updateMatrix(),this.target=new re,this.distance=n,this.angle=r,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Wd}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const zl=new Ht,or=new U,va=new U;class qd extends zo{constructor(){super(new Ue(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new pt(4,2),this._viewportCount=6,this._viewports=[new qt(2,1,1,1),new qt(0,1,1,1),new qt(3,1,1,1),new qt(1,1,1,1),new qt(3,0,1,1),new qt(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,r=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),or.setFromMatrixPosition(t.matrixWorld),n.position.copy(or),va.copy(n.position),va.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(va),n.updateMatrixWorld(),r.makeTranslation(-or.x,-or.y,-or.z),zl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zl,n.coordinateSystem,n.reversedDepth)}}class Yc extends Ns{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new qd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Jc extends kc{constructor(t=-1,e=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-t,a=n+t,o=r+e,l=r-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class jd extends zo{constructor(){super(new Jc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Kd extends Ns{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(re.DEFAULT_UP),this.updateMatrix(),this.target=new re,this.shadow=new jd}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Yd extends Ue{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class Jd{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}const Vl=new U,is=new U,Li=new U,Di=new U,xa=new U,Zd=new U,Qd=new U;class $d{constructor(t=new U,e=new U){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Vl.subVectors(t,this.start),is.subVectors(this.end,this.start);const n=is.dot(is);let s=is.dot(Vl)/n;return e&&(s=Dt(s,0,1)),s}closestPointToPoint(t,e,n){const r=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(r).add(this.start)}distanceSqToLine3(t,e=Zd,n=Qd){const r=10000000000000001e-32;let s,a;const o=this.start,l=t.start,c=this.end,u=t.end;Li.subVectors(c,o),Di.subVectors(u,l),xa.subVectors(o,l);const h=Li.dot(Li),f=Di.dot(Di),d=Di.dot(xa);if(h<=r&&f<=r)return e.copy(o),n.copy(l),e.sub(n),e.dot(e);if(h<=r)s=0,a=d/f,a=Dt(a,0,1);else{const g=Li.dot(xa);if(f<=r)a=0,s=Dt(-g/h,0,1);else{const v=Li.dot(Di),m=h*f-v*v;m!==0?s=Dt((v*d-g*f)/m,0,1):s=0,a=(v*s+d)/f,a<0?(a=0,s=Dt(-g/h,0,1)):a>1&&(a=1,s=Dt((v-g)/h,0,1))}}return e.copy(o).add(Li.multiplyScalar(s)),n.copy(l).add(Di.multiplyScalar(a)),e.sub(n),e.dot(e)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}function kl(i,t,e,n){const r=tp(n);switch(e){case Rc:return i*t;case wo:return i*t/r.components*r.byteLength;case Ro:return i*t/r.components*r.byteLength;case Pc:return i*t*2/r.components*r.byteLength;case Co:return i*t*2/r.components*r.byteLength;case Cc:return i*t*3/r.components*r.byteLength;case He:return i*t*4/r.components*r.byteLength;case Po:return i*t*4/r.components*r.byteLength;case cs:case hs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case us:case fs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ka:case Ga:return Math.max(i,16)*Math.max(t,8)/4;case Va:case Ha:return Math.max(i,8)*Math.max(t,8)/2;case Wa:case Xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ka:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ya:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ja:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Za:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Qa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case $a:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case to:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case eo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case no:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case io:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ro:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case so:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ao:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case oo:case lo:case co:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ho:case uo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case fo:case po:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function tp(i){switch(i){case sn:case bc:return{byteLength:1,components:1};case vr:case Ec:case hi:return{byteLength:2,components:1};case Eo:case To:return{byteLength:2,components:4};case ci:case bo:case nn:return{byteLength:4,components:1};case Tc:case wc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ao}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ao);function Zc(){let i=null,t=!1,e=null,n=null;function r(s,a){e(s,a),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function ep(i){const t=new WeakMap;function e(o,l){const c=o.array,u=o.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){const u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){const g=h[f],v=h[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,h[f]=v)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){const v=h[d];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var np=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ip=`#ifdef USE_ALPHAHASH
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
#endif`,rp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ap=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,op=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lp=`#ifdef USE_AOMAP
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
#endif`,cp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hp=`#ifdef USE_BATCHING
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
#endif`,up=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mp=`#ifdef USE_IRIDESCENCE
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
#endif`,gp=`#ifdef USE_BUMPMAP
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
#endif`,vp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_p=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,yp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ap=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ep=`#define PI 3.141592653589793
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
} // validated`,Tp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,wp=`vec3 transformedNormal = objectNormal;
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
#endif`,Rp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Up=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ip=`#ifdef USE_ENVMAP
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
#endif`,Np=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Fp=`#ifdef USE_ENVMAP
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
#endif`,Op=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bp=`#ifdef USE_ENVMAP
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
#endif`,zp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gp=`#ifdef USE_GRADIENTMAP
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
}`,Wp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jp=`uniform bool receiveShadow;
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
#endif`,Kp=`#ifdef USE_ENVMAP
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
#endif`,Yp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$p=`PhysicalMaterial material;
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
#endif`,tm=`struct PhysicalMaterial {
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
}`,em=`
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
#endif`,nm=`#if defined( RE_IndirectDiffuse )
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
#endif`,im=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,am=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,om=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,um=`#if defined( USE_POINTS_UV )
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
#endif`,fm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,gm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vm=`#ifdef USE_MORPHTARGETS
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
#endif`,xm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_m=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Mm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ym=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Am=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,bm=`#ifdef USE_NORMALMAP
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
#endif`,Em=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Um=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Im=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Nm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Om=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vm=`float getShadowMask() {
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
}`,km=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hm=`#ifdef USE_SKINNING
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
#endif`,Gm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wm=`#ifdef USE_SKINNING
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
#endif`,Xm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Km=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ym=`#ifdef USE_TRANSMISSION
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
#endif`,Jm=`#ifdef USE_TRANSMISSION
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
#endif`,Zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const e0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,n0=`uniform sampler2D t2D;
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
}`,i0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,s0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o0=`#include <common>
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
}`,l0=`#if DEPTH_PACKING == 3200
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
}`,c0=`#define DISTANCE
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
}`,h0=`#define DISTANCE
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
}`,u0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,f0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d0=`uniform float scale;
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
}`,p0=`uniform vec3 diffuse;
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
}`,m0=`#include <common>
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
}`,g0=`uniform vec3 diffuse;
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
}`,v0=`#define LAMBERT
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
}`,x0=`#define LAMBERT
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
}`,_0=`#define MATCAP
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
}`,M0=`#define MATCAP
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
}`,S0=`#define NORMAL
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
}`,y0=`#define NORMAL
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
}`,A0=`#define PHONG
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
}`,b0=`#define PHONG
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
}`,E0=`#define STANDARD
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
}`,T0=`#define STANDARD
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
}`,w0=`#define TOON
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
}`,R0=`#define TOON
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
}`,C0=`uniform float size;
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
}`,P0=`uniform vec3 diffuse;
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
}`,U0=`#include <common>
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
}`,L0=`uniform vec3 color;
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
}`,D0=`uniform float rotation;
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
}`,I0=`uniform vec3 diffuse;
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
}`,Vt={alphahash_fragment:np,alphahash_pars_fragment:ip,alphamap_fragment:rp,alphamap_pars_fragment:sp,alphatest_fragment:ap,alphatest_pars_fragment:op,aomap_fragment:lp,aomap_pars_fragment:cp,batching_pars_vertex:hp,batching_vertex:up,begin_vertex:fp,beginnormal_vertex:dp,bsdfs:pp,iridescence_fragment:mp,bumpmap_pars_fragment:gp,clipping_planes_fragment:vp,clipping_planes_pars_fragment:xp,clipping_planes_pars_vertex:_p,clipping_planes_vertex:Mp,color_fragment:Sp,color_pars_fragment:yp,color_pars_vertex:Ap,color_vertex:bp,common:Ep,cube_uv_reflection_fragment:Tp,defaultnormal_vertex:wp,displacementmap_pars_vertex:Rp,displacementmap_vertex:Cp,emissivemap_fragment:Pp,emissivemap_pars_fragment:Up,colorspace_fragment:Lp,colorspace_pars_fragment:Dp,envmap_fragment:Ip,envmap_common_pars_fragment:Np,envmap_pars_fragment:Fp,envmap_pars_vertex:Op,envmap_physical_pars_fragment:Kp,envmap_vertex:Bp,fog_vertex:zp,fog_pars_vertex:Vp,fog_fragment:kp,fog_pars_fragment:Hp,gradientmap_pars_fragment:Gp,lightmap_pars_fragment:Wp,lights_lambert_fragment:Xp,lights_lambert_pars_fragment:qp,lights_pars_begin:jp,lights_toon_fragment:Yp,lights_toon_pars_fragment:Jp,lights_phong_fragment:Zp,lights_phong_pars_fragment:Qp,lights_physical_fragment:$p,lights_physical_pars_fragment:tm,lights_fragment_begin:em,lights_fragment_maps:nm,lights_fragment_end:im,logdepthbuf_fragment:rm,logdepthbuf_pars_fragment:sm,logdepthbuf_pars_vertex:am,logdepthbuf_vertex:om,map_fragment:lm,map_pars_fragment:cm,map_particle_fragment:hm,map_particle_pars_fragment:um,metalnessmap_fragment:fm,metalnessmap_pars_fragment:dm,morphinstance_vertex:pm,morphcolor_vertex:mm,morphnormal_vertex:gm,morphtarget_pars_vertex:vm,morphtarget_vertex:xm,normal_fragment_begin:_m,normal_fragment_maps:Mm,normal_pars_fragment:Sm,normal_pars_vertex:ym,normal_vertex:Am,normalmap_pars_fragment:bm,clearcoat_normal_fragment_begin:Em,clearcoat_normal_fragment_maps:Tm,clearcoat_pars_fragment:wm,iridescence_pars_fragment:Rm,opaque_fragment:Cm,packing:Pm,premultiplied_alpha_fragment:Um,project_vertex:Lm,dithering_fragment:Dm,dithering_pars_fragment:Im,roughnessmap_fragment:Nm,roughnessmap_pars_fragment:Fm,shadowmap_pars_fragment:Om,shadowmap_pars_vertex:Bm,shadowmap_vertex:zm,shadowmask_pars_fragment:Vm,skinbase_vertex:km,skinning_pars_vertex:Hm,skinning_vertex:Gm,skinnormal_vertex:Wm,specularmap_fragment:Xm,specularmap_pars_fragment:qm,tonemapping_fragment:jm,tonemapping_pars_fragment:Km,transmission_fragment:Ym,transmission_pars_fragment:Jm,uv_pars_fragment:Zm,uv_pars_vertex:Qm,uv_vertex:$m,worldpos_vertex:t0,background_vert:e0,background_frag:n0,backgroundCube_vert:i0,backgroundCube_frag:r0,cube_vert:s0,cube_frag:a0,depth_vert:o0,depth_frag:l0,distanceRGBA_vert:c0,distanceRGBA_frag:h0,equirect_vert:u0,equirect_frag:f0,linedashed_vert:d0,linedashed_frag:p0,meshbasic_vert:m0,meshbasic_frag:g0,meshlambert_vert:v0,meshlambert_frag:x0,meshmatcap_vert:_0,meshmatcap_frag:M0,meshnormal_vert:S0,meshnormal_frag:y0,meshphong_vert:A0,meshphong_frag:b0,meshphysical_vert:E0,meshphysical_frag:T0,meshtoon_vert:w0,meshtoon_frag:R0,points_vert:C0,points_frag:P0,shadow_vert:U0,shadow_frag:L0,sprite_vert:D0,sprite_frag:I0},at={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Bt}},envmap:{envMap:{value:null},envMapRotation:{value:new Bt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Bt},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0},uvTransform:{value:new Bt}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}}},cn={basic:{uniforms:Pe([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:Pe([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new It(0)}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:Pe([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:Pe([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:Pe([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new It(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:Pe([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:Pe([at.points,at.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:Pe([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:Pe([at.common,at.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:Pe([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:Pe([at.sprite,at.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new Bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Bt}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distanceRGBA:{uniforms:Pe([at.common,at.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distanceRGBA_vert,fragmentShader:Vt.distanceRGBA_frag},shadow:{uniforms:Pe([at.lights,at.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};cn.physical={uniforms:Pe([cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Bt},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Bt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Bt},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Bt},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Bt},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Bt},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Bt}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};const rs={r:0,b:0,g:0},Zn=new Ye,N0=new Ht;function F0(i,t,e,n,r,s,a){const o=new It(0);let l=s===!0?0:1,c,u,h=null,f=0,d=null;function g(E){let y=E.isScene===!0?E.background:null;return y&&y.isTexture&&(y=(E.backgroundBlurriness>0?e:t).get(y)),y}function v(E){let y=!1;const w=g(E);w===null?p(o,l):w&&w.isColor&&(p(w,1),y=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(E,y){const w=g(y);w&&(w.isCubeTexture||w.mapping===Us)?(u===void 0&&(u=new le(new tn(1,1,1),new En({name:"BackgroundCubeMaterial",uniforms:Wi(cn.backgroundCube.uniforms),vertexShader:cn.backgroundCube.vertexShader,fragmentShader:cn.backgroundCube.fragmentShader,side:Fe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,b,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Zn.copy(y.backgroundRotation),Zn.x*=-1,Zn.y*=-1,Zn.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Zn.y*=-1,Zn.z*=-1),u.material.uniforms.envMap.value=w,u.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(N0.makeRotationFromEuler(Zn)),u.material.toneMapped=Kt.getTransfer(w.colorSpace)!==Qt,(h!==w||f!==w.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=w,f=w.version,d=i.toneMapping),u.layers.enableAll(),E.unshift(u,u.geometry,u.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new le(new Ki(2,2),new En({name:"BackgroundMaterial",uniforms:Wi(cn.background.uniforms),vertexShader:cn.background.vertexShader,fragmentShader:cn.background.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Kt.getTransfer(w.colorSpace)!==Qt,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||f!==w.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=w,f=w.version,d=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function p(E,y){E.getRGB(rs,zc(i)),n.buffers.color.setClear(rs.r,rs.g,rs.b,y,a)}function R(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(E,y=1){o.set(E),l=y,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,p(o,l)},render:v,addToRenderList:m,dispose:R}}function O0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null);let s=r,a=!1;function o(_,P,D,B,W){let V=!1;const G=h(B,D,P);s!==G&&(s=G,c(s.object)),V=d(_,B,D,W),V&&g(_,B,D,W),W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,y(_,P,D,B),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return i.createVertexArray()}function c(_){return i.bindVertexArray(_)}function u(_){return i.deleteVertexArray(_)}function h(_,P,D){const B=D.wireframe===!0;let W=n[_.id];W===void 0&&(W={},n[_.id]=W);let V=W[P.id];V===void 0&&(V={},W[P.id]=V);let G=V[B];return G===void 0&&(G=f(l()),V[B]=G),G}function f(_){const P=[],D=[],B=[];for(let W=0;W<e;W++)P[W]=0,D[W]=0,B[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:D,attributeDivisors:B,object:_,attributes:{},index:null}}function d(_,P,D,B){const W=s.attributes,V=P.attributes;let G=0;const K=D.getAttributes();for(const k in K)if(K[k].location>=0){const st=W[k];let ft=V[k];if(ft===void 0&&(k==="instanceMatrix"&&_.instanceMatrix&&(ft=_.instanceMatrix),k==="instanceColor"&&_.instanceColor&&(ft=_.instanceColor)),st===void 0||st.attribute!==ft||ft&&st.data!==ft.data)return!0;G++}return s.attributesNum!==G||s.index!==B}function g(_,P,D,B){const W={},V=P.attributes;let G=0;const K=D.getAttributes();for(const k in K)if(K[k].location>=0){let st=V[k];st===void 0&&(k==="instanceMatrix"&&_.instanceMatrix&&(st=_.instanceMatrix),k==="instanceColor"&&_.instanceColor&&(st=_.instanceColor));const ft={};ft.attribute=st,st&&st.data&&(ft.data=st.data),W[k]=ft,G++}s.attributes=W,s.attributesNum=G,s.index=B}function v(){const _=s.newAttributes;for(let P=0,D=_.length;P<D;P++)_[P]=0}function m(_){p(_,0)}function p(_,P){const D=s.newAttributes,B=s.enabledAttributes,W=s.attributeDivisors;D[_]=1,B[_]===0&&(i.enableVertexAttribArray(_),B[_]=1),W[_]!==P&&(i.vertexAttribDivisor(_,P),W[_]=P)}function R(){const _=s.newAttributes,P=s.enabledAttributes;for(let D=0,B=P.length;D<B;D++)P[D]!==_[D]&&(i.disableVertexAttribArray(D),P[D]=0)}function E(_,P,D,B,W,V,G){G===!0?i.vertexAttribIPointer(_,P,D,W,V):i.vertexAttribPointer(_,P,D,B,W,V)}function y(_,P,D,B){v();const W=B.attributes,V=D.getAttributes(),G=P.defaultAttributeValues;for(const K in V){const k=V[K];if(k.location>=0){let nt=W[K];if(nt===void 0&&(K==="instanceMatrix"&&_.instanceMatrix&&(nt=_.instanceMatrix),K==="instanceColor"&&_.instanceColor&&(nt=_.instanceColor)),nt!==void 0){const st=nt.normalized,ft=nt.itemSize,Ct=t.get(nt);if(Ct===void 0)continue;const Gt=Ct.buffer,te=Ct.type,kt=Ct.bytesPerElement,j=te===i.INT||te===i.UNSIGNED_INT||nt.gpuType===bo;if(nt.isInterleavedBufferAttribute){const J=nt.data,dt=J.stride,wt=nt.offset;if(J.isInstancedInterleavedBuffer){for(let xt=0;xt<k.locationSize;xt++)p(k.location+xt,J.meshPerAttribute);_.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let xt=0;xt<k.locationSize;xt++)m(k.location+xt);i.bindBuffer(i.ARRAY_BUFFER,Gt);for(let xt=0;xt<k.locationSize;xt++)E(k.location+xt,ft/k.locationSize,te,st,dt*kt,(wt+ft/k.locationSize*xt)*kt,j)}else{if(nt.isInstancedBufferAttribute){for(let J=0;J<k.locationSize;J++)p(k.location+J,nt.meshPerAttribute);_.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let J=0;J<k.locationSize;J++)m(k.location+J);i.bindBuffer(i.ARRAY_BUFFER,Gt);for(let J=0;J<k.locationSize;J++)E(k.location+J,ft/k.locationSize,te,st,ft*kt,ft/k.locationSize*J*kt,j)}}else if(G!==void 0){const st=G[K];if(st!==void 0)switch(st.length){case 2:i.vertexAttrib2fv(k.location,st);break;case 3:i.vertexAttrib3fv(k.location,st);break;case 4:i.vertexAttrib4fv(k.location,st);break;default:i.vertexAttrib1fv(k.location,st)}}}}R()}function w(){C();for(const _ in n){const P=n[_];for(const D in P){const B=P[D];for(const W in B)u(B[W].object),delete B[W];delete P[D]}delete n[_]}}function A(_){if(n[_.id]===void 0)return;const P=n[_.id];for(const D in P){const B=P[D];for(const W in B)u(B[W].object),delete B[W];delete P[D]}delete n[_.id]}function b(_){for(const P in n){const D=n[P];if(D[_.id]===void 0)continue;const B=D[_.id];for(const W in B)u(B[W].object),delete B[W];delete D[_.id]}}function C(){S(),a=!0,s!==r&&(s=r,c(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:C,resetDefaultState:S,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfProgram:b,initAttributes:v,enableAttribute:m,disableUnusedAttributes:R}}function B0(i,t,e){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function a(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function o(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];e.update(d,n,1)}function l(c,u,h,f){if(h===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)a(c[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let g=0;for(let v=0;v<h;v++)g+=u[v]*f[v];e.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function z0(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const b=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(b){return!(b!==He&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){const C=b===hi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==sn&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==nn&&!C)}function l(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),R=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:R,maxVaryings:E,maxFragmentUniforms:y,vertexTextures:w,maxSamples:A}}function V0(i){const t=this;let e=null,n=0,r=!1,s=!1;const a=new Dn,o=new Bt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||n!==0||r;return r=f,n=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){const g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!r||g===null||g.length===0||s&&!m)s?u(null):c();else{const R=s?0:n,E=R*4;let y=p.clippingState||null;l.value=y,y=u(g,f,E,d);for(let w=0;w!==E;++w)y[w]=e[w];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=R}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,d,g){const v=h!==null?h.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=d+v*4,R=f.matrixWorldInverse;o.getNormalMatrix(R),(m===null||m.length<p)&&(m=new Float32Array(p));for(let E=0,y=d;E!==v;++E,y+=4)a.copy(h[E]).applyMatrix4(R,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function k0(i){let t=new WeakMap;function e(a,o){return o===vs?a.mapping=zi:o===za&&(a.mapping=Vi),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===vs||o===za)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new ld(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",r),e(c.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const Fi=4,Hl=[.125,.215,.35,.446,.526,.582],ni=20,_a=new Jc,Gl=new It;let Ma=null,Sa=0,ya=0,Aa=!1;const ti=(1+Math.sqrt(5))/2,Ii=1/ti,Wl=[new U(-ti,Ii,0),new U(ti,Ii,0),new U(-Ii,0,ti),new U(Ii,0,ti),new U(0,ti,-Ii),new U(0,ti,Ii),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],H0=new U;class Xl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,r=100,s={}){const{size:a=256,position:o=H0}=s;Ma=this._renderer.getRenderTarget(),Sa=this._renderer.getActiveCubeFace(),ya=this._renderer.getActiveMipmapLevel(),Aa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,r,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ma,Sa,ya),this._renderer.xr.enabled=Aa,t.scissorTest=!1,ss(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===zi||t.mapping===Vi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ma=this._renderer.getRenderTarget(),Sa=this._renderer.getActiveCubeFace(),ya=this._renderer.getActiveMipmapLevel(),Aa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:en,minFilter:en,generateMipmaps:!1,type:hi,format:He,colorSpace:Hi,depthBuffer:!1},r=ql(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ql(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=G0(s)),this._blurMaterial=W0(s,t,e)}return r}_compileMaterial(t){const e=new le(this._lodPlanes[0],t);this._renderer.compile(e,_a)}_sceneToCubeUV(t,e,n,r,s){const l=new Ue(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Gl),h.toneMapping=zn,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));const v=new pn({name:"PMREM.Background",side:Fe,depthWrite:!1,depthTest:!1}),m=new le(new tn,v);let p=!1;const R=t.background;R?R.isColor&&(v.color.copy(R),t.background=null,p=!0):(v.color.copy(Gl),p=!0);for(let E=0;E<6;E++){const y=E%3;y===0?(l.up.set(0,c[E],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[E],s.y,s.z)):y===1?(l.up.set(0,0,c[E]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[E],s.z)):(l.up.set(0,c[E],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[E]));const w=this._cubeSize;ss(r,y*w,E>2?w:0,w,w),h.setRenderTarget(r),p&&h.render(m,l),h.render(t,l)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=R}_textureToCubeUV(t,e){const n=this._renderer,r=t.mapping===zi||t.mapping===Vi;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jl());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new le(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const l=this._cubeSize;ss(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,_a)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Wl[(r-s-1)%Wl.length];this._blur(t,s-1,s,a,o)}e.autoClear=n}_blur(t,e,n,r,s){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,r,"latitudinal",s),this._halfBlur(a,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new le(this._lodPlanes[r],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*ni-1),v=s/g,m=isFinite(s)?1+Math.floor(u*v):ni;m>ni&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ni}`);const p=[];let R=0;for(let b=0;b<ni;++b){const C=b/v,S=Math.exp(-C*C/2);p.push(S),b===0?R+=S:b<m&&(R+=2*S)}for(let b=0;b<p.length;b++)p[b]=p[b]/R;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:E}=this;f.dTheta.value=g,f.mipInt.value=E-n;const y=this._sizeLods[r],w=3*y*(r>E-Fi?r-E+Fi:0),A=4*(this._cubeSize-y);ss(e,w,A,3*y,2*y),l.setRenderTarget(e),l.render(h,_a)}}function G0(i){const t=[],e=[],n=[];let r=i;const s=i-Fi+1+Hl.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);e.push(o);let l=1/o;a>i-Fi?l=Hl[a-i+Fi-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,v=3,m=2,p=1,R=new Float32Array(v*g*d),E=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let A=0;A<d;A++){const b=A%3*2/3-1,C=A>2?0:-1,S=[b,C,0,b+2/3,C,0,b+2/3,C+1,0,b,C,0,b+2/3,C+1,0,b,C+1,0];R.set(S,v*g*A),E.set(f,m*g*A);const _=[A,A,A,A,A,A];y.set(_,p*g*A)}const w=new Ie;w.setAttribute("position",new oe(R,v)),w.setAttribute("uv",new oe(E,m)),w.setAttribute("faceIndex",new oe(y,p)),t.push(w),r>Fi&&r--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ql(i,t,e){const n=new kn(i,t,e);return n.texture.mapping=Us,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ss(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function W0(i,t,e){const n=new Float32Array(ni),r=new U(0,1,0);return new En({name:"SphericalGaussianBlur",defines:{n:ni,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Vo(),fragmentShader:`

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
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function jl(){return new En({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vo(),fragmentShader:`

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
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function Kl(){return new En({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function Vo(){return`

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
	`}function X0(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===vs||l===za,u=l===zi||l===Vi;if(c||u){let h=t.get(o);const f=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Xl(i)),h=c?e.fromEquirectangular(o,h):e.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),h.texture;if(h!==void 0)return h.texture;{const d=o.image;return c&&d&&d.height>0||u&&d&&r(d)?(e===null&&(e=new Xl(i)),h=c?e.fromEquirectangular(o):e.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function r(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function q0(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const r=e(n);return r===null&&yr("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function j0(i,t,e,n){const r={},s=new WeakMap;function a(h){const f=h.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete r[f.id];const d=s.get(f);d&&(t.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(h,f){return r[f.id]===!0||(f.addEventListener("dispose",a),r[f.id]=!0,e.memory.geometries++),f}function l(h){const f=h.attributes;for(const d in f)t.update(f[d],i.ARRAY_BUFFER)}function c(h){const f=[],d=h.index,g=h.attributes.position;let v=0;if(d!==null){const R=d.array;v=d.version;for(let E=0,y=R.length;E<y;E+=3){const w=R[E+0],A=R[E+1],b=R[E+2];f.push(w,A,A,b,b,w)}}else if(g!==void 0){const R=g.array;v=g.version;for(let E=0,y=R.length/3-1;E<y;E+=3){const w=E+0,A=E+1,b=E+2;f.push(w,A,A,b,b,w)}}else return;const m=new(Lc(f)?Bc:Oc)(f,1);m.version=v;const p=s.get(h);p&&t.remove(p),s.set(h,m)}function u(h){const f=s.get(h);if(f){const d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return s.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function K0(i,t,e){let n;function r(f){n=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,s,f*a),e.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,s,f*a,g),e.update(d,n,g))}function u(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function h(f,d,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/a,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,v,0,g);let p=0;for(let R=0;R<g;R++)p+=d[R]*v[R];e.update(p,n,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Y0(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(s/3);break;case i.LINES:e.lines+=o*(s/2);break;case i.LINE_STRIP:e.lines+=o*(s-1);break;case i.LINE_LOOP:e.lines+=o*s;break;case i.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function J0(i,t,e){const n=new WeakMap,r=new qt;function s(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let f=n.get(o);if(f===void 0||f.count!==h){let _=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",_)};var d=_;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],R=o.morphAttributes.normal||[],E=o.morphAttributes.color||[];let y=0;g===!0&&(y=1),v===!0&&(y=2),m===!0&&(y=3);let w=o.attributes.position.count*y,A=1;w>t.maxTextureSize&&(A=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);const b=new Float32Array(w*A*4*h),C=new Dc(b,w,A,h);C.type=nn,C.needsUpdate=!0;const S=y*4;for(let P=0;P<h;P++){const D=p[P],B=R[P],W=E[P],V=w*A*4*P;for(let G=0;G<D.count;G++){const K=G*S;g===!0&&(r.fromBufferAttribute(D,G),b[V+K+0]=r.x,b[V+K+1]=r.y,b[V+K+2]=r.z,b[V+K+3]=0),v===!0&&(r.fromBufferAttribute(B,G),b[V+K+4]=r.x,b[V+K+5]=r.y,b[V+K+6]=r.z,b[V+K+7]=0),m===!0&&(r.fromBufferAttribute(W,G),b[V+K+8]=r.x,b[V+K+9]=r.y,b[V+K+10]=r.z,b[V+K+11]=W.itemSize===4?r.w:1)}}f={count:h,texture:C,size:new pt(w,A)},n.set(o,f),o.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function Z0(i,t,e,n){let r=new WeakMap;function s(l){const c=n.render.frame,u=l.geometry,h=t.get(l,u);if(r.get(h)!==c&&(t.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return h}function a(){r=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:a}}const Qc=new Ae,Yl=new Xc(1,1),$c=new Dc,th=new Hf,eh=new Hc,Jl=[],Zl=[],Ql=new Float32Array(16),$l=new Float32Array(9),tc=new Float32Array(4);function Yi(i,t,e){const n=i[0];if(n<=0||n>0)return i;const r=t*e;let s=Jl[r];if(s===void 0&&(s=new Float32Array(r),Jl[r]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(s,o)}return s}function xe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function _e(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Fs(i,t){let e=Zl[t];e===void 0&&(e=new Int32Array(t),Zl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Q0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function $0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;i.uniform2fv(this.addr,t),_e(e,t)}}function tg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(xe(e,t))return;i.uniform3fv(this.addr,t),_e(e,t)}}function eg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;i.uniform4fv(this.addr,t),_e(e,t)}}function ng(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),_e(e,t)}else{if(xe(e,n))return;tc.set(n),i.uniformMatrix2fv(this.addr,!1,tc),_e(e,n)}}function ig(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),_e(e,t)}else{if(xe(e,n))return;$l.set(n),i.uniformMatrix3fv(this.addr,!1,$l),_e(e,n)}}function rg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),_e(e,t)}else{if(xe(e,n))return;Ql.set(n),i.uniformMatrix4fv(this.addr,!1,Ql),_e(e,n)}}function sg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function ag(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;i.uniform2iv(this.addr,t),_e(e,t)}}function og(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xe(e,t))return;i.uniform3iv(this.addr,t),_e(e,t)}}function lg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;i.uniform4iv(this.addr,t),_e(e,t)}}function cg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function hg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;i.uniform2uiv(this.addr,t),_e(e,t)}}function ug(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xe(e,t))return;i.uniform3uiv(this.addr,t),_e(e,t)}}function fg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;i.uniform4uiv(this.addr,t),_e(e,t)}}function dg(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Yl.compareFunction=Uc,s=Yl):s=Qc,e.setTexture2D(t||s,r)}function pg(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||th,r)}function mg(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||eh,r)}function gg(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||$c,r)}function vg(i){switch(i){case 5126:return Q0;case 35664:return $0;case 35665:return tg;case 35666:return eg;case 35674:return ng;case 35675:return ig;case 35676:return rg;case 5124:case 35670:return sg;case 35667:case 35671:return ag;case 35668:case 35672:return og;case 35669:case 35673:return lg;case 5125:return cg;case 36294:return hg;case 36295:return ug;case 36296:return fg;case 35678:case 36198:case 36298:case 36306:case 35682:return dg;case 35679:case 36299:case 36307:return pg;case 35680:case 36300:case 36308:case 36293:return mg;case 36289:case 36303:case 36311:case 36292:return gg}}function xg(i,t){i.uniform1fv(this.addr,t)}function _g(i,t){const e=Yi(t,this.size,2);i.uniform2fv(this.addr,e)}function Mg(i,t){const e=Yi(t,this.size,3);i.uniform3fv(this.addr,e)}function Sg(i,t){const e=Yi(t,this.size,4);i.uniform4fv(this.addr,e)}function yg(i,t){const e=Yi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ag(i,t){const e=Yi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function bg(i,t){const e=Yi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Eg(i,t){i.uniform1iv(this.addr,t)}function Tg(i,t){i.uniform2iv(this.addr,t)}function wg(i,t){i.uniform3iv(this.addr,t)}function Rg(i,t){i.uniform4iv(this.addr,t)}function Cg(i,t){i.uniform1uiv(this.addr,t)}function Pg(i,t){i.uniform2uiv(this.addr,t)}function Ug(i,t){i.uniform3uiv(this.addr,t)}function Lg(i,t){i.uniform4uiv(this.addr,t)}function Dg(i,t,e){const n=this.cache,r=t.length,s=Fs(e,r);xe(n,s)||(i.uniform1iv(this.addr,s),_e(n,s));for(let a=0;a!==r;++a)e.setTexture2D(t[a]||Qc,s[a])}function Ig(i,t,e){const n=this.cache,r=t.length,s=Fs(e,r);xe(n,s)||(i.uniform1iv(this.addr,s),_e(n,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||th,s[a])}function Ng(i,t,e){const n=this.cache,r=t.length,s=Fs(e,r);xe(n,s)||(i.uniform1iv(this.addr,s),_e(n,s));for(let a=0;a!==r;++a)e.setTextureCube(t[a]||eh,s[a])}function Fg(i,t,e){const n=this.cache,r=t.length,s=Fs(e,r);xe(n,s)||(i.uniform1iv(this.addr,s),_e(n,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||$c,s[a])}function Og(i){switch(i){case 5126:return xg;case 35664:return _g;case 35665:return Mg;case 35666:return Sg;case 35674:return yg;case 35675:return Ag;case 35676:return bg;case 5124:case 35670:return Eg;case 35667:case 35671:return Tg;case 35668:case 35672:return wg;case 35669:case 35673:return Rg;case 5125:return Cg;case 36294:return Pg;case 36295:return Ug;case 36296:return Lg;case 35678:case 36198:case 36298:case 36306:case 35682:return Dg;case 35679:case 36299:case 36307:return Ig;case 35680:case 36300:case 36308:case 36293:return Ng;case 36289:case 36303:case 36311:case 36292:return Fg}}class Bg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=vg(e.type)}}class zg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Og(e.type)}}class Vg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(t,e[o.id],n)}}}const ba=/(\w+)(\])?(\[|\.)?/g;function ec(i,t){i.seq.push(t),i.map[t.id]=t}function kg(i,t,e){const n=i.name,r=n.length;for(ba.lastIndex=0;;){const s=ba.exec(n),a=ba.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){ec(e,c===void 0?new Bg(o,i,t):new zg(o,i,t));break}else{let h=e.map[o];h===void 0&&(h=new Vg(o),ec(e,h)),e=h}}}class ds{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=t.getActiveUniform(e,r),a=t.getUniformLocation(e,s.name);kg(s,a,this)}}setValue(t,e,n,r){const s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){const r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,a=e.length;s!==a;++s){const o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,r)}}static seqWithValue(t,e){const n=[];for(let r=0,s=t.length;r!==s;++r){const a=t[r];a.id in e&&n.push(a)}return n}}function nc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Hg=37297;let Gg=0;function Wg(i,t){const e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=r;a<s;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const ic=new Bt;function Xg(i){Kt._getMatrix(ic,Kt.workingColorSpace,i);const t=`mat3( ${ic.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(i)){case _s:return[t,"LinearTransferOETF"];case Qt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function rc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+Wg(i.getShaderSource(t),o)}else return s}function qg(i,t){const e=Xg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function jg(i,t){let e;switch(t){case tf:e="Linear";break;case yc:e="Reinhard";break;case ef:e="Cineon";break;case nf:e="ACESFilmic";break;case sf:e="AgX";break;case af:e="Neutral";break;case rf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const as=new U;function Kg(){Kt.getLuminanceCoefficients(as);const i=as.x.toFixed(4),t=as.y.toFixed(4),e=as.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Yg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lr).join(`
`)}function Jg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Zg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(t,r),a=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function lr(i){return i!==""}function sc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ac(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Qg=/^[ \t]*#include +<([\w\d./]+)>/gm;function xo(i){return i.replace(Qg,tv)}const $g=new Map;function tv(i,t){let e=Vt[t];if(e===void 0){const n=$g.get(t);if(n!==void 0)e=Vt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return xo(e)}const ev=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function oc(i){return i.replace(ev,nv)}function nv(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function lc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function iv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Mc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Sc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Sn&&(t="SHADOWMAP_TYPE_VSM"),t}function rv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case zi:case Vi:t="ENVMAP_TYPE_CUBE";break;case Us:t="ENVMAP_TYPE_CUBE_UV";break}return t}function sv(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Vi&&(t="ENVMAP_MODE_REFRACTION"),t}function av(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ps:t="ENVMAP_BLENDING_MULTIPLY";break;case Qu:t="ENVMAP_BLENDING_MIX";break;case $u:t="ENVMAP_BLENDING_ADD";break}return t}function ov(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function lv(i,t,e,n){const r=i.getContext(),s=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=iv(e),c=rv(e),u=sv(e),h=av(e),f=ov(e),d=Yg(e),g=Jg(s),v=r.createProgram();let m,p,R=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(lr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(lr).join(`
`),p.length>0&&(p+=`
`)):(m=[lc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lr).join(`
`),p=[lc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zn?"#define TONE_MAPPING":"",e.toneMapping!==zn?Vt.tonemapping_pars_fragment:"",e.toneMapping!==zn?jg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,qg("linearToOutputTexel",e.outputColorSpace),Kg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(lr).join(`
`)),a=xo(a),a=sc(a,e),a=ac(a,e),o=xo(o),o=sc(o,e),o=ac(o,e),a=oc(a),o=oc(o),e.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===al?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===al?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const E=R+m+a,y=R+p+o,w=nc(r,r.VERTEX_SHADER,E),A=nc(r,r.FRAGMENT_SHADER,y);r.attachShader(v,w),r.attachShader(v,A),e.index0AttributeName!==void 0?r.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function b(P){if(i.debug.checkShaderErrors){const D=r.getProgramInfoLog(v)||"",B=r.getShaderInfoLog(w)||"",W=r.getShaderInfoLog(A)||"",V=D.trim(),G=B.trim(),K=W.trim();let k=!0,nt=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,w,A);else{const st=rc(r,w,"vertex"),ft=rc(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+V+`
`+st+`
`+ft)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(G===""||K==="")&&(nt=!1);nt&&(P.diagnostics={runnable:k,programLog:V,vertexShader:{log:G,prefix:m},fragmentShader:{log:K,prefix:p}})}r.deleteShader(w),r.deleteShader(A),C=new ds(r,v),S=Zg(r,v)}let C;this.getUniforms=function(){return C===void 0&&b(this),C};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(v,Hg)),_},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Gg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=A,this}let cv=0;class hv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new uv(t),e.set(t,n)),n}}class uv{constructor(t){this.id=cv++,this.code=t,this.usedTimes=0}}function fv(i,t,e,n,r,s,a){const o=new Nc,l=new hv,c=new Set,u=[],h=r.logarithmicDepthBuffer,f=r.vertexTextures;let d=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,_,P,D,B){const W=D.fog,V=B.geometry,G=S.isMeshStandardMaterial?D.environment:null,K=(S.isMeshStandardMaterial?e:t).get(S.envMap||G),k=K&&K.mapping===Us?K.image.height:null,nt=g[S.type];S.precision!==null&&(d=r.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));const st=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ft=st!==void 0?st.length:0;let Ct=0;V.morphAttributes.position!==void 0&&(Ct=1),V.morphAttributes.normal!==void 0&&(Ct=2),V.morphAttributes.color!==void 0&&(Ct=3);let Gt,te,kt,j;if(nt){const Yt=cn[nt];Gt=Yt.vertexShader,te=Yt.fragmentShader}else Gt=S.vertexShader,te=S.fragmentShader,l.update(S),kt=l.getVertexShaderID(S),j=l.getFragmentShaderID(S);const J=i.getRenderTarget(),dt=i.state.buffers.depth.getReversed(),wt=B.isInstancedMesh===!0,xt=B.isBatchedMesh===!0,Xt=!!S.map,be=!!S.matcap,L=!!K,se=!!S.aoMap,Ft=!!S.lightMap,Ut=!!S.bumpMap,_t=!!S.normalMap,ae=!!S.displacementMap,Mt=!!S.emissiveMap,zt=!!S.metalnessMap,Me=!!S.roughnessMap,de=S.anisotropy>0,T=S.clearcoat>0,x=S.dispersion>0,O=S.iridescence>0,q=S.sheen>0,Z=S.transmission>0,X=de&&!!S.anisotropyMap,bt=T&&!!S.clearcoatMap,it=T&&!!S.clearcoatNormalMap,St=T&&!!S.clearcoatRoughnessMap,yt=O&&!!S.iridescenceMap,tt=O&&!!S.iridescenceThicknessMap,ct=q&&!!S.sheenColorMap,Pt=q&&!!S.sheenRoughnessMap,At=!!S.specularMap,ot=!!S.specularColorMap,Ot=!!S.specularIntensityMap,I=Z&&!!S.transmissionMap,et=Z&&!!S.thicknessMap,rt=!!S.gradientMap,mt=!!S.alphaMap,Q=S.alphaTest>0,Y=!!S.alphaHash,vt=!!S.extensions;let Nt=zn;S.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Nt=i.toneMapping);const ne={shaderID:nt,shaderType:S.type,shaderName:S.name,vertexShader:Gt,fragmentShader:te,defines:S.defines,customVertexShaderID:kt,customFragmentShaderID:j,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:xt,batchingColor:xt&&B._colorsTexture!==null,instancing:wt,instancingColor:wt&&B.instanceColor!==null,instancingMorph:wt&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Hi,alphaToCoverage:!!S.alphaToCoverage,map:Xt,matcap:be,envMap:L,envMapMode:L&&K.mapping,envMapCubeUVHeight:k,aoMap:se,lightMap:Ft,bumpMap:Ut,normalMap:_t,displacementMap:f&&ae,emissiveMap:Mt,normalMapObjectSpace:_t&&S.normalMapType===uf,normalMapTangentSpace:_t&&S.normalMapType===Ls,metalnessMap:zt,roughnessMap:Me,anisotropy:de,anisotropyMap:X,clearcoat:T,clearcoatMap:bt,clearcoatNormalMap:it,clearcoatRoughnessMap:St,dispersion:x,iridescence:O,iridescenceMap:yt,iridescenceThicknessMap:tt,sheen:q,sheenColorMap:ct,sheenRoughnessMap:Pt,specularMap:At,specularColorMap:ot,specularIntensityMap:Ot,transmission:Z,transmissionMap:I,thicknessMap:et,gradientMap:rt,opaque:S.transparent===!1&&S.blending===si&&S.alphaToCoverage===!1,alphaMap:mt,alphaTest:Q,alphaHash:Y,combine:S.combine,mapUv:Xt&&v(S.map.channel),aoMapUv:se&&v(S.aoMap.channel),lightMapUv:Ft&&v(S.lightMap.channel),bumpMapUv:Ut&&v(S.bumpMap.channel),normalMapUv:_t&&v(S.normalMap.channel),displacementMapUv:ae&&v(S.displacementMap.channel),emissiveMapUv:Mt&&v(S.emissiveMap.channel),metalnessMapUv:zt&&v(S.metalnessMap.channel),roughnessMapUv:Me&&v(S.roughnessMap.channel),anisotropyMapUv:X&&v(S.anisotropyMap.channel),clearcoatMapUv:bt&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:it&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:St&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:yt&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Pt&&v(S.sheenRoughnessMap.channel),specularMapUv:At&&v(S.specularMap.channel),specularColorMapUv:ot&&v(S.specularColorMap.channel),specularIntensityMapUv:Ot&&v(S.specularIntensityMap.channel),transmissionMapUv:I&&v(S.transmissionMap.channel),thicknessMapUv:et&&v(S.thicknessMap.channel),alphaMapUv:mt&&v(S.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(_t||de),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!V.attributes.uv&&(Xt||mt),fog:!!W,useFog:S.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:dt,skinning:B.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:Ct,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Nt,decodeVideoTexture:Xt&&S.map.isVideoTexture===!0&&Kt.getTransfer(S.map.colorSpace)===Qt,decodeVideoTextureEmissive:Mt&&S.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(S.emissiveMap.colorSpace)===Qt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===ke,flipSided:S.side===Fe,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:vt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(vt&&S.extensions.multiDraw===!0||xt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ne.vertexUv1s=c.has(1),ne.vertexUv2s=c.has(2),ne.vertexUv3s=c.has(3),c.clear(),ne}function p(S){const _=[];if(S.shaderID?_.push(S.shaderID):(_.push(S.customVertexShaderID),_.push(S.customFragmentShaderID)),S.defines!==void 0)for(const P in S.defines)_.push(P),_.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(R(_,S),E(_,S),_.push(i.outputColorSpace)),_.push(S.customProgramCacheKey),_.join()}function R(S,_){S.push(_.precision),S.push(_.outputColorSpace),S.push(_.envMapMode),S.push(_.envMapCubeUVHeight),S.push(_.mapUv),S.push(_.alphaMapUv),S.push(_.lightMapUv),S.push(_.aoMapUv),S.push(_.bumpMapUv),S.push(_.normalMapUv),S.push(_.displacementMapUv),S.push(_.emissiveMapUv),S.push(_.metalnessMapUv),S.push(_.roughnessMapUv),S.push(_.anisotropyMapUv),S.push(_.clearcoatMapUv),S.push(_.clearcoatNormalMapUv),S.push(_.clearcoatRoughnessMapUv),S.push(_.iridescenceMapUv),S.push(_.iridescenceThicknessMapUv),S.push(_.sheenColorMapUv),S.push(_.sheenRoughnessMapUv),S.push(_.specularMapUv),S.push(_.specularColorMapUv),S.push(_.specularIntensityMapUv),S.push(_.transmissionMapUv),S.push(_.thicknessMapUv),S.push(_.combine),S.push(_.fogExp2),S.push(_.sizeAttenuation),S.push(_.morphTargetsCount),S.push(_.morphAttributeCount),S.push(_.numDirLights),S.push(_.numPointLights),S.push(_.numSpotLights),S.push(_.numSpotLightMaps),S.push(_.numHemiLights),S.push(_.numRectAreaLights),S.push(_.numDirLightShadows),S.push(_.numPointLightShadows),S.push(_.numSpotLightShadows),S.push(_.numSpotLightShadowsWithMaps),S.push(_.numLightProbes),S.push(_.shadowMapType),S.push(_.toneMapping),S.push(_.numClippingPlanes),S.push(_.numClipIntersection),S.push(_.depthPacking)}function E(S,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),_.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),S.push(o.mask)}function y(S){const _=g[S.type];let P;if(_){const D=cn[_];P=Vc.clone(D.uniforms)}else P=S.uniforms;return P}function w(S,_){let P;for(let D=0,B=u.length;D<B;D++){const W=u[D];if(W.cacheKey===_){P=W,++P.usedTimes;break}}return P===void 0&&(P=new lv(i,_,S,s),u.push(P)),P}function A(S){if(--S.usedTimes===0){const _=u.indexOf(S);u[_]=u[u.length-1],u.pop(),S.destroy()}}function b(S){l.remove(S)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:w,releaseProgram:A,releaseShaderCache:b,programs:u,dispose:C}}function dv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function pv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function cc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function hc(){const i=[];let t=0;const e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function a(h,f,d,g,v,m){let p=i[t];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:v,group:m},i[t]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=v,p.group=m),t++,p}function o(h,f,d,g,v,m){const p=a(h,f,d,g,v,m);d.transmission>0?n.push(p):d.transparent===!0?r.push(p):e.push(p)}function l(h,f,d,g,v,m){const p=a(h,f,d,g,v,m);d.transmission>0?n.unshift(p):d.transparent===!0?r.unshift(p):e.unshift(p)}function c(h,f){e.length>1&&e.sort(h||pv),n.length>1&&n.sort(f||cc),r.length>1&&r.sort(f||cc)}function u(){for(let h=t,f=i.length;h<f;h++){const d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:o,unshift:l,finish:u,sort:c}}function mv(){let i=new WeakMap;function t(n,r){const s=i.get(n);let a;return s===void 0?(a=new hc,i.set(n,[a])):r>=s.length?(a=new hc,s.push(a)):a=s[r],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function gv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new It};break;case"SpotLight":e={position:new U,direction:new U,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function vv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let xv=0;function _v(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Mv(i){const t=new gv,e=vv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);const r=new U,s=new Ht,a=new Ht;function o(c){let u=0,h=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,R=0,E=0,y=0,w=0,A=0,b=0;c.sort(_v);for(let S=0,_=c.length;S<_;S++){const P=c[S],D=P.color,B=P.intensity,W=P.distance,V=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=D.r*B,h+=D.g*B,f+=D.b*B;else if(P.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(P.sh.coefficients[G],B);b++}else if(P.isDirectionalLight){const G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const K=P.shadow,k=e.get(P);k.shadowIntensity=K.intensity,k.shadowBias=K.bias,k.shadowNormalBias=K.normalBias,k.shadowRadius=K.radius,k.shadowMapSize=K.mapSize,n.directionalShadow[d]=k,n.directionalShadowMap[d]=V,n.directionalShadowMatrix[d]=P.shadow.matrix,R++}n.directional[d]=G,d++}else if(P.isSpotLight){const G=t.get(P);G.position.setFromMatrixPosition(P.matrixWorld),G.color.copy(D).multiplyScalar(B),G.distance=W,G.coneCos=Math.cos(P.angle),G.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),G.decay=P.decay,n.spot[v]=G;const K=P.shadow;if(P.map&&(n.spotLightMap[w]=P.map,w++,K.updateMatrices(P),P.castShadow&&A++),n.spotLightMatrix[v]=K.matrix,P.castShadow){const k=e.get(P);k.shadowIntensity=K.intensity,k.shadowBias=K.bias,k.shadowNormalBias=K.normalBias,k.shadowRadius=K.radius,k.shadowMapSize=K.mapSize,n.spotShadow[v]=k,n.spotShadowMap[v]=V,y++}v++}else if(P.isRectAreaLight){const G=t.get(P);G.color.copy(D).multiplyScalar(B),G.halfWidth.set(P.width*.5,0,0),G.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=G,m++}else if(P.isPointLight){const G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),G.distance=P.distance,G.decay=P.decay,P.castShadow){const K=P.shadow,k=e.get(P);k.shadowIntensity=K.intensity,k.shadowBias=K.bias,k.shadowNormalBias=K.normalBias,k.shadowRadius=K.radius,k.shadowMapSize=K.mapSize,k.shadowCameraNear=K.camera.near,k.shadowCameraFar=K.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=P.shadow.matrix,E++}n.point[g]=G,g++}else if(P.isHemisphereLight){const G=t.get(P);G.skyColor.copy(P.color).multiplyScalar(B),G.groundColor.copy(P.groundColor).multiplyScalar(B),n.hemi[p]=G,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=at.LTC_FLOAT_1,n.rectAreaLTC2=at.LTC_FLOAT_2):(n.rectAreaLTC1=at.LTC_HALF_1,n.rectAreaLTC2=at.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;const C=n.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==R||C.numPointShadows!==E||C.numSpotShadows!==y||C.numSpotMaps!==w||C.numLightProbes!==b)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=R,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=y+w-A,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=b,C.directionalLength=d,C.pointLength=g,C.spotLength=v,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=R,C.numPointShadows=E,C.numSpotShadows=y,C.numSpotMaps=w,C.numLightProbes=b,n.version=xv++)}function l(c,u){let h=0,f=0,d=0,g=0,v=0;const m=u.matrixWorldInverse;for(let p=0,R=c.length;p<R;p++){const E=c[p];if(E.isDirectionalLight){const y=n.directional[h];y.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),h++}else if(E.isSpotLight){const y=n.spot[d];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),d++}else if(E.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(m),a.identity(),s.copy(E.matrixWorld),s.premultiply(m),a.extractRotation(s),y.halfWidth.set(E.width*.5,0,0),y.halfHeight.set(0,E.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(E.isPointLight){const y=n.point[f];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(m),f++}else if(E.isHemisphereLight){const y=n.hemi[v];y.direction.setFromMatrixPosition(E.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function uc(i){const t=new Mv(i),e=[],n=[];function r(u){c.camera=u,e.length=0,n.length=0}function s(u){e.push(u)}function a(u){n.push(u)}function o(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function Sv(i){let t=new WeakMap;function e(r,s=0){const a=t.get(r);let o;return a===void 0?(o=new uc(i),t.set(r,[o])):s>=a.length?(o=new uc(i),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const yv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Av=`uniform sampler2D shadow_pass;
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
}`;function bv(i,t,e){let n=new Do;const r=new pt,s=new pt,a=new qt,o=new Bd({depthPacking:hf}),l=new zd,c={},u=e.maxTextureSize,h={[bn]:Fe,[Fe]:bn,[ke]:ke},f=new En({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:yv,fragmentShader:Av}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new Ie;g.setAttribute("position",new oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new le(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mc;let p=this.type;this.render=function(A,b,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const S=i.getRenderTarget(),_=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Bn),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const B=p!==Sn&&this.type===Sn,W=p===Sn&&this.type!==Sn;for(let V=0,G=A.length;V<G;V++){const K=A[V],k=K.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);const nt=k.getFrameExtents();if(r.multiply(nt),s.copy(k.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/nt.x),r.x=s.x*nt.x,k.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/nt.y),r.y=s.y*nt.y,k.mapSize.y=s.y)),k.map===null||B===!0||W===!0){const ft=this.type!==Sn?{minFilter:Ge,magFilter:Ge}:{};k.map!==null&&k.map.dispose(),k.map=new kn(r.x,r.y,ft),k.map.texture.name=K.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();const st=k.getViewportCount();for(let ft=0;ft<st;ft++){const Ct=k.getViewport(ft);a.set(s.x*Ct.x,s.y*Ct.y,s.x*Ct.z,s.y*Ct.w),D.viewport(a),k.updateMatrices(K,ft),n=k.getFrustum(),y(b,C,k.camera,K,this.type)}k.isPointLightShadow!==!0&&this.type===Sn&&R(k,C),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,_,P)};function R(A,b){const C=t.update(v);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new kn(r.x,r.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(b,null,C,f,v,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(b,null,C,d,v,null)}function E(A,b,C,S){let _=null;const P=C.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)_=P;else if(_=C.isPointLight===!0?l:o,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){const D=_.uuid,B=b.uuid;let W=c[D];W===void 0&&(W={},c[D]=W);let V=W[B];V===void 0&&(V=_.clone(),W[B]=V,b.addEventListener("dispose",w)),_=V}if(_.visible=b.visible,_.wireframe=b.wireframe,S===Sn?_.side=b.shadowSide!==null?b.shadowSide:b.side:_.side=b.shadowSide!==null?b.shadowSide:h[b.side],_.alphaMap=b.alphaMap,_.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,_.map=b.map,_.clipShadows=b.clipShadows,_.clippingPlanes=b.clippingPlanes,_.clipIntersection=b.clipIntersection,_.displacementMap=b.displacementMap,_.displacementScale=b.displacementScale,_.displacementBias=b.displacementBias,_.wireframeLinewidth=b.wireframeLinewidth,_.linewidth=b.linewidth,C.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const D=i.properties.get(_);D.light=C}return _}function y(A,b,C,S,_){if(A.visible===!1)return;if(A.layers.test(b.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&_===Sn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,A.matrixWorld);const B=t.update(A),W=A.material;if(Array.isArray(W)){const V=B.groups;for(let G=0,K=V.length;G<K;G++){const k=V[G],nt=W[k.materialIndex];if(nt&&nt.visible){const st=E(A,nt,S,_);A.onBeforeShadow(i,A,b,C,B,st,k),i.renderBufferDirect(C,null,B,st,A,k),A.onAfterShadow(i,A,b,C,B,st,k)}}}else if(W.visible){const V=E(A,W,S,_);A.onBeforeShadow(i,A,b,C,B,V,null),i.renderBufferDirect(C,null,B,V,A,null),A.onAfterShadow(i,A,b,C,B,V,null)}}const D=A.children;for(let B=0,W=D.length;B<W;B++)y(D[B],b,C,S,_)}function w(A){A.target.removeEventListener("dispose",w);for(const C in c){const S=c[C],_=A.target.uuid;_ in S&&(S[_].dispose(),delete S[_])}}}const Ev={[La]:Da,[Ia]:Oa,[Na]:Ba,[Bi]:Fa,[Da]:La,[Oa]:Ia,[Ba]:Na,[Fa]:Bi};function Tv(i,t){function e(){let I=!1;const et=new qt;let rt=null;const mt=new qt(0,0,0,0);return{setMask:function(Q){rt!==Q&&!I&&(i.colorMask(Q,Q,Q,Q),rt=Q)},setLocked:function(Q){I=Q},setClear:function(Q,Y,vt,Nt,ne){ne===!0&&(Q*=Nt,Y*=Nt,vt*=Nt),et.set(Q,Y,vt,Nt),mt.equals(et)===!1&&(i.clearColor(Q,Y,vt,Nt),mt.copy(et))},reset:function(){I=!1,rt=null,mt.set(-1,0,0,0)}}}function n(){let I=!1,et=!1,rt=null,mt=null,Q=null;return{setReversed:function(Y){if(et!==Y){const vt=t.get("EXT_clip_control");Y?vt.clipControlEXT(vt.LOWER_LEFT_EXT,vt.ZERO_TO_ONE_EXT):vt.clipControlEXT(vt.LOWER_LEFT_EXT,vt.NEGATIVE_ONE_TO_ONE_EXT),et=Y;const Nt=Q;Q=null,this.setClear(Nt)}},getReversed:function(){return et},setTest:function(Y){Y?J(i.DEPTH_TEST):dt(i.DEPTH_TEST)},setMask:function(Y){rt!==Y&&!I&&(i.depthMask(Y),rt=Y)},setFunc:function(Y){if(et&&(Y=Ev[Y]),mt!==Y){switch(Y){case La:i.depthFunc(i.NEVER);break;case Da:i.depthFunc(i.ALWAYS);break;case Ia:i.depthFunc(i.LESS);break;case Bi:i.depthFunc(i.LEQUAL);break;case Na:i.depthFunc(i.EQUAL);break;case Fa:i.depthFunc(i.GEQUAL);break;case Oa:i.depthFunc(i.GREATER);break;case Ba:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}mt=Y}},setLocked:function(Y){I=Y},setClear:function(Y){Q!==Y&&(et&&(Y=1-Y),i.clearDepth(Y),Q=Y)},reset:function(){I=!1,rt=null,mt=null,Q=null,et=!1}}}function r(){let I=!1,et=null,rt=null,mt=null,Q=null,Y=null,vt=null,Nt=null,ne=null;return{setTest:function(Yt){I||(Yt?J(i.STENCIL_TEST):dt(i.STENCIL_TEST))},setMask:function(Yt){et!==Yt&&!I&&(i.stencilMask(Yt),et=Yt)},setFunc:function(Yt,mn,ln){(rt!==Yt||mt!==mn||Q!==ln)&&(i.stencilFunc(Yt,mn,ln),rt=Yt,mt=mn,Q=ln)},setOp:function(Yt,mn,ln){(Y!==Yt||vt!==mn||Nt!==ln)&&(i.stencilOp(Yt,mn,ln),Y=Yt,vt=mn,Nt=ln)},setLocked:function(Yt){I=Yt},setClear:function(Yt){ne!==Yt&&(i.clearStencil(Yt),ne=Yt)},reset:function(){I=!1,et=null,rt=null,mt=null,Q=null,Y=null,vt=null,Nt=null,ne=null}}}const s=new e,a=new n,o=new r,l=new WeakMap,c=new WeakMap;let u={},h={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,R=null,E=null,y=null,w=null,A=null,b=new It(0,0,0),C=0,S=!1,_=null,P=null,D=null,B=null,W=null;const V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,K=0;const k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(k)[1]),G=K>=1):k.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),G=K>=2);let nt=null,st={};const ft=i.getParameter(i.SCISSOR_BOX),Ct=i.getParameter(i.VIEWPORT),Gt=new qt().fromArray(ft),te=new qt().fromArray(Ct);function kt(I,et,rt,mt){const Q=new Uint8Array(4),Y=i.createTexture();i.bindTexture(I,Y),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let vt=0;vt<rt;vt++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(et,0,i.RGBA,1,1,mt,0,i.RGBA,i.UNSIGNED_BYTE,Q):i.texImage2D(et+vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Q);return Y}const j={};j[i.TEXTURE_2D]=kt(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=kt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=kt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=kt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),J(i.DEPTH_TEST),a.setFunc(Bi),Ut(!1),_t(el),J(i.CULL_FACE),se(Bn);function J(I){u[I]!==!0&&(i.enable(I),u[I]=!0)}function dt(I){u[I]!==!1&&(i.disable(I),u[I]=!1)}function wt(I,et){return h[I]!==et?(i.bindFramebuffer(I,et),h[I]=et,I===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=et),I===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=et),!0):!1}function xt(I,et){let rt=d,mt=!1;if(I){rt=f.get(et),rt===void 0&&(rt=[],f.set(et,rt));const Q=I.textures;if(rt.length!==Q.length||rt[0]!==i.COLOR_ATTACHMENT0){for(let Y=0,vt=Q.length;Y<vt;Y++)rt[Y]=i.COLOR_ATTACHMENT0+Y;rt.length=Q.length,mt=!0}}else rt[0]!==i.BACK&&(rt[0]=i.BACK,mt=!0);mt&&i.drawBuffers(rt)}function Xt(I){return g!==I?(i.useProgram(I),g=I,!0):!1}const be={[ei]:i.FUNC_ADD,[Nu]:i.FUNC_SUBTRACT,[Fu]:i.FUNC_REVERSE_SUBTRACT};be[Ou]=i.MIN,be[Bu]=i.MAX;const L={[zu]:i.ZERO,[Vu]:i.ONE,[ku]:i.SRC_COLOR,[Pa]:i.SRC_ALPHA,[ju]:i.SRC_ALPHA_SATURATE,[Xu]:i.DST_COLOR,[Gu]:i.DST_ALPHA,[Hu]:i.ONE_MINUS_SRC_COLOR,[Ua]:i.ONE_MINUS_SRC_ALPHA,[qu]:i.ONE_MINUS_DST_COLOR,[Wu]:i.ONE_MINUS_DST_ALPHA,[Ku]:i.CONSTANT_COLOR,[Yu]:i.ONE_MINUS_CONSTANT_COLOR,[Ju]:i.CONSTANT_ALPHA,[Zu]:i.ONE_MINUS_CONSTANT_ALPHA};function se(I,et,rt,mt,Q,Y,vt,Nt,ne,Yt){if(I===Bn){v===!0&&(dt(i.BLEND),v=!1);return}if(v===!1&&(J(i.BLEND),v=!0),I!==Iu){if(I!==m||Yt!==S){if((p!==ei||y!==ei)&&(i.blendEquation(i.FUNC_ADD),p=ei,y=ei),Yt)switch(I){case si:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gs:i.blendFunc(i.ONE,i.ONE);break;case nl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case il:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case si:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case nl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case il:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}R=null,E=null,w=null,A=null,b.set(0,0,0),C=0,m=I,S=Yt}return}Q=Q||et,Y=Y||rt,vt=vt||mt,(et!==p||Q!==y)&&(i.blendEquationSeparate(be[et],be[Q]),p=et,y=Q),(rt!==R||mt!==E||Y!==w||vt!==A)&&(i.blendFuncSeparate(L[rt],L[mt],L[Y],L[vt]),R=rt,E=mt,w=Y,A=vt),(Nt.equals(b)===!1||ne!==C)&&(i.blendColor(Nt.r,Nt.g,Nt.b,ne),b.copy(Nt),C=ne),m=I,S=!1}function Ft(I,et){I.side===ke?dt(i.CULL_FACE):J(i.CULL_FACE);let rt=I.side===Fe;et&&(rt=!rt),Ut(rt),I.blending===si&&I.transparent===!1?se(Bn):se(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),s.setMask(I.colorWrite);const mt=I.stencilWrite;o.setTest(mt),mt&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Mt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ut(I){_!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),_=I)}function _t(I){I!==Lu?(J(i.CULL_FACE),I!==P&&(I===el?i.cullFace(i.BACK):I===Du?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):dt(i.CULL_FACE),P=I}function ae(I){I!==D&&(G&&i.lineWidth(I),D=I)}function Mt(I,et,rt){I?(J(i.POLYGON_OFFSET_FILL),(B!==et||W!==rt)&&(i.polygonOffset(et,rt),B=et,W=rt)):dt(i.POLYGON_OFFSET_FILL)}function zt(I){I?J(i.SCISSOR_TEST):dt(i.SCISSOR_TEST)}function Me(I){I===void 0&&(I=i.TEXTURE0+V-1),nt!==I&&(i.activeTexture(I),nt=I)}function de(I,et,rt){rt===void 0&&(nt===null?rt=i.TEXTURE0+V-1:rt=nt);let mt=st[rt];mt===void 0&&(mt={type:void 0,texture:void 0},st[rt]=mt),(mt.type!==I||mt.texture!==et)&&(nt!==rt&&(i.activeTexture(rt),nt=rt),i.bindTexture(I,et||j[I]),mt.type=I,mt.texture=et)}function T(){const I=st[nt];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function x(){try{i.compressedTexImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function O(){try{i.compressedTexImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function q(){try{i.texSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Z(){try{i.texSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function X(){try{i.compressedTexSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function bt(){try{i.compressedTexSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function it(){try{i.texStorage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function St(){try{i.texStorage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function yt(){try{i.texImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function tt(){try{i.texImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ct(I){Gt.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),Gt.copy(I))}function Pt(I){te.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),te.copy(I))}function At(I,et){let rt=c.get(et);rt===void 0&&(rt=new WeakMap,c.set(et,rt));let mt=rt.get(I);mt===void 0&&(mt=i.getUniformBlockIndex(et,I.name),rt.set(I,mt))}function ot(I,et){const mt=c.get(et).get(I);l.get(et)!==mt&&(i.uniformBlockBinding(et,mt,I.__bindingPointIndex),l.set(et,mt))}function Ot(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},nt=null,st={},h={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,R=null,E=null,y=null,w=null,A=null,b=new It(0,0,0),C=0,S=!1,_=null,P=null,D=null,B=null,W=null,Gt.set(0,0,i.canvas.width,i.canvas.height),te.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:J,disable:dt,bindFramebuffer:wt,drawBuffers:xt,useProgram:Xt,setBlending:se,setMaterial:Ft,setFlipSided:Ut,setCullFace:_t,setLineWidth:ae,setPolygonOffset:Mt,setScissorTest:zt,activeTexture:Me,bindTexture:de,unbindTexture:T,compressedTexImage2D:x,compressedTexImage3D:O,texImage2D:yt,texImage3D:tt,updateUBOMapping:At,uniformBlockBinding:ot,texStorage2D:it,texStorage3D:St,texSubImage2D:q,texSubImage3D:Z,compressedTexSubImage2D:X,compressedTexSubImage3D:bt,scissor:ct,viewport:Pt,reset:Ot}}function wv(i,t,e,n,r,s,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,u=new WeakMap;let h;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,x){return d?new OffscreenCanvas(T,x):Sr("canvas")}function v(T,x,O){let q=1;const Z=de(T);if((Z.width>O||Z.height>O)&&(q=O/Math.max(Z.width,Z.height)),q<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const X=Math.floor(q*Z.width),bt=Math.floor(q*Z.height);h===void 0&&(h=g(X,bt));const it=x?g(X,bt):h;return it.width=X,it.height=bt,it.getContext("2d").drawImage(T,0,0,X,bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+X+"x"+bt+")."),it}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),T;return T}function m(T){return T.generateMipmaps}function p(T){i.generateMipmap(T)}function R(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(T,x,O,q,Z=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let X=x;if(x===i.RED&&(O===i.FLOAT&&(X=i.R32F),O===i.HALF_FLOAT&&(X=i.R16F),O===i.UNSIGNED_BYTE&&(X=i.R8)),x===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(X=i.R8UI),O===i.UNSIGNED_SHORT&&(X=i.R16UI),O===i.UNSIGNED_INT&&(X=i.R32UI),O===i.BYTE&&(X=i.R8I),O===i.SHORT&&(X=i.R16I),O===i.INT&&(X=i.R32I)),x===i.RG&&(O===i.FLOAT&&(X=i.RG32F),O===i.HALF_FLOAT&&(X=i.RG16F),O===i.UNSIGNED_BYTE&&(X=i.RG8)),x===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(X=i.RG8UI),O===i.UNSIGNED_SHORT&&(X=i.RG16UI),O===i.UNSIGNED_INT&&(X=i.RG32UI),O===i.BYTE&&(X=i.RG8I),O===i.SHORT&&(X=i.RG16I),O===i.INT&&(X=i.RG32I)),x===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(X=i.RGB8UI),O===i.UNSIGNED_SHORT&&(X=i.RGB16UI),O===i.UNSIGNED_INT&&(X=i.RGB32UI),O===i.BYTE&&(X=i.RGB8I),O===i.SHORT&&(X=i.RGB16I),O===i.INT&&(X=i.RGB32I)),x===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),O===i.UNSIGNED_INT&&(X=i.RGBA32UI),O===i.BYTE&&(X=i.RGBA8I),O===i.SHORT&&(X=i.RGBA16I),O===i.INT&&(X=i.RGBA32I)),x===i.RGB&&(O===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),x===i.RGBA){const bt=Z?_s:Kt.getTransfer(q);O===i.FLOAT&&(X=i.RGBA32F),O===i.HALF_FLOAT&&(X=i.RGBA16F),O===i.UNSIGNED_BYTE&&(X=bt===Qt?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function y(T,x){let O;return T?x===null||x===ci||x===xr?O=i.DEPTH24_STENCIL8:x===nn?O=i.DEPTH32F_STENCIL8:x===vr&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===ci||x===xr?O=i.DEPTH_COMPONENT24:x===nn?O=i.DEPTH_COMPONENT32F:x===vr&&(O=i.DEPTH_COMPONENT16),O}function w(T,x){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==Ge&&T.minFilter!==en?Math.log2(Math.max(x.width,x.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?x.mipmaps.length:1}function A(T){const x=T.target;x.removeEventListener("dispose",A),C(x),x.isVideoTexture&&u.delete(x)}function b(T){const x=T.target;x.removeEventListener("dispose",b),_(x)}function C(T){const x=n.get(T);if(x.__webglInit===void 0)return;const O=T.source,q=f.get(O);if(q){const Z=q[x.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&S(T),Object.keys(q).length===0&&f.delete(O)}n.remove(T)}function S(T){const x=n.get(T);i.deleteTexture(x.__webglTexture);const O=T.source,q=f.get(O);delete q[x.__cacheKey],a.memory.textures--}function _(T){const x=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(x.__webglFramebuffer[q]))for(let Z=0;Z<x.__webglFramebuffer[q].length;Z++)i.deleteFramebuffer(x.__webglFramebuffer[q][Z]);else i.deleteFramebuffer(x.__webglFramebuffer[q]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[q])}else{if(Array.isArray(x.__webglFramebuffer))for(let q=0;q<x.__webglFramebuffer.length;q++)i.deleteFramebuffer(x.__webglFramebuffer[q]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let q=0;q<x.__webglColorRenderbuffer.length;q++)x.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[q]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const O=T.textures;for(let q=0,Z=O.length;q<Z;q++){const X=n.get(O[q]);X.__webglTexture&&(i.deleteTexture(X.__webglTexture),a.memory.textures--),n.remove(O[q])}n.remove(T)}let P=0;function D(){P=0}function B(){const T=P;return T>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+r.maxTextures),P+=1,T}function W(T){const x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function V(T,x){const O=n.get(T);if(T.isVideoTexture&&zt(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&O.__version!==T.version){const q=T.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(O,T,x);return}}else T.isExternalTexture&&(O.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+x)}function G(T,x){const O=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){j(O,T,x);return}e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+x)}function K(T,x){const O=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){j(O,T,x);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+x)}function k(T,x){const O=n.get(T);if(T.version>0&&O.__version!==T.version){J(O,T,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+x)}const nt={[ki]:i.REPEAT,[ii]:i.CLAMP_TO_EDGE,[xs]:i.MIRRORED_REPEAT},st={[Ge]:i.NEAREST,[lf]:i.NEAREST_MIPMAP_NEAREST,[Dr]:i.NEAREST_MIPMAP_LINEAR,[en]:i.LINEAR,[Vs]:i.LINEAR_MIPMAP_NEAREST,[Nn]:i.LINEAR_MIPMAP_LINEAR},ft={[ff]:i.NEVER,[xf]:i.ALWAYS,[df]:i.LESS,[Uc]:i.LEQUAL,[pf]:i.EQUAL,[vf]:i.GEQUAL,[mf]:i.GREATER,[gf]:i.NOTEQUAL};function Ct(T,x){if(x.type===nn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===en||x.magFilter===Vs||x.magFilter===Dr||x.magFilter===Nn||x.minFilter===en||x.minFilter===Vs||x.minFilter===Dr||x.minFilter===Nn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,nt[x.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,nt[x.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,nt[x.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,st[x.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,st[x.minFilter]),x.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,ft[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Ge||x.minFilter!==Dr&&x.minFilter!==Nn||x.type===nn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const O=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,r.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Gt(T,x){let O=!1;T.__webglInit===void 0&&(T.__webglInit=!0,x.addEventListener("dispose",A));const q=x.source;let Z=f.get(q);Z===void 0&&(Z={},f.set(q,Z));const X=W(x);if(X!==T.__cacheKey){Z[X]===void 0&&(Z[X]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),Z[X].usedTimes++;const bt=Z[T.__cacheKey];bt!==void 0&&(Z[T.__cacheKey].usedTimes--,bt.usedTimes===0&&S(x)),T.__cacheKey=X,T.__webglTexture=Z[X].texture}return O}function te(T,x,O){return Math.floor(Math.floor(T/O)/x)}function kt(T,x,O,q){const X=T.updateRanges;if(X.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,O,q,x.data);else{X.sort((tt,ct)=>tt.start-ct.start);let bt=0;for(let tt=1;tt<X.length;tt++){const ct=X[bt],Pt=X[tt],At=ct.start+ct.count,ot=te(Pt.start,x.width,4),Ot=te(ct.start,x.width,4);Pt.start<=At+1&&ot===Ot&&te(Pt.start+Pt.count-1,x.width,4)===ot?ct.count=Math.max(ct.count,Pt.start+Pt.count-ct.start):(++bt,X[bt]=Pt)}X.length=bt+1;const it=i.getParameter(i.UNPACK_ROW_LENGTH),St=i.getParameter(i.UNPACK_SKIP_PIXELS),yt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let tt=0,ct=X.length;tt<ct;tt++){const Pt=X[tt],At=Math.floor(Pt.start/4),ot=Math.ceil(Pt.count/4),Ot=At%x.width,I=Math.floor(At/x.width),et=ot,rt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ot),i.pixelStorei(i.UNPACK_SKIP_ROWS,I),e.texSubImage2D(i.TEXTURE_2D,0,Ot,I,et,rt,O,q,x.data)}T.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,it),i.pixelStorei(i.UNPACK_SKIP_PIXELS,St),i.pixelStorei(i.UNPACK_SKIP_ROWS,yt)}}function j(T,x,O){let q=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(q=i.TEXTURE_3D);const Z=Gt(T,x),X=x.source;e.bindTexture(q,T.__webglTexture,i.TEXTURE0+O);const bt=n.get(X);if(X.version!==bt.__version||Z===!0){e.activeTexture(i.TEXTURE0+O);const it=Kt.getPrimaries(Kt.workingColorSpace),St=x.colorSpace===In?null:Kt.getPrimaries(x.colorSpace),yt=x.colorSpace===In||it===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let tt=v(x.image,!1,r.maxTextureSize);tt=Me(x,tt);const ct=s.convert(x.format,x.colorSpace),Pt=s.convert(x.type);let At=E(x.internalFormat,ct,Pt,x.colorSpace,x.isVideoTexture);Ct(q,x);let ot;const Ot=x.mipmaps,I=x.isVideoTexture!==!0,et=bt.__version===void 0||Z===!0,rt=X.dataReady,mt=w(x,tt);if(x.isDepthTexture)At=y(x.format===Mr,x.type),et&&(I?e.texStorage2D(i.TEXTURE_2D,1,At,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,At,tt.width,tt.height,0,ct,Pt,null));else if(x.isDataTexture)if(Ot.length>0){I&&et&&e.texStorage2D(i.TEXTURE_2D,mt,At,Ot[0].width,Ot[0].height);for(let Q=0,Y=Ot.length;Q<Y;Q++)ot=Ot[Q],I?rt&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,ot.width,ot.height,ct,Pt,ot.data):e.texImage2D(i.TEXTURE_2D,Q,At,ot.width,ot.height,0,ct,Pt,ot.data);x.generateMipmaps=!1}else I?(et&&e.texStorage2D(i.TEXTURE_2D,mt,At,tt.width,tt.height),rt&&kt(x,tt,ct,Pt)):e.texImage2D(i.TEXTURE_2D,0,At,tt.width,tt.height,0,ct,Pt,tt.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){I&&et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,At,Ot[0].width,Ot[0].height,tt.depth);for(let Q=0,Y=Ot.length;Q<Y;Q++)if(ot=Ot[Q],x.format!==He)if(ct!==null)if(I){if(rt)if(x.layerUpdates.size>0){const vt=kl(ot.width,ot.height,x.format,x.type);for(const Nt of x.layerUpdates){const ne=ot.data.subarray(Nt*vt/ot.data.BYTES_PER_ELEMENT,(Nt+1)*vt/ot.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,Nt,ot.width,ot.height,1,ct,ne)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,ot.width,ot.height,tt.depth,ct,ot.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Q,At,ot.width,ot.height,tt.depth,0,ot.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else I?rt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,ot.width,ot.height,tt.depth,ct,Pt,ot.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Q,At,ot.width,ot.height,tt.depth,0,ct,Pt,ot.data)}else{I&&et&&e.texStorage2D(i.TEXTURE_2D,mt,At,Ot[0].width,Ot[0].height);for(let Q=0,Y=Ot.length;Q<Y;Q++)ot=Ot[Q],x.format!==He?ct!==null?I?rt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Q,0,0,ot.width,ot.height,ct,ot.data):e.compressedTexImage2D(i.TEXTURE_2D,Q,At,ot.width,ot.height,0,ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):I?rt&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,ot.width,ot.height,ct,Pt,ot.data):e.texImage2D(i.TEXTURE_2D,Q,At,ot.width,ot.height,0,ct,Pt,ot.data)}else if(x.isDataArrayTexture)if(I){if(et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,At,tt.width,tt.height,tt.depth),rt)if(x.layerUpdates.size>0){const Q=kl(tt.width,tt.height,x.format,x.type);for(const Y of x.layerUpdates){const vt=tt.data.subarray(Y*Q/tt.data.BYTES_PER_ELEMENT,(Y+1)*Q/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Y,tt.width,tt.height,1,ct,Pt,vt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,ct,Pt,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,At,tt.width,tt.height,tt.depth,0,ct,Pt,tt.data);else if(x.isData3DTexture)I?(et&&e.texStorage3D(i.TEXTURE_3D,mt,At,tt.width,tt.height,tt.depth),rt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,ct,Pt,tt.data)):e.texImage3D(i.TEXTURE_3D,0,At,tt.width,tt.height,tt.depth,0,ct,Pt,tt.data);else if(x.isFramebufferTexture){if(et)if(I)e.texStorage2D(i.TEXTURE_2D,mt,At,tt.width,tt.height);else{let Q=tt.width,Y=tt.height;for(let vt=0;vt<mt;vt++)e.texImage2D(i.TEXTURE_2D,vt,At,Q,Y,0,ct,Pt,null),Q>>=1,Y>>=1}}else if(Ot.length>0){if(I&&et){const Q=de(Ot[0]);e.texStorage2D(i.TEXTURE_2D,mt,At,Q.width,Q.height)}for(let Q=0,Y=Ot.length;Q<Y;Q++)ot=Ot[Q],I?rt&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,ct,Pt,ot):e.texImage2D(i.TEXTURE_2D,Q,At,ct,Pt,ot);x.generateMipmaps=!1}else if(I){if(et){const Q=de(tt);e.texStorage2D(i.TEXTURE_2D,mt,At,Q.width,Q.height)}rt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct,Pt,tt)}else e.texImage2D(i.TEXTURE_2D,0,At,ct,Pt,tt);m(x)&&p(q),bt.__version=X.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function J(T,x,O){if(x.image.length!==6)return;const q=Gt(T,x),Z=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+O);const X=n.get(Z);if(Z.version!==X.__version||q===!0){e.activeTexture(i.TEXTURE0+O);const bt=Kt.getPrimaries(Kt.workingColorSpace),it=x.colorSpace===In?null:Kt.getPrimaries(x.colorSpace),St=x.colorSpace===In||bt===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);const yt=x.isCompressedTexture||x.image[0].isCompressedTexture,tt=x.image[0]&&x.image[0].isDataTexture,ct=[];for(let Y=0;Y<6;Y++)!yt&&!tt?ct[Y]=v(x.image[Y],!0,r.maxCubemapSize):ct[Y]=tt?x.image[Y].image:x.image[Y],ct[Y]=Me(x,ct[Y]);const Pt=ct[0],At=s.convert(x.format,x.colorSpace),ot=s.convert(x.type),Ot=E(x.internalFormat,At,ot,x.colorSpace),I=x.isVideoTexture!==!0,et=X.__version===void 0||q===!0,rt=Z.dataReady;let mt=w(x,Pt);Ct(i.TEXTURE_CUBE_MAP,x);let Q;if(yt){I&&et&&e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,Ot,Pt.width,Pt.height);for(let Y=0;Y<6;Y++){Q=ct[Y].mipmaps;for(let vt=0;vt<Q.length;vt++){const Nt=Q[vt];x.format!==He?At!==null?I?rt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,vt,0,0,Nt.width,Nt.height,At,Nt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,vt,Ot,Nt.width,Nt.height,0,Nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):I?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,vt,0,0,Nt.width,Nt.height,At,ot,Nt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,vt,Ot,Nt.width,Nt.height,0,At,ot,Nt.data)}}}else{if(Q=x.mipmaps,I&&et){Q.length>0&&mt++;const Y=de(ct[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,Ot,Y.width,Y.height)}for(let Y=0;Y<6;Y++)if(tt){I?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,ct[Y].width,ct[Y].height,At,ot,ct[Y].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,Ot,ct[Y].width,ct[Y].height,0,At,ot,ct[Y].data);for(let vt=0;vt<Q.length;vt++){const ne=Q[vt].image[Y].image;I?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,vt+1,0,0,ne.width,ne.height,At,ot,ne.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,vt+1,Ot,ne.width,ne.height,0,At,ot,ne.data)}}else{I?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,At,ot,ct[Y]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,Ot,At,ot,ct[Y]);for(let vt=0;vt<Q.length;vt++){const Nt=Q[vt];I?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,vt+1,0,0,At,ot,Nt.image[Y]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,vt+1,Ot,At,ot,Nt.image[Y])}}}m(x)&&p(i.TEXTURE_CUBE_MAP),X.__version=Z.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function dt(T,x,O,q,Z,X){const bt=s.convert(O.format,O.colorSpace),it=s.convert(O.type),St=E(O.internalFormat,bt,it,O.colorSpace),yt=n.get(x),tt=n.get(O);if(tt.__renderTarget=x,!yt.__hasExternalTextures){const ct=Math.max(1,x.width>>X),Pt=Math.max(1,x.height>>X);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?e.texImage3D(Z,X,St,ct,Pt,x.depth,0,bt,it,null):e.texImage2D(Z,X,St,ct,Pt,0,bt,it,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),Mt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,Z,tt.__webglTexture,0,ae(x)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,Z,tt.__webglTexture,X),e.bindFramebuffer(i.FRAMEBUFFER,null)}function wt(T,x,O){if(i.bindRenderbuffer(i.RENDERBUFFER,T),x.depthBuffer){const q=x.depthTexture,Z=q&&q.isDepthTexture?q.type:null,X=y(x.stencilBuffer,Z),bt=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=ae(x);Mt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,it,X,x.width,x.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,it,X,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,X,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,bt,i.RENDERBUFFER,T)}else{const q=x.textures;for(let Z=0;Z<q.length;Z++){const X=q[Z],bt=s.convert(X.format,X.colorSpace),it=s.convert(X.type),St=E(X.internalFormat,bt,it,X.colorSpace),yt=ae(x);O&&Mt(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt,St,x.width,x.height):Mt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt,St,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,St,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function xt(T,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=n.get(x.depthTexture);q.__renderTarget=x,(!q.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),V(x.depthTexture,0);const Z=q.__webglTexture,X=ae(x);if(x.depthTexture.format===_r)Mt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0);else if(x.depthTexture.format===Mr)Mt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function Xt(T){const x=n.get(T),O=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){const q=T.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),q){const Z=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,q.removeEventListener("dispose",Z)};q.addEventListener("dispose",Z),x.__depthDisposeCallback=Z}x.__boundDepthTexture=q}if(T.depthTexture&&!x.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");const q=T.texture.mipmaps;q&&q.length>0?xt(x.__webglFramebuffer[0],T):xt(x.__webglFramebuffer,T)}else if(O){x.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[q]),x.__webglDepthbuffer[q]===void 0)x.__webglDepthbuffer[q]=i.createRenderbuffer(),wt(x.__webglDepthbuffer[q],T,!1);else{const Z=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=x.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,X)}}else{const q=T.texture.mipmaps;if(q&&q.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),wt(x.__webglDepthbuffer,T,!1);else{const Z=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,X)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function be(T,x,O){const q=n.get(T);x!==void 0&&dt(q.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Xt(T)}function L(T){const x=T.texture,O=n.get(T),q=n.get(x);T.addEventListener("dispose",b);const Z=T.textures,X=T.isWebGLCubeRenderTarget===!0,bt=Z.length>1;if(bt||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=x.version,a.memory.textures++),X){O.__webglFramebuffer=[];for(let it=0;it<6;it++)if(x.mipmaps&&x.mipmaps.length>0){O.__webglFramebuffer[it]=[];for(let St=0;St<x.mipmaps.length;St++)O.__webglFramebuffer[it][St]=i.createFramebuffer()}else O.__webglFramebuffer[it]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){O.__webglFramebuffer=[];for(let it=0;it<x.mipmaps.length;it++)O.__webglFramebuffer[it]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(bt)for(let it=0,St=Z.length;it<St;it++){const yt=n.get(Z[it]);yt.__webglTexture===void 0&&(yt.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&Mt(T)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let it=0;it<Z.length;it++){const St=Z[it];O.__webglColorRenderbuffer[it]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[it]);const yt=s.convert(St.format,St.colorSpace),tt=s.convert(St.type),ct=E(St.internalFormat,yt,tt,St.colorSpace,T.isXRRenderTarget===!0),Pt=ae(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,ct,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,O.__webglColorRenderbuffer[it])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),wt(O.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),Ct(i.TEXTURE_CUBE_MAP,x);for(let it=0;it<6;it++)if(x.mipmaps&&x.mipmaps.length>0)for(let St=0;St<x.mipmaps.length;St++)dt(O.__webglFramebuffer[it][St],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,St);else dt(O.__webglFramebuffer[it],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);m(x)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(bt){for(let it=0,St=Z.length;it<St;it++){const yt=Z[it],tt=n.get(yt);let ct=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ct=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ct,tt.__webglTexture),Ct(ct,yt),dt(O.__webglFramebuffer,T,yt,i.COLOR_ATTACHMENT0+it,ct,0),m(yt)&&p(ct)}e.unbindTexture()}else{let it=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(it=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,q.__webglTexture),Ct(it,x),x.mipmaps&&x.mipmaps.length>0)for(let St=0;St<x.mipmaps.length;St++)dt(O.__webglFramebuffer[St],T,x,i.COLOR_ATTACHMENT0,it,St);else dt(O.__webglFramebuffer,T,x,i.COLOR_ATTACHMENT0,it,0);m(x)&&p(it),e.unbindTexture()}T.depthBuffer&&Xt(T)}function se(T){const x=T.textures;for(let O=0,q=x.length;O<q;O++){const Z=x[O];if(m(Z)){const X=R(T),bt=n.get(Z).__webglTexture;e.bindTexture(X,bt),p(X),e.unbindTexture()}}}const Ft=[],Ut=[];function _t(T){if(T.samples>0){if(Mt(T)===!1){const x=T.textures,O=T.width,q=T.height;let Z=i.COLOR_BUFFER_BIT;const X=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=n.get(T),it=x.length>1;if(it)for(let yt=0;yt<x.length;yt++)e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer);const St=T.texture.mipmaps;St&&St.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let yt=0;yt<x.length;yt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),it){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,bt.__webglColorRenderbuffer[yt]);const tt=n.get(x[yt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,tt,0)}i.blitFramebuffer(0,0,O,q,0,0,O,q,Z,i.NEAREST),l===!0&&(Ft.length=0,Ut.length=0,Ft.push(i.COLOR_ATTACHMENT0+yt),T.depthBuffer&&T.resolveDepthBuffer===!1&&(Ft.push(X),Ut.push(X),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ut)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ft))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),it)for(let yt=0;yt<x.length;yt++){e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,bt.__webglColorRenderbuffer[yt]);const tt=n.get(x[yt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,tt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const x=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function ae(T){return Math.min(r.maxSamples,T.samples)}function Mt(T){const x=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function zt(T){const x=a.render.frame;u.get(T)!==x&&(u.set(T,x),T.update())}function Me(T,x){const O=T.colorSpace,q=T.format,Z=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||O!==Hi&&O!==In&&(Kt.getTransfer(O)===Qt?(q!==He||Z!==sn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),x}function de(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=D,this.setTexture2D=V,this.setTexture2DArray=G,this.setTexture3D=K,this.setTextureCube=k,this.rebindTextures=be,this.setupRenderTarget=L,this.updateRenderTargetMipmap=se,this.updateMultisampleRenderTarget=_t,this.setupDepthRenderbuffer=Xt,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=Mt}function Rv(i,t){function e(n,r=In){let s;const a=Kt.getTransfer(r);if(n===sn)return i.UNSIGNED_BYTE;if(n===Eo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===To)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Tc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===wc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===bc)return i.BYTE;if(n===Ec)return i.SHORT;if(n===vr)return i.UNSIGNED_SHORT;if(n===bo)return i.INT;if(n===ci)return i.UNSIGNED_INT;if(n===nn)return i.FLOAT;if(n===hi)return i.HALF_FLOAT;if(n===Rc)return i.ALPHA;if(n===Cc)return i.RGB;if(n===He)return i.RGBA;if(n===_r)return i.DEPTH_COMPONENT;if(n===Mr)return i.DEPTH_STENCIL;if(n===wo)return i.RED;if(n===Ro)return i.RED_INTEGER;if(n===Pc)return i.RG;if(n===Co)return i.RG_INTEGER;if(n===Po)return i.RGBA_INTEGER;if(n===cs||n===hs||n===us||n===fs)if(a===Qt)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===cs)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===hs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===us)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===cs)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===hs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===us)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Va||n===ka||n===Ha||n===Ga)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Va)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ka)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ha)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ga)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wa||n===Xa||n===qa)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Wa||n===Xa)return a===Qt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===qa)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ja||n===Ka||n===Ya||n===Ja||n===Za||n===Qa||n===$a||n===to||n===eo||n===no||n===io||n===ro||n===so||n===ao)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ja)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ka)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ya)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ja)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Za)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qa)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$a)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===to)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===eo)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===no)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===io)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ro)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===so)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ao)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===oo||n===lo||n===co)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===oo)return a===Qt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===lo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===co)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ho||n===uo||n===fo||n===po)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===ho)return s.COMPRESSED_RED_RGTC1_EXT;if(n===uo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===po)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Cv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Pv=`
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

}`;class Uv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new qc(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new En({vertexShader:Cv,fragmentShader:Pv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new le(new Ki(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Lv extends qi{constructor(t,e){super();const n=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,g=null;const v=typeof XRWebGLBinding<"u",m=new Uv,p={},R=e.getContextAttributes();let E=null,y=null;const w=[],A=[],b=new pt;let C=null;const S=new Ue;S.viewport=new qt;const _=new Ue;_.viewport=new qt;const P=[S,_],D=new Yd;let B=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let J=w[j];return J===void 0&&(J=new oa,w[j]=J),J.getTargetRaySpace()},this.getControllerGrip=function(j){let J=w[j];return J===void 0&&(J=new oa,w[j]=J),J.getGripSpace()},this.getHand=function(j){let J=w[j];return J===void 0&&(J=new oa,w[j]=J),J.getHandSpace()};function V(j){const J=A.indexOf(j.inputSource);if(J===-1)return;const dt=w[J];dt!==void 0&&(dt.update(j.inputSource,j.frame,c||a),dt.dispatchEvent({type:j.type,data:j.inputSource}))}function G(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",K);for(let j=0;j<w.length;j++){const J=A[j];J!==null&&(A[j]=null,w[j].disconnect(J))}B=null,W=null,m.reset();for(const j in p)delete p[j];t.setRenderTarget(E),d=null,f=null,h=null,r=null,y=null,kt.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(r,e)),h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(j){if(r=j,r!==null){if(E=t.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",G),r.addEventListener("inputsourceschange",K),R.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(b),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let dt=null,wt=null,xt=null;R.depth&&(xt=R.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=R.stencil?Mr:_r,wt=R.stencil?xr:ci);const Xt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(Xt),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new kn(f.textureWidth,f.textureHeight,{format:He,type:sn,depthTexture:new Xc(f.textureWidth,f.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:R.stencil,colorSpace:t.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const dt={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,e,dt),r.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new kn(d.framebufferWidth,d.framebufferHeight,{format:He,type:sn,colorSpace:t.outputColorSpace,stencilBuffer:R.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),kt.setContext(r),kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K(j){for(let J=0;J<j.removed.length;J++){const dt=j.removed[J],wt=A.indexOf(dt);wt>=0&&(A[wt]=null,w[wt].disconnect(dt))}for(let J=0;J<j.added.length;J++){const dt=j.added[J];let wt=A.indexOf(dt);if(wt===-1){for(let Xt=0;Xt<w.length;Xt++)if(Xt>=A.length){A.push(dt),wt=Xt;break}else if(A[Xt]===null){A[Xt]=dt,wt=Xt;break}if(wt===-1)break}const xt=w[wt];xt&&xt.connect(dt)}}const k=new U,nt=new U;function st(j,J,dt){k.setFromMatrixPosition(J.matrixWorld),nt.setFromMatrixPosition(dt.matrixWorld);const wt=k.distanceTo(nt),xt=J.projectionMatrix.elements,Xt=dt.projectionMatrix.elements,be=xt[14]/(xt[10]-1),L=xt[14]/(xt[10]+1),se=(xt[9]+1)/xt[5],Ft=(xt[9]-1)/xt[5],Ut=(xt[8]-1)/xt[0],_t=(Xt[8]+1)/Xt[0],ae=be*Ut,Mt=be*_t,zt=wt/(-Ut+_t),Me=zt*-Ut;if(J.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Me),j.translateZ(zt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),xt[10]===-1)j.projectionMatrix.copy(J.projectionMatrix),j.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const de=be+zt,T=L+zt,x=ae-Me,O=Mt+(wt-Me),q=se*L/T*de,Z=Ft*L/T*de;j.projectionMatrix.makePerspective(x,O,q,Z,de,T),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function ft(j,J){J===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(J.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(r===null)return;let J=j.near,dt=j.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(dt=m.depthFar)),D.near=_.near=S.near=J,D.far=_.far=S.far=dt,(B!==D.near||W!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),B=D.near,W=D.far),D.layers.mask=j.layers.mask|6,S.layers.mask=D.layers.mask&3,_.layers.mask=D.layers.mask&5;const wt=j.parent,xt=D.cameras;ft(D,wt);for(let Xt=0;Xt<xt.length;Xt++)ft(xt[Xt],wt);xt.length===2?st(D,S,_):D.projectionMatrix.copy(S.projectionMatrix),Ct(j,D,wt)};function Ct(j,J,dt){dt===null?j.matrix.copy(J.matrixWorld):(j.matrix.copy(dt.matrixWorld),j.matrix.invert(),j.matrix.multiply(J.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(J.projectionMatrix),j.projectionMatrixInverse.copy(J.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Gi*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(j){l=j,f!==null&&(f.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(j){return p[j]};let Gt=null;function te(j,J){if(u=J.getViewerPose(c||a),g=J,u!==null){const dt=u.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let wt=!1;dt.length!==D.cameras.length&&(D.cameras.length=0,wt=!0);for(let L=0;L<dt.length;L++){const se=dt[L];let Ft=null;if(d!==null)Ft=d.getViewport(se);else{const _t=h.getViewSubImage(f,se);Ft=_t.viewport,L===0&&(t.setRenderTargetTextures(y,_t.colorTexture,_t.depthStencilTexture),t.setRenderTarget(y))}let Ut=P[L];Ut===void 0&&(Ut=new Ue,Ut.layers.enable(L),Ut.viewport=new qt,P[L]=Ut),Ut.matrix.fromArray(se.transform.matrix),Ut.matrix.decompose(Ut.position,Ut.quaternion,Ut.scale),Ut.projectionMatrix.fromArray(se.projectionMatrix),Ut.projectionMatrixInverse.copy(Ut.projectionMatrix).invert(),Ut.viewport.set(Ft.x,Ft.y,Ft.width,Ft.height),L===0&&(D.matrix.copy(Ut.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),wt===!0&&D.cameras.push(Ut)}const xt=r.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){h=n.getBinding();const L=h.getDepthInformation(dt[0]);L&&L.isValid&&L.texture&&m.init(L,r.renderState)}if(xt&&xt.includes("camera-access")&&v){t.state.unbindTexture(),h=n.getBinding();for(let L=0;L<dt.length;L++){const se=dt[L].camera;if(se){let Ft=p[se];Ft||(Ft=new qc,p[se]=Ft);const Ut=h.getCameraImage(se);Ft.sourceTexture=Ut}}}}for(let dt=0;dt<w.length;dt++){const wt=A[dt],xt=w[dt];wt!==null&&xt!==void 0&&xt.update(wt,J,c||a)}Gt&&Gt(j,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),g=null}const kt=new Zc;kt.setAnimationLoop(te),this.setAnimationLoop=function(j){Gt=j},this.dispose=function(){}}}const Qn=new Ye,Dv=new Ht;function Iv(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,zc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,R,E,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),h(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),v(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,R,E):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Fe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Fe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const R=t.get(p),E=R.envMap,y=R.envMapRotation;E&&(m.envMap.value=E,Qn.copy(y),Qn.x*=-1,Qn.y*=-1,Qn.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Qn.y*=-1,Qn.z*=-1),m.envMapRotation.value.setFromMatrix4(Dv.makeRotationFromEuler(Qn)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,R,E){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*R,m.scale.value=E*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,R){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Fe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=R.texture,m.transmissionSamplerSize.value.set(R.width,R.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const R=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(R.matrixWorld),m.nearDistance.value=R.shadow.camera.near,m.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Nv(i,t,e,n){let r={},s={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(R,E){const y=E.program;n.uniformBlockBinding(R,y)}function c(R,E){let y=r[R.id];y===void 0&&(g(R),y=u(R),r[R.id]=y,R.addEventListener("dispose",m));const w=E.program;n.updateUBOMapping(R,w);const A=t.render.frame;s[R.id]!==A&&(f(R),s[R.id]=A)}function u(R){const E=h();R.__bindingPointIndex=E;const y=i.createBuffer(),w=R.__size,A=R.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,w,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,y),y}function h(){for(let R=0;R<o;R++)if(a.indexOf(R)===-1)return a.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(R){const E=r[R.id],y=R.uniforms,w=R.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let A=0,b=y.length;A<b;A++){const C=Array.isArray(y[A])?y[A]:[y[A]];for(let S=0,_=C.length;S<_;S++){const P=C[S];if(d(P,A,S,w)===!0){const D=P.__offset,B=Array.isArray(P.value)?P.value:[P.value];let W=0;for(let V=0;V<B.length;V++){const G=B[V],K=v(G);typeof G=="number"||typeof G=="boolean"?(P.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,D+W,P.__data)):G.isMatrix3?(P.__data[0]=G.elements[0],P.__data[1]=G.elements[1],P.__data[2]=G.elements[2],P.__data[3]=0,P.__data[4]=G.elements[3],P.__data[5]=G.elements[4],P.__data[6]=G.elements[5],P.__data[7]=0,P.__data[8]=G.elements[6],P.__data[9]=G.elements[7],P.__data[10]=G.elements[8],P.__data[11]=0):(G.toArray(P.__data,W),W+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(R,E,y,w){const A=R.value,b=E+"_"+y;if(w[b]===void 0)return typeof A=="number"||typeof A=="boolean"?w[b]=A:w[b]=A.clone(),!0;{const C=w[b];if(typeof A=="number"||typeof A=="boolean"){if(C!==A)return w[b]=A,!0}else if(C.equals(A)===!1)return C.copy(A),!0}return!1}function g(R){const E=R.uniforms;let y=0;const w=16;for(let b=0,C=E.length;b<C;b++){const S=Array.isArray(E[b])?E[b]:[E[b]];for(let _=0,P=S.length;_<P;_++){const D=S[_],B=Array.isArray(D.value)?D.value:[D.value];for(let W=0,V=B.length;W<V;W++){const G=B[W],K=v(G),k=y%w,nt=k%K.boundary,st=k+nt;y+=nt,st!==0&&w-st<K.storage&&(y+=w-st),D.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=y,y+=K.storage}}}const A=y%w;return A>0&&(y+=w-A),R.__size=y,R.__cache={},this}function v(R){const E={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(E.boundary=4,E.storage=4):R.isVector2?(E.boundary=8,E.storage=8):R.isVector3||R.isColor?(E.boundary=16,E.storage=12):R.isVector4?(E.boundary=16,E.storage=16):R.isMatrix3?(E.boundary=48,E.storage=48):R.isMatrix4?(E.boundary=64,E.storage=64):R.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",R),E}function m(R){const E=R.target;E.removeEventListener("dispose",m);const y=a.indexOf(E.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(r[E.id]),delete r[E.id],delete s[E.id]}function p(){for(const R in r)i.deleteBuffer(r[R]);a=[],r={},s={}}return{bind:l,update:c,dispose:p}}class Fv{constructor(t={}){const{canvas:e=Nf(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const R=[],E=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let w=!1;this._outputColorSpace=we;let A=0,b=0,C=null,S=-1,_=null;const P=new qt,D=new qt;let B=null;const W=new It(0);let V=0,G=e.width,K=e.height,k=1,nt=null,st=null;const ft=new qt(0,0,G,K),Ct=new qt(0,0,G,K);let Gt=!1;const te=new Do;let kt=!1,j=!1;const J=new Ht,dt=new U,wt=new qt,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Xt=!1;function be(){return C===null?k:1}let L=n;function se(M,N){return e.getContext(M,N)}try{const M={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ao}`),e.addEventListener("webglcontextlost",rt,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",Q,!1),L===null){const N="webgl2";if(L=se(N,M),L===null)throw se(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let Ft,Ut,_t,ae,Mt,zt,Me,de,T,x,O,q,Z,X,bt,it,St,yt,tt,ct,Pt,At,ot,Ot;function I(){Ft=new q0(L),Ft.init(),At=new Rv(L,Ft),Ut=new z0(L,Ft,t,At),_t=new Tv(L,Ft),Ut.reversedDepthBuffer&&f&&_t.buffers.depth.setReversed(!0),ae=new Y0(L),Mt=new dv,zt=new wv(L,Ft,_t,Mt,Ut,At,ae),Me=new k0(y),de=new X0(y),T=new ep(L),ot=new O0(L,T),x=new j0(L,T,ae,ot),O=new Z0(L,x,T,ae),tt=new J0(L,Ut,zt),it=new V0(Mt),q=new fv(y,Me,de,Ft,Ut,ot,it),Z=new Iv(y,Mt),X=new mv,bt=new Sv(Ft),yt=new F0(y,Me,de,_t,O,d,l),St=new bv(y,O,Ut),Ot=new Nv(L,ae,Ut,_t),ct=new B0(L,Ft,ae),Pt=new K0(L,Ft,ae),ae.programs=q.programs,y.capabilities=Ut,y.extensions=Ft,y.properties=Mt,y.renderLists=X,y.shadowMap=St,y.state=_t,y.info=ae}I();const et=new Lv(y,L);this.xr=et,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const M=Ft.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=Ft.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(M){M!==void 0&&(k=M,this.setSize(G,K,!1))},this.getSize=function(M){return M.set(G,K)},this.setSize=function(M,N,z=!0){if(et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=M,K=N,e.width=Math.floor(M*k),e.height=Math.floor(N*k),z===!0&&(e.style.width=M+"px",e.style.height=N+"px"),this.setViewport(0,0,M,N)},this.getDrawingBufferSize=function(M){return M.set(G*k,K*k).floor()},this.setDrawingBufferSize=function(M,N,z){G=M,K=N,k=z,e.width=Math.floor(M*z),e.height=Math.floor(N*z),this.setViewport(0,0,M,N)},this.getCurrentViewport=function(M){return M.copy(P)},this.getViewport=function(M){return M.copy(ft)},this.setViewport=function(M,N,z,H){M.isVector4?ft.set(M.x,M.y,M.z,M.w):ft.set(M,N,z,H),_t.viewport(P.copy(ft).multiplyScalar(k).round())},this.getScissor=function(M){return M.copy(Ct)},this.setScissor=function(M,N,z,H){M.isVector4?Ct.set(M.x,M.y,M.z,M.w):Ct.set(M,N,z,H),_t.scissor(D.copy(Ct).multiplyScalar(k).round())},this.getScissorTest=function(){return Gt},this.setScissorTest=function(M){_t.setScissorTest(Gt=M)},this.setOpaqueSort=function(M){nt=M},this.setTransparentSort=function(M){st=M},this.getClearColor=function(M){return M.copy(yt.getClearColor())},this.setClearColor=function(){yt.setClearColor(...arguments)},this.getClearAlpha=function(){return yt.getClearAlpha()},this.setClearAlpha=function(){yt.setClearAlpha(...arguments)},this.clear=function(M=!0,N=!0,z=!0){let H=0;if(M){let F=!1;if(C!==null){const $=C.texture.format;F=$===Po||$===Co||$===Ro}if(F){const $=C.texture.type,lt=$===sn||$===ci||$===vr||$===xr||$===Eo||$===To,gt=yt.getClearColor(),ut=yt.getClearAlpha(),Rt=gt.r,Lt=gt.g,Et=gt.b;lt?(g[0]=Rt,g[1]=Lt,g[2]=Et,g[3]=ut,L.clearBufferuiv(L.COLOR,0,g)):(v[0]=Rt,v[1]=Lt,v[2]=Et,v[3]=ut,L.clearBufferiv(L.COLOR,0,v))}else H|=L.COLOR_BUFFER_BIT}N&&(H|=L.DEPTH_BUFFER_BIT),z&&(H|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",Q,!1),yt.dispose(),X.dispose(),bt.dispose(),Mt.dispose(),Me.dispose(),de.dispose(),O.dispose(),ot.dispose(),Ot.dispose(),q.dispose(),et.dispose(),et.removeEventListener("sessionstart",ln),et.removeEventListener("sessionend",Yo),Xn.stop()};function rt(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const M=ae.autoReset,N=St.enabled,z=St.autoUpdate,H=St.needsUpdate,F=St.type;I(),ae.autoReset=M,St.enabled=N,St.autoUpdate=z,St.needsUpdate=H,St.type=F}function Q(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Y(M){const N=M.target;N.removeEventListener("dispose",Y),vt(N)}function vt(M){Nt(M),Mt.remove(M)}function Nt(M){const N=Mt.get(M).programs;N!==void 0&&(N.forEach(function(z){q.releaseProgram(z)}),M.isShaderMaterial&&q.releaseShaderCache(M))}this.renderBufferDirect=function(M,N,z,H,F,$){N===null&&(N=xt);const lt=F.isMesh&&F.matrixWorld.determinant()<0,gt=Mh(M,N,z,H,F);_t.setMaterial(H,lt);let ut=z.index,Rt=1;if(H.wireframe===!0){if(ut=x.getWireframeAttribute(z),ut===void 0)return;Rt=2}const Lt=z.drawRange,Et=z.attributes.position;let Wt=Lt.start*Rt,Zt=(Lt.start+Lt.count)*Rt;$!==null&&(Wt=Math.max(Wt,$.start*Rt),Zt=Math.min(Zt,($.start+$.count)*Rt)),ut!==null?(Wt=Math.max(Wt,0),Zt=Math.min(Zt,ut.count)):Et!=null&&(Wt=Math.max(Wt,0),Zt=Math.min(Zt,Et.count));const fe=Zt-Wt;if(fe<0||fe===1/0)return;ot.setup(F,H,gt,z,ut);let ie,ee=ct;if(ut!==null&&(ie=T.get(ut),ee=Pt,ee.setIndex(ie)),F.isMesh)H.wireframe===!0?(_t.setLineWidth(H.wireframeLinewidth*be()),ee.setMode(L.LINES)):ee.setMode(L.TRIANGLES);else if(F.isLine){let Tt=H.linewidth;Tt===void 0&&(Tt=1),_t.setLineWidth(Tt*be()),F.isLineSegments?ee.setMode(L.LINES):F.isLineLoop?ee.setMode(L.LINE_LOOP):ee.setMode(L.LINE_STRIP)}else F.isPoints?ee.setMode(L.POINTS):F.isSprite&&ee.setMode(L.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)yr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ee.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Ft.get("WEBGL_multi_draw"))ee.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Tt=F._multiDrawStarts,ce=F._multiDrawCounts,jt=F._multiDrawCount,Oe=ut?T.get(ut).bytesPerElement:1,fi=Mt.get(H).currentProgram.getUniforms();for(let Be=0;Be<jt;Be++)fi.setValue(L,"_gl_DrawID",Be),ee.render(Tt[Be]/Oe,ce[Be])}else if(F.isInstancedMesh)ee.renderInstances(Wt,fe,F.count);else if(z.isInstancedBufferGeometry){const Tt=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,ce=Math.min(z.instanceCount,Tt);ee.renderInstances(Wt,fe,ce)}else ee.render(Wt,fe)};function ne(M,N,z){M.transparent===!0&&M.side===ke&&M.forceSinglePass===!1?(M.side=Fe,M.needsUpdate=!0,Lr(M,N,z),M.side=bn,M.needsUpdate=!0,Lr(M,N,z),M.side=ke):Lr(M,N,z)}this.compile=function(M,N,z=null){z===null&&(z=M),p=bt.get(z),p.init(N),E.push(p),z.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),M!==z&&M.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();const H=new Set;return M.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const $=F.material;if($)if(Array.isArray($))for(let lt=0;lt<$.length;lt++){const gt=$[lt];ne(gt,z,F),H.add(gt)}else ne($,z,F),H.add($)}),p=E.pop(),H},this.compileAsync=function(M,N,z=null){const H=this.compile(M,N,z);return new Promise(F=>{function $(){if(H.forEach(function(lt){Mt.get(lt).currentProgram.isReady()&&H.delete(lt)}),H.size===0){F(M);return}setTimeout($,10)}Ft.get("KHR_parallel_shader_compile")!==null?$():setTimeout($,10)})};let Yt=null;function mn(M){Yt&&Yt(M)}function ln(){Xn.stop()}function Yo(){Xn.start()}const Xn=new Zc;Xn.setAnimationLoop(mn),typeof self<"u"&&Xn.setContext(self),this.setAnimationLoop=function(M){Yt=M,et.setAnimationLoop(M),M===null?Xn.stop():Xn.start()},et.addEventListener("sessionstart",ln),et.addEventListener("sessionend",Yo),this.render=function(M,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(et.cameraAutoUpdate===!0&&et.updateCamera(N),N=et.getCamera()),M.isScene===!0&&M.onBeforeRender(y,M,N,C),p=bt.get(M,E.length),p.init(N),E.push(p),J.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),te.setFromProjectionMatrix(J,fn,N.reversedDepth),j=this.localClippingEnabled,kt=it.init(this.clippingPlanes,j),m=X.get(M,R.length),m.init(),R.push(m),et.enabled===!0&&et.isPresenting===!0){const $=y.xr.getDepthSensingMesh();$!==null&&Bs($,N,-1/0,y.sortObjects)}Bs(M,N,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(nt,st),Xt=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,Xt&&yt.addToRenderList(m,M),this.info.render.frame++,kt===!0&&it.beginShadows();const z=p.state.shadowsArray;St.render(z,M,N),kt===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=m.opaque,F=m.transmissive;if(p.setupLights(),N.isArrayCamera){const $=N.cameras;if(F.length>0)for(let lt=0,gt=$.length;lt<gt;lt++){const ut=$[lt];Zo(H,F,M,ut)}Xt&&yt.render(M);for(let lt=0,gt=$.length;lt<gt;lt++){const ut=$[lt];Jo(m,M,ut,ut.viewport)}}else F.length>0&&Zo(H,F,M,N),Xt&&yt.render(M),Jo(m,M,N);C!==null&&b===0&&(zt.updateMultisampleRenderTarget(C),zt.updateRenderTargetMipmap(C)),M.isScene===!0&&M.onAfterRender(y,M,N),ot.resetDefaultState(),S=-1,_=null,E.pop(),E.length>0?(p=E[E.length-1],kt===!0&&it.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,R.pop(),R.length>0?m=R[R.length-1]:m=null};function Bs(M,N,z,H){if(M.visible===!1)return;if(M.layers.test(N.layers)){if(M.isGroup)z=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(N);else if(M.isLight)p.pushLight(M),M.castShadow&&p.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||te.intersectsSprite(M)){H&&wt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(J);const lt=O.update(M),gt=M.material;gt.visible&&m.push(M,lt,gt,z,wt.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||te.intersectsObject(M))){const lt=O.update(M),gt=M.material;if(H&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),wt.copy(M.boundingSphere.center)):(lt.boundingSphere===null&&lt.computeBoundingSphere(),wt.copy(lt.boundingSphere.center)),wt.applyMatrix4(M.matrixWorld).applyMatrix4(J)),Array.isArray(gt)){const ut=lt.groups;for(let Rt=0,Lt=ut.length;Rt<Lt;Rt++){const Et=ut[Rt],Wt=gt[Et.materialIndex];Wt&&Wt.visible&&m.push(M,lt,Wt,z,wt.z,Et)}}else gt.visible&&m.push(M,lt,gt,z,wt.z,null)}}const $=M.children;for(let lt=0,gt=$.length;lt<gt;lt++)Bs($[lt],N,z,H)}function Jo(M,N,z,H){const F=M.opaque,$=M.transmissive,lt=M.transparent;p.setupLightsView(z),kt===!0&&it.setGlobalState(y.clippingPlanes,z),H&&_t.viewport(P.copy(H)),F.length>0&&Ur(F,N,z),$.length>0&&Ur($,N,z),lt.length>0&&Ur(lt,N,z),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function Zo(M,N,z,H){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[H.id]===void 0&&(p.state.transmissionRenderTarget[H.id]=new kn(1,1,{generateMipmaps:!0,type:Ft.has("EXT_color_buffer_half_float")||Ft.has("EXT_color_buffer_float")?hi:sn,minFilter:Nn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Kt.workingColorSpace}));const $=p.state.transmissionRenderTarget[H.id],lt=H.viewport||P;$.setSize(lt.z*y.transmissionResolutionScale,lt.w*y.transmissionResolutionScale);const gt=y.getRenderTarget(),ut=y.getActiveCubeFace(),Rt=y.getActiveMipmapLevel();y.setRenderTarget($),y.getClearColor(W),V=y.getClearAlpha(),V<1&&y.setClearColor(16777215,.5),y.clear(),Xt&&yt.render(z);const Lt=y.toneMapping;y.toneMapping=zn;const Et=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),p.setupLightsView(H),kt===!0&&it.setGlobalState(y.clippingPlanes,H),Ur(M,z,H),zt.updateMultisampleRenderTarget($),zt.updateRenderTargetMipmap($),Ft.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let Zt=0,fe=N.length;Zt<fe;Zt++){const ie=N[Zt],ee=ie.object,Tt=ie.geometry,ce=ie.material,jt=ie.group;if(ce.side===ke&&ee.layers.test(H.layers)){const Oe=ce.side;ce.side=Fe,ce.needsUpdate=!0,Qo(ee,z,H,Tt,ce,jt),ce.side=Oe,ce.needsUpdate=!0,Wt=!0}}Wt===!0&&(zt.updateMultisampleRenderTarget($),zt.updateRenderTargetMipmap($))}y.setRenderTarget(gt,ut,Rt),y.setClearColor(W,V),Et!==void 0&&(H.viewport=Et),y.toneMapping=Lt}function Ur(M,N,z){const H=N.isScene===!0?N.overrideMaterial:null;for(let F=0,$=M.length;F<$;F++){const lt=M[F],gt=lt.object,ut=lt.geometry,Rt=lt.group;let Lt=lt.material;Lt.allowOverride===!0&&H!==null&&(Lt=H),gt.layers.test(z.layers)&&Qo(gt,N,z,ut,Lt,Rt)}}function Qo(M,N,z,H,F,$){M.onBeforeRender(y,N,z,H,F,$),M.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),F.onBeforeRender(y,N,z,H,M,$),F.transparent===!0&&F.side===ke&&F.forceSinglePass===!1?(F.side=Fe,F.needsUpdate=!0,y.renderBufferDirect(z,N,H,F,M,$),F.side=bn,F.needsUpdate=!0,y.renderBufferDirect(z,N,H,F,M,$),F.side=ke):y.renderBufferDirect(z,N,H,F,M,$),M.onAfterRender(y,N,z,H,F,$)}function Lr(M,N,z){N.isScene!==!0&&(N=xt);const H=Mt.get(M),F=p.state.lights,$=p.state.shadowsArray,lt=F.state.version,gt=q.getParameters(M,F.state,$,N,z),ut=q.getProgramCacheKey(gt);let Rt=H.programs;H.environment=M.isMeshStandardMaterial?N.environment:null,H.fog=N.fog,H.envMap=(M.isMeshStandardMaterial?de:Me).get(M.envMap||H.environment),H.envMapRotation=H.environment!==null&&M.envMap===null?N.environmentRotation:M.envMapRotation,Rt===void 0&&(M.addEventListener("dispose",Y),Rt=new Map,H.programs=Rt);let Lt=Rt.get(ut);if(Lt!==void 0){if(H.currentProgram===Lt&&H.lightsStateVersion===lt)return tl(M,gt),Lt}else gt.uniforms=q.getUniforms(M),M.onBeforeCompile(gt,y),Lt=q.acquireProgram(gt,ut),Rt.set(ut,Lt),H.uniforms=gt.uniforms;const Et=H.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Et.clippingPlanes=it.uniform),tl(M,gt),H.needsLights=yh(M),H.lightsStateVersion=lt,H.needsLights&&(Et.ambientLightColor.value=F.state.ambient,Et.lightProbe.value=F.state.probe,Et.directionalLights.value=F.state.directional,Et.directionalLightShadows.value=F.state.directionalShadow,Et.spotLights.value=F.state.spot,Et.spotLightShadows.value=F.state.spotShadow,Et.rectAreaLights.value=F.state.rectArea,Et.ltc_1.value=F.state.rectAreaLTC1,Et.ltc_2.value=F.state.rectAreaLTC2,Et.pointLights.value=F.state.point,Et.pointLightShadows.value=F.state.pointShadow,Et.hemisphereLights.value=F.state.hemi,Et.directionalShadowMap.value=F.state.directionalShadowMap,Et.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Et.spotShadowMap.value=F.state.spotShadowMap,Et.spotLightMatrix.value=F.state.spotLightMatrix,Et.spotLightMap.value=F.state.spotLightMap,Et.pointShadowMap.value=F.state.pointShadowMap,Et.pointShadowMatrix.value=F.state.pointShadowMatrix),H.currentProgram=Lt,H.uniformsList=null,Lt}function $o(M){if(M.uniformsList===null){const N=M.currentProgram.getUniforms();M.uniformsList=ds.seqWithValue(N.seq,M.uniforms)}return M.uniformsList}function tl(M,N){const z=Mt.get(M);z.outputColorSpace=N.outputColorSpace,z.batching=N.batching,z.batchingColor=N.batchingColor,z.instancing=N.instancing,z.instancingColor=N.instancingColor,z.instancingMorph=N.instancingMorph,z.skinning=N.skinning,z.morphTargets=N.morphTargets,z.morphNormals=N.morphNormals,z.morphColors=N.morphColors,z.morphTargetsCount=N.morphTargetsCount,z.numClippingPlanes=N.numClippingPlanes,z.numIntersection=N.numClipIntersection,z.vertexAlphas=N.vertexAlphas,z.vertexTangents=N.vertexTangents,z.toneMapping=N.toneMapping}function Mh(M,N,z,H,F){N.isScene!==!0&&(N=xt),zt.resetTextureUnits();const $=N.fog,lt=H.isMeshStandardMaterial?N.environment:null,gt=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Hi,ut=(H.isMeshStandardMaterial?de:Me).get(H.envMap||lt),Rt=H.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Lt=!!z.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Et=!!z.morphAttributes.position,Wt=!!z.morphAttributes.normal,Zt=!!z.morphAttributes.color;let fe=zn;H.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(fe=y.toneMapping);const ie=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ee=ie!==void 0?ie.length:0,Tt=Mt.get(H),ce=p.state.lights;if(kt===!0&&(j===!0||M!==_)){const Re=M===_&&H.id===S;it.setState(H,M,Re)}let jt=!1;H.version===Tt.__version?(Tt.needsLights&&Tt.lightsStateVersion!==ce.state.version||Tt.outputColorSpace!==gt||F.isBatchedMesh&&Tt.batching===!1||!F.isBatchedMesh&&Tt.batching===!0||F.isBatchedMesh&&Tt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Tt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Tt.instancing===!1||!F.isInstancedMesh&&Tt.instancing===!0||F.isSkinnedMesh&&Tt.skinning===!1||!F.isSkinnedMesh&&Tt.skinning===!0||F.isInstancedMesh&&Tt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Tt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Tt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Tt.instancingMorph===!1&&F.morphTexture!==null||Tt.envMap!==ut||H.fog===!0&&Tt.fog!==$||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==it.numPlanes||Tt.numIntersection!==it.numIntersection)||Tt.vertexAlphas!==Rt||Tt.vertexTangents!==Lt||Tt.morphTargets!==Et||Tt.morphNormals!==Wt||Tt.morphColors!==Zt||Tt.toneMapping!==fe||Tt.morphTargetsCount!==ee)&&(jt=!0):(jt=!0,Tt.__version=H.version);let Oe=Tt.currentProgram;jt===!0&&(Oe=Lr(H,N,F));let fi=!1,Be=!1,Zi=!1;const he=Oe.getUniforms(),Xe=Tt.uniforms;if(_t.useProgram(Oe.program)&&(fi=!0,Be=!0,Zi=!0),H.id!==S&&(S=H.id,Be=!0),fi||_!==M){_t.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),he.setValue(L,"projectionMatrix",M.projectionMatrix),he.setValue(L,"viewMatrix",M.matrixWorldInverse);const Ne=he.map.cameraPosition;Ne!==void 0&&Ne.setValue(L,dt.setFromMatrixPosition(M.matrixWorld)),Ut.logarithmicDepthBuffer&&he.setValue(L,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&he.setValue(L,"isOrthographic",M.isOrthographicCamera===!0),_!==M&&(_=M,Be=!0,Zi=!0)}if(F.isSkinnedMesh){he.setOptional(L,F,"bindMatrix"),he.setOptional(L,F,"bindMatrixInverse");const Re=F.skeleton;Re&&(Re.boneTexture===null&&Re.computeBoneTexture(),he.setValue(L,"boneTexture",Re.boneTexture,zt))}F.isBatchedMesh&&(he.setOptional(L,F,"batchingTexture"),he.setValue(L,"batchingTexture",F._matricesTexture,zt),he.setOptional(L,F,"batchingIdTexture"),he.setValue(L,"batchingIdTexture",F._indirectTexture,zt),he.setOptional(L,F,"batchingColorTexture"),F._colorsTexture!==null&&he.setValue(L,"batchingColorTexture",F._colorsTexture,zt));const qe=z.morphAttributes;if((qe.position!==void 0||qe.normal!==void 0||qe.color!==void 0)&&tt.update(F,z,Oe),(Be||Tt.receiveShadow!==F.receiveShadow)&&(Tt.receiveShadow=F.receiveShadow,he.setValue(L,"receiveShadow",F.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Xe.envMap.value=ut,Xe.flipEnvMap.value=ut.isCubeTexture&&ut.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&N.environment!==null&&(Xe.envMapIntensity.value=N.environmentIntensity),Be&&(he.setValue(L,"toneMappingExposure",y.toneMappingExposure),Tt.needsLights&&Sh(Xe,Zi),$&&H.fog===!0&&Z.refreshFogUniforms(Xe,$),Z.refreshMaterialUniforms(Xe,H,k,K,p.state.transmissionRenderTarget[M.id]),ds.upload(L,$o(Tt),Xe,zt)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(ds.upload(L,$o(Tt),Xe,zt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&he.setValue(L,"center",F.center),he.setValue(L,"modelViewMatrix",F.modelViewMatrix),he.setValue(L,"normalMatrix",F.normalMatrix),he.setValue(L,"modelMatrix",F.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const Re=H.uniformsGroups;for(let Ne=0,zs=Re.length;Ne<zs;Ne++){const qn=Re[Ne];Ot.update(qn,Oe),Ot.bind(qn,Oe)}}return Oe}function Sh(M,N){M.ambientLightColor.needsUpdate=N,M.lightProbe.needsUpdate=N,M.directionalLights.needsUpdate=N,M.directionalLightShadows.needsUpdate=N,M.pointLights.needsUpdate=N,M.pointLightShadows.needsUpdate=N,M.spotLights.needsUpdate=N,M.spotLightShadows.needsUpdate=N,M.rectAreaLights.needsUpdate=N,M.hemisphereLights.needsUpdate=N}function yh(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(M,N,z){const H=Mt.get(M);H.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Mt.get(M.texture).__webglTexture=N,Mt.get(M.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:z,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,N){const z=Mt.get(M);z.__webglFramebuffer=N,z.__useDefaultFramebuffer=N===void 0};const Ah=L.createFramebuffer();this.setRenderTarget=function(M,N=0,z=0){C=M,A=N,b=z;let H=!0,F=null,$=!1,lt=!1;if(M){const ut=Mt.get(M);if(ut.__useDefaultFramebuffer!==void 0)_t.bindFramebuffer(L.FRAMEBUFFER,null),H=!1;else if(ut.__webglFramebuffer===void 0)zt.setupRenderTarget(M);else if(ut.__hasExternalTextures)zt.rebindTextures(M,Mt.get(M.texture).__webglTexture,Mt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const Et=M.depthTexture;if(ut.__boundDepthTexture!==Et){if(Et!==null&&Mt.has(Et)&&(M.width!==Et.image.width||M.height!==Et.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");zt.setupDepthRenderbuffer(M)}}const Rt=M.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(lt=!0);const Lt=Mt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Lt[N])?F=Lt[N][z]:F=Lt[N],$=!0):M.samples>0&&zt.useMultisampledRTT(M)===!1?F=Mt.get(M).__webglMultisampledFramebuffer:Array.isArray(Lt)?F=Lt[z]:F=Lt,P.copy(M.viewport),D.copy(M.scissor),B=M.scissorTest}else P.copy(ft).multiplyScalar(k).floor(),D.copy(Ct).multiplyScalar(k).floor(),B=Gt;if(z!==0&&(F=Ah),_t.bindFramebuffer(L.FRAMEBUFFER,F)&&H&&_t.drawBuffers(M,F),_t.viewport(P),_t.scissor(D),_t.setScissorTest(B),$){const ut=Mt.get(M.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+N,ut.__webglTexture,z)}else if(lt){const ut=N;for(let Rt=0;Rt<M.textures.length;Rt++){const Lt=Mt.get(M.textures[Rt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Rt,Lt.__webglTexture,z,ut)}}else if(M!==null&&z!==0){const ut=Mt.get(M.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ut.__webglTexture,z)}S=-1},this.readRenderTargetPixels=function(M,N,z,H,F,$,lt,gt=0){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ut=Mt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&lt!==void 0&&(ut=ut[lt]),ut){_t.bindFramebuffer(L.FRAMEBUFFER,ut);try{const Rt=M.textures[gt],Lt=Rt.format,Et=Rt.type;if(!Ut.textureFormatReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ut.textureTypeReadable(Et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=M.width-H&&z>=0&&z<=M.height-F&&(M.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+gt),L.readPixels(N,z,H,F,At.convert(Lt),At.convert(Et),$))}finally{const Rt=C!==null?Mt.get(C).__webglFramebuffer:null;_t.bindFramebuffer(L.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(M,N,z,H,F,$,lt,gt=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ut=Mt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&lt!==void 0&&(ut=ut[lt]),ut)if(N>=0&&N<=M.width-H&&z>=0&&z<=M.height-F){_t.bindFramebuffer(L.FRAMEBUFFER,ut);const Rt=M.textures[gt],Lt=Rt.format,Et=Rt.type;if(!Ut.textureFormatReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ut.textureTypeReadable(Et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Wt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Wt),L.bufferData(L.PIXEL_PACK_BUFFER,$.byteLength,L.STREAM_READ),M.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+gt),L.readPixels(N,z,H,F,At.convert(Lt),At.convert(Et),0);const Zt=C!==null?Mt.get(C).__webglFramebuffer:null;_t.bindFramebuffer(L.FRAMEBUFFER,Zt);const fe=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Ff(L,fe,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Wt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,$),L.deleteBuffer(Wt),L.deleteSync(fe),$}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,N=null,z=0){const H=Math.pow(2,-z),F=Math.floor(M.image.width*H),$=Math.floor(M.image.height*H),lt=N!==null?N.x:0,gt=N!==null?N.y:0;zt.setTexture2D(M,0),L.copyTexSubImage2D(L.TEXTURE_2D,z,0,0,lt,gt,F,$),_t.unbindTexture()};const bh=L.createFramebuffer(),Eh=L.createFramebuffer();this.copyTextureToTexture=function(M,N,z=null,H=null,F=0,$=null){$===null&&(F!==0?(yr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),$=F,F=0):$=0);let lt,gt,ut,Rt,Lt,Et,Wt,Zt,fe;const ie=M.isCompressedTexture?M.mipmaps[$]:M.image;if(z!==null)lt=z.max.x-z.min.x,gt=z.max.y-z.min.y,ut=z.isBox3?z.max.z-z.min.z:1,Rt=z.min.x,Lt=z.min.y,Et=z.isBox3?z.min.z:0;else{const qe=Math.pow(2,-F);lt=Math.floor(ie.width*qe),gt=Math.floor(ie.height*qe),M.isDataArrayTexture?ut=ie.depth:M.isData3DTexture?ut=Math.floor(ie.depth*qe):ut=1,Rt=0,Lt=0,Et=0}H!==null?(Wt=H.x,Zt=H.y,fe=H.z):(Wt=0,Zt=0,fe=0);const ee=At.convert(N.format),Tt=At.convert(N.type);let ce;N.isData3DTexture?(zt.setTexture3D(N,0),ce=L.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(zt.setTexture2DArray(N,0),ce=L.TEXTURE_2D_ARRAY):(zt.setTexture2D(N,0),ce=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,N.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,N.unpackAlignment);const jt=L.getParameter(L.UNPACK_ROW_LENGTH),Oe=L.getParameter(L.UNPACK_IMAGE_HEIGHT),fi=L.getParameter(L.UNPACK_SKIP_PIXELS),Be=L.getParameter(L.UNPACK_SKIP_ROWS),Zi=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,ie.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ie.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Rt),L.pixelStorei(L.UNPACK_SKIP_ROWS,Lt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Et);const he=M.isDataArrayTexture||M.isData3DTexture,Xe=N.isDataArrayTexture||N.isData3DTexture;if(M.isDepthTexture){const qe=Mt.get(M),Re=Mt.get(N),Ne=Mt.get(qe.__renderTarget),zs=Mt.get(Re.__renderTarget);_t.bindFramebuffer(L.READ_FRAMEBUFFER,Ne.__webglFramebuffer),_t.bindFramebuffer(L.DRAW_FRAMEBUFFER,zs.__webglFramebuffer);for(let qn=0;qn<ut;qn++)he&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Mt.get(M).__webglTexture,F,Et+qn),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Mt.get(N).__webglTexture,$,fe+qn)),L.blitFramebuffer(Rt,Lt,lt,gt,Wt,Zt,lt,gt,L.DEPTH_BUFFER_BIT,L.NEAREST);_t.bindFramebuffer(L.READ_FRAMEBUFFER,null),_t.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(F!==0||M.isRenderTargetTexture||Mt.has(M)){const qe=Mt.get(M),Re=Mt.get(N);_t.bindFramebuffer(L.READ_FRAMEBUFFER,bh),_t.bindFramebuffer(L.DRAW_FRAMEBUFFER,Eh);for(let Ne=0;Ne<ut;Ne++)he?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,qe.__webglTexture,F,Et+Ne):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,qe.__webglTexture,F),Xe?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Re.__webglTexture,$,fe+Ne):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Re.__webglTexture,$),F!==0?L.blitFramebuffer(Rt,Lt,lt,gt,Wt,Zt,lt,gt,L.COLOR_BUFFER_BIT,L.NEAREST):Xe?L.copyTexSubImage3D(ce,$,Wt,Zt,fe+Ne,Rt,Lt,lt,gt):L.copyTexSubImage2D(ce,$,Wt,Zt,Rt,Lt,lt,gt);_t.bindFramebuffer(L.READ_FRAMEBUFFER,null),_t.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Xe?M.isDataTexture||M.isData3DTexture?L.texSubImage3D(ce,$,Wt,Zt,fe,lt,gt,ut,ee,Tt,ie.data):N.isCompressedArrayTexture?L.compressedTexSubImage3D(ce,$,Wt,Zt,fe,lt,gt,ut,ee,ie.data):L.texSubImage3D(ce,$,Wt,Zt,fe,lt,gt,ut,ee,Tt,ie):M.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,$,Wt,Zt,lt,gt,ee,Tt,ie.data):M.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,$,Wt,Zt,ie.width,ie.height,ee,ie.data):L.texSubImage2D(L.TEXTURE_2D,$,Wt,Zt,lt,gt,ee,Tt,ie);L.pixelStorei(L.UNPACK_ROW_LENGTH,jt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Oe),L.pixelStorei(L.UNPACK_SKIP_PIXELS,fi),L.pixelStorei(L.UNPACK_SKIP_ROWS,Be),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Zi),$===0&&N.generateMipmaps&&L.generateMipmap(ce),_t.unbindTexture()},this.initRenderTarget=function(M){Mt.get(M).__webglFramebuffer===void 0&&zt.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?zt.setTextureCube(M,0):M.isData3DTexture?zt.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?zt.setTexture2DArray(M,0):zt.setTexture2D(M,0),_t.unbindTexture()},this.resetState=function(){A=0,b=0,C=null,_t.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}}class Cr extends le{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Ue;const n=this,r=e.color!==void 0?new It(e.color):new It(8355711),s=e.textureWidth||512,a=e.textureHeight||512,o=e.clipBias||0,l=e.shader||Cr.ReflectorShader,c=e.multisample!==void 0?e.multisample:4,u=new Dn,h=new U,f=new U,d=new U,g=new Ht,v=new U(0,0,-1),m=new qt,p=new U,R=new U,E=new qt,y=new Ht,w=this.camera,A=new kn(s,a,{samples:c,type:hi}),b=new En({name:l.name!==void 0?l.name:"unspecified",uniforms:Vc.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});b.uniforms.tDiffuse.value=A.texture,b.uniforms.color.value=r,b.uniforms.textureMatrix.value=y,this.material=b,this.onBeforeRender=function(C,S,_){if(f.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(_.matrixWorld),g.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(g),p.subVectors(f,d),p.dot(h)>0===!0&&this.forceUpdate===!1)return;p.reflect(h).negate(),p.add(f),g.extractRotation(_.matrixWorld),v.set(0,0,-1),v.applyMatrix4(g),v.add(d),R.subVectors(f,v),R.reflect(h).negate(),R.add(f),w.position.copy(p),w.up.set(0,1,0),w.up.applyMatrix4(g),w.up.reflect(h),w.lookAt(R),w.far=_.far,w.updateMatrixWorld(),w.projectionMatrix.copy(_.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(w.projectionMatrix),y.multiply(w.matrixWorldInverse),y.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(h,f),u.applyMatrix4(w.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);const D=w.projectionMatrix;E.x=(Math.sign(m.x)+D.elements[8])/D.elements[0],E.y=(Math.sign(m.y)+D.elements[9])/D.elements[5],E.z=-1,E.w=(1+D.elements[10])/D.elements[14],m.multiplyScalar(2/m.dot(E)),D.elements[2]=m.x,D.elements[6]=m.y,D.elements[10]=m.z+1-o,D.elements[14]=m.w,n.visible=!1;const B=C.getRenderTarget(),W=C.xr.enabled,V=C.shadowMap.autoUpdate;C.xr.enabled=!1,C.shadowMap.autoUpdate=!1,C.setRenderTarget(A),C.state.buffers.depth.setMask(!0),C.autoClear===!1&&C.clear(),C.render(S,w),C.xr.enabled=W,C.shadowMap.autoUpdate=V,C.setRenderTarget(B);const G=_.viewport;G!==void 0&&C.state.viewport(G),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return A},this.dispose=function(){A.dispose(),n.material.dispose()}}}Cr.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};const Ov="data:image/jpeg;base64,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",Bv="data:image/jpeg;base64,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",zv="data:image/jpeg;base64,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",me=new hd,$t=new Ue(70,1,.045,155),De=new Fv({antialias:!0});document.body.append(De.domElement);const rn=matchMedia("(pointer: coarse)").matches,nh=De.extensions.has("EXT_color_buffer_float")||De.extensions.has("EXT_color_buffer_half_float");De.shadowMap.enabled=!0;De.shadowMap.type=Sc;De.toneMapping=yc;De.toneMappingExposure=1.08;let hn=!1;function ko(){const i=rn&&innerHeight>innerWidth;i!==hn&&(hn=i,Ji());const t=hn?innerHeight:innerWidth,e=hn?innerWidth:innerHeight;rn&&(Object.assign(document.body.style,{position:"fixed",left:"0",top:"0",width:t+"px",height:e+"px",transformOrigin:"0 0",transform:hn?"translateX("+e+"px) rotate(90deg)":"none"}),document.body.classList.toggle("sideways",hn));const n=Math.min(devicePixelRatio,2,Math.sqrt((rn?14e5:4147200)/(innerWidth*innerHeight)));De.setPixelRatio(n),De.setSize(t,e),$t.aspect=t/e,$t.updateProjectionMatrix()}me.fog=null;me.add(new Gd(16773624,13350619,1.54));const We=new Kd(11913983,1.62);We.castShadow=!0;We.shadow.mapSize.setScalar(rn?1024:2048);Object.assign(We.shadow.camera,{left:-18,right:18,top:18,bottom:-18,near:.5,far:63});We.shadow.camera.updateProjectionMatrix();We.shadow.bias=-22e-5;We.shadow.normalBias=.028;We.shadow.autoUpdate=!1;me.add(We,We.target);let fc=1/0;function Ho(i){const t=Math.round(i/6)*6;fc!==t&&(fc=t,We.position.set(8,28,t+13),We.target.position.set(0,0,t),We.shadow.needsUpdate=!0)}Ho(6);function an(i,t,e){const n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"));const r=new Md(n);return r.colorSpace=we,r}const Vv=document.querySelector("#loading"),ih=document.querySelector("#stage"),kv=document.querySelector("#meter"),Hv=document.querySelector("#percent"),Go=!rn&&De.capabilities?.maxTextureSize>=8192&&(navigator.deviceMemory??8)>=8,rh=Go?"8K":"4K",sh=[];let Wo=!1;const As=[Kh,nu,cu,vu,bu,Uu,kh,Dh],Os={};function ah(i,t){const e=As[i-1].sharedWith||i;return As[e-1].parts[t].map(n=>n[0])}for(const i of As)for(const[t,e]of Object.entries(i.parts))if(t!==(Go?"skin":"ultra"))for(const[n,r,s]of e)Os[n]=[r,s];const Xo=Object.keys(Os),dc=Xo.reduce((i,t)=>i+Os[t][0],0);let Ea=0,Ta=0;function bs(i,t){kv.value=i,Hv.textContent=i+"%",ih.textContent=t}const oh=(async()=>{try{return await caches.open("pattayacity-assets-v1")}catch{return null}})(),Gv=oh.then(async i=>{const t=new Map;if(i)try{for(const e of await i.keys()){const n=new URL(e.url);n.pathname.endsWith(".dat")&&t.set(n.searchParams.get("v"),e)}}catch{}return t});async function Wv(i){const[t,e]=Os[i],n="./"+i+"?v="+e,r=await oh;let s=await r?.match(n).catch(()=>null);const a=(await Gv).get(e);!s&&a&&(s=await r.match(a).catch(()=>null));let o=s&&await s.text();if(o?.length===t){if(Ta++,a)try{await r.put(n,new Response(o)),await r.delete(a)}catch{}}else{if(s=await fetch(n,{cache:"no-cache"}),!s.ok)throw Error(i+" "+s.status);if(o=await s.text(),o.length!==t)throw Error("Incomplete "+i);r&&await r.put(n,new Response(o)).catch(()=>{})}return Ea+=t,bs(Math.floor(Ea/dc*90),(Ta===0?"Downloading assets":Ta===Xo.length?"Loaded from cache":"Loading assets")+" · "+rh+" · "+(Ea/1e6).toFixed(1)+" / "+(dc/1e6).toFixed(1)+" MB"),o}const Es=new Map(Xo.map(i=>[i,Wv(i)]));async function os(i,t=3){const e=ah(t,i);return(await Promise.all(e.map(n=>Es.get(n)))).join("")}function Pr(i,t=1,e=1){let n,r;sh.push(new Promise((a,o)=>{n=a,r=o}));const s=new Bo().load(i,n,void 0,r);return s.colorSpace=we,s.wrapS=s.wrapT=xs,s.repeat.set(t,e),s.anisotropy=4,s}const lh=new tn,Xv=new Ki;let mr=new Map;const ls=new re;let ch,ve=new re;function ht(i,t,e,n,r,s,a,o=!1){ls.position.set(i,t,e),ls.scale.set(n,r,s),ls.updateMatrix(),mr.has(o)||mr.set(o,[]),mr.get(o).push([ls.matrix.clone().premultiply(ve.matrix),a])}function ye(i,t,e,n,r,s,a=0){const o=new le(Xv,new pn({map:s,side:ke}));return o.position.set(i,t,e),o.scale.set(n,r,1),o.rotation.x=a,a===0&&t>1&&s!==ch&&(o.layers.enable(1),o.material.color.multiplyScalar(t>3?1.38:.92)),ve.add(o),o}me.add(ve);let wa=671;function Vn(){return wa=1664525*wa+1013904223>>>0,wa/4294967296}const Hn=an(1024,1024,i=>{i.fillStyle="#47404e",i.fillRect(0,0,1024,1024);for(let e=0;e<22;e++)for(let n=-1;n<16;n++){const r=64*n+32*(e%2),s=e*32,a=92+Math.floor(Vn()*14);i.fillStyle="rgb("+a+","+(a-6)+","+(a+9)+")",i.fillRect(r+1,s+1,63,31),i.fillStyle="#ffffff28",i.fillRect(r+1,s+1,62,1),i.fillStyle="#130c232b",i.fillRect(r+1,s+31,63,1)}const t=i.getImageData(0,0,1024,1024);for(let e=0;e<t.data.length;e+=4){const n=(Vn()-.5)*24;for(let r=0;r<3;r++)t.data[e+r]+=n}i.putImageData(t,0,0)});Hn.wrapS=Hn.wrapT=ki;Hn.repeat.set(2,19.2);Hn.anisotropy=8;const hh=ye(0,0,-36,10,96,Hn,-Math.PI/2);hh.material=new vo({map:Hn,bumpMap:Hn,bumpScale:.009,specular:4207432,shininess:14});const uh=ye(0,.001,-36,10,96,Pr(zv,2,16),-Math.PI/2);Object.assign(uh.material,{transparent:!0,opacity:.17,depthWrite:!1});uh.renderOrder=-2;hh.receiveShadow=!0;const qv={name:"PaverReflection",uniforms:{...Cr.ReflectorShader.uniforms,blocks:{value:null}},vertexShader:`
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
  }`},on=new Cr(new Ki(10,96),{textureWidth:rn?320:576,textureHeight:rn?224:384,shader:qv,multisample:0,clipBias:2e-4});on.position.set(0,.003,-36);on.rotation.x=-Math.PI/2;on.material.uniforms.blocks.value=Hn;Object.assign(on.material,{transparent:!0,depthWrite:!1,blending:gs});on.renderOrder=-1;nh||(on.getRenderTarget().texture.type=sn);on.camera.layers.set(1);me.add(on);const jv=on.onBeforeRender,pc=new U(0,-100,0),mc=new ji;let gc=0;on.onBeforeRender=function(...i){$t.position.distanceToSquared(pc)<1e-5&&mc.angleTo($t.quaternion)<.001&&gc===$t.aspect||(jv.apply(this,i),pc.copy($t.position),mc.copy($t.quaternion),gc=$t.aspect)};const Kv=an(256,256,i=>{i.fillStyle="#302d37",i.beginPath(),i.arc(128,128,126,0,Math.PI*2),i.fill(),i.strokeStyle="#827c87",i.lineWidth=3;for(let t of[102,118,124])i.beginPath(),i.arc(128,128,t,0,Math.PI*2),i.stroke();for(let t=-90;t<=90;t+=15)for(let e=-90;e<=90;e+=15)t*t+e*e<8800&&(i.fillStyle="#605a63",i.fillRect(124+t,125+e,9,5))});for(let i=0;i<6;i++){const t=ye(i%2?2.6:-1.6,.006,-i*13,.83,.83,Kv,-Math.PI/2);t.material.alphaTest=.5}const Yv=an(16,512,i=>{const t=i.createLinearGradient(0,0,0,512);t.addColorStop(0,"#0c1022"),t.addColorStop(.48,"#222645"),t.addColorStop(1,"#70618f"),i.fillStyle=t,i.fillRect(0,0,16,512)});me.background=Yv;const qo=an(256,256,i=>{const t=i.createRadialGradient(128,128,0,128,128,128);t.addColorStop(0,"white"),t.addColorStop(.44,"#777"),t.addColorStop(1,"black"),i.fillStyle=t,i.fillRect(0,0,256,256)});ch=qo;function cr(i,t,e,n,r,s,a=!1){const o=ye(i,t,e,n,r,qo,a?-Math.PI/2:0);Object.assign(o.material,{transparent:!0,depthWrite:!1,fog:!1,blending:gs,opacity:a?.052:.026}),o.material.color.set(s)}const Jv=new Io(.5,40);function Ts(i,t,e,n,r,s){const a=new pn({color:0,alphaMap:qo,transparent:!0,opacity:s,depthWrite:!1,blending:si,toneMapped:!1,fog:!1}),o=new le(Jv,a);o.position.set(i,t,e),o.rotation.x=-Math.PI/2,o.scale.set(n,r,1),o.renderOrder=1,ve.add(o)}for(let i=0;i<10;i++)for(const t of[-4.18,4.18])Ts(t,.008,4-i*8,1.15,10,.46);const Zv=new wr(.21,14,10),fh=new pn({color:16730419});fh.color.multiplyScalar(3.6);const Qv=new pn({color:16758585}),$v=new No(.1,.1,.06,12);for(const i of[-18,-39,-58]){const t=[];for(let n=-5;n<=5;n++){const r=5.47+.045*n*n;if(t.push(new U(n,r,i)),n%2!==0)continue;const s=new le(Zv,fh);s.layers.enable(1),s.position.set(n,r-.28,i),s.scale.y=1.26,me.add(s);for(const a of[-.53,-.03]){const o=new le($v,Qv);o.position.set(n,r+a,i),me.add(o)}cr(n,r-.29,i+.01,1.52,1.52,"#ff5019")}const e=new Rr(new Is(t),28,.014,5);me.add(new le(e,new pn({color:1380122})))}const ai=["#ff265e","#00edff","#ffac39","#aa53ff","#13ffba","#ff48ca"],ps=["XS","WOOD BALL","VOLT","PALM","MOON","VELVET","TIDE","NOVA","LUX","808","HALO","KISS","SALT","DUSK","MANGO","WAVE","ONYX","MINT","ECHO","GLOW"];function dh(i,t,e=0){return an(768,256,n=>{const r=n.createLinearGradient(0,0,0,256);if(r.addColorStop(0,"#393046"),r.addColorStop(.6,"#100e20"),r.addColorStop(1,"#211527"),n.fillStyle=r,n.fillRect(0,0,768,256),n.shadowColor=n.strokeStyle=t,n.lineWidth=5,n.shadowBlur=8,e%3===0&&n.strokeRect(10,10,748,236),e%3===1)for(let s=0;s<28;s++)for(const a of[13,243])n.fillStyle="#fff3cd",n.fillRect(16+s*27,a-4,8,8);n.textAlign="center",n.fillStyle=e%3===2?t:"white",n.font=["italic 900 147px sans-serif","bold 146px serif","900 156px sans-serif"][e%3];for(let s=0;s<3;s++)n.fillText(i,384,164,700);n.fillStyle="#fff3ea",n.font="bold 29px sans-serif",n.fillText(["N I G H T   C L U B","L I V E    •    S P O R T S","B A R   &   L O U N G E"][e%3],384,215)})}function tx(i,t){return an(512,512,e=>{e.fillStyle="#101123",e.beginPath(),e.arc(256,256,242,0,Math.PI*2),e.fill(),e.shadowBlur=9,e.shadowColor=t,e.lineWidth=12,e.strokeStyle=t,e.stroke(),e.fillStyle="white",e.textAlign="center",e.font="italic 900 232px serif",e.fillText(i,256,316,440),e.font="bold 46px sans-serif",e.fillText("PATTAYA",256,399)})}const ex=Pr(Bv,3,1),nx=Pr(Ov,2,1),ix=Pr("data:image/jpeg;base64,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"),rx=Pr("data:image/jpeg;base64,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"),Xi=[],sx=an(512,512,i=>{i.fillStyle="#110e24",i.fillRect(0,0,512,512);for(let t=0;t<512;t+=64)for(let e=0;e<512;e+=64){const n=ai[Math.floor(Vn()*ai.length)];i.shadowBlur=7,i.shadowColor=n,i.strokeStyle=n,i.lineWidth=2,i.strokeRect(t+3,e+3,58,58),i.fillStyle=n+"42",i.fillRect(t+4,e+4,56,56)}}),Ar=an(512,512,i=>{i.fillStyle="#231624",i.fillRect(0,0,512,512);for(let t=0;t<22;t++)i.fillStyle=["#543437","#482f35","#392732","#53373a"][t%4],i.fillRect(0,t*24,512,23),i.fillStyle="#1d1725",i.fillRect(Vn()*512,t*24,2,24)});Ar.wrapS=Ar.wrapT=ki;Ar.repeat.set(2,2);const ms=new Yc(16764074,0,8,1.7);me.add(ms);const ph=[],ax=new It(16770008),ox=Array.from({length:4},()=>{const i=new Yc(16777215,0,7,1.7);return me.add(i),i}),Le=new Xd(16764566,0,7,1.13,.68,1.65);Le.castShadow=!rn;Le.shadow.mapSize.setScalar(512);Le.shadow.normalBias=.017;Le.shadow.bias=-45e-5;Le.shadow.camera.near=.18;Le.shadow.autoUpdate=!1;Le.position.set(0,3,0);Le.shadow.needsUpdate=!0;let vc=null;me.add(Le,Le.target);function lx(i,t,e){Ho(i.z);const n=Math.floor((4-i.z)/8);for(let s=0;s<4;s++){const a=ox[s],o=(n+Math.floor(s/2))*2+s%2,l=Xi[o];if(!l){a.intensity=0;continue}const c=1-ge.smoothstep(Math.abs(i.z-l.z),3.6,8);a.position.set(3.92*l.side,1.58,l.z),a.color.set(l.name==="XS"?"#ff1336":l.name==="WOOD BALL"?"#54c6ff":l.color),a.intensity=c*9.5,a.color.lerp(ax,.19)}const r=e>0&&t;if(Le.intensity=r?16*ge.smoothstep(e,0,2):0,r){Le.position.set(t.side*10.58,3.08,t.z+.62);const s=t.club?Math.sin(gr*.93+t.z)*1.48:0;Le.target.position.set(t.side*9.12,.3,t.z+s),!rn&&(t!==vc||t.club)&&(Le.shadow.needsUpdate=!0),Le.color.set(t.club?15059199:16764309)}vc=r?t:null,on.visible=e<2.5}function cx(i,t,e,n,r,s){const a=t%3===0||t===2,o=!a&&t%2===0,l=a?.44:.19,c=[],u={front:ve,instances:new Fn,side:r,z:s,name:ps[t],club:a,pool:o,color:e,obstacles:c};Xi.push(u),me.add(u.instances);function h(g,v,m,p){c.push([g-m/2-.24,g+m/2+.24,v-p/2-.24,v+p/2+.24])}function f(g,v,m,p,R,E,y){ht(g,l+v,-m,p,R,E,y),h(g,m,p,E),Ts(g,l+.01,-m,p*1.58,E*1.5,.68)}ht(0,l/2,a?-5:-6.5,8,l,a?8.14:5.1,3219762),ht(0,3.32,-6.5,8,.3,5,3682379),ht(0,1.66,-9.02,8,3.32,.2,4798803);const d=ye(0,l+.004,-5,7.78,7.88,Ar,-Math.PI/2);d.material=new vo({map:Ar,specular:4994885,shininess:24}),d.receiveShadow=!0;for(const g of[-1,1]){ht(g*3.94,1.65,-4.5,.12,3.3,9,5325920);for(const m of[l+.09,3.03])ht(g*3.84,m,-4.48,.044,.036,8.8,e,!0);for(let m=0;m<6;m++)ht(g*3.83,1.79,-2-m*1.24,.085,2.45,.09,7229527);h(g*2.63,0,2.7,.4),a&&h(g*2.65,1.15,2.78,.4);const v=a?4.35:3.33;f(g*3.22,.27,v,1.08,.54,2.76,a?9978464:8474684),ht(g*3.68,l+.83,-v,.21,.78,2.76,6633291);for(let m=-1;m<=1;m++)ht(g*3.21,l+.55,-v+m*.9,.9,.11,.86,10308947);ht(g*2.05,l+.39,-v,.095,.78,.095,13476976),f(g*2.05,.8,v,.79,.075,1.26,12419928),ht(g*2.05,l+.945,-v,.13,.21,.13,16764803,!0),ht(g*2.05,2.84,-v,.026,.62,.026,5391443),ht(g*2.05,2.52,-v,.46,.09,.46,16766358,!0)}if(a){const g=ye(0,l+.014,-4.22,3.04,4.04,sx,-Math.PI/2);ph.push({tile:g,venue:u});for(let v=0;v<6;v++)ht(0,3.11,-2.32-v*.88,3.35-v*.19,.036,.046,v%2?e:16766461,!0);f(0,.61,7.32,4.2,1.22,1.14,4272972),ht(0,l+1.25,-7.32,4.32,.07,1.24,6374507);for(let v=-8;v<=8;v++){const m=.18+Vn()*.72;ht(v*.22,l+.13+m/2,-6.73,.13,m,.035,v%2?e:16749275,!0)}for(const v of[-1,1]){f(v*2.92,1,7.38,1.08,2,1.14,1052183);for(const m of[.56,1.44])ye(v*2.92,l+m,-6.798,.79,.79,ux).material.alphaTest=.4;ht(v*.74,l+1.32,-7.25,1.03,.1,.62,1512486);for(let m=0;m<6;m++)ht(v*(.4+.12*m),l+1.39,-7.14,.05,.03,.16,ai[m],!0)}ye(0,2.35,-8.88,4.63,1.43,n)}else{ye(0,1.72,-8.9,7.73,2.87,rx),f(0,.58,7.12,7.4,1.16,.78,5714246),ht(0,1.38,-7.12,7.57,.1,.98,11835267),ht(0,1.27,-6.71,7.42,.042,.04,e,!0);for(let g=-3;g<=3;g++)g===0||o&&Math.abs(g)===1||(h(g,5.96,.56,.57),Ts(g,l+.012,-5.96,.94,.82,.72),ht(g,.59,-5.96,.075,.8,.075,9998749),ht(g,.225,-5.96,.43,.07,.43,2367024),ht(g,1,-5.96,.52,.14,.48,12002370),ht(g,1.22,-5.74,.5,.37,.07,6821936));if(o){f(0,.44,4.75,1.34,.88,2.36,3284002),ht(0,l+.9,-4.75,1.19,.036,2.18,1475185);for(const g of[-1,1])ht(g*.625,l+.927,-4.75,.09,.09,2.35,9593936);for(let g=0;g<6;g++){const v=new le(hx,new vo({color:ai[g]}));v.position.set(Vn()-.5,l+.96,-4-Vn()*1.5),ve.add(v)}}}}const hx=new wr(.042,10,7),ux=an(128,128,i=>{for(const[t,e]of[[63,"#857886"],[58,"#0d0c10"],[49,"#292838"],[26,"#151421"],[18,"#403549"]])i.fillStyle=e,i.beginPath(),i.arc(64,64,t,0,Math.PI*2),i.fill()});for(let i=0;i<20;i++){const t=i%2?1:-1,e=4-8*Math.floor(i/2);ve=new re,ve.position.set(t*5,0,e),ve.rotation.y=-t*Math.PI/2,ve.updateMatrix(),me.add(ve);const n=i<2?i+2:i===2?0:i===3?1:i,r=n===0?"#ffb933":n===2?"#ff162b":ai[n%6],s=8+i*7%5;ht(0,s/2+1,-10.6,8,s,3.2,3482424),ht(0,0,-2,8,.38,4.8,5523803),ht(0,.09,.54,8,.18,.3,7365752),ht(0,.191,.406,8,.035,.04,r,!0);const a=n===1?2.05:.24+n%4*.28;ht(0,3.3,(a-4)/2,8,.26,4+a,4800599),ht(0,3.3,a+.01,8,.08,.06,r,!0),ht(0,(s+3.43)/2,-2,7.98,s-3.43,4,[6509427,6640742,4670812][i%3]);for(let h=-3;h<4;h+=2)ht(h,7.32,.02,1.53,1.66,.09,2169137),ht(h,7.32,.08,1.34,1.49,.04,(i+h)%4?2371654:16758884,!0),ht(h,7.32,.12,.055,1.5,.06,1512225),ht(h,6.45,.18,1.75,.1,.48,8680836);for(const h of[-3.84,3.84])ht(h,1.7,.01,.24,3.3,.32,5325659);if(ht(0,s,.1,8,.24,.44,9734032),ht(0,6.34,.12,8,.14,.42,2367541),i%3!==0){ht(0,6.43,.51,7.62,.16,1.04,8550787),ht(0,7.33,1,7.65,.058,.06,11645102);for(let h=0;h<33;h++)ht(-3.78+h*.236,6.9,1,.033,.86,.038,5261656)}if(s>9)for(let h=-3;h<=3;h+=2){ht(h,9,.07,1.45,1.16,.16,2367280);for(let f=0;f<6;f++)ht(h,8.54+f*.176,.17,1.44,.047,.1,7431026)}const o=dh(ps[n],r,n);cx(i,n,r,o,t,e);const l=tx(n===1?"WB":ps[n],n===0?"#00fdff":r);if(n===0){ye(0,4.88,.07,7.96,2.93,nx);for(let h=0;h<15;h++){const f=3.52+h*.19;for(let d=-3;d<=3;d++){const g=.15+.15*Vn();ht(1.12*d,f,g,1.1,.06,g,9920546),ht(1.12*d,f+.027,g*1.5+.01,1.1,.024,.025,h%3?16768869:16775646,!0)}}for(const h of[-2,2])ye(h,4.95,.51,2.54,2.54,l).material.alphaTest=.3}else if(n===2){ht(0,4.9,.14,7.98,2.94,.24,3421514);for(let h=0;h<5;h++)for(const f of[-1,1]){const d=new le(lh,new pn({color:h%2?16736586:16716083}));d.layers.enable(1),d.material.color.multiplyScalar(3.1),d.position.set(-2.8+h*.54,4.89+f*.48,.36),d.rotation.z=-f*.8,d.scale.set(1.38,.15,.16),ve.add(d)}ye(1.65,4.87,.29,4.35,1.93,o)}else{const h=n%3*.24;if(ye(0,4.63+h,.15,n%2?7.8:5.8,n%2?2.28:1.83,o),n%2===0)for(let f=0;f<9;f++)ht(-3.87+f*.96,4.93,.064,.08,2.85,.12,r,!0)}if(n%3===1){const h=ye(0,3.155,a-1.93,7.9,3.8,ex,Math.PI/2);h.material.color.multiplyScalar(1.55),h.layers.enable(1);for(let f=-3;f<4;f+=2)for(let d=0;d<2;d++){const g=a-.95-d*1.88;for(let v=0;v<8;v++)for(const m of[-1,1])ht(f-.7+v*.2,3.13,g+m*.8,.201,.028,.035,ai[(v+d+3)%6],!0),ht(f+m*.8,3.13,g-.7+v*.2,.035,.028,.2,ai[(v+f+5)%6],!0)}}const c=t*(2.7-.4*(n%4)),u=ye(c,4.55+n%3*.43,1.39,n%2?1.96:2.48,n%2?1.96:1.16,n%2?l:o);if(u.material.alphaTest=.35,u.rotation.y=t*Math.PI/2,ht(c,5.64+n%3*.43,1.29,.08,.09,2.58,1052184),ht(c,5.22+n%3*.43,1.39,.07,.85,.07,1052696),cr(0,.014,1.48,11,8,n===0?"#ff1625":r,!0),n%3===0||n===2){for(let f=0;f<3;f++)ht(0,.22+f*.09,-.15-f*.32,7.64,.08,.35,5326422),ht(0,.244+f*.09,.032-f*.32,7.61,.028,.018,f===1?16768648:16716860,!0);const h=an(768,432,f=>{const d=f.createLinearGradient(0,0,768,432);d.addColorStop(0,"#514266"),d.addColorStop(.55,"#241e38"),d.addColorStop(1,"#513043"),f.fillStyle=d,f.fillRect(0,0,768,432),f.strokeStyle=r;for(let g=0;g<11;g++)f.lineWidth=3+g*.34,f.globalAlpha=.18+g*.065,f.beginPath(),f.moveTo(0,12+g*8),f.lineTo(768,12+g*4),f.stroke(),f.beginPath(),f.moveTo(0,420-g*4),f.lineTo(768,420-g*8),f.stroke();f.globalAlpha=1,f.fillStyle="#ede8ff",f.textAlign="center",f.font="italic 900 142px sans-serif",f.fillText(ps[n],384,245,658),f.fillStyle=r,f.font="bold 28px sans-serif",f.fillText("P A T T A Y A    /    N I G H T S",384,316)});h.anisotropy=4;for(const f of[-1,1]){ht(f*2.64,1.75,-1.16,2.41,2.96,.24,6639979);for(const d of[-.68,.68])ht(f*2.64+d,3.15,-.51,.24,.032,.18,16770236,!0),cr(f*2.64+d,2.99,-1.01,1.57,1.46,"#ffbc83");for(let d=-5;d<=5;d++)ht(f*2.64+d*.2,.84,-1.019,.048,.72,.04,11239522);ye(f*2.64,1.94,-1.02,2.38,1.35,h);for(let d=0;d<4;d++)ht(f*(1.5+d*.74),.91,.1,.045,1.13,.045,12360550);ht(f*2.62,1.36,.1,2.34,.05,.05,16764531,!0),ht(f*1.31,1.75,-1,.068,2.63,.08,r,!0)}cr(0,.024,.88,8,2.7,"#ff0022",!0),xc(Xi[i].instances);continue}for(let h of[-2.55,2.55])ht(h,2.48,-7.9,1.68,.99,.14,1052440),ye(h,2.48,-7.81,1.56,.87,ix);for(let h of[-2,2])ht(h,2.95,-.26,.025,.54,.025,2299938),ht(h,2.67,-.26,.34,.12,.34,16771771,!0),cr(h,2.66,-.21,1.54,1.34,"#ffaf55");if(n%3!==0){for(let h=-3.6;h<=3.61;h+=.9)Math.abs(h)>1.2&&ht(h,.82,.18,.046,1.26,.046,1841704);for(let h of[.6,1.4])for(const f of[-1,1])ht(f*2.48,h,.18,2.3,.053,.06,11183278)}for(let h=0;h<2;h++){ht(0,1.42+h*.48,-8.76,7.5,.048,.44,16759671,!0);for(let f=0;f<22;f++){const d=-3.34+f*.31,g=1.6+h*.48;ht(d,g,-8.74,.136,.3,.13,[10183219,3957840,6436658,13877147][(i+f+h)%4]),ht(d,g+.18,-8.74,.065,.13,.065,13743223)}}xc(Xi[i].instances)}function xc(i){for(const[t,e]of mr){const n=new gd(lh,t?new pn:new Od({emissive:1117720}),e.length);e.forEach(([r,s],a)=>{n.setMatrixAt(a,r),n.setColorAt(a,new It(s))}),t?(n.material.color.multiplyScalar(1.92),n.layers.enable(1)):(n.castShadow=!0,n.receiveShadow=!0),i.add(n)}mr.clear()}for(let i=0;i<12;i++){const t=5-i*7,e=new Is([new U(-5,8,t),new U(0,6.4,t+.6),new U(5,8,t+1)]);me.add(new le(new Rr(e,24,.027,5),new pn({color:1248800})))}for(const i of[10,-74])ve=new re,me.add(ve),ve.position.z=i,ve.rotation.y=i>0?Math.PI:0,ye(0,4,0,15,9,dh("PATTAYA","#f369aa"));const mh=document.querySelector("#pad"),jo=document.querySelector("i"),oi=new pt,On=new Set;let br=-1,Er=-1,_o=0,Mo=0;$t.rotation.order="YXZ";function Ji(){On.clear(),Er=br=-1,oi.set(0,0),jo.style.transform=""}function fx(){Ji(),$t.position.set(.25,1.61,6.78),$t.rotation.set(-.02,.064,0,"YXZ")}fx();const li=De.domElement,dx=document.querySelector("footer");let ws=!li.requestPointerLock;function Ko(){const i=document.pointerLockElement===li?"Mouse to look　 /　 Esc to release":ws?"Drag to look":"Click to enable mouse look";dx.textContent="WASD to walk　 /　 "+i+"　 /　 Shift to run"}function gh(i,t,e){$t.rotation.y-=i*e,$t.rotation.x=ge.clamp($t.rotation.x-t*e,-1.3,1.3)}function So(){ws=!0,Ko()}document.addEventListener("pointerlockchange",()=>{Ji(),Ko()});document.addEventListener("pointerlockerror",So);document.addEventListener("mousemove",i=>{document.pointerLockElement===li&&gh(i.movementX,i.movementY,.0023)});Ko();ko();window.onresize=ko;if(rn){let i=function(){document.fullscreenElement||document.webkitFullscreenElement?e():t?.unlock?.(),n()};const t=window.screen?.orientation;async function e(){try{await t?.lock?.("landscape")}catch{}}const n=()=>requestAnimationFrame(ko);document.addEventListener("fullscreenchange",i),document.addEventListener("webkitfullscreenchange",i),t?.addEventListener?.("change",n),window.visualViewport?.addEventListener("resize",n),e()}window.onblur=()=>{Ji(),document.pointerLockElement===li&&document.exitPointerLock()};window.onkeydown=i=>Wo&&On.add(i.code);window.onkeyup=i=>On.delete(i.code);window.onpointerdown=i=>{if(Wo&&!i.target.closest("button")){if(i.pointerType==="mouse"&&i.target===li&&!ws){if(i.button!==0||document.pointerLockElement===li)return;try{Promise.resolve(li.requestPointerLock()).catch(So)}catch{So()}if(!ws)return}mh.contains(i.target)?Er=i.pointerId:(br=i.pointerId,_o=i.clientX,Mo=i.clientY),i.target.setPointerCapture(i.pointerId)}};window.onpointermove=i=>{if(i.pointerId===br){const t=i.clientX-_o,e=i.clientY-Mo;gh(hn?e:t,hn?-t:e,.005),_o=i.clientX,Mo=i.clientY}if(i.pointerId===Er){const t=mh.getBoundingClientRect(),e=i.clientX-t.x-54,n=i.clientY-t.y-54;oi.set(hn?n:e,hn?-e:n).divideScalar(42).clampLength(0,1),jo.style.transform="translate("+oi.x*42+"px,"+oi.y*42+"px)"}};window.onpointercancel=window.onpointerup=i=>{i.pointerId===br&&(br=-1),i.pointerId===Er&&(Er=-1,oi.set(0,0),jo.style.transform="")};const Rs=document.createElement("div");Rs.style.cssText="position:fixed;left:5%;top:calc(6% + 51px);font:600 12px system-ui;color:white;text-shadow:0 1px 4px black;pointer-events:none";document.body.append(Rs);function vh(i,t){if(Math.abs(i)<4.3)return null;const e=Math.floor((8-t)/8);return Xi[e*2+(i>0?1:0)]}async function _c(i){const[t,e]=(await Es.get(ah(1,"base")[i])).trim().split("."),n=Uint8Array.from(atob(t),w=>w.charCodeAt(0)),r=new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip")),s=new Uint8Array(await new Response(r).arrayBuffer()),a=new DataView(s.buffer),o=a.getUint32(0,!0),l=a.getUint32(4,!0);if(8+13*o+l*2!==s.length||o>65535)throw Error("Invalid NPC data");const c=new Ie,u=new Float32Array(o*3),h=new Float32Array(o*3),f=new Float32Array(o*2),d=new Float32Array(o*3),g=new Float32Array(o*3),v=(w,A)=>s[8+w*o+A]+256*s[8+(w+1)*o+A],m=(w,A)=>w>=2**(A-1)?w-2**A:w;for(let w=0;w<o;w++){const A=w*3;for(let D=0;D<3;D++)u[A+D]=m(v(2*D,w),16)/12e3,h[A+D]=m(s[8+(10+D)*o+w],8)/127;f[w*2]=v(6,w)/65535,f[w*2+1]=v(8,w)/65535;const b=u[A],C=u[A+1],S=u[A+2],_=ge.smoothstep(C,1.43,1.53),P=ge.smoothstep(C,1.02,1.4);d[A+1]=.005*P,d[A+2]=.006*P*(1-_),g[A]=_*(.12*S-.0072*b),g[A+2]=_*(-.12*b-.0072*S)}const p=new Uint16Array(l);let R=0;for(let w=0;w<l;w++){if(R=R+a.getUint16(8+o*13+w*2,!0)&65535,R>=o)throw Error("NPC triangle outside vertex range");p[w]=R}c.setIndex(new oe(p,1)),c.setAttribute("position",new oe(u,3)),c.setAttribute("normal",new oe(h,3)),c.setAttribute("uv",new oe(f,2)),c.morphTargetsRelative=!0,c.morphAttributes.position=[new oe(d,3),new oe(g,3)];const E=await new Bo().loadAsync("data:image/webp;base64,"+e);E.colorSpace=we;const y=new le(c,new ri({map:E,side:i?ke:bn,alphaTest:i?.42:0,roughness:.78,emissiveMap:E,emissive:7630968}));return y.receiveShadow=!0,y}function px(i,t){const e=i.geometry.clone(),{position:n,uv:r,normal:s}=e.attributes,a=ge.smoothstep;for(let o=0;o<n.count;o++){const l=n.getX(o),c=n.getY(o),u=n.getZ(o),h=a(c,1.485,1.545),f=Math.exp(-(((c-1.59)/.04)**2));n.setXYZ(o,l*(1+h*(.035+.09*f)),c-.012*h,u*(1-.052*h))}if(!t){let o=function(m,p,R){const E=f.length/3,y=24;p.forEach(([w,A,b,C,S],_)=>{for(let P=0;P<=y;P++){const D=P/y*Math.PI*2,B=Math.sin(D),W=Math.cos(D);if(f.push(m*A+C*B,w,b+S*W),g.push(B,0,W),d.push(R?.3+.04*B:.776+.02*B,R?.31+(w-l)*.8:.14+(w-.06)*.093),P<y&&_>0){const V=E+_*(y+1)+P;c.push(V-y-1,V-y,V,V-y,V+1,V)}}})};const l=.689,c=[],u=new Set,h=e.index.array;for(let m=0;m<h.length;m+=3){const p=[h[m],h[m+1],h[m+2]];if(p.every(R=>R<4500)){if(p.every(R=>n.getY(R)<.689))continue;for(const R of p)n.getY(R)<.689&&u.add(R)}c.push(...p)}for(const m of u)n.setY(m,.689);const f=Array.from(n.array),d=Array.from(r.array),g=Array.from(s.array),v=[[.064,.092,-.022,.029,.033],[.105,.092,-.025,.03,.035],[.15,.092,-.024,.029,.033],[.215,.094,-.026,.035,.039],[.285,.095,-.029,.043,.047],[.345,.096,-.027,.048,.053],[.395,.096,-.019,.046,.049],[.45,.095,-.008,.041,.044],[.485,.094,.001,.043,.047],[.52,.092,.008,.046,.049],[.56,.092,.009,.048,.051],[.61,.091,.009,.054,.057],[.664,.09,.01,.059,.061],[.714,.089,.01,.062,.065]];for(const m of[-1,1])o(m,v,!1),o(m,[[.69,.09,.011,.057,.059],[.681,.09,.011,.073,.077],[.685,.09,.011,.074,.078],[.709,.09,.011,.074,.078],[.712,.09,.011,.066,.068]],!0);e.setIndex(c);for(const[m,p,R]of[["position",f,3],["uv",d,2],["normal",g,3]])e.setAttribute(m,new ue(p,R));e.morphAttributes.position=e.morphAttributes.position.map(m=>{const p=new Float32Array(f.length);return p.set(m.array),new oe(p,3)})}return new le(e,i.material)}function mx(i,t){const e=new ri({color:15316848,metalness:.35,roughness:.38}),n=new ri({color:1475718,roughness:.63}),r=new ri({color:3153434,roughness:.63}),s=new ri({color:1384748});function a(u,h,f,d,g,v){const m=new le(h,f);return m.position.set(d,g,v),u.add(m),m}a(i,new wr(.067,24,16),r,0,1.758,-.023).scale.set(1.06,.84,.96),a(i,new pr(.048,.008,8,32),n,0,1.719,-.016).rotation.x=Math.PI/2;for(let u=0;u<6;u++){const h=a(i,new pr(.059,.009,7,28),r,0,1.758,-.023);h.rotation.y=u*.53,h.scale.y=.84}for(const u of[-1,1])a(i,new pr(.031,.0028,8,32),s,u*.037,1.619,.153).scale.y=.87,a(i,new tn(.004,.004,.137),e,u*.071,1.622,.089).rotation.y=-u*.15;a(i,new tn(.015,.003,.003),e,0,1.626,.155);const l=new Is([[-.112,1.02,.147],[0,1.19,.181],[.102,1.419,.068],[.108,1.449,0],[.095,1.399,-.077],[-.118,1.025,-.092],[-.147,.99,.062],[-.112,1.02,.147]].map(u=>new U(...u)));a(t,new Rr(l,48,.013,8),s,0,0,0);const c=a(t,new tn(.179,.143,.07),n,-.088,1.018,.146);a(c,new tn(.18,.066,.012),n,0,.033,.041),a(c,new tn(.033,.023,.012),e,0,.002,.052),c.rotation.z=.14}const un=[];function gx(){const e=new Uint16Array(131072);for(let r=0;r<128;r++)for(let s=0;s<256;s++){const a=2*Math.PI*(s/256-.5),o=Math.PI*(r/128-.5),l=(d,g,v,m)=>Math.exp(-(((a-d)/v)**2+((o-g)/m)**2)),c=l(-2.7,.19,.13,.53)*6,u=l(.25,.27,.14,.46)*5,h=l(1.98,.52,.32,.15)*7+l(-.9,.65,.4,.1)*4,f=[h+c+.14*u,h*.89+c*.14+u*.73,h*.8+.4*c+u,1];for(let d=0;d<4;d++)e[(r*256+s)*4+d]=td.toHalfFloat(f[d])}const n=new Ds(e,256,128,He,hi);return n.mapping=vs,n.needsUpdate=!0,n}const Ra=nh?gx():null;async function Ni(i,t=3){const[e,n,r]=(await os(i,t)).split("."),s=Uint8Array.from(atob(e),R=>R.charCodeAt(0)),a=new Blob([s]).stream().pipeThrough(new DecompressionStream("gzip")),o=await new Response(a).arrayBuffer(),[l,c]=new Uint32Array(o,0,2);if(l>65535||8+l*21+c*2!==o.byteLength)throw Error("Invalid FBX part "+i);const u=new Uint8Array(o,8),h=new Ie;let f=0;function d(R,E,y,w=1,A=!1){const b=new y(l*E);for(let C=0;C<E;C++){const S=f*l;for(let _=0;_<l;_++){let P=u[S+_];y===Float32Array&&(P+=256*u[S+l+_],R==="position"&&P>=32768&&(P-=65536)),b[_*E+C]=P/w}f+=y===Float32Array?2:1}h.setAttribute(R,new oe(b,E,A))}d("position",3,Float32Array,16e3),d("uv",2,Float32Array,65535),d("normal",3,Int8Array,1,!0),d("skinIndex",4,Uint8Array),d("skinWeight",4,Uint8Array,1,!0),h.setIndex(new oe(new Uint16Array(o.slice(8+l*21)),1));const g=async R=>{const E=await new Bo().loadAsync("data:image/webp;base64,"+R);return E.anisotropy=rn?2:4,E},v=await g(i==="body"?await os(Go?"ultra":"skin"):n);v.colorSpace=we;const m=i==="body"?new Fd({map:v,normalMap:await g(await os("normal")),normalScale:new pt(.85,.85),roughnessMap:await g(await os("rough")),roughness:.52,ior:1.46,specularIntensity:1,clearcoat:.13,clearcoatRoughness:.28,envMap:Ra,envMapIntensity:.86,side:ke}):new ri({map:v,roughness:i==="eyes"?.24:.76,side:ke});r&&(m.normalMap=await g(r),m.normalScale.setScalar(.55)),(i==="eyes"||i==="hair")&&(m.envMap=Ra,m.envMapIntensity=i==="eyes"?1.1:.35,m.roughness=i==="eyes"?.16:.42),i==="hair"&&(m.alphaTest=.37,m.alphaToCoverage=!0),t!==3&&(m.envMap=Ra,m.envMapIntensity=.43,m.roughness=.52,i==="kai"||i==="lin"?xx(m,t===6):i==="brown"||i==="hazel"?m.roughness=.16:(m.alphaTest=.32,m.color.set(t===5?4731178:6564150)));const p=new Tr(h,m);return p.name=i,p.receiveShadow=!0,p.frustumCulled=!1,p}function vx(i){return i.filter(t=>["body","eyes","hair"].includes(t.name)).map(t=>{const e=t.name==="body",n=e?t.geometry.clone():t.geometry,r=t.material.clone();if(t.name==="hair"&&r.color.set(4597046),e){const a=n.attributes.position,o=new Float32Array(a.count),l=ge.smoothstep;for(let c=0;c<a.count;c++){const u=Math.abs(a.getX(c)),h=a.getY(c),f=a.getZ(c),d=l(f,-.05,.09),g=1.334+d*(.076+.03*l(u,0,.078))-.075*l(u,.115,.18),v=Math.min(h-1.229,g-h,.184-u),m=Math.min(h-1.292,1.517-h,.013-Math.abs(u-.092-.019*l(h,1.32,1.5))),p=1.043+.033*l(u,.04,.175),R=.802+(.136+.044*d)*l(u,.032,.192),E=Math.min(p-h,h-R,.218-u);if(o[c]=Math.max(v,m,E),v>0&&f>.17){const y=l(v,0,.028);a.setZ(c,f+y*(.003-.84*Math.max(0,f-.246)))}h>1.505&&h<1.623&&a.setX(c,a.getX(c)*(1-.084*Math.sin((h-1.505)*Math.PI/.118)))}n.setAttribute("fabricDistance",new oe(o,1)),r.color.set(16769743),r.customProgramCacheKey=()=>"mali-swimwear-v1",r.onBeforeCompile=c=>{c.vertexShader=`attribute float fabricDistance; varying float vFit; varying vec2 vWeave;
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
     `)}}const s=new Tr(n,r);return s.name=t.name,s.receiveShadow=!0,s.frustumCulled=!1,s})}const Ca=[{id:5,parts:["kai","brown","parted"],hip:[.97,-.003],knee:[-.471,-.027],foot:[-.436,-.026],shoulder:[.184,1.425,-.055],elbow:[.282,-.013],neck:[1.6,-.017]},{id:6,parts:["lin","hazel","longhair"],hip:[1.007,-.036],knee:[-.444,-.012],foot:[-.507,-.024],shoulder:[.131,1.4,-.082],elbow:[.244,-.017],neck:[1.534,-.064]}];function xx(i,t){i.customProgramCacheKey=()=>t?"lin-coral":"kai-navy",i.onBeforeCompile=e=>{e.vertexShader=`varying vec3 vGarment;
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
  `)}}function xh(i){const t=i.getAttribute("normal");i.deleteAttribute("normal"),i.computeVertexNormals();const e=i.getAttribute("normal"),n=new U;for(let r=0;r<e.count;r++)n.fromBufferAttribute(e,r),n.lengthSq()<.5&&(n.fromBufferAttribute(t,r),n.lengthSq()<.5&&n.set(0,1,0),n.normalize(),e.setXYZ(r,n.x,n.y,n.z))}function _h(i){const e=new Uint8Array(262144);for(let r=0;r<256;r++)for(let s=0;s<256;s++){const a=(r*256+s)*4,o=(s*157+r*97+s*r*17)%113/113,l=i?(s+r)%8<4:(s>>2^r>>2)&1,c=i?s%64<3||r%64<3:(s+r)%128<3,u=Math.floor(180+l*38+o*30-(c?43:0));e[a]=e[a+1]=e[a+2]=u,e[a+3]=255}const n=new Ds(e,256,256);return n.wrapS=n.wrapT=ki,n.generateMipmaps=!0,n.minFilter=Nn,n.magFilter=en,n.needsUpdate=!0,n}function _x(i){return i.map(t=>{const e=t.geometry.clone(),n=t.material.clone(),r=e.attributes.position,s=ge.smoothstep;for(let o=0;o<r.count;o++){let l=r.getX(o),c=r.getY(o),u=r.getZ(o);const h=s(c,1.535,1.58)*(1-s(c,1.595,1.67));if(l*=1+.135*h,u+=.008*h*s(u,.01,.06),t.name==="parted"){const f=s(c,1.71,1.8);c+=f*(.03+.012*Math.cos(72*l)),l+=.026*f,u+=.021*f}if(t.name==="kai"){const f=s(c,.89,1.04)*(1-s(c,1.43,1.52))*(1-s(Math.abs(l),.17,.24));l*=1+.115*f,u*=1+.15*f;const d=s(c,.095,.2)*(1-s(c,.73,.92));if(l+=(l-Math.sign(l)*.082)*d*.17,u*=1+.15*d,c<.15){const g=1-s(c,.085,.15);l+=(l-Math.sign(l)*.082)*g*.17,u*=1+g*.095,c+=.012*g*s(c,.014,.045)}}r.setXYZ(o,l,c,u)}if(xh(e),t.name==="parted"&&n.color.set(16768957),t.name==="kai"){n.color.set(16777215);const o=_h(!1);n.envMapIntensity=.64,n.customProgramCacheKey=()=>"arin-woven-2",n.onBeforeCompile=l=>{l.uniforms.uTextile={value:o},l.vertexShader=`varying vec3 vCut;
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
    `)}}const a=new Tr(e,n);return a.name="arin-"+t.name,a.receiveShadow=!0,a.frustumCulled=!1,a})}function Mx(i){return i.map(t=>{const e=t.geometry.clone(),n=t.material.clone(),r=e.attributes.position,s=ge.smoothstep;for(let o=0;o<r.count;o++){let l=r.getX(o),c=r.getY(o),u=r.getZ(o);const h=s(c,1.46,1.52)*(1-s(c,1.53,1.59));if(l*=1+.09*h,u+=h*.006*s(u,-.04,.01),t.name==="longhair"){const f=s(c,1.64,1.735);l-=.022*f,c+=.018*f;const d=1-s(u,-.115,-.06);c+=d*.055*(1-s(c,1.49,1.64)),u-=.018*d}if(t.name==="lin"){const f=s(c,.96,1.09)*(1-s(c,1.4,1.49))*(1-s(Math.abs(l),.13,.21));l*=1+.105*f,u+=.12*f*(u+.065);const d=s(c,.085,.19)*(1-s(c,.68,.92));l+=(l-Math.sign(l)*.082)*.24*d,u+=(u+.05)*.25*d;const g=1-s(c,.06,.13);l+=(l-Math.sign(l)*.082)*.135*g,u+=.012*g*s(u,-.025,.05)}r.setXYZ(o,l,c,u)}if(xh(e),t.name==="longhair"&&n.color.set(16762018),t.name==="lin"){n.color.set(16777215);const o=_h(!0);n.envMapIntensity=.64,n.customProgramCacheKey=()=>"nara-teal-twill-v2",n.onBeforeCompile=l=>{l.uniforms.uTextile={value:o},l.vertexShader=`varying vec3 vTailor;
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
    `)}}const a=new Tr(e,n);return a.name="nara-"+t.name,a.receiveShadow=!0,a.frustumCulled=!1,a})}function $n(i,t,e=!1,n=!1,r=null){const s=new Fn,a=As[(r?.id??(n?4:e?3:t?2:1))-1];s.name=a.title,s.visible=!1,me.add(s);const o=[],l=new Fn;s.add(l);const c=new go,u=[];function h(A,b,C,S){const _=new go;return _.position.set(b,C,S),A.add(_),_}const f=[c];for(const A of[-1,1]){const b=h(c,A*.09,.94,0),C=h(b,0,-.42,0),S=h(C,0,-.42,0),_=h(c,A*.156,1.406,0),P=h(_,A*.064,-.25,-.025);u.push({hip:b,knee:C,ankle:S,arm:_,elbow:P}),f.push(b,C,S,_,P)}let d;if(e){for(const[A,b]of[-1,1].entries()){const{hip:C,knee:S,ankle:_,arm:P,elbow:D}=u[A];if(r){C.position.set(b*.082,...r.hip),S.position.set(0,...r.knee),_.position.set(0,...r.foot),P.position.set(b*r.shoulder[0],r.shoulder[1],r.shoulder[2]),D.position.set(b*r.elbow[0],0,r.elbow[1]);continue}C.position.set(b*.055,.961,-.003),S.position.set(b*.061,-.46,.015),_.position.set(b*.011,-.395,-.019),P.position.set(b*.162,1.404,.02),D.position.set(b*.143,-.21,-.008)}d=h(c,0,...r?r.neck:[1.5,.008]),f.push(d)}function g(A){const b=A.geometry,C=b.attributes.position,S=new Uint16Array(C.count*4),_=new Float32Array(C.count*4),P=ge.smoothstep;for(let B=0;B<C.count;B++){const W=C.getX(B),V=C.getY(B),G=4*B,K=W<0?1:6,k=P(Math.abs(W),.149,.172)*P(V,t?.72:.65,t?.748:.72)*(1-P(V,1.32,1.47)),nt=(1-k)*(1-P(V,.83,1.03))*P(Math.abs(W),0,.05),st=1-P(V,.45,.58),ft=1-P(V,.065,.15),Ct=1-P(V,1.1,1.21);S[G+1]=K,S[G+2]=K+1,S[G+3]=K+2,_[G]=1-nt,_[G+1]=nt*(1-st),_[G+2]=nt*(st-ft),_[G+3]=nt*ft,k>0&&(S[G+2]=K+3,S[G+3]=K+4,_[G]=1-k-nt,_[G+2]=k*(1-Ct),_[G+3]=k*Ct)}b.setAttribute("skinIndex",new oe(S,4)),b.setAttribute("skinWeight",new oe(_,4));const D=new Tr(b,A.material);return D.add(c),D.bind(new ys(f)),D.receiveShadow=!0,D.frustumCulled=!1,D}const v={phase:0,speed:0,pause:a.pause,goal:new U(a.goal[0],0,a.goal[1]),pace:1.04,blocked:0};function m(){const A=s.position,b=v.goal;do b.set((Math.random()-.5)*7.3,0,ge.clamp(A.z+(Math.random()-.5)*42,-70.6,6.5));while(Math.hypot(b.x-A.x,b.z-A.z)<4);v.pace=(t?.77:.86)+Math.random()*.4}function p(A,b){const C=t?.99:1.08;v.phase=(v.phase+A/C)%1;const S=ge.smoothstep(b,0,.79),_=Math.sin(v.phase*Math.PI*2),P=S*(.012+.037*(1-_*_));c.position.set(.021*_*S,-P,0);for(let D=0;D<2;D++){const{hip:B,knee:W,ankle:V,arm:G,elbow:K}=u[D],k=(v.phase+D*.5)%1,nt=Math.max(0,k*2-1),st=S*C*.25*(k<.5?1-4*k:-Math.cos(Math.PI*nt)),ft=S*.096*Math.sin(Math.PI*nt)**2,Ct=.84-P-ft,Gt=Math.acos(Math.min(1,Math.hypot(Ct,st)/.84));B.rotation.x=-Math.atan2(st,Ct)-Gt,W.rotation.x=2*Gt,V.rotation.x=-B.rotation.x-W.rotation.x,G.rotation.x=st*.94,K.rotation.x=-S*.13-st*.23}l.position.copy(c.position)}function R(A){if(!s.visible)return;const b=s.position,C=v,S=C.goal,_=S.x-b.x,P=S.z-b.z,D=Math.hypot(_,P);if(C.pause>0){C.pause-=A,C.pause<=0&&D<.35&&m(),p(0,0);return}if(D<.05){C.pause=1+Math.random()*3,C.speed=0,p(0,0);return}const B=$t.position.x-b.x,W=$t.position.z-b.z,V=(B*_+W*P)/D,G=(B*P-W*_)/D;let K=Math.atan2(_,P);if(V>0&&V<1.75&&Math.abs(G)<.98){const kt=Math.abs(b.x)>2.9?-Math.sign(b.x*P||1):G>=0?-1:1;K+=kt*1.29*(1-Math.abs(G))*(1-V/2.4)}for(const kt of un){if(kt.resident===s)continue;const j=kt.resident.position,J=j.x-b.x,dt=j.z-b.z,wt=(J*_+dt*P)/D,xt=(J*P-dt*_)/D;wt>0&&wt<2&&Math.abs(xt)<.94&&(K+=(xt>.04?-1:1)*1.38*(1-Math.abs(xt))*(1-wt/2.5))}const k=K-s.rotation.y,nt=Math.atan2(Math.sin(k),Math.cos(k));s.rotation.y+=ge.clamp(nt,-A*3.3,A*3.3);const st=Math.min(C.pace,D*2.6)*Math.max(0,Math.cos(nt));C.speed+=ge.clamp(st-C.speed,-A*3,A*1.8);const ft=ge.clamp(b.x+Math.sin(s.rotation.y)*A*C.speed,-3.88,3.88),Ct=ge.clamp(b.z+Math.cos(s.rotation.y)*A*C.speed,-71,7);let Gt=Math.hypot(ft-b.x,Ct-b.z);const te=Math.hypot(ft-$t.position.x,Ct-$t.position.z);te<.66&&te<Math.hypot(B,W)&&(Gt=0);for(const kt of un){if(kt.resident===s)continue;const j=kt.resident.position;Math.hypot(ft-j.x,Ct-j.z)<.76&&(Gt=0)}Gt>0&&b.set(ft,b.y,Ct),C.blocked=Gt<A*.08?C.blocked+A:0,C.blocked>1.15&&(m(),C.blocked=0),p(Gt,Gt/Math.max(A,1e-4))}if(e){s.add(c),c.updateMatrixWorld(!0);const A=new ys(f);for(const b of i)b.bind(A),s.add(b);for(const[b,C]of[-1,1].entries()){if(r){u[b].arm.rotation.z=-C*(r.id===8?1.32:r.id===6?1.36:r.id===7?1.37:1.43),u[b].elbow.rotation.z=-C*.112;continue}u[b].arm.rotation.z=-C*.352,u[b].elbow.rotation.z=-C*.15}r?.id===8&&s.scale.set(1.035,.987,1.06),r?.id===7&&s.scale.set(1.055,1.032,1.055),n&&(s.scale.set(.965,.943,.97),v.pace=.94)}else{const A=g(i[0]);o.push(A,i[1]),s.add(A),l.add(i[1])}s.position.set(...a.spawn.slice(0,3)),s.rotation.y=a.spawn[3],s.visible=!0,We.shadow.needsUpdate=!0;const E=ve;ve=s,Ts(0,.009,0,.83,.62,.81),ve=E;function y(A){if(e){r&&(A+=a.pause*2),n&&(A+=3.4),d.rotation.y=Math.sin(A*.67)*.16,d.rotation.x=Math.cos(A*1.52)*.024;return}t&&(A+=2.19);for(const b of o)b.morphTargetInfluences[0]=Math.sin(A*1.78)*.5+.5,b.morphTargetInfluences[1]=Math.sin(A*.64)*.65+.18*Math.sin(A*1.17)}const w=new Fn;return t&&(s.scale.set(.98,.916,.97),l.add(w),mx(w,l)),{resident:s,stroll:v,animatedParts:o,roam:R,idleNPC:y,head:w}}const Sx=Promise.all([...Es.values(),...sh]).then(async()=>{bs(92,"Preparing characters · "+rh);const i=await Promise.all([_c(0),_c(1)]),t=i.map((c,u)=>px(c,u===1));un.push($n(i,!1),$n(t,!0));const e=await Promise.all([Ni("body"),Ni("jean"),Ni("shirt"),Ni("eyes"),Ni("hair")]);un.push($n(e,!1,!0),$n(vx(e),!1,!0,!0));let n,r;for(const c of Ca){const u=await Promise.all(c.parts.map(h=>Ni(h,c.id)));c.id===5&&(n=_x(u)),c.id===6&&(r=Mx(u)),un.push($n(u,!1,!0,!1,c))}un.push($n(n,!1,!0,!1,{...Ca[0],id:7}));const s=$n(r,!1,!0,!1,{...Ca[1],id:8});un.push(s);const a=an(384,96,c=>{c.fillStyle="#100e26",c.fillRect(0,0,384,96),c.strokeStyle="#60ffe1",c.lineWidth=6,c.strokeRect(3,3,378,90),c.font="bold 58px sans-serif",c.textAlign="center",c.fillStyle="#fff",c.fillText("NARA",192,69)}),o=new fd(new Gc({map:a,depthWrite:!1,toneMapped:!1}));o.scale.set(.58,.145,1),o.position.y=1.91,s.resident.add(o);const l=document.querySelector("#findNara");l.onclick=()=>{Ji();const c=s.resident.position;for(let u=0;u<32;u++){const h=s.resident.rotation.y+u*Math.PI/16,f=c.x+Math.sin(h)*2.65,d=c.z+Math.cos(h)*2.65;if(Math.abs(f)>4.35||!yo(f,d))continue;const g=new $d(new U(f,c.y,d),c.clone());if(!un.some(v=>v!==s&&g.closestPointToPoint(v.resident.position,!0,new U).distanceTo(v.resident.position)<.43)){$t.position.set(f,1.61,d),$t.lookAt(c.x,1,c.z),s.resident.rotation.y=h,s.stroll.pause=10,s.stroll.speed=0,Ho(d);return}}$t.lookAt(c.x,1,c.z)},$t.lookAt(s.resident.position.x,1,s.resident.position.z),Es.clear()});function yx(i,t){for(const e of un)e.roam(i),e.idleNPC(t),e.animatedParts.length&&(e.head.rotation.y=.12*e.animatedParts[1].morphTargetInfluences[1],e.head.position.y=.005*e.animatedParts[1].morphTargetInfluences[0])}function yo(i,t){for(const{resident:s}of un)if(Math.hypot(i-s.position.x,t-s.position.z)<.49)return!1;if(t>7.5||t<-71.5)return!1;const e=vh(i,t);if(!e)return!0;const n=Math.abs(i)-5,r=e.side*(t-e.z);return n<-.46?!0:n>8.58||Math.abs(r)>3.52?!1:!e.obstacles.some(([s,a,o,l])=>r>s&&r<a&&n>o&&n<l)}let gr=0;function Ax(i){gr+=i;const t=$t.position,e=i*(On.has("ShiftLeft")?5:2.4),n=Math.ceil(e/.09)||1;for(let c=0;c<n;c++){const u=t.x+Cs.x*e/n,h=t.z+Cs.z*e/n;yo(u,t.z)&&(t.x=u),yo(t.x,h)&&(t.z=h)}for(const c of Xi){const u=Math.abs(t.z-c.z)<85&&(Math.abs(t.x)<6.5||c.side===Math.sign(t.x)||Math.abs(t.z-c.z)<26);c.front.visible=c.instances.visible=u}const r=vh(t.x,t.z),s=Math.abs(t.x)-5,a=.19*ge.smoothstep(s,-.7,-.24)+(r?.club?.25*ge.smoothstep(s,-.09,.95):0);t.y=ge.damp(t.y,1.61+a,13,i);const o=r&&s>0,l=o?r.name+"  /  "+(r.club?"DJ CLUB":r.pool?"POOL LOUNGE":"SPORTS BAR"):"";Rs.textContent!==l&&(Rs.textContent=l),lx(t,r,s),ms.intensity=o?Math.min(1,s/3)*9:0,o&&(ms.position.set(r.side*9.3,2.8,r.z+(r.club?Math.cos(gr*.93)*.86:0)),ms.color.set(r.club?r.color:16764315));for(const{tile:c,venue:u}of ph){const h=1.65+.27*Math.sin(gr*2.2+u.z);c.material.color.setRGB(h,h,h)}}const bx=new Jd,Cs=new U;Sx.then(async()=>{bs(96,"Preparing lights and reflections"),await new Promise(i=>requestAnimationFrame(()=>i())),await De.compileAsync?.(me,$t),De.render(me,$t),bs(100,"Ready"),requestAnimationFrame(()=>{Vv.remove(),Ji(),Wo=!0,De.setAnimationLoop(Ex)})}).catch(i=>{console.error(i),ih.textContent="Could not load the street. Check your connection and retry.",document.querySelector("#retry").hidden=!1});function Ex(){const i=Math.min(bx.getDelta(),.06);Cs.set(oi.x+Number(On.has("KeyD"))-Number(On.has("KeyA")),0,oi.y+Number(On.has("KeyS"))-Number(On.has("KeyW"))),Cs.clampLength(0,1).applyAxisAngle($t.up,$t.rotation.y),Ax(i),yx(i,gr),De.render(me,$t)}
