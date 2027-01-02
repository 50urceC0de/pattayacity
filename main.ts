import harpyProfile from './assets/aa38a955-543f-468d-85a6-46c63e0085d9/24be94d8-ddb5-477c-bd23-1d3956b740b3.json'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import profile9 from './assets/d0090872-ead6-48b8-8bd2-953af8904452/53c56efd-7ad9-414b-978f-23fe547ab050.json'
import profile8 from './assets/221a6340-3c7e-4574-ab7b-d44e61b8e09e/7c8db6b2-0f5d-4ebf-8a27-4dbff48ada9e.json'
import profile7 from './assets/38969fab-b0fc-44ef-9d2c-bfb30700bcfa/beb98d83-068c-494e-91e1-e6ca126ff90a.json'
import profile1 from './assets/4934f259-1f33-4d00-a5de-085b8846ae22/c655aecc-97fe-4967-b47f-98493f149e62.json'
import profile2 from './assets/ae0b718d-6053-4c1e-9bdb-692aa079d76f/3437a11c-a995-424a-8053-17315dbee924.json'
import profile3 from './assets/e70f2552-cb03-4b9e-acf8-196086444034/bb48c54b-0471-4461-88f9-cddd39620f43.json'
import profile4 from './assets/5c323dec-af3c-4aa9-92b3-5f5a17abb062/8283c704-9ac9-44b8-aa4b-bfb012bd2084.json'
import profile5 from './assets/c2172b97-8ddd-4fc2-9b62-a443661ac8bb/cd6e80ac-5604-492a-8499-a263e7bcd3e0.json'
import profile6 from './assets/0fc81dab-5566-4806-b80c-e17dffce5de9/7396759a-2bb8-40ce-aaea-147fe5c1ec12.json'
import {Reflector} from 'three/addons/objects/Reflector.js'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import profile10 from './assets/20dcad7a-c9c2-4866-8962-03be68aaa47b/6e64f016-250f-4d21-894a-8975046483be.json'
import profile11 from './assets/0cd20f7b-ed2f-44ff-963f-040b0cb16083/9e65fcb2-63db-45ec-972d-c82ed6ce317b.json'
import profile12 from './assets/cca9f13e-8920-4082-885c-cef3a0c5114a/f397cb2d-04b7-4717-9943-a1c9b8629ef2.json'
import profile13 from './assets/11e9c0c9-ab70-4092-be44-5b7bb003f081/e5ae1d25-0085-4993-b56b-356b8e032c3a.json'
import profile14 from './assets/d60bb254-3b16-49b8-8177-b11067b5e71b/8b23c2ba-644c-461d-9375-bc882b3192c7.json'
import profile15 from './assets/b0610f3e-7860-4ff9-bf63-36308014ca77/dc2a249b-f251-4f6d-861d-51a3ef45c5de.json'
import profile16 from './assets/9a9f54ee-6dec-4dfb-9b27-63a0cdc845a8/778d9336-02c7-4029-910f-41f386cad833.json'
import profile17 from './assets/7e970d6f-4345-4318-962f-4d76aa26ba1c/f87523ee-a3d8-4749-8d54-d6e02afd1a89.json'
import profile18 from './assets/1833b47f-55f8-4866-94d8-3d250a6efa9e/d24e24be-0b78-4088-815f-4edd0ea7943f.json'
import * as T from 'three'
import {gold,led,stone} from './details'
const scene=new T.Scene(), camera=new T.PerspectiveCamera(70,1,.045,155)
{
// A renderer crash can restore the tab without firing pagehide.
const key='street.pendingStart.v1'
const safe=new URLSearchParams(location.search).get('safe')==='1'
const stage=document.querySelector('#stage'),retry=document.querySelector('#retry')
let previous
try{previous=JSON.parse(sessionStorage.getItem(key))}catch{}
function clearStart(){try{sessionStorage.removeItem(key)}catch{}}
function offerSafe(message){
 stage.textContent=message
 retry.hidden=false
 retry.textContent='Start safe mode'
 retry.onclick=()=>{
  clearStart()
  const url=new URL(location.href)
  url.searchParams.set('safe','1')
  location.replace(url.href)
 }
}
if(previous&&Date.now()-previous.time<180000&&(!safe||previous.safe)){
 offerSafe('Previous session interrupted. Loading paused.')
 throw new Error('Startup paused after interruption')
}else{
 try{sessionStorage.setItem(key,JSON.stringify({time:Date.now(),safe}))}catch{}
 addEventListener('pagehide',clearStart,{once:true})
 const observer=new MutationObserver(()=>{
  if(!document.querySelector('#loading')){
   observer.disconnect()
   setTimeout(clearStart,60000)
  }
 })
 observer.observe(document.body,{childList:true,subtree:true})
}
}
const safeMode=new URLSearchParams(location.search).get('safe')==='1'
const compact=safeMode||matchMedia('(pointer: coarse)').matches
function makeRenderer(){
 if(!compact){
  try{return new T.WebGLRenderer({antialias:true})}catch{/* Retry without multisampling. */}
 }
 return new T.WebGLRenderer({antialias:false,powerPreference:'low-power'})
}
const renderer=makeRenderer()
document.body.append(renderer.domElement)
renderer.domElement.addEventListener('webglcontextlost',event=>{
 event.preventDefault()
 renderer.setAnimationLoop(null)
 const url=new URL(location.href)
 url.searchParams.set('safe','1')
 const retry=document.createElement('button')
 retry.textContent='Graphics interrupted · Open safe mode'
 retry.style.cssText='position:fixed;top:40%;left:15%;width:70%;padding:20px;z-index:2147483647;pointer-events:auto'
 retry.onclick=()=>location.replace(url.href)
 document.body.append(retry)
})
const hdr=renderer.extensions.has('EXT_color_buffer_float')||renderer.extensions.has('EXT_color_buffer_half_float')
renderer.shadowMap.enabled=!safeMode
renderer.shadowMap.type=T.PCFSoftShadowMap
// Preserve low-intensity bounce light under awnings without lifting the bloom pass.
renderer.toneMapping=T.ReinhardToneMapping
renderer.toneMappingExposure=1.08
// Draw directly to the antialiased canvas. Keep illumination local to each sign.
// Landscape is native when available. Rotate the whole HUD and canvas together
// when a touch device still reports a portrait viewport.
let sideways=false
function resize(){
 const next=compact && innerHeight>innerWidth
 if(next!==sideways){
  sideways=next
  release()
 }
 const width=sideways?innerHeight:innerWidth
 const height=sideways?innerWidth:innerHeight
 if(compact){
  Object.assign(document.body.style,{
   position:'fixed',left:'0',top:'0',width:width+'px',height:height+'px',
   transformOrigin:'0 0',transform:sideways?'translateX('+height+'px) rotate(90deg)':'none'
  })
  document.body.classList.toggle('sideways',sideways)
 }
 const ratio=Math.min(devicePixelRatio,2,Math.sqrt((safeMode?480000:compact?960000:4147200)/(innerWidth*innerHeight)))
 renderer.setPixelRatio(ratio)
 renderer.setSize(width,height)
 camera.aspect=width/height
 camera.updateProjectionMatrix()
}

scene.fog=null
scene.add(new T.HemisphereLight(0xfff1f8,0xcbb6db,1.54))
const moon=new T.DirectionalLight(0xb5caff,1.62)
moon.castShadow=true
moon.shadow.mapSize.setScalar(compact?1024:2048)
Object.assign(moon.shadow.camera,{left:-18,right:18,top:18,bottom:-18,near:.5,far:63})
moon.shadow.camera.updateProjectionMatrix()
moon.shadow.bias=-.00022
moon.shadow.normalBias=.028
moon.shadow.autoUpdate=false
scene.add(moon,moon.target)
// Cache shadow depth for the static buildings. Move the patch in discrete steps.
let lastPatch=Infinity
function trackShadows(z){
 const patch=Math.round(z/6)*6
 if(lastPatch===patch)return
 lastPatch=patch
 moon.position.set(8,28,patch+13)
 moon.target.position.set(0,0,patch)
 moon.shadow.needsUpdate=true
}
trackShadows(6)
function paint(w,h,draw){
 const c=document.createElement('canvas')
 c.width=w;c.height=h
 draw(c.getContext('2d'))
 const t=new T.CanvasTexture(c)
 t.colorSpace=T.SRGBColorSpace
 return t
}
const loading=document.querySelector('#loading')
const label=document.querySelector('#stage')
const meter=document.querySelector('#meter')
const percent=document.querySelector('#percent')
const ultra=!compact && renderer.capabilities?.maxTextureSize>=8192 && (navigator.deviceMemory??8)>=8
const quality=ultra?'8K':'4K'
const streetPhotos=[]
let playing=false
const profiles=[profile1,profile2,profile3,profile4,profile5,profile6,profile7,profile8,profile9,profile10,profile11,profile12,profile13,profile14,profile15,profile16,profile17,profile18]
const files={}
function paths(id,part){
 if(id==='harpy')return harpyProfile.parts[part].map(entry=>entry[0])
 const owner=profiles[id-1].sharedWith||id
 return profiles[owner-1].parts[part].map(entry=>entry[0])
}
for(const profile of [...profiles,harpyProfile]){
 for(const [part,entries] of Object.entries(profile.parts)){
  if(part===(ultra?'skin':'ultra'))continue
  for(const [file,size,version] of entries)files[file]=[size,version]
 }
}
const selected=Object.keys(files)
const total=selected.reduce((s,k)=>s+files[k][0],0)
let loaded=0,hits=0
function progress(value,message){
 meter.value=value
 percent.textContent=value+'%'
 label.textContent=message
}
const storage=(async()=>{
 try{return await caches.open('pattayacity-assets-v1')}catch{return null}
})()
// Match the previous cache by content version, even when a URL changes.
const prior=storage.then(async cache=>{
 const versions=new Map()
 if(cache)try{
  for(const request of await cache.keys()){
   const url=new URL(request.url)
   if(url.pathname.endsWith('.dat'))versions.set(url.searchParams.get('v'),request)
  }
 }catch{/* CacheStorage may be unavailable in private mode. */}
 return versions
})
async function download(file){
 const [size,version]=files[file]
 const url='./'+file+'?v='+version
 const cache=await storage
 let response=await cache?.match(url).catch(()=>null)
 const previous=(await prior).get(version)
 if(!response&&previous)response=await cache.match(previous).catch(()=>null)
 let data=response && await response.text()
 if(data?.length===size){
  hits++
  if(previous)try{
   await cache.put(url,new Response(data))
   await cache.delete(previous)
  }catch{/* A failed migration leaves the old entry usable. */}
 }
 else{
  response=await fetch(url,{cache:'no-cache'})
  if(!response.ok)throw Error(file+' '+response.status)
  data=await response.text()
  if(data.length!==size)throw Error('Incomplete '+file)
  if(cache)await cache.put(url,new Response(data)).catch(()=>{})
 }
 loaded+=size
 progress(Math.floor(loaded/total*90),(hits===0?'Downloading assets':hits===selected.length?'Loaded from cache':'Loading assets')+' · '+quality+' · '+(loaded/1e6).toFixed(1)+' / '+(total/1e6).toFixed(1)+' MB')
 return data
}
const downloads=new Map(selected.map(file=>[file,download(file)]))
async function chunks(name,id=3){
 const keys=paths(id,name)
 return (await Promise.all(keys.map(k=>downloads.get(k)))).join('')
}

function photo(url,x=1,y=1){
 let done,fail
 streetPhotos.push(new Promise((ok,no)=>{done=ok;fail=no}))
 const t=new T.TextureLoader().load(url,done,undefined,fail)
 t.colorSpace=T.SRGBColorSpace
 t.wrapS=t.wrapT=T.MirroredRepeatWrapping
 t.repeat.set(x,y);t.anisotropy=4
 return t
}
const cube=new T.BoxGeometry(), quad=new T.PlaneGeometry()
let batches=new Map()
const temp=new T.Object3D()
let glowTexture
let origin=new T.Object3D()
function box(x,y,z,w,h,d,color,lit=false){
 temp.position.set(x,y,z);temp.scale.set(w,h,d);temp.updateMatrix()
 if(!batches.has(lit))batches.set(lit,[])
 batches.get(lit).push([temp.matrix.clone().premultiply(origin.matrix),color])
}
function panel(x,y,z,w,h,map,angle=0){
 const m=new T.Mesh(quad,new T.MeshBasicMaterial({map,side:T.DoubleSide}))
 m.position.set(x,y,z);m.scale.set(w,h,1);m.rotation.x=angle
 if(angle===0&&y>1&&map!==glowTexture){
  m.layers.enable(1)
  m.material.color.multiplyScalar(y>3?1.38:.92)
 }
 origin.add(m)
 return m
}
scene.add(origin)
// Staggered concrete blocks with worn edges and a second layer of photographic grit.
let seed=671
function rand(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
const paving=paint(1024,1024,c=>{
 c.fillStyle='#47404e';c.fillRect(0,0,1024,1024)
 for(let row=0;row<22;row++)for(let col=-1;col<16;col++){
  const x=64*col+32*(row%2),y=row*32,v=92+Math.floor(rand()*14)
  c.fillStyle='rgb('+v+','+(v-6)+','+(v+9)+')'
  c.fillRect(x+1,y+1,63,31)
  c.fillStyle='#ffffff28';c.fillRect(x+1,y+1,62,1)
  c.fillStyle='#130c232b';c.fillRect(x+1,y+31,63,1)
 }
 const img=c.getImageData(0,0,1024,1024)
 for(let j=0;j<img.data.length;j+=4){
  const r=(rand()-.5)*24
  for(let k=0;k<3;k++)img.data[j+k]+=r
 }
 c.putImageData(img,0,0)
})
paving.wrapS=paving.wrapT=T.RepeatWrapping
paving.repeat.set(2,19.2);paving.anisotropy=8
const floor=panel(0,0,-36,10,96,paving,-Math.PI/2)
floor.material=new T.MeshPhongMaterial({map:paving,bumpMap:paving,bumpScale:.009,specular:0x403348,shininess:14})
const grit=panel(0,.001,-36,10,96,photo(stone,2,16),-Math.PI/2)
Object.assign(grit.material,{transparent:true,opacity:.17,depthWrite:false})
grit.renderOrder=-2
floor.receiveShadow=true
// A low resolution mirrored view contributes bright signs only. Texture noise
// breaks up the reflection across bricks and softens it with viewing distance.
const reflectionShader={
 name:'PaverReflection',
 uniforms:{...Reflector.ReflectorShader.uniforms,blocks:{value:null}},
 vertexShader:`
  uniform mat4 textureMatrix;
  varying vec4 projected;
  varying vec2 pavement;
  varying vec3 eye;
  void main(){
   projected=textureMatrix*vec4(position,1.);
   pavement=uv*vec2(2.,19.2);
   eye=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,
 fragmentShader:`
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
  }`
}
const reflection=new Reflector(new T.PlaneGeometry(10,96),{
 textureWidth:compact?320:576,textureHeight:compact?224:384,
 shader:reflectionShader,multisample:0,clipBias:.0002
})
reflection.position.set(0,.003,-36)
reflection.rotation.x=-Math.PI/2
reflection.material.uniforms.blocks.value=paving
Object.assign(reflection.material,{transparent:true,depthWrite:false,blending:T.AdditiveBlending})
reflection.renderOrder=-1
if(!hdr)reflection.getRenderTarget().texture.type=T.UnsignedByteType
// Render only luminous geometry into the reflected view.
reflection.camera.layers.set(1)
scene.add(reflection)
const mirrorPass=reflection.onBeforeRender
const lastEye=new T.Vector3(0,-100,0),lastRotation=new T.Quaternion()
let lastAspect=0
reflection.onBeforeRender=function(...args){
 if(camera.position.distanceToSquared(lastEye)<.00001 &&
    lastRotation.angleTo(camera.quaternion)<.001 && lastAspect===camera.aspect)return
 mirrorPass.apply(this,args)
 lastEye.copy(camera.position)
 lastRotation.copy(camera.quaternion)
 lastAspect=camera.aspect
}

const cover=paint(256,256,c=>{
 c.fillStyle='#302d37';c.beginPath();c.arc(128,128,126,0,Math.PI*2);c.fill()
 c.strokeStyle='#827c87';c.lineWidth=3
 for(let r of [102,118,124]){c.beginPath();c.arc(128,128,r,0,Math.PI*2);c.stroke()}
 for(let x=-90;x<=90;x+=15)for(let y=-90;y<=90;y+=15)if(x*x+y*y<8800){c.fillStyle='#605a63';c.fillRect(124+x,125+y,9,5)}
})
for(let j=0;j<6;j++){
 const m=panel(j%2?2.6:-1.6,.006,-j*13,.83,.83,cover,-Math.PI/2)
 m.material.alphaTest=.5
}
const sky=paint(16,512,c=>{
 const grad=c.createLinearGradient(0,0,0,512)
 grad.addColorStop(0,'#0c1022');grad.addColorStop(.48,'#222645');grad.addColorStop(1,'#70618f')
 c.fillStyle=grad;c.fillRect(0,0,16,512)
})
scene.background=sky
// Fixed sky directions with camera-relative translation, independent of street length.
const night=new T.Group()
scene.add(night)
const lunarDir=new T.Vector3(-.18,.55,-1).normalize()
const skyDisc=part(night,new T.CircleGeometry(6.25,80),new T.MeshBasicMaterial({
 map:photo('./assets/moon/lunar.webp'),color:0xdceaff,depthWrite:false
}),0,0,0)
skyDisc.position.copy(lunarDir).multiplyScalar(104)
skyDisc.lookAt(0,0,0)
const starPositions=[],starSeeds=[]
let skySeed=783
function skyRand(){skySeed=Math.imul(1664525,skySeed)+1013904223>>>0;return skySeed/4294967296}
for(let i=0;i<1750;i++){
 const h=.12+.88*skyRand(),a=skyRand()*Math.PI*2,r=Math.sqrt(1-h*h)
 const ray=new T.Vector3(r*Math.sin(a),h,r*Math.cos(a))
 if(ray.dot(lunarDir)>.9979)continue
 starPositions.push(ray.x*109,h*109,ray.z*109);starSeeds.push(skyRand())
}
const starGeo=new T.BufferGeometry()
starGeo.setAttribute('position',new T.Float32BufferAttribute(starPositions,3))
starGeo.setAttribute('seed',new T.Float32BufferAttribute(starSeeds,1))
const starlight=new T.ShaderMaterial({
 transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{seconds:{value:0}},
 vertexShader:`attribute float seed;uniform float seconds;varying float lightness;
 void main(){
 lightness=(.32+.56*seed+.12*sin(seconds*(.6+seed)+seed*771.))*smoothstep(12.,35.,position.y);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 gl_PointSize=1.35+2.3*seed*seed;
 }`,
 fragmentShader:`varying float lightness;
 void main(){float a=1.-smoothstep(.05,.5,length(gl_PointCoord-.5));
 gl_FragColor=vec4(.81,.89,1.,a*lightness);}`
})
night.add(new T.Points(starGeo,starlight))
night.traverse(o=>o.layers.enable(6))

const glow=paint(256,256,c=>{
 const g=c.createRadialGradient(128,128,0,128,128,128)
 g.addColorStop(0,'white');g.addColorStop(.44,'#777');g.addColorStop(1,'black')
 c.fillStyle=g;c.fillRect(0,0,256,256)
})
glowTexture=glow
function spill(x,y,z,w,h,color,flat=false){
 const m=panel(x,y,z,w,h,glow,flat?-Math.PI/2:0)
 Object.assign(m.material,{transparent:true,depthWrite:false,fog:false,blending:T.AdditiveBlending,opacity:flat?.052:.026})
 m.material.color.set(color)
}
// Soft contact shadows beneath the bar edges and at the feet of seats.
const contactDisc=new T.CircleGeometry(.5,40)
function shadow(x,y,z,w,d,opacity){
 // Alpha controls coverage only. A black source can only darken the ground.
 const material=new T.MeshBasicMaterial({
  color:0x000000,alphaMap:glow,transparent:true,opacity,depthWrite:false,
  blending:T.NormalBlending,toneMapped:false,fog:false
 })
 const disc=new T.Mesh(contactDisc,material)
 disc.position.set(x,y,z)
 disc.rotation.x=-Math.PI/2
 disc.scale.set(w,d,1)
 disc.renderOrder=1
 origin.add(disc)
}
for(let n=0;n<10;n++){
 for(const x of [-4.18,4.18])shadow(x,.008,4-n*8,1.15,10,.46)
}
const lanternGlass=new T.SphereGeometry(.21,14,10)
const lanternPaint=new T.MeshBasicMaterial({color:0xff4933})
lanternPaint.color.multiplyScalar(3.6)
const lanternCap=new T.MeshBasicMaterial({color:0xffb739})
const capGeo=new T.CylinderGeometry(.1,.1,.06,12)
for(const z of [-18,-39,-58]){
 const points=[]
 for(let n=-5;n<=5;n++){
  const y=5.47+.045*n*n
  points.push(new T.Vector3(n,y,z))
  if(n%2!==0)continue
  const bulb=new T.Mesh(lanternGlass,lanternPaint)
  bulb.layers.enable(1);bulb.position.set(n,y-.28,z);bulb.scale.y=1.26;scene.add(bulb)
  for(const h of [-.53,-.03]){
   const cap=new T.Mesh(capGeo,lanternCap);cap.position.set(n,y+h,z);scene.add(cap)
  }
  spill(n,y-.29,z+.01,1.52,1.52,'#ff5019')
 }
 const cable=new T.TubeGeometry(new T.CatmullRomCurve3(points),28,.014,5)
 scene.add(new T.Mesh(cable,new T.MeshBasicMaterial({color:0x150f1a})))
}

const colors=['#ff265e','#00edff','#ffac39','#aa53ff','#13ffba','#ff48ca']
const names=['XS','WOOD BALL','VOLT','PALM','MOON','VELVET','TIDE','NOVA','LUX','808','HALO','KISS','SALT','DUSK','MANGO','WAVE','ONYX','MINT','ECHO','GLOW']
function sign(label,color,style=0){
 return paint(768,256,c=>{
 const grad=c.createLinearGradient(0,0,0,256)
 grad.addColorStop(0,'#393046');grad.addColorStop(.6,'#100e20');grad.addColorStop(1,'#211527')
 c.fillStyle=grad;c.fillRect(0,0,768,256)
 c.shadowColor=c.strokeStyle=color;c.lineWidth=5;c.shadowBlur=8
 if(style%3===0)c.strokeRect(10,10,748,236)
 if(style%3===1)for(let j=0;j<28;j++)for(const y of [13,243]){
  c.fillStyle='#fff3cd';c.fillRect(16+j*27,y-4,8,8)
 }
 c.textAlign='center';c.fillStyle=style%3===2?color:'white'
 c.font=['italic 900 147px sans-serif','bold 146px serif','900 156px sans-serif'][style%3]
 for(let j=0;j<3;j++)c.fillText(label,384,164,700)
 c.fillStyle='#fff3ea';c.font='bold 29px sans-serif'
 c.fillText(['N I G H T   C L U B','L I V E    •    S P O R T S','B A R   &   L O U N G E'][style%3],384,215)
 })
}
function disc(label,color){
 return paint(512,512,c=>{
 c.fillStyle='#101123';c.beginPath();c.arc(256,256,242,0,Math.PI*2);c.fill()
 c.shadowBlur=9;c.shadowColor=color;c.lineWidth=12;c.strokeStyle=color;c.stroke()
 c.fillStyle='white';c.textAlign='center';c.font='italic 900 232px serif'
 c.fillText(label,256,316,440);c.font='bold 46px sans-serif';c.fillText('PATTAYA',256,399)
 })
}
const canopy=photo(led,3,1), facade=photo(gold,2,1)
const screen=photo("data:image/jpeg;base64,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")
const interior=photo("data:image/jpeg;base64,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")
const venues=[]
const danceTexture=paint(512,512,c=>{
 c.fillStyle='#110e24';c.fillRect(0,0,512,512)
 for(let x=0;x<512;x+=64)for(let y=0;y<512;y+=64){
  const hue=colors[Math.floor(rand()*colors.length)]
  c.shadowBlur=7;c.shadowColor=hue;c.strokeStyle=hue;c.lineWidth=2
  c.strokeRect(x+3,y+3,58,58)
  c.fillStyle=hue+'42';c.fillRect(x+4,y+4,56,56)
 }
})
const timber=paint(512,512,c=>{
 c.fillStyle='#231624';c.fillRect(0,0,512,512)
 for(let j=0;j<22;j++){
  c.fillStyle=['#543437','#482f35','#392732','#53373a'][j%4]
  c.fillRect(0,j*24,512,23)
  c.fillStyle='#1d1725';c.fillRect(rand()*512,j*24,2,24)
 }
})
timber.wrapS=timber.wrapT=T.RepeatWrapping;timber.repeat.set(2,2)
const activeLight=new T.PointLight(0xffccaa,0,8,1.7)
scene.add(activeLight)
const pulses=[]
// Four entrance lights cover the nearest two pairs of venues. The lowest
// intensity occurs where a light changes position at the edge of its range.
const warmFill=new T.Color(0xffe3d8)
const signs=Array.from({length:4},()=>{
 const source=new T.PointLight(0xffffff,0,7,1.7)
 scene.add(source)
 return source
})
const downlight=new T.SpotLight(0xffce96,0,7,1.13,.68,1.65)
downlight.castShadow=!compact
downlight.shadow.mapSize.setScalar(512)
downlight.shadow.normalBias=.017
downlight.shadow.bias=-.00045
downlight.shadow.camera.near=.18
downlight.shadow.autoUpdate=false
downlight.position.set(0,3,0)
downlight.shadow.needsUpdate=true
let lastRoom=null
scene.add(downlight,downlight.target)
function illuminate(p,room,depth){
 trackShadows(p.z)
 const first=Math.floor((4-p.z)/8)
 for(let j=0;j<4;j++){
  const light=signs[j],index=(first+Math.floor(j/2))*2+j%2
  const front=venues[index]
  if(!front){light.intensity=0;continue}
  const fade=1-T.MathUtils.smoothstep(Math.abs(p.z-front.z),3.6,8)
  light.position.set(3.92*front.side,1.58,front.z)
  light.color.set(front.name==='XS'?'#ff1336':front.name==='WOOD BALL'?'#54c6ff':front.color)
  light.intensity=fade*9.5
  light.color.lerp(warmFill,.19)
 }
 const inside=depth>0&&room
 downlight.intensity=inside?16*T.MathUtils.smoothstep(depth,0,2):0
 if(inside){
  downlight.position.set(room.side*10.58,3.08,room.z+.62)
  const sweep=room.club?Math.sin(elapsed*.93+room.z)*1.48:0
  downlight.target.position.set(room.side*9.12,.3,room.z+sweep)
  if(!compact&&(room!==lastRoom||room.club))downlight.shadow.needsUpdate=true
  downlight.color.set(room.club?0xe5c8ff:0xffcd95)
 }
 lastRoom=inside?room:null
 reflection.visible=depth<2.5
}

// A shared upholstery tile with pebbled grain, inset piping and saddle stitches.
function upholstery(){
 const n=512,data=new Uint8Array(n*n*4)
 let seed=12917
 const noise=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
 const layers=[8,32,128,256].map(size=>({size,values:Float32Array.from({length:size*size},noise)}))
 function sample({size,values},x,y){
  const u=x*size/n,v=y*size/n,i=u|0,j=v|0
  const at=(a,b)=>values[(a%size)+size*(b%size)]
  const mix=T.MathUtils.lerp
  return mix(mix(at(i,j),at(i+1,j),u-i),mix(at(i,j+1),at(i+1,j+1),u-i),v-j)
 }
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
  const edge=Math.min(x,y,n-1-x,n-1-y)
  const along=Math.min(x,n-x)<Math.min(y,n-y)?y:x
  const pore=sample(layers[2],x,y)*.65+sample(layers[3],x,y)*.35
  let v=161+29*sample(layers[0],x,y)+20*sample(layers[1],x,y)+32*pore+13*noise()
  v-=Math.max(0,.38-pore)*130
  v-=72*Math.exp(-(((edge-24)/3)**2))+35*Math.exp(-edge/11)
  if(edge>=15&&edge<=17&&along%15<10)v=255
  const i=(x+y*n)*4
  data[i]=data[i+1]=data[i+2]=Math.min(255,v);data[i+3]=255
 }
 const map=new T.DataTexture(data,n,n)
 map.colorSpace=T.SRGBColorSpace
 map.generateMipmaps=true;map.minFilter=T.LinearMipmapLinearFilter
 map.magFilter=T.LinearFilter;map.anisotropy=4;map.needsUpdate=true
 return map
}
const leather=upholstery()
const hideMaterial=new T.MeshStandardMaterial({map:leather,bumpMap:leather,bumpScale:.0025,roughness:.47})
const frameMaterial=new T.MeshStandardMaterial({map:timber,roughness:.39})
const metalMaterial=new T.MeshStandardMaterial({metalness:.42,roughness:.25})
const rounded=new RoundedBoxGeometry(1,1,1,2,.105)
const rail=new T.CylinderGeometry(.5,.5,1,20)
const seats=[]
function furnitureBatch(parent){
 const groups=new Map()
 function place(material,x,y,z,w,h,d,color){
  if(!groups.has(material))groups.set(material,[])
  temp.position.set(x,y,z);temp.scale.set(w,h,d);temp.updateMatrix()
  groups.get(material).push([temp.matrix.clone(),color])
 }
 function finish(){
  for(const [mat,items] of groups){
   const mesh=new T.InstancedMesh(mat===metalMaterial?rail:rounded,mat,items.length)
   items.forEach(([matrix,color],i)=>{
    mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,new T.Color(color))
   })
   mesh.receiveShadow=true
   parent.add(mesh)
  }
 }
 return {place,finish}
}

// WOOD BALL's rear passage stays in the same world as the street. Local +X is right.
const basementY=-3.41, stairTop=9.4, stairBottom=16.6
function clubHeight(depth){
 const stairs=T.MathUtils.clamp((depth-stairTop)/.36,0,20)
 const stage=T.MathUtils.clamp((depth-24.1)/.35,0,3)
 return .19-stairs*.18+stage*.14
}
function clubRoute(x,d){
 if(d>27.45||x< -3.52||x>3.5)return false
 if(d<17.15)return x>=1.81&&x<=3.15
 if(d>24.91&&d<26.15&&Math.abs(x)<1.62)return false
 if(Math.abs(d-26.23)<.42&&Math.abs(Math.abs(x)-.67)<.4)return false
 if(x< -2.46&&d>18.25&&d<23.52)return false
 if(Math.abs(x)>2.06&&d>23.82)return false
 return true
}
// NOVA occupies adjoining basement bays south of VELVET.
const casinoNames=['Roulette','Blackjack','Slots','Baccarat','High Low','Three Card','Lucky 7','Wheel']
const novaX=2.48,novaD=40
const orbit=(a,r)=>({x:novaX+r*Math.sin(a),d:novaD-r*Math.cos(a)})
const pits=casinoNames.map((name,i)=>{
 const [x,d]=[[-3.65,33.4],[3.65,33.4],[-8,38],[8,38],[-7,45],[7,45],[-3.4,49],[3.4,49]][i]
 return {x:novaX+x,d,name,i}
})
const cabinets=[],columnsN=[],novaChairs=[],novaGuests=[]
function casinoRoute(x,d){
 if(d<17.25)return clubRoute(x,d)
 if(d<28.5)return Math.abs(x-novaX)<1.24
 if(Math.abs(x-novaX)>12.68||d>54.44||Math.hypot(x-novaX,d-novaD)<4.41)return false
 return !columnsN.some(o=>Math.hypot(x-o.x,d-o.d)<.83)
  &&!pits.some(o=>Math.hypot(x-o.x,d-o.d)<1.48)
  &&!novaChairs.some(o=>Math.hypot(x-o.x,d-o.d)<.49)
  &&!cabinets.some(o=>Math.abs(x-o.x)<.71&&Math.abs(d-o.d)<.73)
}
function casinoHall(group){
 const y=basementY,X=novaX,D=novaD,gold=0xe7ad61,oak=0x32161b,ebony=0x190f16
 const {place,finish}=furnitureBatch(group)
 const disc=(x,h,d,r,t,color)=>place(metalMaterial,x,y+h,-d,2*r,t,2*r,color)
 const trim=(r,h,c,thick=.022)=>{
  const o=part(group,new T.TorusGeometry(r,thick,6,96),new T.MeshBasicMaterial({color:c}),X,y+h,-D)
  o.rotation.x=Math.PI/2
 }
 const novaMap=(name,u=1,v=1)=>photo('./assets/nova/'+name+'.webp',u,v)
 const carpet=novaMap('carpet',10,10),stoneFloor=novaMap('marble',2,11),amber=novaMap('amber',14,1)
 const screens=['blue','ruby','plum'].map(n=>novaMap(n))
 const walnut=new T.MeshPhongMaterial({map:timber,color:0x814229,shininess:49,specular:0xe1b88a})
 const mark=paint(1024,180,c=>{
  c.fillStyle='#241213';c.fillRect(0,0,1024,180)
  c.fillStyle='#ffdf98';c.textAlign='center';c.font='600 112px sans-serif';c.fillText('N O V A',512,130)
  c.strokeStyle='#ffcb71';c.lineWidth=4
  for(const s of [-1,1])for(let j=0;j<4;j++){
   c.beginPath();c.moveTo(512+s*250,140);c.lineTo(512+s*(302+j*34),42+j*16);c.lineTo(512+s*500,42+j*16);c.stroke()
  }
 })
 // Brass-lined approach opens into a column-free central sightline.
 box(X,y-.095,-22.5,3.3,.19,12,oak)
 box(X,y+3.46,-22.55,3.3,.19,11.86,ebony)
 for(const s of [-1,1]){
  box(X+s*1.57,y+1.7,-22.5,.14,3.4,11.88,oak)
  for(let j=0;j<8;j++){
   box(X+s*1.48,y+1.72,-17.4-j*1.42,.035,3.32,.035,gold,true)
   box(X+s*1.43,y+1.79,-17.4-j*1.42,.12,.62,.13,0xffd894,true)
  }
  box(X+s*7.38,y+2.88,-28.13,11.72,5.85,.21,oak)
  box(X+s*13.27,y+2.89,-41.48,.22,5.85,26.87,oak)
 }
 box(X,y+4.62,-28.12,3.08,2.44,.2,oak)
 panel(X,y+2.51,-28.28,2.74,.56,sign('EXIT ↑','#ffdd88',2)).rotation.y=Math.PI
 box(X,y+2.88,-54.94,26.6,5.86,.22,ebony)
 box(X,y-.1,-41.5,26.6,.2,27,oak)
 box(X,y+5.91,-41.5,26.6,.2,27,0x432224)
 panel(X,y+.008,-41.5,26.5,26.86,carpet,-Math.PI/2)
 const aisle=panel(X,y+.019,-26.39,2.91,19.53,stoneFloor,-Math.PI/2)
 aisle.material=new T.MeshPhongMaterial({map:stoneFloor,specular:0xcba88b,shininess:49,emissive:0x614637,emissiveMap:stoneFloor})
 for(const s of [-1,1])box(X+s*1.44,y+.022,-26.42,.04,.01,19.46,gold,true)
 for(let i=0;i<15;i++)box(X,y+.021,-17.32-i*1.28,2.83,.006,.012,0xab8c72)
 for(let i=-3;i<=3;i++){
  const x=X+i*4.1,d=41.5+i*4.1
  box(x,y+5.68,-41.5,.24,.24,26.6,oak)
  box(x+.13,y+5.74,-41.5,.033,.028,26.6,0xffcd83,true)
  box(X,y+5.66,-d,26.4,.23,.23,oak)
  box(X,y+5.74,-d-.13,26.4,.025,.035,0xffcd83,true)
 }
 for(const s of [-1,1])for(const d of [29.6,35.2,42.1,48.6,53.7]){
  const x=X+9.48*s
  columnsN.push({x,d})
  part(group,rail,walnut,x,y+2.84,-d).scale.set(.82,5.66,.82)
  for(const h of [.19,.37,4.95,5.15,5.4])disc(x,h,d,h>5?.6:.48,.11,gold)
  box(x-s*.43,y+2.26,-d,.14,.72,.25,0xffca78,true)
 }
 // Polished island, backlit fluted glass and staggered brass/crystal crown.
 const band=(r,h,t,m)=>part(group,new T.CylinderGeometry(r,r,t,96,1,true),m,X,y+h,-D)
 disc(X,.64,D,2.89,1.28,oak)
 disc(X,1.3,D,2.92,.07,gold);disc(X,1.36,D,2.91,.07,0x502a49)
 band(4.01,.54,.97,new T.MeshBasicMaterial({map:amber}))
 const counter=part(group,new T.RingGeometry(3.64,4.13,96),new T.MeshPhongMaterial({map:stoneFloor,color:0x3a2024,specular:0xffc49a,shininess:39,side:T.DoubleSide}),X,y+1.11,-D)
 counter.rotation.x=-Math.PI/2
 band(4.13,1.07,.083,walnut)
 for(const h of [.09,.19,.98,1.035])trim(4.017,h,0xffca64)
 trim(2.93,1.35,0xffba7e)
 for(let i=0;i<88;i++){
  const {x,d}=orbit(i*Math.PI/44,2.99)
  const c=[0x347954,0xc36712,0x85211b,0xf4d095][i%4]
  disc(x,1.075,d,.049,.225,c);disc(x,1.225,d,.023,.105,c);disc(x,1.074,d,.051,.084,0xffe6b1)
 }
 for(const [r,h] of [[4.41,4.81],[3.55,4.49],[2.68,4.21],[1.69,3.99]]){
  band(r,h,.22,walnut)
  for(const dh of [-.117,.117])trim(r,h+dh,0xffce76,.033)
  for(let i=0;i<Math.ceil(r*53);i++){
   const p=orbit(i*Math.PI*2/Math.ceil(r*53),r-.07)
   const len=.22+.24*(.5+.5*Math.sin(i*2.37))
   box(p.x,y+h-.12-len/2,-p.d,.043,len,.043,[0xffca88,0xfff7e8,0xad693b,0xffe1b3][i%4],true)
  }
 }
 band(4.39,5.29,.74,new T.MeshBasicMaterial({map:mark,side:T.DoubleSide})).material.map.repeat.set(5,1)
 mark.wrapS=T.RepeatWrapping
 // Cylinder UV seam faces the entrance. Centre a wordmark over the aisle.
 mark.offset.x=.5;trim(4.4,5.66,0xffdc92)
 for(let i=0;i<24;i++){
  const {x,d}=orbit(i*Math.PI/12,4.49)
  disc(x,4.56,d,.115,.24,ebony)
  box(x,y+4.436,-d,.135,.018,.135,[0xff88bd,0x9086fd,0xffda92][i%3],true)
 }
 function chair(x,d,yaw,h=.76){
  novaChairs.push({x,d})
  disc(x,.055,d,.285,.095,gold);disc(x,h*.5,d,.052,h,gold)
  disc(x,h-.093,d,.305,.065,gold)
  disc(x,h-.025,d,.313,.12,0x901d39)
  const back=part(group,rounded,hideMaterial.clone(),x-.273*Math.sin(yaw),y+h+.247,-d-.273*Math.cos(yaw))
  back.material.color.set(0x78112d);back.scale.set(.56,.48,.105);back.rotation.y=yaw
 }
 for(let i=0;i<28;i++){
  if(i===0||i===1||i===27||i%7===0)continue
  const a=i*Math.PI/14,{x,d}=orbit(a,4.79)
  chair(x,d,a+Math.PI)
  if(i%3!==0)novaGuests.push({x,d,yaw:a+Math.PI,kind:'seated'})
  else seats.push({sofa:false,x:5+d,z:venues[7].z+x,top:y+.795,yaw:a+Math.PI,angle:0,range:1.12,nova:true})
 }
 // Every side and rear cabinet is a working slot terminal.
 function machine(x,d,yaw,k){
  const u=Math.sin(yaw),v=Math.cos(yaw)
  cabinets.push({x,d,i:2,name:'Slots'})
  const w=(a,h,b,width,height,depth,col,lit=false)=>{
   box(x+u*b+v*a,y+h,-d+v*b-u*a,Math.abs(v)<.1?depth:width,height,Math.abs(v)<.1?width:depth,col,lit)
  }
  w(0,1.24,0,1.01,2.48,.69,ebony)
  w(0,.88,.39,1,.17,.39,0x512939)
  w(0,.98,.51,.94,.025,.117,gold,true)
  for(let j=0;j<5;j++)w((j-2)*.152,1.005,.49,.094,.025,.092,[0xdd1747,0x254afb,0xffcd42][j%3],true)
  for(const a of [-.47,.47])w(a,1.74,.35,.027,1.51,.032,[0x549bff,0xff2064,0xbf6aff][k%3],true)
  w(0,2.49,0,1.02,.055,.69,gold)
  w(0,2.57,0,.19,.12,.12,0xff882e,true)
  panel(x+u*.352,y+1.735,-d+v*.352,.897,1.49,screens[k%3]).rotation.y=yaw
  const sx=x+u*1.02,sd=d-v*1.02
  chair(sx,sd,yaw+Math.PI,.65)
  if(k%3===1)novaGuests.push({x:sx,d:sd,yaw:yaw+Math.PI,kind:'seated'})
 }
 for(const s of [-1,1])for(let i=0;i<19;i++)machine(X+s*12.55,30+i*1.24,-s*Math.PI/2,i+(s+1))
 for(let i=0;i<18;i++)machine(X+(i-8.5)*1.19,54.26,0,i)
 const felt=paint(768,768,c=>{
  c.fillStyle='#075344';c.fillRect(0,0,768,768)
  c.strokeStyle='#eec77b';c.lineWidth=4;c.beginPath();c.arc(384,384,346,0,7);c.stroke()
  c.fillStyle='#ffd88b';c.textAlign='center';c.font='bold 59px serif';c.fillText('N O V A',384,350)
  for(let i=-2;i<=2;i++)c.strokeRect(346+118*i,456-15*i*i,77,117)
 })
 const wheel=paint(512,512,c=>{
  for(let i=0;i<37;i++){
   const a=i*2*Math.PI/37
   c.save();c.translate(256,256);c.rotate(a);c.fillStyle=i===0?'#006944':i%2?'#b70e26':'#141019'
   c.fillRect(-19,-255,38,120);c.fillStyle='white';c.font='bold 23px serif';c.textAlign='center';c.fillText(String(i),0,-211);c.restore()
  }
 })
 for(const {x,d,name,i} of pits){
  disc(x,.1,d,.77,.17,oak);disc(x,.46,d,.42,.78,gold)
  disc(x,.87,d,1.21,.21,oak);disc(x,.98,d,1.205,.034,gold)
  const surface=part(group,new T.CircleGeometry(1.17,48),new T.MeshBasicMaterial({map:felt}),x,y+1.002,-d)
  surface.rotation.x=-Math.PI/2
  const rim=part(group,new T.TorusGeometry(1.19,.07,8,48),hideMaterial.clone(),x,y+.99,-d)
  rim.material.color.set(0x442027);rim.rotation.x=Math.PI/2
  for(let j=0;j<15;j++){
   const a=j*.138-1,xx=x+.94*Math.sin(a),dd=d+.94*Math.cos(a)
   const h=.04+j%5*.027
   disc(xx,1.006+h/2,dd,.051,h,[0xed2343,0x193266,0xffe9cc,0x31a262][j%4]);disc(xx,1.01+h,dd,.031,.007,0xffdd97)
  }
  if(i===0||i===7){
   disc(x,1.08,d,.626,.14,oak);disc(x,1.16,d,.607,.025,gold)
   const top=part(group,new T.CircleGeometry(.58,60),new T.MeshBasicMaterial({map:wheel}),x,y+1.18,-d)
   top.rotation.x=-Math.PI/2
   disc(x,1.185,d,.32,.035,oak);disc(x,1.31,d,.054,.29,gold);disc(x,1.44,d,.16,.031,gold)
  }else if(i===2){
   box(x,y+1.45,-d,.42,.88,1.04,ebony)
   for(let k=-1;k<=1;k++)panel(x+.217,y+1.46,-d+k*.318,.308,.84,screens[k+1]).rotation.y=Math.PI/2
  }else for(let k=0;k<4;k++){
   box(x-.315+k*.21,y+1.01,-d,.18,.012,.29,0xfff3e3)
   disc(x-.315+k*.21,1.02,d,.039,.008,k%2?0x151515:0xcd1234)
  }
  const plaque=paint(512,112,c=>{
   c.fillStyle='#27151a';c.fillRect(0,0,512,112);c.strokeStyle='#ffc968';c.strokeRect(4,4,504,104)
   c.fillStyle='#ffe09a';c.textAlign='center';c.font='bold 54px serif';c.fillText(name.toUpperCase(),256,76,478)
  })
  panel(x,y+1.2,-d+.78,.91,.201,plaque)
  novaGuests.push({x,d:d+1.56,yaw:0,kind:'dealer'})
  for(const a of [-1.62,1.62,-.78,.78]){
   const sx=x+1.68*Math.sin(a),sd=d-1.68*Math.cos(a)
   chair(sx,sd,a+Math.PI,.57)
   if(a!==.78)novaGuests.push({x:sx,d:sd,yaw:a+Math.PI,kind:'player'})
  }
 }
 for(let i=0;i<6;i++){
  const a=(i+.5)*Math.PI/3
  novaGuests.push({...orbit(a,3.37),yaw:a,kind:'staff'})
 }
 for(let i=0;i<18;i++){
  const a=i*2.4
  const p=orbit(a,6.3+i%4*.67)
  if(Math.abs(p.x-X)>1.5&&casinoRoute(p.x,p.d)&&!pits.some(t=>Math.hypot(t.x-p.x,t.d-p.d)<2.38))
   novaGuests.push({...p,yaw:a+1.1,kind:'guest'})
 }
 finish()
 // Only include the stage, lights and bar in the aisle's reflection pass.
 if(!compact){
  group.traverse(m=>{if(m.isMesh)m.layers.enable(2)})
  const mirror=new Reflector(new T.PlaneGeometry(2.8,18.7),{textureWidth:512,textureHeight:320,color:0x999999,multisample:0})
  if(!hdr)mirror.getRenderTarget().texture.type=T.UnsignedByteType
  mirror.camera.layers.set(2);mirror.rotation.x=-Math.PI/2
  mirror.position.set(X,y+.027,-26.78)
  Object.assign(mirror.material,{transparent:true,opacity:.24,depthWrite:false})
  mirror.material.fragmentShader=mirror.material.fragmentShader.replace('gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );','gl_FragColor = vec4( blendOverlay( base.rgb, color ), 0.23 );')
  group.add(mirror)
 }
}
const loungeTables=[[1.66,19],[2.18,21.35],[1.52,23.3]]
function velvetRoute(x,d){
 if(d<17.15)return clubRoute(x,d)
 if(Math.abs(x)>3.48||d>27.46)return false
 if(x< -1.63&&d>18.1&&d<23.7)return false
 if(d>23.82&&Math.abs(x)>2.14)return false
 if(d>24.98&&d<26.97&&Math.abs(Math.abs(x)-1.06)<.86)return false
 return !loungeTables.some(([a,b])=>Math.abs(x-a)<1.07&&Math.abs(d-b)<.65)
}
function velvetRoom(group,room){
 const y=basementY,navy=0x10254a,brass=0xcd9246,red=0xa2133b
 const {place,finish}=furnitureBatch(group)
 const round=(x,h,d,w,t,c)=>place(metalMaterial,x,y+h,-d,w,t,w,c)
 for(const s of [-1,1]){
  box(s*3.94,y+2,-22.29,.15,4.1,11.42,navy)
  box(s*3.84,y+3.47,-22.29,.12,1.08,11.4,0x131222)
  box(s*3.81,y+.11,-22.29,.08,.2,11.4,brass)
 }
 for(let i=0;i<9;i++)box(0,y+3.91,-17.25-i*1.25,7.8,.16,.12,0x100d17)
 for(let i=0;i<12;i++)for(let j=0;j<18;j++){
  box((i-5.5)*.65,y+.006,-16.95-j*.621,.645,.014,.616,(i+j)%2?0xe6dbca:0xb57a49)
 }
 // Fluted brass counter and arched bottle alcoves.
 box(-2.99,y+.53,-20.9,.73,1.06,5.16,0x632e1c)
 box(-2.97,y+1.11,-20.9,.97,.12,5.28,0x362232)
 for(let j=0;j<55;j++)round(-2.6,.54,18.41+j*.092,.046,1.03,brass)
 for(const h of [.12,1.04])box(-2.56,y+h,-20.9,.04,.034,5.13,0xff982a,true)
 for(const d of [19.56,22.24]){
  const arch=part(group,new T.TorusGeometry(.9,.036,8,40,Math.PI),agedBrass,-3.55,y+1.99,-d)
  arch.rotation.y=Math.PI/2
  for(let j=0;j<3;j++){
   const h=1.24+j*.46
   box(-3.68,y+h,-d,.34,.04,1.82,brass)
   box(-3.5,y+h,-d,.02,.015,1.8,0xffae52,true)
   for(let k=0;k<10;k++){
    const z=d+(k-4.5)*.166,t=.95+.11*((k+j)%3)
    const c=[0x47280c,0x185135,0x95410e,0x243759][(k+j)%4]
    round(-3.65,h+.115*t,z,.094,.2*t,c)
    round(-3.65,h+.25*t,z,.041,.1*t,c)
    round(-3.65,h+.303*t,z,.045,.023,brass)
    round(-3.65,h+.104*t,z,.097,.083,k%2?0xffd296:red)
   }
  }
 }
 panel(-3.47,y+2,-20.9,.74,.55,sign('VELVET','#ffbd62',0)).rotation.y=Math.PI/2
 function stool(x,d,yaw){
  round(x,.76,d,.455,.07,brass)
  round(x,.83,d,.45,.115,red)
  for(const a of [-1,1])for(const b of [-1,1])round(x+a*.135,.38,d+b*.135,.031,.76,brass)
  const hoop=part(group,ring,agedBrass,x,y+.28,-d)
  hoop.scale.setScalar(3.55);hoop.rotation.x=Math.PI/2
  seats.push({sofa:false,x:5+d,z:room.z+x,top:y+.89,yaw,angle:-.52,range:.93})
 }
 for(let i=0;i<6;i++)stool(-2.04,18.91+i*.79,Math.PI)
 for(const [x,d] of loungeTables){
  round(x,.035,d,.55,.05,brass);round(x,.54,d,.087,1.06,brass)
  round(x,1.065,d,.87,.05,brass);round(x,1.1,d,.86,.04,0x21162c)
  for(const s of [-1,1])stool(x+s*.65,d,s>0?Math.PI:0)
 }
 // Three risers follow clubHeight. Chrome poles span the deck to the rig.
 for(let i=0;i<3;i++){
  const d=24.1+i*.35
  box(0,y+.07+i*.14,-(d+27.9)/2,5.15,.14,27.9-d,0x351423)
  box(0,y+.114+i*.14,-d,5.12,.024,.021,0xff1736,true)
 }
 const ruby=new T.MeshBasicMaterial({color:0xff0b29})
 for(let j=0;j<53;j++)round((j-26)*.136,2.16,27.69,.18,3.54,j%2?0x700f28:0x420821)
 for(const r of [2.36,2.53]){
  part(group,new T.TorusGeometry(r,.027,8,64,Math.PI),ruby,0,y+1.34,-27.41)
  for(const s of [-1,1])box(s*r,y+.88,-27.41,.05,.94,.05,0xff142a,true)
 }
 panel(0,y+2.98,-27.34,2.36,.66,sign('VELVET','#ffae69',2))
 const chrome=new T.MeshPhongMaterial({color:0xdde3f1,envMap:barEnv,reflectivity:.55,shininess:105})
 for(const s of [-1,1]){
  const x=s*1.06
  part(group,rail,chrome,x,y+2.2,-26).scale.set(.052,3.56,.052)
  round(x,.44,26,.25,.04,brass)
  for(const d of [19,22,25]){
   round(x,3.68,d,.25,.32,0x191525)
   part(group,rail,new T.MeshBasicMaterial({color:d===25?0xff90ae:0xffdaa2}),x,y+3.51,-d).scale.set(.19,.019,.19)
  }
 }
 finish()
}
function performVelvet(room,time){
 if(!room.lower.visible)return
 for(const {n,x,variant,rest} of room.troupe){
  const t=time+variant*2.4,angle=.96*time+.52*Math.sin(t*1.57)+variant*Math.PI
  const actor=n.resident,limb=n.limbs[1],lift=.5+.5*Math.sin(t*2.2)
  actor.rotation.y=angle
  actor.position.set(x-.4*Math.cos(angle),basementY+.43,-26+.4*Math.sin(angle))
  n.idleNPC(t)
  for(let i=0;i<2;i++){
   const leg=n.limbs[i],bend=i?.23+.96*lift:.08
   leg.hip.rotation.x=-bend*.67;leg.knee.rotation.x=bend;leg.ankle.rotation.x=-bend*.33
   leg.hip.rotation.z=i?.13:-.1-.23*lift
  }
  const free=n.limbs[0]
  free.arm.rotation.z=rest[0]-.84-.74*Math.sin(t*1.58)
  free.arm.rotation.x=-.43*Math.cos(t*1.34);free.elbow.rotation.x=-.4
  // Solve shoulder and elbow in local bind space to keep the palm on the pole.
  const {arm,elbow}=limb,reach=n.reach.clone()
  const target=arm.parent.worldToLocal(room.lower.localToWorld(new T.Vector3(x,basementY+2.12+.105*lift,-26))).sub(arm.position)
  const a=elbow.position.length(),b=reach.length(),span=Math.min(target.length(),a+b-.001)
  const along=(span*span+a*a-b*b)/(2*span)
  target.normalize()
  const upper=new T.Vector3(0,0,-1)
  upper.addScaledVector(target,-upper.dot(target)).normalize().multiplyScalar(Math.sqrt(Math.max(0,a*a-along*along))).addScaledVector(target,along)
  arm.quaternion.setFromUnitVectors(elbow.position.clone().normalize(),upper.clone().normalize())
  elbow.quaternion.setFromUnitVectors(reach.normalize(),target.multiplyScalar(span).sub(upper).normalize().applyQuaternion(arm.quaternion.clone().invert()))
 }
}
function buildBasement(room){
 const teal=0x445aff,pink=0xff0759,ink=0x22192f
 const portal=paint(768,200,c=>{
  c.fillStyle='#100e21';c.fillRect(0,0,768,200)
  c.strokeStyle=teal;c.lineWidth=8;c.strokeRect(6,6,756,188)
  c.textAlign='center';c.fillStyle='white';c.font='900 81px sans-serif'
  c.fillText('UNDERGROUND',384,99,698)
  c.fillStyle=teal;c.font='bold 45px sans-serif';c.fillText(room.casino?'↓   B1   •   CASINO   ↓':room.velvet?'↓   B1   •   LIVE STAGE   ↓':'↓   B1   •   PARTY   ↓',384,163)
 })
 if(room.casino)panel(0,2.49,.15,2.19,.51,sign('CASINO ↓','#ffcc55',2))
 panel(2.48,2.765,-8.73,2.25,.56,portal)
 panel(2.46,2.76,-6.24,2.13,.54,portal)
 for(const s of [-1,1]){
  // Open steel grille leaves folded against the passage walls.
  const x=2.48+s*1.035
  box(x,1.46,-8.82,.125,2.6,.16,ink)
  box(x,1.46,-8.725,.041,2.54,.025,teal,true)
  for(let j=0;j<7;j++)box(x,1.28,-8.61+j*.142,.033,2.15,.033,0x987451)
  for(const h of [.26,1.18,2.34])box(x,h,-8.25,.055,.068,1.03,0xb48a59)
  box(x-s*.06,.2,-7.07,.036,.014,3.4,teal,true)
 }
 box(2.48,.09,-9.13,2.24,.2,.58,0x4c3b50)
 box(2.48,2.85,-8.99,2.2,.71,.24,ink)
 const group=new T.Group()
 room.front.add(group)
 const parent=origin,streetBatches=batches
 origin=group;batches=new Map()
 // Stair treads, recessed step lights, sloping rails and ceiling.
 for(let j=0;j<20;j++){
  const y=.19-(j+1)*.18,d=stairTop+(j+.5)*.36
  box(2.48,y-.12,-d,2.3,.24,.362,j%2?0x433954:0x342c45)
  box(2.48,y-.014,-d+.171,2.12,.032,.021,j%4?teal:pink,true)
  for(const s of [-1,1]){
   box(2.48+s*.977,y+.007,-d,.056,.017,.34,teal,true)
   if(j%3===0)box(2.48+s*.96,y+.47,-d,.045,.94,.045,0xba904a)
  }
 }
 for(const s of [-1,1]){
  box(2.48+s*1.14,-.27,-12.96,.14,6.65,8.02,ink)
  const rail=part(group,rounded,agedBrass,2.48+s*.96,-.71,-13)
  rail.scale.set(.074,.074,8.14);rail.rotation.x=-Math.atan(.5)
  for(let j=0;j<6;j++){
   const d=9.65+1.24*j
   box(2.48+s*1.06,clubHeight(d)+1.6,-d,.04,.69,.045,j%2?pink:teal,true)
  }
 }
 const lid=part(group,cube,new T.MeshLambertMaterial({color:ink}),2.48,1.2,-13)
 lid.scale.set(2.37,.17,8.81);lid.rotation.x=-Math.atan(.5)
 // Lower landing, dance floor and the walls around the stair opening.
 const y=basementY
 if(!room.casino)box(0,y-.115,-22.25,8,.23,11.32,0x221b32)
 box(-1.32,y+1.98,-16.7,5.36,4,.2,ink)
 if(!room.casino)box(0,y+4.11,-22.27,8,.19,11.5,0x181323)
 if(!room.casino)box(0,y+2,-27.98,8.05,4.12,.2,ink)
 box(2.48,y+3.54,-16.92,2.31,1.04,.16,ink)
 const exit=paint(512,128,c=>{
  c.fillStyle='#101626';c.fillRect(0,0,512,128)
  c.textAlign='center';c.fillStyle=teal;c.font='bold 68px sans-serif'
  c.fillText('↑  STREET',256,89)
 })
 panel(2.48,y+3.48,-17.02,1.94,.62,exit).rotation.y=Math.PI
 if(room.casino)casinoHall(group)
 else if(room.velvet)velvetRoom(group,room)
 else{
 const parquet=panel(0,y+.006,-22.23,7.78,11.2,timber,-Math.PI/2)
 parquet.material=new T.MeshPhongMaterial({map:timber,shininess:35,specular:0x715477})
 parquet.material.color.set(0x492038)
 for(const s of [-1,1]){
  box(3.94*s,y+2,-22.29,.15,4.1,11.42,ink)
  for(let j=0;j<13;j++){
   const d=17.34+j*.831
   box(s*3.82,y+2,-d,.12,3.99,.21,0x45314b)
   if(j%3===0)box(s*3.73,y+3.54,-d,.13,.048,.14,0xce125d,true)
  }
  box(s*3.69,y+.09,-22.25,.056,.038,11.24,pink,true)
  for(let h=0;h<3;h++){
   box(s*2.97,y+.46+h*.91,-25.07,1.06,.9,.94,0x120f1b)
   panel(s*2.97,y+.46+h*.91,-24.588,.87,.87,woofer)
  }
  spill(s*2,y+.028,-23.51,4,5,s>0?pink:teal,true)
 }
 // Walkable stage with a low DJ console at the rear.
 for(let j=0;j<3;j++){
  const d=24.1+j*.35
  box(0,y+.07+j*.14,-(d+27.9)/2,5.08,.14,27.9-d,0x422739)
  box(0,y+.11+j*.14,-d,5.05,.028,.016,j===1?pink:teal,true)
 }
 panel(0,y+2.43,-27.84,4.77,1.61,sign('WOOD BALL   B1',teal,0))
 for(let i=0;i<17;i++){
  const height=.33+Math.abs(Math.sin(i*1.34))*1.53
  box((i-8)*.415,y+.45+height/2,-27.87,.2,height,.037,i%3?pink:teal,true)
 }
 // The DJs face the dance floor. Both sides of the desk stay open.
 box(0,y+.925,-25.54,2.68,1.01,.69,0x160f22)
 box(0,y+1.442,-25.54,2.78,.074,.77,0x24162d)
 for(const h of [.5,1.38])box(0,y+h,-25.18,2.69,.029,.022,pink,true)
 const monitor=paint(512,288,c=>{
  c.fillStyle='#091124';c.fillRect(0,0,512,288)
  for(let i=0;i<160;i++){
   for(let j=0;j<2;j++){
    c.fillStyle=j?'#ff4080':'#36ebff'
    const a=4+32*Math.abs(Math.sin(i*.93+j)*Math.cos(i*.21))
    c.fillRect(14+i*3,54+j*86-a,2,a*2)
   }
  }
  for(let j=0;j<7;j++){
   c.fillStyle=j===3?'#368bba':'#607290'
   c.fillRect(14,191+j*13,280+100*Math.cos(j*3),6)
  }
  c.fillStyle='#fff';c.font='bold 32px monospace';c.fillText('128',417,260)
 })
 for(const s of [-1,1]){
  const cx=.94*s
  box(s*1.44,y+1.4,-25.58,.19,.16,.91,0x240f1a)
  box(s*1.44,y+1.49,-25.58,.035,.02,.91,0xff0026,true)
  box(s*.675,y+1.53,-25.145,1.35,.025,.031,0xff0535,true)
  for(let j=0;j<6;j++)for(let k=0;k<4;k++)
   box(s*(.27+.05*k),y+1.51,-25.82+.061*j,.038,.02,.043,[pink,teal,0xff9317,0x17ffac][k],true)
  box(cx,y+1.512,-25.59,.86,.064,.55,0x080912)
  const jog=part(group,rail,metalMaterial,cx,y+1.558,-25.59)
  jog.scale.set(.325,.036,.325)
  const edge=part(group,ring,new T.MeshBasicMaterial({color:s<0?teal:pink}),cx,y+1.575,-25.59)
  edge.rotation.x=Math.PI/2;edge.scale.setScalar(2.47)
  for(let i=0;i<4;i++)for(let j=0;j<3;j++)
   box(cx+s*(.202+i*.047),y+1.554,-25.78+j*.057,.036,.013,.044,[teal,pink,0xffba48][j],true)
  box(cx,y+1.63,-25.28,.052,.3,.045,0x11131c)
  box(cx,y+1.833,-25.29,.56,.33,.035,0x141626)
  panel(cx,y+1.833,-25.312,.536,.303,monitor).rotation.y=Math.PI
  for(let j=0;j<5;j++){
   const x=s*(.03+j*.043)
   box(x,y+1.49,-25.6,.014,.016,.34,0x666478)
   box(x,y+1.512,-25.64+.09*Math.cos(j*4),.031,.022,.061,0xf1eeee)
   for(let k=0;k<4;k++)box(x,y+1.5,-25.34-k*.034,.024,.014,.02,k<3?teal:pink,true)
  }
 }
 for(const s of [-1,1]){
  panel(3.42*s,y+3.14,-20.78,1.2,.81,sign('DJ',pink,2)).rotation.y=-s*2.39
 }
 box(-.74,y+2.62,-17.02,4.1,.13,.51,0x21101a)
 box(-.74,y+2.68,-17.29,4.1,.025,.025,0x9c1641,true)
 for(let i=0;i<13;i++)box(-2.72+i*.33,y+3,-17.22,.035,.65,.035,ink)
 box(-.74,y+3.32,-17.22,4.1,.045,.05,ink)
 // Side bar.
 box(-3.22,y+.55,-20.88,.86,1.1,4.5,0x573146)
 box(-3.22,y+1.14,-20.88,1,.08,4.64,0xc39268)
 box(-2.773,y+1.02,-20.88,.045,.045,4.5,teal,true)
 for(let i=0;i<3;i++)box(-3.68,y+1.53+i*.52,-20.88,.27,.042,4.51,0x782146,true)
 room.beams=[]
 const haze=paint(64,128,c=>{
  const grad=c.createLinearGradient(0,0,0,128)
  grad.addColorStop(0,'#fff');grad.addColorStop(.73,'#ddd');grad.addColorStop(1,'#000')
  c.fillStyle=grad;c.fillRect(0,0,64,128)
 })
 for(let i=0;i<12;i++){
  const tone=i<8?0x485fff:0xff104f
  const pivot=new T.Group()
  pivot.position.set(i<8?(i-3.5)*.91:(i-9.5)*2.12,y+3.97,i<8?-21.28:-19.53)
  group.add(pivot);room.beams.push(pivot)
  for(const r of [.035,.078,.166]){
   part(pivot,new T.CylinderGeometry(r,r*1.55,3.48,12,1,true),
    new T.MeshBasicMaterial({color:tone,map:haze,transparent:true,opacity:r<.04?.54:r<.1?.2:.064,
     blending:T.AdditiveBlending,depthWrite:false}),0,-1.74,0)
  }
 }
 }
 flush(group);origin=parent;batches=streetBatches
 room.lower=group
}
// VOLT and XS retain their original street doorways. Interior coordinates look down local -Z.
function buildLounge(room,solid){
 const g=room.front
 room.lounge=true
 const volt=room.volt,layer=volt?4:3
 const stageD=10.36
 if(volt)room.roundStage={d:stageD,r:1.63}
 room.lower=new T.Group();g.add(room.lower)
 const {place,finish}=furnitureBatch(g)
 const gold=0xe6ad65,coal=0x13111b,red=0x891431
 const tube=(x,y,d,r,h,c)=>place(metalMaterial,x,y,-d,2*r,h,2*r,c)
 const brass=new T.MeshPhongMaterial({color:gold,envMap:barEnv,reflectivity:.3,shininess:85})
 const lit=new T.MeshBasicMaterial({color:0xffce78})
 const map=(name,u=1,v=1)=>photo('./assets/'+(volt&&name!=='shelf'&&name!=='wall'?'volt':'xs')+'/'+name+'.webp',u,v)
 const stone=map('stone',3,5),walnut=volt?map('glass',6,1):map('wall',3,1),shelf=map('shelf',2,1)
 const black=new T.MeshPhongMaterial({map:stone,specular:0x988daa,shininess:64})
 box(0,.219,-7.98,8,.44,14.14,coal)
 box(0,5.19,-9.5,8,.22,11.1,coal)
 box(0,2.6,-15,8,5.2,.16,coal)
 for(const s of [-1,1]){
  box(s*2.78,1.7,-.1,2.01,2.96,.27,coal)
  box(s*1.774,1.7,-.1,.04,2.96,.31,gold,true)
  box(s*3.945,2.54,-7.49,.11,5.1,15,coal)
  const wall=panel(s*3.88,2.66,-8,13.94,4.41,walnut)
  wall.rotation.y=-s*Math.PI/2
  if(volt)wall.material.color.multiplyScalar(.19)
  for(let j=0;j<6;j++){
   const d=1.6+j*2.39
   box(s*3.82,2.47,-d,.1,4,.14,coal)
   box(s*3.754,2.43,-d,.03,3.91,.033,gold,true)
  }
 }
 const floor=panel(0,.445,-7.9,7.81,13.98,stone,-Math.PI/2)
 floor.material=black;floor.receiveShadow=true
 // Bar on the left with a service lane and backlit glass shelves.
 panel(-3.744,1.99,-4.76,6.82,2.52,shelf).rotation.y=Math.PI/2
 for(let j=0;j<3;j++){
  const h=1.33+j*.62
  box(-3.62,h,-4.76,.28,.039,6.83,coal)
  box(-3.46,h-.025,-4.76,.022,.022,6.8,gold,true)
  for(let k=0;k<36;k++){
   const d=1.52+k*.184,q=.19+.034*((j+k)%4),color=[0x965523,0x14362a,0x672518,0x467f71][(k+2*j)%4]
   tube(-3.602,h+.018+q/2,d,.056,q,color)
   tube(-3.602,h+.071+q,d,.025,.112,color)
   tube(-3.602,h+.128+q,d,.028,.022,gold)
   tube(-3.602,h+.136,d,.057,.086,k%3?0xe5cb9d:0x381f28)
  }
 }
 box(-2.27,.958,-4.75,.57,1.016,6.65,coal)
 const trim=panel(-1.974,.968,-4.75,6.65,.92,volt?map('glass',6,1):photo('./assets/nova/amber.webp',4,1))
 trim.rotation.y=Math.PI/2
 part(g,rounded,black,-2.25,1.49,-4.75).scale.set(.815,.102,6.8)
 for(const h of [.54,1.422])box(-1.96,h,-4.75,.035,.027,6.72,gold,true)
 solid(-2.93,4.69,2.14,7.06)
 addVotive(room,-2.16,1.541,4.35)
 for(let j=0;j<6;j++){
  const d=2.02+1.04*j
  tube(-1.54,.486,d,.25,.064,gold);tube(-1.54,.84,d,.047,.72,gold)
  tube(-1.54,1.164,d,.277,.084,gold);tube(-1.54,1.232,d,.28,.11,coal)
  place(hideMaterial,-1.275,1.399,-d,.091,.42,.49,0x33252a)
  solid(-1.54,d,.44,.49)
  if(j%2===0)seats.push({lounge:true,sofa:true,x:-5-d,z:room.z+1.54,top:1.29,yaw:0,range:1.21})
 }
 // Elevated velvet banquettes, semicircular backs and brass pedestal tables.
 box(2.67,.531,-5,2.43,.17,7.21,0x4a3033)
 box(1.45,.566,-5,.022,.038,7.22,gold,true)
 const fabric=volt?new T.MeshStandardMaterial({map:map('velvet'),roughness:.86}):hideMaterial
 for(const d of [2.62,5,7.38]){
  if(volt&&d<7){
   const divider=new T.MeshPhongMaterial({color:0x945844,transparent:true,opacity:.52,shininess:97})
   part(g,rounded,divider,2.97,2,-d-1.12).scale.set(1.52,1.84,.055)
   for(const x of [2.21,3.73])box(x,2,-d-1.12,.036,1.84,.06,gold)
   box(2.97,2.92,-d-1.12,1.54,.04,.06,gold)
   for(let j=0;j<20;j++)tube(2.25+.075*j,2,d+1.12,.007,1.78,0xa47b59)
  }
  place(hideMaterial,3.09,.885,-d,1.13,.53,2.16,red)
  for(let k=-4;k<=4;k++){
   const a=k*.325
   place(fabric,2.69+.91*Math.cos(a),1.32,-d+.98*Math.sin(a),.235,1.07,.353,volt?0xffeeee:k%2?red:0x74142d)
  }
  for(const offset of [-.39,.39])place(fabric,3.04,1.135,-d+offset,.887,.124,.775,volt?0xffffff:0x9e1834)
  solid(3.18,d,1.29,2.15)
  tube(2.084,.66,d,.356,.072,gold);tube(2.084,1.032,d,.067,.74,gold)
  tube(2.084,1.41,d,.473,.069,gold);tube(2.084,1.454,d,.468,.03,0x402939)
  solid(2.084,d,.87,.87)
  seats.push({lounge:true,sofa:true,x:-5-d+.375,z:room.z-3.016,top:1.2,yaw:0,range:2.12})
  if(volt&&d>7)continue
  tube(1.58,1.08,d+.97,.029,.98,gold);tube(2.51,1.08,d+.97,.029,.98,gold)
  box(2.045,1.56,-d-.97,.966,.034,.034,gold)
 }
 addVotive(room,2.23,1.469,5)
 // Full width stage and a separate, raised performance riser on each side.
 box(0,.834,-13.571,7.66,.776,2.713,coal)
 box(0,1.191,-12.202,7.68,.035,.031,gold,true)
 solid(0,13.55,7.9,2.76)
 const ledWall=panel(0,3.196,-14.847,6.58,3.59,map('led'))
 ledWall.material.color.multiplyScalar(1.36)
 box(0,1.751,-13.255,3.19,1.045,.72,coal)
 box(0,2.29,-13.255,3.22,.066,.804,0x423d54)
 box(0,2.27,-12.844,3.23,.02,.019,volt?0xff1832:0x4bcfff,true)
 for(const s of [-1,1]){
  if(!volt)tube(s*2.22,1.36,12.61,.694,.278,gold)
  if(!volt)tube(s*2.22,1.513,12.61,.677,.046,coal)
  for(let j=0;j<4;j++){
   box(s*3.335,1.601+j*.794,-13.44,.94,.775,1,0x080810)
   panel(s*3.335,1.601+j*.794,-12.93,.704,.704,woofer)
  }
  box(s*.995,2.51,-13.065,.54,.34,.038,0x343343)
  box(s*.995,2.52,-13.04,.072,.056,.005,0xbdeeff,true)
  tube(s*.55,2.337,13.295,.195,.04,0x151720)
  for(let k=0;k<6;k++)for(let j=0;j<4;j++)
   box(s*(.03+.043*k),2.36,-13.115-j*.068,.027,.034,.039,[gold,0x15ebff,0xbe48ed,0xe71440][j],true)
 }
 if(volt){
  const chrome=new T.MeshPhongMaterial({color:0xdce1ef,specular:0xffffff,shininess:105,envMap:barEnv,reflectivity:.57})
  const neon=new T.MeshBasicMaterial({color:0xff1022})
  neon.color.multiplyScalar(2)
  function ring(radius,y){
   const halo=part(g,new T.TorusGeometry(radius,.018,8,96),neon,0,y,-stageD)
   halo.rotation.x=Math.PI/2
  }
  for(const [radius,y] of [[room.roundStage.r,.545],[1.49,.745]]){
   part(g,new T.CylinderGeometry(radius,radius,.2,96),black,0,y,-stageD).receiveShadow=true
   ring(radius,y+.071)
   ring(radius,y-.073)
  }
  for(const side of [-1,1]){
   part(g,rail,chrome,side*.96,2.65,-stageD).scale.set(.046,3.61,.046)
   tube(side*.96,.862,stageD,.1,.033,0xbebebe)
  }
  for(let j=0;j<5;j++){
   const radius=1.12+.53*j,y=4.45+.075*j
   part(g,new T.CylinderGeometry(radius,radius,.36,96,1,true),
    new T.MeshPhongMaterial({color:0x660415,side:T.DoubleSide,shininess:47}),0,y+.18,-stageD)
   ring(radius,y)
  }
  for(const d of [3.1,4.8,6.5]){
   box(0,d<4?3.14:4.94,-d,6.6,.028,.038,0xff1026,true)
  }
 }else{
 // Nested luminous brass ceiling frames and a rotating mosaic mirror ball.
 for(let k=0;k<4;k++){
  const f=new T.Group();g.add(f)
  f.position.set(0,4.88-.105*k,-8.05);f.rotation.y=.18*(k-1.5)
  const w=5.55-.84*k,d=6.7-.95*k
  for(const s of [-1,1])for(const axis of [0,1]){
   const x=axis?s*w/2:0,z=axis?0:s*d/2
   part(f,cube,brass,x,0,z).scale.set(axis?.106:w,.141,axis?d:.106)
   part(f,cube,lit,x,-.074,z).scale.set(axis?.052:w,.018,axis?d:.052)
  }
 }
 const mosaic=paint(512,256,c=>{
  for(let i=0;i<64;i++)for(let j=0;j<32;j++){
   c.fillStyle=['#544775','#fff2c3','#8297d7','#392e51','#dddafa','#655875','#fdd37f'][Math.floor(Math.random()*7)]
   c.fillRect(i*8,j*8,7,7)
  }
 })
 room.ball=part(g,new T.SphereGeometry(.438,48,32),new T.MeshPhongMaterial({map:mosaic,envMap:barEnv,reflectivity:.3,shininess:64,emissiveMap:mosaic,emissive:0x84778b}),0,3.966,-7.95)
 tube(0,4.73,7.95,.02,.68,coal)
 }
 room.beams=[]
 const fade=paint(16,128,c=>{
  const grad=c.createLinearGradient(0,0,0,128);grad.addColorStop(0,'white');grad.addColorStop(1,'black')
  c.fillStyle=grad;c.fillRect(0,0,16,128)
 })
 for(let i=0;i<8;i++){
  const s=i%2?1:-1,d=5.25+Math.floor(i/2)*2.36
  const color=volt?(i%3?0xff0c1b:0xe1eaff):i%4===0||i%4===3?0x01dfff:0xae32ff
  const pivot=new T.Group();g.add(pivot);pivot.position.set(s*2.79,4.67,-d)
  part(pivot,rail,brass,0,0,0).scale.set(.253,.29,.253)
  part(pivot,rail,new T.MeshBasicMaterial({color}),0,-.158,0).scale.set(.211,.026,.211)
  for(const width of [.18,.37])part(pivot,new T.CylinderGeometry(.049,width,5.9,12,1,true),
   new T.MeshBasicMaterial({map:fade,color,transparent:true,blending:T.AdditiveBlending,opacity:width<.2?.245:.082,depthWrite:false}),0,-3.1,0)
  room.beams.push(pivot)
 }
 finish()
 g.traverse(m=>{if(m.isMesh)m.layers.enable(layer)})
 const mirror=new Reflector(new T.PlaneGeometry(7.73,13.7),{textureWidth:compact?256:512,textureHeight:compact?144:288,multisample:0})
 mirror.camera.layers.set(layer)
 if(!hdr)mirror.getRenderTarget().texture.type=T.UnsignedByteType
 mirror.rotation.x=-Math.PI/2;mirror.position.set(0,.449,-7.85)
 mirror.material.transparent=true;mirror.material.depthWrite=false
 mirror.material.fragmentShader=mirror.material.fragmentShader.replace('color ), 1.0 );','color ), 0.24 );')
 mirror.visible=false
 g.add(mirror);room.mirror=mirror
}

// Backyard coordinates are relative to PALM's existing shop entrance.
function roomPalmCrown(){
 // Curved palm leaves are batched into one geometry per crown.
 const pos=[],idx=[]
 for(let i=0;i<16;i++){
  const a=i*2.4,len=1.24+.59*Math.sin(i*4),h=.45+.35*Math.cos(i*3)
  for(let j=0;j<=16;j++){
   const t=j/16,w=.21*Math.sin(t*Math.PI)*(j%2?.69:1),r=t*len
   for(const s of [-1,0,1]){
    const n=pos.length/3
    pos.push(Math.cos(a)*r+Math.sin(a)*s*w,h*Math.sin(t*2.8)-t*t*.62-Math.abs(s*w)*.69,Math.sin(a)*r-Math.cos(a)*s*w)
    if(j&&s!==-1)idx.push(n-4,n-3,n,n,n-1,n-4)
   }
  }
 }
 const leaves=new T.BufferGeometry()
 leaves.setAttribute('position',new T.Float32BufferAttribute(pos,3));leaves.setIndex(idx);leaves.computeVertexNormals()
 const foliage=new T.MeshPhongMaterial({color:0x428335,side:T.DoubleSide,specular:0x79963d})
 return {leaves,foliage}
}
// TIDE extends into the open space behind the next storefront, keeping MOON's wall clear.
function buildTide(room,solid){
 const g=room.front
 room.beach=true
 room.lower=new T.Group();g.add(room.lower)
 const {place,finish}=furnitureBatch(g)
 const gold=0xffbd65,cream=0xffe4bf,bark=0x976033
 const art=(s,u=1,v=1)=>photo('./assets/tide/'+s+'.webp',u,v)
 const rod=(x,y,d,r,h,c)=>place(metalMaterial,x,y,-d,2*r,h,2*r,c)
 const guide=sign('BEACH ↗','#63ffed',0)
 panel(0,2.61,.19,2.15,.53,guide)
 panel(2.59,2.69,-7.02,1.94,.54,guide)
 panel(2.48,2.74,-9.21,2.03,.55,sign('EXIT','#ffce82',0)).rotation.y=Math.PI
 box(0,6.36,-9.15,8,6.14,.27,0x322637)
 for(const x of [1.42,3.55])box(x,1.69,-9,.046,2.55,.1,gold,true)
 const sand=art('sand',8,12)
 const beach=panel(4,.408,-23.4,16,22.2,sand,-Math.PI/2)
 beach.material=new T.MeshPhongMaterial({map:sand,bumpMap:sand,bumpScale:.015,color:0xd5bbab})
 beach.receiveShadow=true
 const boards=photo('./assets/palm/deck.webp',1,12)
 panel(2.63,.443,-19.91,1.65,21.85,boards,-Math.PI/2).material.color.set(0xc39881)
 box(0,.196,-10.71,8,.42,3.46,bark)
 const green=photo('./assets/palm/green.webp',7,1)
 for(const x of [-3.91,11.91]){
  panel(x,2.2,-22.1,20.5,3.8,green).rotation.y=x<0?Math.PI/2:-Math.PI/2
  box(x,1.03,-22.1,.08,1.26,20.4,0x31452c)
 }
 panel(7.93,2.29,-12.36,8,4,green).rotation.y=Math.PI
 const straw=new T.MeshPhongMaterial({map:art('straw',5,1),side:T.DoubleSide})
 const bamboo=art('bamboo',6,1)
 const lantern=new T.MeshBasicMaterial({color:0xffda94})
 const bulb=new T.SphereGeometry(.058,8,6)
 const cable=new T.MeshBasicMaterial({color:0x312322})
 for(const d of [14,20.6,26.2]){
  const path=[]
  for(let j=0;j<=28;j++){
   const x=-3.4+j*.51,y=4.98-1.36*Math.sin(Math.PI*j/28)
   path.push(new T.Vector3(x,y,-d))
   place(metalMaterial,x,y-.095,-d,.085,.152,.085,0xffdb81)
  }
  part(g,new T.TubeGeometry(new T.CatmullRomCurve3(path),32,.012,5),cable,0,0,0)
  for(const x of [-3.4,10.88])rod(x,2.68,d,.062,4.64,bark)
 }
 for(let i=0;i<9;i++)for(const x of [1.72,3.54]){
  const d=11.2+2.28*i
  rod(x,.62,d,.042,.41,bark)
  rod(x,.86,d,.108,.25,gold)
  box(x,.87,-d,.153,.18,.153,0xffdf8c,true)
  spill(x,.457,-d,1.48,1.48,0xffaf54,true)
 }
 // Bar hut with an overhanging thatch canopy.
 panel(8.1,2,-16.78,6.34,2.92,photo('./assets/xs/shelf.webp',2,1)).rotation.y=-Math.PI/2
 box(6.02,.96,-16.8,.82,1.06,6.44,bark)
 panel(5.59,.95,-16.8,6.44,1.02,bamboo).rotation.y=-Math.PI/2
 box(6,1.51,-16.8,1.04,.104,6.61,0x503122)
 box(5.46,1.44,-16.8,.025,.022,6.53,gold,true)
 for(const x of [5.55,8.23])for(const d of [13.56,20])rod(x,2.03,d,.074,3.26,bark)
 part(g,new T.CylinderGeometry(.37,1,1.27,4,1,false,Math.PI/4),straw,6.94,4.03,-16.8).scale.set(3.38,1,5.71)
 solid(6.9,16.8,2.94,6.7)
 for(let i=0;i<5;i++){
  const d=14.24+1.27*i
  rod(5.04,.84,d,.065,.84,bark);rod(5.04,1.236,d,.29,.14,0xd99048)
  part(g,bulb,lantern,5.89,2.93,-d).scale.set(3,4,3)
  rod(5.89,3.42,d,.015,.68,bark)
  solid(5.04,d,.48,.48)
  seats.push({tide:true,sofa:true,x:-5-d,z:room.z-5.04,top:1.307,yaw:Math.PI,range:1.14})
 }
 // Rough stone fire ring, tapered flame tongues and lounge seating.
 const rock=new T.MeshPhongMaterial({map:photo('./assets/palm/rock.webp')})
 const pebble=new T.DodecahedronGeometry(.215)
 for(let j=0;j<19;j++){
  const a=j*2*Math.PI/19
  part(g,pebble,rock,-.52+.88*Math.cos(a),.597,-16.61+.88*Math.sin(a)).rotation.y=a
 }
 solid(-.52,16.61,2.04,2.04)
 room.flames=[]
 const flameGeo=new T.ConeGeometry(.17,1,7)
 const fire=[0xff5909,0xffb72e,0xffec89].map(color=>new T.MeshBasicMaterial({color,transparent:true,opacity:.82,depthWrite:false,blending:T.AdditiveBlending}))
 for(let j=0;j<15;j++){
  const a=j*2.4,r=.58*Math.sqrt(j/15)
  const x=-.52+r*Math.cos(a),z=-16.61+r*Math.sin(a)
  room.flames.push(part(g,flameGeo,fire[j%3],x,.91,z))
  place(frameMaterial,x,.57,z,.15,.18,.64,0x4b2612)
 }
 for(const d of [16.61,20.81,23.69]){
  place(hideMaterial,-2.84,.66,-d,1.18,.5,2.51,cream)
  place(hideMaterial,-3.33,1.16,-d,.245,.9,2.55,cream)
  solid(-2.84,d,1.16,2.52)
  if(d>19){
   for(const x of [-3.61,-.77])for(const s of [-1,1]){
    rod(x,1.89,d+s*1.27,.043,2.99,bark)
    place(hideMaterial,x,1.95,-d+s*1.12,.13,2.75,.22,cream)
   }
   part(g,new T.CylinderGeometry(.42,1,.81,4,1,false,Math.PI/4),straw,-2.2,3.75,-d).scale.set(2.43,1,2.16)
  }
  rod(-2.07,.72,d-.98,.21,.59,bark)
  seats.push({tide:true,sofa:true,x:-5-d+.42,z:room.z+2.78,top:.91,yaw:0,range:1.35})
 }
 for(const d of [14.57,18.65]){
  place(hideMaterial,-.62,.675,-d,2.59,.52,.89,cream)
  solid(-.62,d,2.55,.88)
 }
 // Palms and suspended woven hammock.
 const crown=roomPalmCrown()
 for(const [x,d] of [[-3.12,13.8],[-3.23,19],[.1,21.4],[.1,24.32],[9.6,14.4],[10.8,21.8],[10.95,29.3],[-3.45,31]]){
  const h=4.5+.62*Math.sin(d)
  for(let j=0;j<21;j++)rod(x,.49+j*h/21,d,.175-j*.002,h/20,j%2?bark:0x73451d)
  part(g,crown.leaves,crown.foliage,x,h+.42,-d).rotation.y=d
  solid(x,d,.29,.29)
 }
 const sling=new T.PlaneGeometry(1.05,2.91,10,22),p=sling.attributes.position
 for(let i=0;i<p.count;i++){
  const a=p.getY(i)/1.46,b=p.getX(i)
  p.setXYZ(i,b*(1-.92*a*a),a*a*.86+b*b*.85,a*1.46)
 }
 sling.computeVertexNormals()
 part(g,sling,new T.MeshPhongMaterial({color:cream,side:T.DoubleSide}),.1,1.05,-22.86)
 solid(.1,22.86,.89,2.72)
 // DJ riser and dance deck.
 box(7.87,.468,-25.59,6.73,.125,7.45,0x5d413a)
 box(7.87,.83,-28.43,6.73,.61,1.72,0x141a22)
 box(7.87,1.68,-28.02,3.55,1.1,.56,0x151921)
 box(7.87,1.1,-27.54,6.72,.044,.032,0xff5633,true)
 panel(7.87,3.36,-29.25,6.72,4.55,sign('TIDE','#34ffef',0))
 solid(7.87,28.43,6.75,1.74)
 room.lasers=[]
 for(const x of [4.54,11.19]){
  rod(x,3.02,29.3,.1,5.31,0x242427)
  for(const y of [1.79,2.76]){
   box(x,y,-27.99,.78,.98,.85,0x191924)
   panel(x,y,-27.54,.68,.68,woofer)
  }
  for(let j=0;j<3;j++){
   const pivot=new T.Group();g.add(pivot);pivot.position.set(x,5.23,-28+j*.45)
   part(pivot,new T.CylinderGeometry(.045,.29,6.32,12,1,true),new T.MeshBasicMaterial({color:j===1?0xff4823:0x10ebff,transparent:true,opacity:.16,blending:T.AdditiveBlending,depthWrite:false}),0,-3.19,0)
   room.lasers.push(pivot)
  }
 }
 // Beach volleyball rally.
 for(const x of [-3.45,1.16])rod(x,1.76,28.33,.044,2.72,bark)
 for(let j=0;j<=24;j++)rod(-3.45+4.61*j/24,2.57,28.33,.008,.88,cream)
 for(let j=0;j<=6;j++)box(-1.145,2.13+j*.147,-28.33,4.61,j===6?.044:.012,.015,cream)
 solid(-1.145,28.33,4.61,.04)
 room.volley=part(g,new T.SphereGeometry(.135,20,14),new T.MeshPhongMaterial({color:0xffde5b}),-1,3,-28)
 // Rolling shore with highlights where waves break.
 const swell=art('surf',14,12)
 const sea=new T.PlaneGeometry(90,70,104,128)
 room.surfTime={value:0}
 const mat=new T.ShaderMaterial({
  uniforms:{tick:room.surfTime,seaMap:{value:swell}},
  vertexShader:`uniform float tick;
   varying vec2 coast;
   varying float lift;
   void main(){
    coast=vec2(position.x,35.-position.y);
    vec3 p=position;
    lift=.124*sin(2.*coast.y+2.3*tick+.48*p.x)+.044*cos(tick*4.+coast.y*3.-p.x);
    p.z+=lift;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
   }`,
  fragmentShader:`uniform float tick;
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
   }`
 })
 room.surf=part(g,sea,mat,4,.35,-68)
 room.surf.rotation.x=-Math.PI/2
 room.surf.frustumCulled=false
 room.skyline=panel(4,7.6,-99,191,65,photo('./assets/moon/bay.webp'))
 room.skyline.material.color.setScalar(.64)
 room.skyline.visible=room.surf.visible=false
 finish()
}
function tideTick(r,t){
 const u=(t/1.65)%2,v=u<1?u:2-u
 r.volley.position.set(-1.73+1.23*v,2.71+5.9*v*(1-v),-26.25-4.16*v)
 r.flames.forEach((m,i)=>{
  const h=(1.32-.048*i)*(.81+.22*Math.sin(t*11+i)+.17*Math.sin(t*17+i*7))
  m.scale.y=h;m.position.y=.59+h/2;m.rotation.z=.23*Math.sin(t*6+i)
 })
 r.lasers.forEach((m,i)=>{m.rotation.x=-.85+.22*Math.cos(t+i);m.rotation.z=(i<3?1:-1)*(.6+.31*Math.sin(t*1.5+i))})
 r.surfTime.value=t
 r.surf.position.z=-68+.47*Math.sin(1.5*t)
}

function buildPalm(room,solid){
 const g=room.front
 room.yard=true
 room.lower=new T.Group();g.add(room.lower)
 const {place,finish}=furnitureBatch(g)
 const gold=0xffbf68,mint=0x49ffcb
 const image=(name,u=1,v=1)=>photo('./assets/palm/'+name+'.webp',u,v)
 const green=image('green',5,1),rock=image('rock'),tiles=image('tile',1,3)
 const deck=new T.MeshPhongMaterial({map:image('deck',3,7),shininess:35,specular:0x99775a})
 const stone=new T.MeshPhongMaterial({map:rock,shininess:50})
 const cane=new T.MeshBasicMaterial({map:photo('./assets/nova/amber.webp',5,1)})
 function floor(x,d,w,l,y,mat){
  const m=panel(x,y,-d,w,l,null,-Math.PI/2)
  m.material=mat;m.receiveShadow=true
 }
 const rod=(x,y,d,r,h,c)=>place(metalMaterial,x,y,-d,r*2,h,r*2,c)
 const tealSign=sign('POOL PARTY','#59ffce',0)
 panel(0,2.58,.19,2.15,.53,tealSign)
 panel(2.53,2.72,-7,1.91,.52,tealSign)
 panel(2.5,2.72,-9.24,1.94,.56,sign('EXIT','#59ffce',0)).rotation.y=Math.PI
 for(const x of [1.42,3.54])box(x,1.66,-9,.065,2.49,.1,mint,true)
 box(2.48,2.9,-9,2.18,.063,.1,mint,true)
 box(0,5.68,-9.05,8,4.8,.24,0x37293a)
 for(const s of [-1,1]){
  box(3.97*s,2.13,-18.55,.09,5.8,19.1,0x18352b)
  panel(s*3.91,2.53,-18.54,18.95,4.46,green).rotation.y=-s*Math.PI/2
  box(3.85*s,.49,-18.6,.04,.04,18.7,gold,true)
 }
 box(0,2.46,-28,8,5.5,.25,0x09241b)
 panel(0,2.84,-27.85,7.8,4.88,image('green',2)).material.color.set(0x456354)
 // Open timber deck surrounds a recessed pool. Steps descend at the shop end.
 floor(0,11,7.92,4,.44,deck)
 floor(0,24,7.92,8,.44,deck)
 floor(-3,16.5,2,7,.44,deck);floor(2.2,16.5,3.6,7,.44,deck)
 floor(-.8,16.5,2.4,7,-.73,new T.MeshBasicMaterial({map:tiles}))
 for(const x of [-2,.4]){
  box(x,-.16,-16.5,.045,1.19,7,0x187e78)
  box(x,.44,-16.5,.105,.032,7,0xe6dcc5)
 }
 box(-.8,-.16,-20,2.4,1.19,.05,0x187e78)
 for(let j=0;j<6;j++){
  const y=.44-.167*(j+1)
  box(-.8,y-.1,-13.15-.3*j,2.39,.2,.3,0x52c5bb)
  box(-.8,y,-13.02-.3*j,2.39,.018,.02,0xcaffeb,true)
 }
 for(const x of [-1.83,.23]){
  const curve=new T.CatmullRomCurve3([[.44,12.64],[1.06,12.8],[.87,13.5],[.35,14.42],[-.54,14.64]].map(([y,d])=>new T.Vector3(x,y,-d)))
  part(g,new T.TubeGeometry(curve,28,.031,8),metalMaterial,0,0,0)
 }
 const clock={value:0}
 room.waterClock=clock
 const surfaceMat=new T.ShaderMaterial({
  uniforms:{tick:clock},transparent:true,depthWrite:false,side:T.DoubleSide,
  vertexShader:`varying vec2 st; uniform float tick;
   void main(){st=uv;vec3 p=position;p.z+=.013*sin(uv.x*24.+tick*2.)*cos(uv.y*54.-tick);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
  fragmentShader:`varying vec2 st; uniform float tick;
   void main(){vec2 p=st*vec2(18.,54.);float t=tick*.78;
    float a=sin(p.x+t+cos(p.y*1.31+t))+cos(p.y-t+sin(p.x*1.5-t));
    float f=pow(max(0.,1.-abs(a)*.83),6.);
    float b=pow(max(0.,sin(p.y*2.7+a*3.+t)),12.);
    gl_FragColor=vec4(vec3(.005,.51,.46)+vec3(.52,.47,.38)*(f+.55*b),.45+.26*f);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`
 })
 const water=part(g,new T.PlaneGeometry(2.4,7,32,64),surfaceMat,-.8,.386,-16.5)
 water.rotation.x=-Math.PI/2;water.renderOrder=2
 const mirror=new Reflector(new T.PlaneGeometry(2.39,6.99),{textureWidth:compact?256:512,textureHeight:compact?192:384,multisample:0})
 mirror.camera.layers.set(5)
 if(!hdr)mirror.getRenderTarget().texture.type=T.UnsignedByteType
 mirror.rotation.x=-Math.PI/2;mirror.position.set(-.8,.361,-16.5)
 mirror.material.transparent=true;mirror.material.depthWrite=false
 mirror.material.fragmentShader=mirror.material.fragmentShader.replace('color ), 1.0 );','color ), 0.52 );')
 mirror.visible=false;room.waterMirror=mirror;g.add(mirror)
 // Streams cascade over the rock lip into the left edge of the pool.
 const boulder=new T.DodecahedronGeometry(.58,1)
 for(let j=0;j<4;j++)for(let i=0;i<4;i++){
  const m=part(g,boulder,stone,-2.95,.63+j*.56,-12.66-i*.67)
  m.scale.set(1.46,.83,.99);m.rotation.y=j*7+i
 }
 const foam=new T.MeshBasicMaterial({color:0xcafef4,transparent:true,opacity:.51,depthWrite:false})
 room.falls=new T.InstancedMesh(rail,foam,128);g.add(room.falls)
 solid(-2.95,13.6,1.79,2.91)
 const {leaves,foliage}=roomPalmCrown()
 for(const [x,d] of [[-3.3,11.4],[3.27,11],[-3.52,15.24],[3.52,20.83],[-3.45,21.3],[3.46,26.8],[-3.46,26.8]]){
  const h=3.7+.52*Math.sin(d*2)
  for(let k=0;k<23;k++)rod(x,.48+k*h/23,d,.16-k*.002,h/22,k%2?0x795029:0x996543)
  part(g,leaves,foliage,x,h+.45,-d).rotation.y=d
  rod(x,.71,d,.39,.54,0x916841);solid(x,d,.66,.66)
 }
 for(const d of [16.85,19.37]){
  const ivory=0xfde4bd
  rod(-2.78,1.05,d-.93,.205,.168,0x856044)
  place(hideMaterial,-3.24,.71,-d,1.08,.55,2.2,ivory)
  place(hideMaterial,-3.69,1.17,-d,.22,.82,2.27,ivory)
  for(const s of [-1,1]){
   rod(-2.61,1.91,d+s*1.13,.046,2.91,0x8b5733)
   place(hideMaterial,-3.32,1.15,-d+s*.89,.58,.41,.26,0x24bca6)
  }
  box(-3.2,3.38,-d,1.54,.12,2.42,0x946137)
  box(-3.2,3.31,-d,1.46,.026,2.3,gold,true)
  solid(-3.27,d,1.08,2.23)
  seats.push({yard:true,sofa:true,x:5+d-.41,z:room.z-3.12,top:.99,yaw:0,range:1.25})
 }
 // Backlit bar with cane stools and hanging lamps.
 const shelf=panel(3.82,1.99,-16.36,7.02,2.81,photo('./assets/xs/shelf.webp',2,1))
 shelf.rotation.y=-Math.PI/2
 box(2.56,.96,-16.36,.67,1.04,7.04,0x804327)
 const face=panel(2.21,.96,-16.36,7,.96,null)
 face.material=cane;face.rotation.y=-Math.PI/2
 box(2.56,1.49,-16.36,.91,.104,7.15,0x124b43)
 box(2.1,1.43,-16.36,.018,.023,7.15,gold,true)
 solid(3.05,16.36,1.88,7.2)
 for(let i=0;i<6;i++){
  const d=13.48+i*1.14
  rod(1.79,.84,d,.057,.78,0xbb823e);rod(1.79,1.23,d,.27,.14,0xf5c67d)
  solid(1.79,d,.45,.45)
  seats.push({yard:true,sofa:true,x:5+d,z:room.z+1.79,top:1.3,yaw:0,range:1.03})
  rod(2.45,3.84,d,.014,1.68,0x392518)
  part(g,new T.SphereGeometry(.23,16,12),new T.MeshBasicMaterial({color:gold,wireframe:true}),2.45,3,-d).scale.y=1.39
  box(2.45,3,-d,.175,.29,.175,0xffebaf,true)
 }
 box(2.45,4.68,-16.36,.18,.18,7.36,0x71492f)
 box(0,.54,-24.96,7.77,.2,5.96,0x613922)
 floor(0,24.96,7.75,5.95,.648,deck)
 box(0,.623,-21.975,7.72,.032,.037,gold,true)
 box(0,1.19,-26.35,3.76,1.08,.73,0x102d24)
 box(0,1.75,-26.35,3.87,.065,.79,gold,true)
 for(const s of [-1,1]){
  rod(s*.58,1.81,26.32,.23,.06,0x161728)
  box(s*2.48,1.55,-26.24,.9,1.8,.9,0x16151a)
  for(const h of [1.1,1.98])panel(s*2.48,h,-25.77,.74,.74,woofer)
 }
 const logo=paint(1024,384,c=>{
  c.fillStyle='#062619';c.fillRect(0,0,1024,384);c.fillStyle='#fff1c6'
  c.shadowBlur=17;c.shadowColor='#ffac41';c.font='bold 197px sans-serif';c.textAlign='center';c.fillText('PALM',512,325)
  c.strokeStyle='#59ffbc';c.shadowColor='#20ff99';c.lineWidth=6
  for(let i=0;i<8;i++){c.beginPath();c.moveTo(354+i*33,142-i*10);c.lineTo(437+i*25,75-i*6);c.lineTo(650,44);c.stroke()}
 })
 panel(0,3.57,-27.79,5.13,1.94,logo)
 room.rays=[]
 for(const d of [22.2,25.8]){
  box(0,5.18,-d,8,.15,.18,0x201827)
  for(const x of [-3,-1,1,3]){
   const pivot=new T.Group();g.add(pivot);pivot.position.set(x,5.07,-d)
   part(pivot,new T.CylinderGeometry(.033,.24,4.5,12,1,true),new T.MeshBasicMaterial({color:Math.abs(x)>2?0x09ebd9:0xa346ff,transparent:true,opacity:.18,blending:T.AdditiveBlending,depthWrite:false}),0,-2.25,0)
   room.rays.push(pivot)
  }
 }
 finish()
 g.traverse(o=>{if(o.isMesh&&o!==mirror)o.layers.enable(5)})
}
function tickPalm(room,time){
 room.waterClock.value=time
 room.rays.forEach((p,i)=>{p.rotation.z=.53*Math.sin(time*1.4+i);p.rotation.x=.27*Math.cos(time+i)})
 for(let i=0;i<128;i++){
  const t=(time*.89+i*.618)%1
  temp.position.set(-2.39+.83*t,2.36-1.92*t*t,-13.59+.71*Math.cos(i*17))
  temp.rotation.z=Math.atan2(.83,3.84*t)
  temp.scale.set(.015+i%4*.009,.24+t*.56,.028)
  temp.updateMatrix();room.falls.setMatrixAt(i,temp.matrix)
 }
 temp.rotation.z=0;room.falls.instanceMatrix.needsUpdate=true
}

// MOON uses a continuous flight behind the snooker room. All depths are shop-local.
const roofY=10.69
function skyPool(x,z){return x< -33&&x> -42&&z> -11.65&&z< -8.32}
function skyFloor(x,z){
 const d=-x-5
 if(d<25.7)return .19+10.5*T.MathUtils.clamp((d-9.5)/16.2,0,1)
 if(skyPool(x,z))return roofY-1.17*Math.min(1,(d-28)/1.89)
 return roofY+.42*T.MathUtils.smoothstep(d,37,37.86)
}
function buildMoon(room,solid){
 const Y=roofY,g=room.front,amber=0xffba65,ivory=0xfff2d5,ink=0x18203c
 room.skyBar=true
 room.lower=new T.Group();g.add(room.lower)
 const {place,finish}=furnitureBatch(g)
 const art=(name,u=1,v=1)=>photo('./assets/moon/'+name+'.webp',u,v)
 const stone=new T.MeshBasicMaterial({map:art('onyx',4,1)})
 const wood=new T.MeshPhongMaterial({map:art('teak',3,4),specular:0x88614c,shininess:29})
 const glass=new T.MeshPhongMaterial({color:0x87b4e2,transparent:true,opacity:.13,depthWrite:false,shininess:105})
 const pole=(x,y,d,r,h,c)=>place(metalMaterial,x,y,-d,2*r,h,2*r,c)
 const floor=(x,y,d,w,l,m)=>{
  const p=panel(x,y,-d,w,l,null,-Math.PI/2)
  p.material=m;p.receiveShadow=true
 }
 const guide=sign('ROOFTOP ↑','#ffd399',0)
 panel(0,2.67,.21,2.48,.58,guide)
 panel(2.48,2.59,-6.36,2.12,.59,guide)
 panel(2.48,2.6,-8.85,2.12,.59,guide)
 box(0,7.16,-9.14,8,7.7,.27,ink)
 box(-1.27,Y/2,-17.41,5.45,Y,16.62,ink)
 box(3.8,Y/2,-17.41,.42,Y,16.62,ink)
 box(2.48,.09,-9.25,2.24,.19,.56,ink)
 for(let j=0;j<60;j++){
  const h=.19+.175*(j+1),d=9.635+j*.27
  box(2.48,h/2,-d,2.24,h,.274,0x614535)
  box(2.48,h-.036,-d+.139,2.12,.018,.012,j%3?0xb88657:amber,true)
  if(j%4===0)for(const x of [1.51,3.45])pole(x,h+.42,d,.021,.9,amber)
 }
 for(const x of [1.51,3.45]){
  const handrail=part(g,rail,metalMaterial,x,6.4,-17.6)
  handrail.scale.set(.062,Math.hypot(16.2,10.5),.062)
  handrail.rotation.x=-Math.atan2(16.2,10.5)
 }
 panel(.35,Y+1.1,-25.84,1.83,.52,sign('EXIT ↓','#ffdd9c',0)).rotation.y=Math.PI
 for(const x of [-.51,1.21])pole(x,Y+.62,25.84,.018,1.24,amber)
 // Continuous load-bearing podium and recessed pool shell.
 box(0,(Y-1.3)/2,-34.85,8,Y-1.3,18.3,ink)
 for(const [x,d,w,l] of [[0,26.85,8,2.3],[1.825,32.5,4.35,9],[-3.84,32.5,.32,9],[0,40.5,8,7]]){
  box(x,Y-.658,-d,w,1.3,l,0x18304a)
  floor(x,Y,d,w,l,wood)
 }
 for(let j=0;j<3;j++){
  const d=37.145+j*.29,h=.14*(j+1)
  box(0,Y+h/2,-d,8,h,.29,0x764d33)
  box(0,Y+h-.04,-d+.147,7.93,.021,.013,amber,true)
 }
 box(0,Y+.202,-40.935,8,.414,6.13,ink)
 floor(0,Y+.42,40.935,8,6.13,wood)
 for(const s of [-1,1]){
  part(g,cube,glass,s*3.91,Y+.58,-31.84).scale.set(.026,1.16,12.2)
  part(g,cube,glass,s*3.91,Y+1,-40.94).scale.set(.026,1.16,6.12)
  for(let i=0;i<=12;i++){
   const d=25.8+i*1.5
   pole(3.91*s,Y+.58+(d>37.7?.42:0),d,.018,1.16,0xbeb7ac)
  }
  box(3.91*s,Y+1.16,-31.84,.024,.025,12.2,0xc8d1da)
  box(3.91*s,Y+1.58,-40.94,.024,.025,6.12,0xc8d1da)
 }
 part(g,cube,glass,-1.28,Y+.58,-25.82).scale.set(5.4,1.16,.022)
 part(g,cube,glass,0,Y+1,-43.91).scale.set(8,1.16,.022)
 // Wrap the bay around the rooftop. Keep it out of street and other reflection passes.
 const pano=new T.CylinderGeometry(57,57,59,120,1,true)
 pano.scale(-1,1,1)
 const bay=art('bay',2,1)
 room.bay=part(g,pano,new T.MeshBasicMaterial({map:bay,side:T.DoubleSide,fog:false,depthWrite:false}),0,Y+5.9,-34)
 room.bay.renderOrder=-100
 room.bay.rotation.y=-.89
 room.bay.visible=false
 const sea=part(g,new T.CircleGeometry(59,96),new T.MeshBasicMaterial({color:0x04204b}),0,-12,-34)
 sea.rotation.x=-Math.PI/2;sea.visible=false;room.horizon=sea
 const tile=art('water',1,3)
 floor(-2.015,Y-1.17,32.5,3.33,9,new T.MeshBasicMaterial({map:tile}))
 for(let j=0;j<7;j++){
  const h=Y-.167*(j+1)
  box(-2.015,h-.09,-28.135-j*.27,3.33,.18,.27,0x15608a)
  box(-2.015,h,-28.014-j*.27,3.3,.017,.024,0x8adeff,true)
 }
 const mirror=new Reflector(new T.PlaneGeometry(3.33,9),{textureWidth:compact?320:640,textureHeight:compact?192:384,multisample:0})
 mirror.camera.layers.set(6)
 if(!hdr)mirror.getRenderTarget().texture.type=T.UnsignedByteType
 mirror.rotation.x=-Math.PI/2;mirror.position.set(-2.015,Y-.045,-32.5)
 mirror.visible=false;room.seaMirror=mirror;g.add(mirror)
 mirror.material.transparent=true;mirror.material.depthWrite=false
 const phase={value:0}
 room.tide=phase
 mirror.material.uniforms.tide=phase
 mirror.material.fragmentShader='uniform float tide;\n'+mirror.material.fragmentShader
  .replace('texture2DProj( tDiffuse, vUv )','texture2DProj( tDiffuse, vUv + vec4(.005*sin(vUv.y/vUv.w*156.+tide),.003*cos(vUv.x/vUv.w*124.+tide*1.3),0.,0.)*vUv.w )')
  .replace('color ), 1.0 );','color ), 0.55 );')
 const surf=panel(-2.015,Y-.032,-32.5,3.33,9,art('water',1.4,3.4),-Math.PI/2)
 surf.material.transparent=true;surf.material.opacity=.43;surf.material.depthWrite=false;surf.renderOrder=3
 room.wave=surf.material.map
 for(const x of [-3.47,-.56]){
  const path=new T.CatmullRomCurve3([[0,27.7],[.72,27.92],[.41,28.68],[-.55,29.6]].map(([h,d])=>new T.Vector3(x,Y+h,-d)))
  part(g,new T.TubeGeometry(path,24,.026,8),metalMaterial,0,0,0)
 }
 // Backlit stone counter, curved ends, pendant shelves and swivelling stools.
 const top=new T.MeshPhongMaterial({color:ivory,shininess:90,specular:0xddeeff})
 const face=panel(2.17,Y+.53,-30.6,4.66,1.02,null)
 face.material=stone;face.rotation.y=-Math.PI/2
 part(g,cube,top,2.58,Y+1.06,-30.6).scale.set(.94,.09,4.66)
 for(const d of [28.27,32.93]){
  part(g,rail,stone,2.58,Y+.52,-d).scale.set(.82,1.04,.82)
  part(g,rail,top,2.58,Y+1.06,-d).scale.set(.94,.09,.94)
 }
 box(2.13,Y+.064,-30.6,.026,.052,4.69,amber,true)
 panel(3.84,Y+1.63,-30.6,5.7,2.94,photo('./assets/xs/shelf.webp',2,1)).rotation.y=-Math.PI/2
 for(let j=0;j<4;j++)box(3.68,Y+.82+j*.66,-30.6,.29,.04,5.7,amber,true)
 solid(3.06,30.6,1.85,5.54)
 for(let j=0;j<4;j++){
  const d=28.79+j*1.19
  pole(1.68,Y+.05,d,.24,.07,amber);pole(1.68,Y+.41,d,.05,.79,amber)
  pole(1.68,Y+.81,d,.28,.15,ivory)
  solid(1.68,d,.46,.46)
  seats.push({roof:true,sofa:true,x:-5-d,z:room.z-1.68,top:Y+.89,yaw:Math.PI,range:1.21})
 }
 for(const d of [34.62,36.65]){
  for(const x of [1.66,3.75])for(const side of [-1,1]){
   pole(x,Y+1.34,d+.95*side,.023,2.68,amber)
   place(hideMaterial,x,Y+1.36,-d-.83*side,.13,2.57,.23,ivory)
  }
  place(hideMaterial,2.69,Y+2.69,-d,2.23,.084,2.01,ivory)
  place(hideMaterial,3.08,Y+.26,-d,1.19,.52,1.88,ivory)
  place(hideMaterial,3.64,Y+.7,-d,.22,.86,1.86,ivory)
  place(hideMaterial,3.34,Y+.72,-d+.7,.24,.39,.38,ink)
  pole(2.04,Y+.29,d,.061,.58,amber);pole(2.04,Y+.61,d,.365,.07,amber)
  pole(2.12,Y+.73,d,.064,.17,ivory)
  solid(3.09,d,1.32,1.94);solid(2.04,d,.68,.7)
  seats.push({roof:true,sofa:true,x:-5-d+.36,z:room.z-3.02,top:Y+.52,yaw:0,range:1.95})
 }
 // The moon is a luminous photographic disc mounted behind the DJ.
 const lunar=part(g,new T.CircleGeometry(2.36,96),new T.MeshBasicMaterial({map:art('lunar')}),0,Y+3.36,-43.76)
 lunar.material.color.multiplyScalar(1.12)
 box(0,Y+1.01,-42.42,3.32,1.17,.84,ink)
 box(0,Y+.48,-41.98,3.35,.05,.034,amber,true)
 panel(0,Y+1.04,-41.98,2.27,.84,sign('MOON','#ffcb89',0))
 for(const s of [-1,1]){
  pole(s*.66,Y+1.63,42.4,.24,.065,0x111325)
  box(s*2.76,Y+1.3,-42.5,1.02,1.76,.8,ink)
  for(const h of [.89,1.69])panel(s*2.76,Y+h,-42.08,.73,.73,woofer)
 }
 room.spots=[]
 for(const x of [-3.45,-2,2,3.45]){
  const pivot=new T.Group();g.add(pivot);pivot.position.set(x,Y+2.87,-42.64)
  pole(x,Y+1.64,42.64,.033,2.45,ink)
  part(pivot,rail,metalMaterial,0,0,0).scale.set(.22,.27,.22)
  part(pivot,new T.CylinderGeometry(.036,.189,4.5,12,1,true),new T.MeshBasicMaterial({color:Math.abs(x)>3?0x579dff:0xab45ff,transparent:true,opacity:.15,blending:T.AdditiveBlending,depthWrite:false}),0,-2.36,0)
  room.spots.push(pivot)
 }
 finish()
 g.traverse(m=>{if(m.isMesh&&m!==mirror&&m!==surf)m.layers.enable(6)})
}

function fitRoom(i,k,color,logo,side,z){
 const club=k%3===0||k===2, pool=!club&&k%2===0
 const level=club ? .44:.19
 const obstacles=[]
 const {place,finish}=furnitureBatch(origin)
 const dye=club?0xc15367:pool?0x378783:0xbd7046
 const casino=i===7,velvet=i===5,underground=i===3||velvet||casino
 const rearPassage=underground||i===19||i===1||i===4||i===6||i===8
 const venue={rearPassage,casino,underground,velvet,front:origin,instances:new T.Group(),side,z,name:names[k],club,pool,color,obstacles}
 venues.push(venue)
 scene.add(venue.instances)
 // Local depth increases into the building. Keep collision data beside each fixture.
 function solid(x,depth,w,d){
  obstacles.push([x-w/2-.24,x+w/2+.24,depth-d/2-.24,depth+d/2+.24])
 }
 function fixture(x,y,depth,w,h,d,tint){
  box(x,level+y, -depth,w,h,d,tint)
  solid(x,depth,w,d)
  shadow(x,level+.01,-depth,w*1.58,d*1.5,.68)
 }
 if(k===0||k===2){venue.volt=k===2;buildLounge(venue,solid);return}
 box(0,level/2,club?-5:-6.5,8,level,club?8.14:5.1,0x312132)
 box(0,3.32,-6.5,8,.3,5,0x38304b)
 if(rearPassage){
  box(-1.31,1.66,-9.02,5.38,3.32,.2,0x493953)
  box(3.79,1.66,-9.02,.42,3.32,.2,0x493953)
  if(i===8){
   panel(2.49,2.61,-6.41,2.23,.56,sign('ROYAL SPA ↑','#ffdb94',2))
   panel(0,2.57,.19,2.46,.58,sign('LUX SPA ↑','#ffdb94',2))
  }else if(i===4)buildMoon(venue,solid)
  else if(i===6)buildTide(venue,solid)
  else if(i===1)buildPalm(venue,solid)
  else if(underground)buildBasement(venue)
  else{
   panel(2.47,2.68,-8.74,2.12,.52,sign('SPA ↑','#ffd390',2))
   panel(2.47,2.63,-6.12,2.1,.5,sign('BAAN MALI ↑','#ffd390',2))
   panel(0,2.57,.19,2.34,.54,sign('SPA INSIDE ↑','#ffd390',2))
  }
 }else box(0,1.66,-9.02,8,3.32,.2,0x493953)
 const wood=panel(0,level+.004,-5,7.78,7.88,timber,-Math.PI/2)
 wood.material=new T.MeshPhongMaterial({map:timber,specular:0x4c3745,shininess:24})
 wood.receiveShadow=true
 for(const dir of [-1,1]){
  box(dir*3.94,1.65,-4.5,.12,3.3,9,0x514460)
  for(const h of [level+.09,3.03])box(dir*3.84,h,-4.48,.044,.036,8.8,color,true)
  for(let j=0;j<6;j++)box(dir*3.83,1.79,-2-j*1.24,.085,2.45,.09,0x6e5057)
  solid(dir*2.63,0,2.7,.4)
  if(club)solid(dir*2.65,1.15,2.78,.4)
  // Upholstered booths and brass pedestal tables
  const depth=club?4.35:3.33
  solid(dir*3.22,depth,1.08,2.76)
  shadow(dir*3.22,level+.01,-depth,1.68,3.5,.72)
  place(frameMaterial,dir*3.21,level+.14,-depth,1,.26,2.72,0xb69177)
  place(hideMaterial,dir*3.21,level+.31,-depth,1.06,.21,2.76,dye)
  for(let j=-1;j<=1;j++){
   const lane=depth+j*.87
   place(hideMaterial,dir*3.11,level+.46,-lane,.84,.15,.85,dye)
   place(hideMaterial,dir*3.63,level+.80,-lane,.23,.88,.86,dye)
   for(const h of [.74,1.04])for(const offset of [-.21,.21])
    place(hideMaterial,dir*3.516,level+h,-lane+offset,.025,.045,.045,0x533238)
   seats.push({sofa:true,x:side*(5+lane),z:z+side*dir*3.14,top:level+.535,
    yaw:side*dir>0?Math.PI:0,range:1.98})
  }
  for(const end of [-1,1])place(hideMaterial,dir*3.2,level+.56,-depth+end*1.34,1,.49,.11,dye)
  box(dir*2.05,level+.39,-depth,.095,.78,.095,0xcda470)
  solid(dir*2.05,depth,.79,1.26);place(frameMaterial,dir*2.05,level+.8,-depth,.79,.075,1.26,0xffedda)
  addVotive(venue,dir*2.05,level+.8375,depth)
  box(dir*2.05,2.84,-depth,.026,.62,.026,0x524453)
  box(dir*2.05,2.52,-depth,.46,.09,.46,0xffd596,true)
 }
 if(club){
  const tile=panel(0,level+.014,-4.22,3.04,4.04,danceTexture,-Math.PI/2)
  pulses.push({tile,venue})
  for(let r=0;r<6;r++){
   box(0,3.11,-2.32-r*.88,3.35-r*.19,.036,.046,r%2?color:0xffd5fd,true)
  }
  fixture(0,.61,7.32,4.2,1.22,1.14,0x41334c)
  box(0,level+1.25,-7.32,4.32,.07,1.24,0x61446b)
  for(let j=-8;j<=8;j++){
   const h=.18+rand()*.72
   box(j*.22,level+.13+h/2,-6.73,.13,h,.035,j%2?color:0xff92db,true)
  }
  for(const dir of [-1,1]){
   if((i===1||i===6)&&dir===1)continue
   fixture(dir*2.92,1,7.38,1.08,2,1.14,0x100e17)
   for(const y of [.56,1.44])panel(dir*2.92,level+y,-6.798,.79,.79,woofer).material.alphaTest=.4
   box(dir*.74,level+1.32,-7.25,1.03,.1,.62,0x171426)
   for(let j=0;j<6;j++)box(dir*(.4+.12*j),level+1.39,-7.14,.05,.03,.16,colors[j],true)
  }
  panel(i===1||i===6?-.97:0,2.35,-8.88,4.63,1.43,logo)
 }else{
  const center=rearPassage?-1.23:0,cut=rearPassage?2.46:0
  panel(center,1.72,-8.9,7.73-cut,2.87,interior)
  fixture(center,.58,7.12,7.4-cut,1.16,.78,0x573146)
  box(center,1.38,-7.12,7.57-cut,.1,.98,0xb49783)
  box(center,1.27,-6.71,7.42-cut,.042,.04,color,true)
  const stools=i===4||i===8?[-3,-2]:rearPassage?[-3.26,-2.62,-1.98,-1.34,-.7,.72]:pool?[-3,-2,2,3]:[-3,-2,-1,1,2,3]
  for(const j of stools){
   solid(j,5.96,.56,.57)
   shadow(j,level+.012,-5.96,.94,.82,.72)
   place(metalMaterial,j,level+.038,-5.96,.51,.076,.51,0x595461)
   place(metalMaterial,j,level+.39,-5.96,.085,.72,.085,0xd3b08a)
   place(metalMaterial,j,level+.24,-6.14,.36,.035,.36,0xb09980)
   place(frameMaterial,j,level+.70,-5.96,.54,.09,.52,0xb58a66)
   place(hideMaterial,j,level+.79,-5.96,.56,.14,.53,dye)
   for(const offset of [-.18,.18])place(metalMaterial,j+offset,level+.89,-5.725,.035,.42,.035,0xe0bf8e)
   place(hideMaterial,j,level+1.12,-5.71,.55,.39,.115,dye)
   seats.push({sofa:false,x:side*10.96,z:z+side*j,top:level+.86,yaw:side*Math.PI/2,angle:Math.PI-Math.sign(j)*.73,range:1.38})
  }
  if(pool){
   solid(0,4.75,1.34,2.36)
   shadow(0,level+.01,-4.75,1.93,3.1,.78)
   makeTable(venue,level)
  }
 }
 finish()
}
// Club-sized snooker, in metres. Table coordinates are X along the baize, Z across.
const L=1.07,W=.535,R=.019
const holes=[-L,0,L].flatMap(x=>[-W,W].map(z=>({x,z})))
const ballNames=['White','Red','Yellow','Green','Brown','Blue','Pink','Black']
const paints=[0xfff6dc,0xd50a21,0xffcd09,0x008340,0x8f401c,0x124ed7,0xff79ac,0x111019]
const finishes=paints.map(color=>new T.MeshPhongMaterial({color,shininess:95,specular:0xffffff}))
const sphere=new T.SphereGeometry(R,24,16)
function surface(wood){
 const n=1024,bytes=new Uint8Array(n*n*4)
 let seed=701
 const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)-.5
 const streak=Float32Array.from({length:2048},rnd)
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
  const p=y+7*Math.sin(x*.008+y*.017)+4*Math.sin(x*.015-y*.013)
  const grain=17*Math.sin(p*.12)+9*Math.sin(p*.8)+23*streak[(p+1024|0)%2048]+12*rnd()
  const nap=35*rnd()+6*Math.sin(x*2.1+y*1.4)+4*Math.sin(y*.09)+3*Math.sin(x*.03+y*.017)
  const i=(y*n+x)*4
  bytes[i]=wood?119+grain:17+nap*.5
  bytes[i+1]=wood?53+grain*.59:121+nap
  bytes[i+2]=wood?26+grain*.33:80+nap*.72
  bytes[i+3]=255
 }
 const t=new T.DataTexture(bytes,n,n)
 t.colorSpace=T.SRGBColorSpace;t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.anisotropy=4;t.needsUpdate=true
 return new T.MeshPhongMaterial({map:t,bumpMap:t,bumpScale:wood?.0007:.0012,shininess:wood?35:4,specular:wood?0x705546:0x060907})
}
const baize=surface(false),walnut=surface(true)
const trim=new T.MeshPhongMaterial({color:0xdab276,specular:0xffedcf,shininess:48})
const pocket=new T.MeshBasicMaterial({color:0x080609})
const ink=new T.MeshBasicMaterial({color:0xeffad5,transparent:true,opacity:.68})
const contact=new T.MeshBasicMaterial({color:0x001511,transparent:true,opacity:.49,depthWrite:false})
const ring=new T.TorusGeometry(.055,.007,8,32)
const cueDisc=new T.CircleGeometry(1,32)
function part(parent,g,m,x,y,z){
 const mesh=new T.Mesh(g,m);mesh.position.set(x,y,z);parent.add(mesh);return mesh
}
function flat(parent,m,x,y,z,r){
 const o=part(parent,cueDisc,m,x,y,z);o.rotation.x=-Math.PI/2;o.scale.setScalar(r);return o
}
function line(parent,points,material){
 const o=new T.Line(new T.BufferGeometry().setFromPoints(points),material);parent.add(o);return o
}
function makeTable(venue,level){
 const root=new T.Group()
 root.position.set(0,level+.92,-4.75);root.rotation.y=Math.PI/2;venue.front.add(root)
 const block=(m,x,y,z,w,h,d)=>part(root,rounded,m,x,y,z).scale.set(w,h,d)
 block(walnut,0,-.153,0,2.34,.22,1.26)
 block(trim,0,-.223,0,2.345,.014,1.265)
 block(baize,0,-.04,0,2.21,.08,1.14)
 for(const i of [-1,1]){
  for(const j of [-1,1]){
   for(const [y,h,r,m] of [[-.57,.67,.091,walnut],[-.87,.1,.12,trim],[-.37,.043,.112,trim],[-.31,.09,.124,walnut]])
    part(root,rail,m,i*.93,y,j*.43).scale.set(r*2,h,r*2)
   block(baize,i*.532,.009,j*(W+.018),.96,.038,.036)
   block(walnut,i*.545,-.014,j*.606,1.016,.091,.085)
   block(trim,i*.545,.033,j*.606,.995,.003,.004)
   for(const x of [.264,.533,.803])flat(root,ink,i*x,.034,j*.606,.007)
  }
  block(baize,i*(L+.018),.009,0,.036,.038,.965)
  block(walnut,i*1.142,-.014,0,.086,.091,1.04)
  block(trim,i*1.142,.033,0,.004,.003,.99)
 }
 for(const {x,z} of holes){
  flat(root,pocket,x,.012,z,.056)
  part(root,ring,hideMaterial,x,.017,z).rotation.x=Math.PI/2
 }
 const whiteLine=new T.LineBasicMaterial({color:0xe3edd6,transparent:true,opacity:.68})
 line(root,[new T.Vector3(-.65,.001,-W),new T.Vector3(-.65,.001,W)],whiteLine)
 line(root,Array.from({length:65},(_,i)=>new T.Vector3(-.65-.17*Math.sin(i*Math.PI/64),.001,.17*Math.cos(i*Math.PI/64))),whiteLine)
 const balls=[]
 function add(value,x,z){
  const mesh=part(root,sphere,finishes[value],x,R,z)
  const shade=flat(root,contact,x,.002,z,R*1.15)
  balls.push({value,mesh,shade,x,z,hx:x,hz:z,vx:0,vz:0,out:false})
 }
 add(0,-.736,.08)
 add(2,-.65,.17);add(3,-.65,-.17);add(4,-.65,0);add(5,0,0);add(6,.525,0);add(7,.877,0)
 for(let row=0;row<5;row++)for(let col=0;col<=row;col++)add(1,.569+row*.0335,(col-row/2)*.0386)
 venue.table={root,balls,venue,score:0,target:1,shots:0,message:'Drag to aim'}
}
function syncBalls(t){
 for(const b of t.balls){
  b.mesh.visible=b.shade.visible=!b.out
  b.mesh.position.set(b.x,R,b.z);b.shade.position.set(b.x,.002,b.z)
 }
}
function respot(t,b){
 const clear=(x,z)=>!t.balls.some(o=>!o.out&&o!==b&&Math.hypot(x-o.x,z-o.z)<2*R+.0001)
 let x=b.hx,z=b.hz
 if(!clear(x,z)){
  const spot=b.value&&t.balls.slice(1,7).reverse().find(o=>clear(o.hx,o.hz))
  if(spot){x=spot.hx;z=spot.hz}
  else for(let i=0;i<100;i++){
   const a=b.value?-.99+i*.02:-.68-.02*(i%5),d=b.value?z:((i/5|0)-10)*.012
   if((b.value||Math.hypot(a+.65,d)<.17)&&clear(a,d)){x=a;z=d;break}
  }
 }
 Object.assign(b,{x,z,out:false,vx:0,vz:0})
}
function settle(t){
 const red=t.balls.some(b=>b.value===1&&!b.out)
 const legal=v=>t.target===0?v>=2:v===t.target
 const foul=!t.first||!legal(t.first)||t.pots.some(b=>!legal(b.value))||(t.target!==1&&t.pots.length>1)
 const points=foul?-Math.max(4,t.target,t.first,...t.pots.map(b=>b.value)):t.pots.reduce((n,b)=>n+b.value,0)
 for(const b of t.pots)if(!b.value||(b.value>1&&(foul||t.target===0)))respot(t,b)
 t.score+=points
 t.message=foul?'Foul  '+points:points?'Potted  +'+points:'Miss'
 if(!foul&&points&&t.target===1)t.target=0
 else if(red)t.target=1
 else t.target=t.balls.slice(1,7).find(b=>!b.out)?.value??8
 if(t.target===8)t.message='Table cleared'
 t.rolling=false
}
function advance(t,h){
 const balls=t.balls
 for(const b of balls){
  if(b.out)continue
  b.x+=b.vx*h;b.z+=b.vz*h
  if((Math.abs(b.z)>W-.055)&&holes.some(p=>Math.hypot(b.x-p.x,b.z-p.z)<.049)){
   b.out=true;b.vx=b.vz=0;t.pots.push(b);continue
  }
  if(Math.abs(b.x)>L-R){b.x=Math.sign(b.x)*(L-R);b.vx=-Math.sign(b.x)*Math.abs(b.vx)*.82}
  if(Math.abs(b.z)>W-R){b.z=Math.sign(b.z)*(W-R);b.vz=-Math.sign(b.z)*Math.abs(b.vz)*.82}
  const speed=Math.hypot(b.vx,b.vz)
  if(speed){const f=Math.max(0,1-h*(.38/speed+.19));b.vx*=f;b.vz*=f}
 }
 for(let i=0;i<balls.length;i++){
  const a=balls[i];if(a.out)continue
  for(let j=i+1;j<balls.length;j++){
   const b=balls[j];if(b.out)continue
   const dx=b.x-a.x,dz=b.z-a.z,sq=dx*dx+dz*dz
   if(sq>=4*R*R)continue
   const d=Math.sqrt(sq)||1e-8,x=dx/d,z=dz/d,p=R-d/2
   a.x-=p*x;a.z-=p*z;b.x+=p*x;b.z+=p*z
   const impulse=.975*((a.vx-b.vx)*x+(a.vz-b.vz)*z)
   if(impulse<=0)continue
   if(!i&&!t.first)t.first=b.value
   a.vx-=impulse*x;a.vz-=impulse*z;b.vx+=impulse*x;b.vz+=impulse*z
  }
 }
 if(!balls.some(b=>b.vx||b.vz))settle(t)
}

// Original label layouts. Palette, glass tint, liquid, profile.
const drinks=[
 ['Singha','LAGER','#fff0c2','#8c5418',0x9e531e,0xf3a627,0],
 ['Chang','LAGER','#115741','#f9e6a7',0x1b783b,0xffae25,0],
 ['Leo','BEER','#a42018','#ffe6b0',0x8d4417,0xe19218,0],
 ['Heineken','LAGER','#107248','#fff5da',0x25a548,0xeab32f,0],
 ['Guinness','STOUT','#161519','#ebc577',0x502a16,0x331509,0],
 ['Jameson','WHISKEY','#f6e4b8','#7a2f24',0x226346,0xc7741c,1],
 ['Bacardi','RUM','#f6ede1','#92252b',0xe7fbff,0xe2f7ff,1],
 ['Absolut','VODKA','#e7f4fa','#164395',0xaaddee,0xe2f8ff,2],
 ['Gordon’s','GIN','#19462d','#ffd986',0x358648,0xc7ebba,2],
 ['Patrón','TEQUILA','#ebddbf','#372414',0xe2f1ee,0xfbe8c7,2],
 ['Chivas','SCOTCH','#481626','#fbd285',0xe2c398,0xc46209,2],
 ['Merlot','RED WINE','#412437','#fce7bf',0x354b24,0x700e30,1],
 ['Draught','PINT','#ffeac4','#643921',0xf3ffff,0xf4990e,3],
 ['Whisky','ON ICE','#ffeac4','#643921',0xf3ffff,0xc66012,4],
 ['Water','SPARKLING','#c6efff','#074364',0xc8edff,0xc3ecff,1]
]
const atlas=paint(2048,1024,c=>{
 drinks.forEach(([name,kind,bg,fg],i)=>{
  c.save();c.translate(i%4*512,Math.floor(i/4)*256)
  c.fillStyle=bg;c.fillRect(0,0,512,256)
  c.textAlign='center';c.strokeStyle=c.fillStyle=fg
  c.lineWidth=5;c.strokeRect(10,10,492,236);c.lineWidth=1;c.strokeRect(19,19,474,218)
  c.font='bold 29px Georgia';c.fillText('◆',256,60)
  c.font='bold 78px Georgia';c.fillText(name,256,142,405)
  c.font='bold 24px system-ui';c.fillText(kind.split('').join(' '),256,191,420)
  c.font='16px system-ui';c.fillText('•   PATTAYA   /   06   •',256,224)
  c.restore()
 })
})
atlas.anisotropy=4
const barEnv=new T.CubeTexture(Array.from({length:6},(_,i)=>paint(128,128,c=>{
 c.fillStyle=i===2?'#c4a787':'#16132b';c.fillRect(0,0,128,128)
 for(const [x,w,color] of [[9,4,'#61eaff'],[32,12,'#fff4e1'],[48,2,'#ffffff'],[98,7,'#fc5898']]){
  c.fillStyle=color;c.fillRect(x,9,w,94)
 }
 c.fillStyle='#fff4d2';c.fillRect(0,12,128,6)
}).image))
barEnv.colorSpace=T.SRGBColorSpace;barEnv.needsUpdate=true
const vessels=[
 [[0,.002],[.029,.002],[.034,.009],[.034,.145],[.032,.157],[.021,.18],[.013,.205],[.012,.246],[.015,.249],[.015,.256],[.01,.256],[.01,.239]],
 [[0,.002],[.036,.002],[.042,.014],[.042,.185],[.04,.2],[.016,.225],[.014,.287],[.017,.289],[.017,.299],[.011,.299],[.011,.28]],
 [[0,.002],[.041,.002],[.049,.015],[.049,.147],[.045,.167],[.027,.187],[.017,.192],[.016,.239],[.02,.24],[.02,.252],[.012,.252],[.012,.231]],
 [[0,0],[.032,0],[.034,.01],[.046,.165],[.043,.165],[.031,.012],[0,.012]],
 [[0,0],[.041,0],[.043,.009],[.045,.102],[.042,.102],[.04,.016],[0,.016]]
]
const heights=[.256,.299,.252,.165,.102],radii=[.034,.042,.049,.046,.045]
const turnGlass=(points,n=36)=>new T.LatheGeometry(points.map(([x,y])=>new T.Vector2(x,y)),n)
const jarGeometry=vessels.map(p=>turnGlass(p))
const paper=new T.MeshPhongMaterial({map:atlas,emissiveMap:atlas,emissive:0x666666,shininess:22})
const labelGeometry=drinks.map((d,i)=>{
 const r=radii[d[6]]+.0007
 const g=new T.CylinderGeometry(r,r,.087,24,1,true,-1.29,2.58)
 const uv=g.attributes.uv
 for(let j=0;j<uv.count;j++)uv.setXY(j,(i%4+.007+uv.getX(j)*.986)/4,(3-Math.floor(i/4)+.007+uv.getY(j)*.986)/4)
 return g
})
const polished=(color,opacity)=>new T.MeshPhongMaterial({color,transparent:true,opacity,envMap:barEnv,combine:T.AddOperation,reflectivity:.76,shininess:115,specular:0xffffff,depthWrite:false})
const iceMat=polished(0xe9ffff,.64)
const foamMat=new T.MeshPhongMaterial({color:0xffefcb})
const lipMat=polished(0xffffff,.61)
const rimGeo=new T.TorusGeometry(1,.038,6,36)
const coasterMat=new T.MeshPhongMaterial({color:0x37212a,specular:0x88644b})
const drinkKits=drinks.map((d,i)=>{
 const k=d[6],r=radii[k],h=heights[k],open=k>=3
 const group=new T.Group()
 const glass=part(group,jarGeometry[k],polished(d[4],open?.19:.42),0,0,0)
 glass.renderOrder=4
 const lip=part(group,rimGeo,lipMat,0,h,0)
 lip.rotation.x=Math.PI/2;lip.scale.setScalar(open?r-.001:k===0?.013:.016);lip.renderOrder=5
 const liquid=new T.Group();group.add(liquid);liquid.position.y=open?.014:.009
 const high=[.166,.199,.164,.136,.052][k]
 const fill=part(liquid,new T.CylinderGeometry(r-.005,k===3?.031:r-.005,high,32),new T.MeshPhongMaterial({color:d[5],emissive:d[5],emissiveIntensity:.16,shininess:70,transparent:true,opacity:i===14?.36:.89}),0,high/2,0)
 fill.renderOrder=2
 if(!open){
  part(group,labelGeometry[i],paper,0,.084,0)
  const band=part(group,rail,new T.MeshPhongMaterial({color:d[3],shininess:75}),0,h-.034,0)
  band.scale.set(k===0?.027:.034,.012,k===0?.027:.034)
 }else if(k===3){
  part(liquid,rail,foamMat,0,high+.005,0).scale.set(.083,.012,.083)
  for(let n=0;n<12;n++){
   const a=n*2.4
   const bubble=part(liquid,sphere,foamMat,.035*Math.sin(a),.05+n*.007,.035*Math.cos(a))
   bubble.scale.setScalar(.05+n%3*.024);bubble.renderOrder=3
  }
 }else for(let n=0;n<3;n++){
  const ice=part(liquid,rounded,iceMat,.018*Math.cos(n*2.1),.054+n*.004,.018*Math.sin(n*2.1))
  ice.scale.setScalar(.028);ice.rotation.set(.3*n,.5*n,.18);ice.renderOrder=3
 }
 return {group,liquid:group.children.indexOf(liquid)}
})
const stockBody=turnGlass(vessels[0],12)
const stockGlass=new T.MeshPhongMaterial({envMap:barEnv,combine:T.AddOperation,reflectivity:.35,shininess:85})
function stockBar(venue,i){
 const cases=new T.Group()
 venue.front.add(cases)
 const bodies=new T.InstancedMesh(stockBody,stockGlass,44)
 const caps=new T.InstancedMesh(rail,metalMaterial,44)
 const tags=[],uv=[],idx=[]
 cases.add(bodies,caps)
 for(let row=0;row<(venue.club?0:2);row++){
  box(venue.rearPassage?-1.23:0,1.42+row*.48,-8.76,venue.rearPassage?5.04:7.5,.048,.44,0xffbb77,true)
  for(let j=0;j<22;j++){
   const n=row*22+j,id=(i+j+row*5)%12,d=drinks[id],x=-3.34+j*(venue.rearPassage?.21:.31),y=1.444+row*.48
   const s=1.15+id%4*.11,w=.047*s
   temp.position.set(x,y,-8.74);temp.scale.set(s*1.5,s,s*1.5);temp.updateMatrix()
   bodies.setMatrixAt(n,temp.matrix);bodies.setColorAt(n,new T.Color(d[4]))
   temp.position.y+=.256*s;temp.scale.set(.052,.021,.052);temp.updateMatrix()
   caps.setMatrixAt(n,temp.matrix);caps.setColorAt(n,new T.Color(d[3]))
   const start=tags.length/3
   for(let a=0;a<=6;a++){
    const angle=(a-3)*.38
    for(const b of [0,1]){
     tags.push(x+(w+.005)*Math.sin(angle),y+s*(.034+.093*b),-8.74+(w+.005)*Math.cos(angle))
     uv.push((id%4+.01+.98*a/6)/4,(3-Math.floor(id/4)+.01+.98*b)/4)
    }
    const q=start+2*a
    if(a<6)idx.push(q,q+2,q+1,q+1,q+2,q+3)
   }
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(tags,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals()
 if(!venue.club)cases.add(new T.Mesh(g,paper));else cases.clear()
 venue.stock=cases
 venue.servings=[]
 function serve(id,x,y,depth){
  const item=drinkKits[id].group.clone()
  item.position.set(x,y+.007,-depth)
  venue.front.add(item)
  const base=part(venue.front,rail,coasterMat,x,y+.003,-depth)
  base.scale.set(.132,.006,.132)
  base.visible=item.visible=false
  venue.servings.push({id,item,base,x:venue.side*(5+depth),z:venue.z+venue.side*x,remaining:3})
 }
 if(venue.lounge){
  for(let j=0;j<12;j++)serve(j,-2.028,1.541,1.96+j*.505)
  for(const d of [2.62,5,7.38])for(const side of [-1,1])serve(side===1?12:13,2.013,1.47,d+side*.196)
  return
 }
 for(const dir of [-1,1]){
  const depth=venue.club?4.35:3.33,y=(venue.club?.44:.19)+.8375
  serve(12,dir*2.05,y,depth-.36);serve((i+(dir+1)*3)%12,dir*1.82,y,depth)
  serve(13,dir*2.05,y,depth+.36)
 }
 if(venue.beach){
  for(let j=0;j<10;j++)serve(j,5.62,1.562,14.07+j*.57)
  for(const d of [16.61,20.81,23.69])serve(12,-2.07,1.015,d-.98)
 }
 if(venue.skyBar){
  for(let j=0;j<10;j++)serve(j,2.25,roofY+1.105,28.5+j*.46)
  for(const d of [34.62,36.65])serve(12,1.95,roofY+.646,d-.17)
 }
 if(venue.yard)for(const d of [16.85,19.37])serve(12,-2.78,1.134,d-.93)
 if(venue.yard)for(let j=0;j<12;j++)serve(j,2.23,1.542,13.27+j*.56)
 if(!venue.club)for(let n=0;n<drinks.length;n++)serve(n,venue.rearPassage?-3.4+n*.32:(n-7)*.43,1.43,6.78)
 if(venue.casino)for(let i=0;i<32;i++){
  const {x,d}=orbit(i*Math.PI/16,3.975)
  serve(i%14,x,basementY+1.11,d)
 }
 if(venue.velvet)for(const [x,d] of loungeTables)serve(12,x,basementY+1.12,d)
 if(venue.velvet)for(let j=0;j<10;j++)serve(j,-2.72,basementY+1.17,18.77+j*.47)
 if(i===3)for(let j=0;j<12;j++)serve(j,-2.92,basementY+1.18,18.98+j*.345)
}
// Shared geometry and one short-range light for the nearest booth.
const votives=[]
const candleLight=new T.PointLight(0xffa454,0,.82,2)
scene.add(candleLight)
const cupGlass=polished(0xffdfab,.19)
cupGlass.reflectivity=.44
const chimney=turnGlass([[.048,.009],[.053,.016],[.054,.028],[.057,.154],[.056,.157],[.053,.157],[.052,.154],[.049,.026],[.046,.014]])
const brassFoot=turnGlass([[0,0],[.059,0],[.062,.004],[.062,.009],[.056,.012],[.055,.019],[.052,.019],[.05,.011],[0,.011]])
const agedBrass=new T.MeshPhongMaterial({color:0xaf6725,specular:0xffdea0,shininess:72,envMap:barEnv,reflectivity:.32,combine:T.AddOperation})
const waxShape=turnGlass([[0,0],[.038,0],[.039,.003],[.039,.075],[.037,.078],[.028,.077],[.016,.073],[0,.072]])
const beeswax=new T.MeshPhongMaterial({color:0xffdfad,emissive:0x8a4516,shininess:17})
const wickMat=new T.MeshBasicMaterial({color:0x281807})
const fireShape=turnGlass([[0,0],[.006,.002],[.009,.009],[.008,.016],[.004,.026],[0,.043]],16)
const fireMat=new T.MeshBasicMaterial({color:0xff982b,toneMapped:false,transparent:true,opacity:.8,depthWrite:false})
const coreMat=new T.MeshBasicMaterial({color:0xfff5bc,toneMapped:false})
const candleMap=paint(128,128,c=>{
 const a=c.createRadialGradient(64,64,0,64,64,64)
 a.addColorStop(0,'rgba(255,203,115,.85)')
 a.addColorStop(.28,'rgba(255,135,39,.32)')
 a.addColorStop(1,'rgba(255,92,8,0)')
 c.fillStyle=a;c.fillRect(0,0,128,128)
})
const poolMat=new T.MeshBasicMaterial({map:candleMap,transparent:true,blending:T.AdditiveBlending,opacity:.48,depthWrite:false})
const haloMat=new T.SpriteMaterial({map:candleMap,transparent:true,blending:T.AdditiveBlending,opacity:.54,depthWrite:false})
function addVotive(venue,x,y,depth){
 const holder=new T.Group()
 holder.position.set(x,y,-depth)
 venue.front.add(holder)
 part(holder,brassFoot,agedBrass,0,0,0)
 part(holder,waxShape,beeswax,0,.011,0)
 part(holder,rail,wickMat,0,.09,0).scale.set(.003,.015,.003)
 part(holder,chimney,cupGlass,0,0,0).renderOrder=4
 const rim=part(holder,rimGeo,lipMat,0,.156,0)
 rim.scale.setScalar(.055);rim.rotation.x=Math.PI/2;rim.renderOrder=5
 const flame=part(holder,fireShape,fireMat,0,.094,0)
 flame.renderOrder=2
 part(flame,fireShape,coreMat,0,.001,0).scale.set(.58,.67,.58)
 const halo=new T.Sprite(haloMat)
 halo.position.y=.11;halo.renderOrder=3;holder.add(halo)
 const spill=part(holder,cueDisc,poolMat,0,.001,0)
 spill.rotation.x=-Math.PI/2
 votives.push({holder,flame,halo,spill,x:venue.side*(5+depth),z:venue.z+venue.side*x,phase:votives.length*2.31})
}
function updateVotives(p,time){
 let nearest=2.7
 candleLight.intensity=0
 for(const v of votives){
  const d=Math.hypot(v.x-p.x,v.z-p.z)
  v.holder.visible=d<12
  if(!v.holder.visible)continue
  const t=time+v.phase
  const pulse=1+.071*Math.sin(t*12.7)+.046*Math.sin(t*19.1)+.038*Math.sin(t*5.3)
  v.flame.scale.y=pulse
  v.flame.rotation.z=.12*Math.sin(t*4.2)+.055*Math.sin(t*16)
  v.halo.scale.setScalar(.18*pulse)
  v.spill.scale.setScalar(.34*pulse)
  if(d<nearest){
   nearest=d
   candleLight.position.set(v.x,v.holder.position.y+.117,v.z)
   candleLight.intensity=.042*pulse*(1-T.MathUtils.smoothstep(d,1.35,2.7))
  }
 }
}
const woofer=paint(128,128,c=>{
 for(const [radius,tint] of [[63,'#857886'],[58,'#0d0c10'],[49,'#292838'],[26,'#151421'],[18,'#403549']]){
  c.fillStyle=tint;c.beginPath();c.arc(64,64,radius,0,Math.PI*2);c.fill()
 }
})

// Each shop faces local +Z. The walking lane runs along world -Z.
for(let i=0;i<20;i++){
 const side=i%2?1:-1, z=4-8*Math.floor(i/2)
 origin=new T.Object3D()
 origin.position.set(side*5,0,z)
 origin.rotation.y=-side*Math.PI/2
 origin.updateMatrix();scene.add(origin)
 const k=i<2?i+2:i===2?0:i===3?1:i
 const color=k===0?'#ffb933':k===2?'#ff162b':colors[k%6],height=8+(i*7%5)
 if(i!==8&&i!==6&&i!==4&&i!==1&&k!==0&&k!==2)box(0,height/2+(i===19?7.6:i===3||i===5||i===7?3.23:1),-10.6,8,height,3.2,0x352338)
 box(0,0,-2,8,.38,4.8,0x54495b)
 box(0,.09,.54,8,.18,.3,0x706478)
 box(0,.191,.406,8,.035,.04,color,true)
 const lip=k===1?2.05:.24+(k%4)*.28
 box(0,3.3,(lip-4)/2,8,.26,4+lip,0x494057)
 box(0,3.3,lip+.01,8,.08,.06,color,true)
 if(i===8){box(0,(height+7.1)/2,-5.9,7.98,height-7.1,11.97,0x51435a);box(0,5.27,-.01,7.98,3.68,.14,0x655466)}
 else box(0,(height+3.43)/2,-2,7.98,height-3.43,4,[0x635373,0x655466,0x47455c][i%3])
 for(let x=-3;x<4;x+=2){
  box(x,7.32,.02,1.53,1.66,.09,0x211931)
  box(x,7.32,.08,1.34,1.49,.04,(i+x)%4?0x243046:0xffb864,true)
  box(x,7.32,.12,.055,1.5,.06,0x171321)
  box(x,6.45,.18,1.75,.1,.48,0x847584)
 }
 for(const x of [-3.84,3.84])box(x,1.7,.01,.24,3.3,.32,0x51435b)
 // Shadow lines, roof parapets, recessed balconies and metal grilles
 box(0,height,.1,8,.24,.44,0x948790)
 box(0,6.34,.12,8,.14,.42,0x242035)
 if(i%3!==0){
  box(0,6.43,.51,7.62,.16,1.04,0x827983)
  box(0,7.33,1,7.65,.058,.06,0xb1b0ae)
  for(let n=0;n<33;n++)box(-3.78+n*.236,6.9,1,.033,.86,.038,0x504958)
 }
 if(height>9){
  for(let n=-3;n<=3;n+=2){
   box(n,9,.07,1.45,1.16,.16,0x241f30)
   for(let a=0;a<6;a++)box(n,8.54+a*.176,.17,1.44,.047,.1,0x716372)
  }
 }
 const logo=sign(names[k],color,k)
 fitRoom(i,k,color,logo,side,z)
 stockBar(venues[i],i)
 const round=disc(k===1?'WB':names[k],k===0?'#00fdff':color)
 if(k===0){
  panel(0,4.88,.07,7.96,2.93,facade)
  for(let n=0;n<15;n++){
   const y=3.52+n*.19
   for(let a=-3;a<=3;a++){
    const d=.15+.15*rand()
    box(1.12*a,y,d,1.1,.06,d,0x976022)
    box(1.12*a,y+.027,d*1.5+.01,1.1,.024,.025,n%3?0xffdf65:0xfff9de,true)
   }
  }
  for(const x of [-2,2])panel(x,4.95,.51,2.54,2.54,round).material.alphaTest=.3
 }else if(k===2){
  box(0,4.9,.14,7.98,2.94,.24,0x34354a)
  for(let a=0;a<5;a++)for(const dir of [-1,1]){
   const stripe=new T.Mesh(cube,new T.MeshBasicMaterial({color:a%2?0xff614a:0xff1133}))
   stripe.layers.enable(1);stripe.material.color.multiplyScalar(3.1)
   stripe.position.set(-2.8+a*.54,4.89+dir*.48,.36)
   stripe.rotation.z=-dir*.8;stripe.scale.set(1.38,.15,.16);origin.add(stripe)
  }
  panel(1.65,4.87,.29,4.35,1.93,logo)
 }else{
  const lift=k%3*.24
  panel(0,4.63+lift,.15,k%2?7.8:5.8,k%2?2.28:1.83,logo)
  if(k%2===0)for(let n=0;n<9;n++)box(-3.87+n*.96,4.93,.064,.08,2.85,.12,color,true)
 }
 if(k%3===1){
  const ceiling=panel(0,3.155,lip-1.93,7.9,3.8,canopy,Math.PI/2)
  ceiling.material.color.multiplyScalar(1.55)
  ceiling.layers.enable(1)
  for(let col=-3;col<4;col+=2)for(let row=0;row<2;row++){
   const z0=lip-.95-row*1.88
   for(let a=0;a<8;a++)for(const dir of [-1,1]){
    box(col-.7+a*.2,3.13,z0+dir*.8,.201,.028,.035,colors[(a+row+3)%6],true)
    box(col+dir*.8,3.13,z0-.7+a*.2,.035,.028,.2,colors[(a+col+5)%6],true)
   }
  }
 }
 const bx=side*(2.7-.4*(k%4))
 const blade=panel(bx,4.55+k%3*.43,1.39,k%2?1.96:2.48,k%2?1.96:1.16,k%2?round:logo)
 blade.material.alphaTest=.35
 blade.rotation.y=side*Math.PI/2
 box(bx,5.64+k%3*.43,1.29,.08,.09,2.58,0x100e18)
 box(bx,5.22+k%3*.43,1.39,.07,.85,.07,0x101018)
 spill(0,.014,1.48,11,8,k===0?'#ff1625':color,true)
 if(k%3===0||k===2){
  // Recessed club entry with illuminated risers and side video walls.
  for(let a=0;a<3;a++){
   box(0,.22+a*.09,-.15-a*.32,7.64,.08,.35,0x514656)
   box(0,.244+a*.09,.032-a*.32,7.61,.028,.018,k===0||a===1?0xffde88:0xff143c,true)
  }
  if(k===0||k===2){flush(venues[i].instances);venues[i].instances.children.forEach(m=>m.layers.enable(k===2?4:3));continue}
  // Redraw the club displays at their actual aspect ratio, without the
  // clipped highlights baked into the low-resolution video crop.
  const display=paint(768,432,c=>{
   const backdrop=c.createLinearGradient(0,0,768,432)
   backdrop.addColorStop(0,'#514266')
   backdrop.addColorStop(.55,'#241e38')
   backdrop.addColorStop(1,'#513043')
   c.fillStyle=backdrop;c.fillRect(0,0,768,432)
   c.strokeStyle=color
   for(let a=0;a<11;a++){
    c.lineWidth=3+a*.34
    c.globalAlpha=.18+a*.065
    c.beginPath()
    c.moveTo(0,12+a*8);c.lineTo(768,12+a*4);c.stroke()
    c.beginPath()
    c.moveTo(0,420-a*4);c.lineTo(768,420-a*8);c.stroke()
   }
   c.globalAlpha=1
   c.fillStyle='#ede8ff';c.textAlign='center';c.font='italic 900 142px sans-serif'
   c.fillText(names[k],384,245,658)
   c.fillStyle=color;c.font='bold 28px sans-serif'
   c.fillText('P A T T A Y A    /    N I G H T S',384,316)
  })
  display.anisotropy=4
  for(const dir of [-1,1]){
   box(dir*2.64,1.75,-1.16,2.41,2.96,.24,0x65516b)
   // Recessed warm-white soffit lights with a local wash on the textured front.
   for(const offset of [-.68,.68]){
    box(dir*2.64+offset,3.15,-.51,.24,.032,.18,0xffe4bc,true)
    spill(dir*2.64+offset,2.99,-1.01,1.57,1.46,'#ffbc83')
   }
   for(let column=-5;column<=5;column++){
    box(dir*2.64+column*.2,.84,-1.019,.048,.72,.04,0xab8062)
   }
   panel(dir*2.64,1.94,-1.02,2.38,1.35,display)
   for(let j=0;j<4;j++)box(dir*(1.5+j*.74),.91,.1,.045,1.13,.045,0xbc9b66)
   box(dir*2.62,1.36,.1,2.34,.05,.05,0xffce73,true)
   box(dir*1.31,1.75,-1,.068,2.63,.08,color,true)
  }

  spill(0,.024,.88,8,2.7,'#ff0022',true)
  flush(venues[i].instances)
  continue
 }

 for(let x of [-2.55,2.55]){
  box(x,2.48,-7.9,1.68,.99,.14,0x100f18)
  panel(x,2.48,-7.81,1.56,.87,screen)
 }
 for(let x of [-2,2]){
  box(x,2.95,-.26,.025,.54,.025,0x231822)
  box(x,2.67,-.26,.34,.12,.34,0xffeabb,true)
  spill(x,2.66,-.21,1.54,1.34,'#ffaf55')
 }
 if(k%3!==0){
  for(let x=-3.6;x<=3.61;x+=.9)if(Math.abs(x)>1.2)box(x,.82,.18,.046,1.26,.046,0x1c1a28)
  for(let y of [.6,1.4])for(const d of [-1,1])box(d*2.48,y,.18,2.3,.053,.06,0xaaa4ae)
 }

 flush(venues[i].instances)
}
function flush(group){
for(const [lit,list] of batches){
 const mesh=new T.InstancedMesh(cube,lit?new T.MeshBasicMaterial():new T.MeshLambertMaterial({emissive:0x110e18}),list.length)
 list.forEach(([matrix,color],i)=>{mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,new T.Color(color))})
 if(lit){
  mesh.material.color.multiplyScalar(1.92)
  mesh.layers.enable(1)
 }else{
  mesh.castShadow=true
  mesh.receiveShadow=true
 }
 group.add(mesh)
}
batches.clear()
}
for(let i=0;i<12;i++){
 const z=5-i*7
 const line=new T.CatmullRomCurve3([new T.Vector3(-5,8,z),new T.Vector3(0,6.4,z+.6),new T.Vector3(5,8,z+1)])
 scene.add(new T.Mesh(new T.TubeGeometry(line,24,.027,5),new T.MeshBasicMaterial({color:0x130e20})))
}
for(const z of [10,-74]){
 origin=new T.Object3D()
 scene.add(origin)
 origin.position.z=z;origin.rotation.y=z>0?Math.PI:0
 panel(0,4,0,15,9,sign('PATTAYA','#f369aa'))
}
// GLOW rear door. Local stair +Z follows world +X into the shop.
const spaOriginX=6.4,spaOriginZ=venues[19].z+2.48
const inSpa=(x,z)=>x>13.55&&z< -58.9&&z> -72
function spaPoint(p){return new T.Vector3(spaOriginZ-p.z,p.y,p.x-spaOriginX)}
function spaWorld(x,y,z){return new T.Vector3(spaOriginX+z,y,spaOriginZ-x)}
const spa=new T.Group(),spaY=3.84,spaSolids=[],spaDoors=[],spaWater=[],spaSpots=[]
const spaButton=document.querySelector('#spaButton'),spaMenu=document.querySelector('#spaMenu')
const spaTitle=document.querySelector('#spaTitle'),spaOptions=[0,1,2,3,4].map(i=>document.querySelector('#spa'+i))
let spaChoice=null,session=null,robe=false,lockSide=0,spaStaff=[],spaBody,streetSuit,spaSuit
const spaRise=(spaY-.19)/8
const spaFloor=z=>T.MathUtils.clamp(.19+(z-8)*spaRise,.19,spaY)
function spaWalk(x,z){
 const a=Math.abs(x)
 if(z<16.36)return a<(z<8.3?.8:1.1)
 if(z>36.55||a>6.13||z>26.7&&a<.34)return false
 if(Math.abs(z-26.8)<.36&&(Math.abs(a-2.08)>.59||lockSide===Math.sign(x)))return false
 return !spaSolids.some(([l,r,u,v])=>x>l&&x<r&&z>u&&z<v)
}
function makeSpa(){
 scene.add(spa)
 const prev=origin;origin=spa
 const Y=spaY,gold=0xc18a47,cream=0xffefd4,tea=0x59603d
 const tile=(name,u=1,v=1)=>photo('./assets/spa/'+name+'.webp',u,v)
 const wood=new T.MeshPhongMaterial({map:tile('teak',2,1),shininess:32,specular:0x956744})
 const ivory=new T.MeshStandardMaterial({color:cream,roughness:.87})
 const cloth=new T.MeshPhongMaterial({map:tile('silk',2,1)})
 const night=tile('night'),lotus=tile('lotus'),wicker=new T.MeshBasicMaterial({map:tile('lamp')})
 const frost=new T.MeshPhongMaterial({transparent:true,opacity:.37,color:0xe0f4f4,shininess:92,depthWrite:false})
 const brass=new T.MeshPhongMaterial({color:gold,envMap:barEnv,reflectivity:.23,shininess:85})
 const pieces=new Map()
 function put(mat,x,h,z,w,b,d,rot=0,shape=cube){
  const t=new T.Object3D()
  t.position.set(x,Y+h,z);t.scale.set(w,b,d);t.rotation.y=rot;t.updateMatrix()
  if(!pieces.has(mat))pieces.set(mat,new Map())
  const shapes=pieces.get(mat)
  if(!shapes.has(shape))shapes.set(shape,[])
  shapes.get(shape).push(t.matrix)
 }
 function solid(x,z,w,d){spaSolids.push([x-w/2-.21,x+w/2+.21,z-d/2-.21,z+d/2+.21])}
 function wall(x,z,w,d,m=wood){put(m,x,1.78,z,w,3.56,d);solid(x,z,w,d)}
 const spot=(x,z,label,type,range=1.42)=>spaSpots.push({x,z,label,type,range})
 function lamp(x,z,h){
  put(brass,x,(3.55+h)/2,z,.027,3.55-h,.027)
  put(wicker,x,h,z,.51,.59,.51,0,rail)
  for(const a of [-1,1])put(brass,x,h+a*.28,z,.535,.03,.535,0,rail)
  spill(x,Y+.03,z,2.7,2.7,0xffba55,true)
 }
 function plant(x,z){
  put(wood,x,.285,z,.49,.56,.49,0,rail)
  const leaf=new T.SphereGeometry(1,8,6)
  const m=new T.MeshPhongMaterial({color:0x456638})
  for(let i=0;i<11;i++){
   const a=i*2.4
   const o=part(spa,leaf,m,x+Math.sin(a)*.18,Y+.91,z+Math.cos(a)*.18)
   o.scale.set(.093,.55+i%4*.077,.039);o.rotation.set(0,a,.25+.65*i/11,'YXZ')
  }
 }
 function plaque(x,h,z,w,label,front=false){
  const map=paint(768,162,c=>{
   c.fillStyle='#39251b';c.fillRect(0,0,768,162);c.strokeStyle='#ffcd81';c.lineWidth=5;c.strokeRect(8,8,752,146)
   c.textAlign='center';c.fillStyle='#ffe1a1';c.font='bold 84px serif';c.fillText(label,384,112,706)
  })
  panel(x,Y+h,z,w,w*.211,map).rotation.y=front?0:Math.PI
 }
 // Ground floor, stair enclosure and landing are joined to GLOW's back wall.
 put(wood,3.99,-.085,11.76,4.68,7.49,8.44)
 put(wood,-1.88,-.085,11.76,.46,7.49,8.44)
 put(wood,0,-Y+.092,7.56,2.82,.192,.92)
 put(wood,0,-Y/2-.055,26.5,12.94,Y-.12,20.95)
 put(wood,0,3.61,11.63,3.28,.2,8.94)
 put(wood,0,1.33,7.61,3.22,4.49,.18)
 put(wood,0,2.99,16,3.18,1.12,.16)
 plaque(0,2.84,16.12,2.48,'GLOW  ↓',true)
 for(let i=0;i<24;i++){
  const h=.19+(i+1)*(Y-.19)/24,z=8+(i+.5)/3
  put(wood,0,h-Y-.095,z,2.84,.19,.338)
  box(0,h-.025,z-.166,2.76,.023,.016,0xffbc58,true)
  if(i%3===0)for(const s of [-1,1])put(brass,1.26*s,h-Y+.47,z,.055,.94,.055)
 }
 for(const s of [-1,1]){
  const o=part(spa,rounded,brass,s*1.26,3.035,12);o.rotation.x=-Math.atan(spaRise);o.scale.set(.077,.077,8.86)
  put(wood,s*1.57,-.15,11.72,.2,7.53,8.64)
  put(wood,s*4.05,1.78,16,4.94,3.56,.2)
  put(wood,s*1.55,-.43,8.25,.24,6.95,.24)
  for(let h=1;h<5;h++)box(s*1.55,h,8.1,.29,.43,.2,0xffc072,true)
  plant(5.7*s,17.15)
 }
 plaque(0,-.64,8.11,3.14,'BAAN MALI')
 plaque(0,-1.12,8.12,2.43,'THAI SPA  ↑')
 put(wood,0,-.14,26.48,12.96,.28,21)
 put(wood,0,3.64,26.48,13,.17,21.1)
 for(let i=0;i<43;i++)put(wood,i*.3-6.3,3.49,26.48,.238,.09,21)
 wall(0,36.96,13,.16)
 wall(0,31.87,.17,10.18)
 for(const s of [-1,1]){
  wall(s*6.44,26.5,.16,21,ivory)
  put(wood,s*4.63,1.78,26.8,3.5,3.56,.17)
  put(wood,s*.63,1.78,26.8,1.26,3.56,.17)
  put(wood,s*2.08,3,26.8,1.67,1.11,.18)
  const door=part(spa,cube,wood,s*2.08,Y+1.22,26.69);door.scale.set(1.68,2.44,.1);spaDoors.push({door,s})
  plaque(s*2.08,2.82,26.68,1.51,s===1?'SUITE 01':'SUITE 02')
  spot(s*2.08,27.47,'Privacy lock','lock',1.05)
 }
 // Reception, lounge and traditional massage platforms.
 panel(0,Y+1.86,25.61,2.59,3.14,lotus).rotation.y=Math.PI
 wall(0,25.74,2.61,.14)
 put(wood,0,.5,23.92,2.54,1,.74,0,rounded);solid(0,23.92,2.54,.74)
 put(ivory,0,1.04,23.92,2.59,.08,.8,0,rounded)
 plaque(0,.62,23.536,1.77,'BAAN MALI')
 spot(0,23.08,'Reception','desk',1.61)
 for(const s of [-1,1]){plant(s*1.66,24.66);lamp(s*1.68,22.88,2.73)}
 for(let j=0;j<3;j++){
  const z=18.31+j*2.03
  lamp(4.31,z,2.76)
  const m=new T.MeshPhongMaterial({color:tea})
  put(m,5.11,.48,z,1.15,.43,1.13,0,rounded)
  put(m,5.58,1.02,z,.3,1.18,1.13,0,rounded)
  put(m,4.1,.32,z,.63,.62,.97,0,rounded)
  for(const s of [-1,1])put(m,5.06,.79,z+s*.51,1.03,.23,.166,0,rounded)
  solid(4.83,z,2.1,1.26);spot(3.48,z,'Foot massage','foot',1.18)
  put(wood,3.23,.21,z,.48,.4,.48,0,rail)
  const dark=new T.MeshPhongMaterial({color:0x233249,specular:0xc1ad84,shininess:54})
  put(dark,6.326,1.89,z,.046,2.66,1.92)
  panel(6.289,Y+1.91,z,1.863,2.59,night).rotation.y=-Math.PI/2
  put(brass,6.26,1.91,z-.41,.04,2.62,.036)
  put(wood,4.36,.29,z-.77,.61,.57,.39,0,rounded)
  put(wicker,4.36,.7,z-.77,.19,.25,.19,0,rail)
  for(let k=0;k<3;k++)put(ivory,3.99,.636+k*.066,z,.4,.065,.66,0,rounded)
  for(let k=0;k<10;k++)put(wood,6.26,3.14-k*.057,z,.087,.046,1.94)
  put(wood,-4.62,.1,z,3.39,.19,1.9);solid(-4.62,z,3.39,1.9)
  bed(-4.57,z,.2,Math.PI/2)
  spot(-2.8,z,'Thai massage','thai',1.23)
  lamp(-4.6,z,2.82)
  for(let k=0;k<12;k++)put(ivory,-6.12+k*.197,1.77,z+.95,.23,3.31,.065,k%2?.39:-.39)
  box(-2.91,Y+.132,z,.017,.032,1.87,0xffb547,true)
 }
 function bed(x,z,h,a){
  put(ivory,x,h+.11,z,1.04,.218,2.23,a,rounded)
  put(cloth,x-.67*Math.sin(a),h+.225,z-.67*Math.cos(a),1.052,.021,.58,a)
  put(ivory,x+.85*Math.sin(a),h+.28,z+.85*Math.cos(a),.69,.128,.4,a,rounded)
 }
 const waterMat=new T.MeshPhongMaterial({color:0x86cbc3,transparent:true,opacity:.77,envMap:barEnv,reflectivity:.19,shininess:97})
 const marble=new T.MeshPhongMaterial({map:photo('./assets/nova/marble.webp',3,3),shininess:39})
 for(const s of [-1,1]){
  const X=n=>s*n
  put(wood,X(.57),1.04,29.24,.82,2.07,1.85);solid(X(.57),29.24,.82,1.85)
  for(const dz of [-.09,.09])put(brass,X(1.01),1.17,29.24+dz,.052,.46,.041)
  spot(X(1.22),29.24,'Wardrobe','change',1.58)
  wall(X(3),28.02,.13,2.44,ivory);wall(X(3),31.1,.13,1.03,ivory)
  wall(X(4.71),31.55,3.42,.16)
  panel(X(4.72),Y+1.89,31.454,2.44,2.64,lotus).rotation.y=Math.PI
  put(wood,X(4.72),.33,29.6,1,.66,2.18);solid(X(4.72),29.6,1.1,2.29)
  bed(X(4.72),29.6,.66,0);spot(X(4.03),29.6,'Private massage','private',1.62)
  plant(X(5.91),30.89);lamp(X(4.72),29.42,2.94)
  put(marble,X(3.25),.012,34.27,6.22,.024,5.18)
  // Sauna with a clear entrance from the wet room.
  wall(X(2.71),35.37,.14,3.06)
  wall(X(.47),33.85,.85,.12)
  put(frost,X(2.315),1.39,33.85,.76,2.75,.085);solid(X(2.315),33.85,.76,.085)
  for(let k=0;k<2;k++){
   put(wood,X(1.41),.23+k*.26,35.79+k*.64,2.48,.44+k*.52,.65)
   box(X(1.41),Y+.39+k*.52,35.45+k*.64,2.39,.029,.023,0xffa12a,true)
  }
  solid(X(1.41),36.11,2.48,1.36)
  for(let k=0;k<13;k++)put(wood,X(.21+.195*k),1.54,36.79,.184,3.27,.09)
  put(wood,X(2.29),.4,34.36,.54,.77,.57)
  for(let k=0;k<8;k++)put(teaStone,X(2.16+k%3*.13),.81,34.21+.135*Math.floor(k/3),.149,.145,.15,k,rounded)
  spot(X(1.42),35.19,'Sauna','sauna',1.26)
  lamp(X(1.45),34.74,2.84)
  // Oval stone tub, water surface and separate rainfall shower.
  const tub=part(spa,new T.LatheGeometry([[0,.05],[.42,.05],[.56,.61],[.55,.65],[.48,.65],[.38,.19],[0,.19]].map(([a,b])=>new T.Vector2(a,b)),48),ivory,X(4.8),Y,32.94)
  tub.scale.x=1.97
  solid(X(4.8),32.94,2.14,1.12);spot(X(3.58),32.94,'Soaking bath','bath',1.43)
  const water=part(spa,rail,waterMat,X(4.8),Y+.51,32.94);water.scale.set(1.79,.015,.899)
  put(brass,X(5.88),.5,32.94,.047,.93,.047)
  put(brass,X(5.73),.941,32.94,.35,.042,.042)
  put(frost,X(3.78),1.29,36.07,.066,2.55,1.54);solid(X(3.78),36.07,.066,1.54)
  put(frost,X(5.75),1.29,34.68,1.23,2.55,.08);solid(X(5.75),34.68,1.23,.08)
  put(brass,X(4.95),3.01,35.83,.041,.99,.041)
  put(brass,X(4.95),2.53,35.83,.55,.055,.55,0,rail)
  spot(X(4.95),35.83,'Rain shower','shower',1.55)
  for(let k=0;k<3;k++){
   const fx=X(4.48+k*.37),fz=32.91+.135*Math.cos(k*4)
   for(let l=0;l<5;l++)put(ivory,fx+.045*Math.sin(1.257*l),.536,fz+.045*Math.cos(1.257*l),.043,.017,.074,1.257*l,rounded)
   put(brass,fx,.547,fz,.041,.022,.04)
  }
  put(wood,X(5.91),.172,28.12,.67,.34,.55)
  for(let k=0;k<2;k++){
   put(ivory,X(6.19),1.49,28.7+k*.23,.16,1.09,.265,0,rounded)
   put(brass,X(6.14),2.04,28.7+k*.23,.055,.085,.048)
  }
  put(cloth,X(6.075),1.423,28.814,.082,.073,.526)
  const rain=new T.InstancedMesh(rail,waterMat,62)
  rain.visible=false;spa.add(rain);spaWater.push({rain,water,s})
  for(let i=0;i<3;i++){
   put(ivory,X(5.91),.39+i*.138,28.12,.57,.13,.4,0,rounded)
   put(brass,X(5.29+i*.18),.24,36.62,.096,.31,.096,0,rail)
  }
  lamp(X(3.3),32.76,2.79)
 }
 for(const [m,shapes] of pieces)for(const [shape,items] of shapes){
  const mesh=new T.InstancedMesh(shape,m,items.length)
  items.forEach((matrix,i)=>mesh.setMatrixAt(i,matrix));mesh.receiveShadow=true;spa.add(mesh)
 }
 flush(spa);origin=prev
 spa.position.set(spaOriginX,0,spaOriginZ);spa.rotation.y=Math.PI/2;spa.updateMatrixWorld(true)
}
const teaStone=new T.MeshLambertMaterial({color:0x393232})
makeSpa()
const herbalBall=part(spa,new T.SphereGeometry(.087,16,12),new T.MeshPhongMaterial({color:0xd5af68}),0,0,0)
herbalBall.visible=false
const spaMist=Array.from({length:10},()=>{
 const o=new T.Sprite(new T.SpriteMaterial({map:glow,transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:.08,color:0xffe6ba}))
 o.visible=false;spa.add(o);return o
})
let spaGuide='Choose a treatment'
function spaPeople(){
 spaBody=player.resident.children.find(o=>o.name==='arin-kai')
 streetSuit=spaBody.material
 spaSuit=streetSuit.clone()
 spaSuit.customProgramCacheKey=()=>'mali-spa-wrap'
 spaSuit.onBeforeCompile=shader=>{
  streetSuit.onBeforeCompile(shader)
  shader.fragmentShader=shader.fragmentShader.replace('vec3 dye=h>0.985?jacket:charcoal;',`
   float belt=abs(h-1.084);
   vec3 dye=(belt<.028 || abs(h-.623)<.012 || abs(ax-.625)<.014 || (frontPanel>.5 && abs(vCut.x-.41*(h-1.18))<.013 && h>1.1))?vec3(.17,.19,.23):vec3(.97,.89,.72);
   if(h<.61 || ax>.64)coverage=0.;
  `).replace('if(h<0.138)','if(h<0.0)')
 }
 for(let i=0;i<5;i++){
  const parts=pedestrians[5].resident.children.filter(o=>o.isSkinnedMesh).map(o=>{
   const m=o.material.clone()
   if(o.name==='lin'){
    kitOutfit(m,true)
    const dress=m.onBeforeCompile
    m.customProgramCacheKey=()=>'mali-staff'
    m.onBeforeCompile=shader=>{
     dress(shader)
     shader.fragmentShader=shader.fragmentShader.replace('float hem=0.80;', 'float hem=0.075;')
      .replace('vec3(0.93,0.09,0.055)','vec3(.18,.235,.116)').replace('vec3(0.021,0.078,0.18)','vec3(.092,.114,.074)')
    }
   }
   if(/hair/i.test(o.name))m.color.set([0x271512,0x3b2118,0x191315,0x8a512a,0x130e0e][i])
   if(i>=3&&o.name==='lin'){
    const suit=m.onBeforeCompile
    m.customProgramCacheKey=()=>'mali-guest'
    m.onBeforeCompile=shader=>{
     suit(shader)
     shader.fragmentShader=shader.fragmentShader.replace('vec3(.18,.235,.116)','vec3(.79,.59,.46)').replace('vec3(.092,.114,.074)','vec3(.44,.32,.29)')
    }
   }
   const mesh=new T.SkinnedMesh(o.geometry,m);mesh.name=o.name;mesh.frustumCulled=false;return mesh
  })
  const staff=pedestrian(parts,false,true,false,kit[1])
  spa.add(staff.resident);spaStaff.push(staff)
  staff.resident.position.set(i===0?0:i===1?3.23:-4.1,spaY,i===0?24.83:i===1?18.31:21.23)
  staff.resident.rotation.y=i===0?Math.PI:i===1?Math.PI/2:-Math.PI/2
  staff.walkPose(0,0)
 }
}
function setWrap(on){
 robe=on
 spaBody.material=on?spaSuit:streetSuit
}
// LUX fits above its original snooker room. +x runs across the staircase,
// +d points towards the rear of the shop. The beach begins beyond d=12.36.
const lux=new T.Group(),luxRooms=[],luxStaff=[]
const luxZ=venues[8].z
lux.position.set(-5,0,luxZ);lux.rotation.y=-Math.PI/2
scene.add(lux)
const luxWorld=(x,h,d)=>new T.Vector3(-5-d,spaY+h,luxZ+x)
const atLux=()=>venueAt(playerEye.x,playerEye.z)===venues[8]&&(playerEye.x< -13.55||playerEye.y>4.95)
const luxUp=()=>atLux()&&playerEye.y>4.95&&playerEye.x> -15.65
function luxHeight(x,d){
 if(d>=10.65)return 1.19+2.65*T.MathUtils.clamp((x+2.04)/4.08,0,1)
 if(playerEye.y>4.95)return spaY
 return .19+T.MathUtils.clamp((d-9)/1.65,0,1)
}
function luxWalk(x,d){
 const a=Math.abs(x)
 if(a>3.59||d>11.91||d<.4)return false
 if(d>=10.65){
  if(d<10.94&&a<2.27)return false
  return true
 }
 if(playerEye.y<=4.95)return x< -1.73&&x> -3.22
 if(d>10.4)return x>2.27
 if(d>=8.31)return x> -1.46&&!(x>2.32&&d<9.65)&&!(x>1.34&&x<2.26&&d<9.39)
 if(d<2.16)return !(x< -2.21||x>2.58||a<.78&&d<.88)
 if(a<.68)return true
 const suite=luxRooms.find(r=>r.side*x>0&&Math.abs(d-r.d)<.8)
 if(!suite||a<1.24&&Math.abs(d-suite.d)>.35)return false
 if(a>1.47&&a<3.51&&d<suite.d+.31)return false
 return !(a>2.31&&d>suite.d+.3)
}
function makeLux(){
 const Y=spaY,tex=(name,u=1,v=1)=>photo('./assets/lux/'+name+'.webp',u,v)
 const plank=tex('wood'),wall=tex('stone',3,2),silk=photo('./assets/spa/silk.webp',2,1)
 const wood=new T.MeshPhongMaterial({map:plank,shininess:42})
 const marble=new T.MeshPhongMaterial({map:wall,specular:0xa89984,shininess:59})
 const gold=new T.MeshPhongMaterial({color:0xe0ae60,envMap:barEnv,reflectivity:.28})
 const jade=new T.MeshPhongMaterial({color:0x104435})
 const linen=new T.MeshStandardMaterial({color:0xffefd3,roughness:.9})
 const lamp=new T.MeshBasicMaterial({color:0xffdea5})
 const fret=new T.MeshBasicMaterial({map:tex('carving')})
 const weave=new T.MeshPhongMaterial({map:silk})
 const batches=new Map()
 function put(m,x,h,d,w,b,l,shape=cube,angle=0){
  if(!batches.has(m))batches.set(m,new Map())
  const shapes=batches.get(m)
  if(!shapes.has(shape))shapes.set(shape,[])
  const o=new T.Object3D()
  o.position.set(x,Y+h,d);o.rotation.y=angle;o.scale.set(w,b,l);o.updateMatrix()
  shapes.get(shape).push(o.matrix)
 }
 function plaque(x,h,d,w,b,map,r=0){
  const m=part(lux,quad,new T.MeshBasicMaterial({map}),x,Y+h,d)
  m.scale.set(w,b,1);m.rotation.y=r
 }
 function label(name){
  return paint(512,132,c=>{
   c.fillStyle='#103d33';c.fillRect(0,0,512,132);c.fillStyle='#ffdc95'
   c.textAlign='center';c.font='bold 74px Georgia';c.fillText(name,256,92,483)
  })
 }
 // Two flights with a level corner and a continuous top landing.
 put(marble,-2.45,.09-Y,8.88,2.19,.2,.44)
 for(let i=0;i<6;i++){
  const h=.19+(i+1)/6,d=9+(i+.5)*.275
  put(marble,-2.45,h-Y-.1,d,2.18,.2,.276)
  put(lamp,-2.45,h-Y-.051,d-.14,2.06,.022,.012)
 }
 put(marble,-2.94,1.09-Y,11.4,1.8,.2,1.54)
 for(let i=0;i<16;i++){
  const h=1.19+(i+1)*2.65/16,x=-2.04+(i+.5)*.255
  put(marble,x,h-Y-.1,11.4,.256,.2,1.54)
  put(lamp,x-.13,h-Y-.046,11.4,.012,.022,1.48)
  put(gold,x,h-Y+.43,10.73,.029,.87,.029,rail)
 }
 const railTop=part(lux,rail,gold,0,3.44,10.73)
 railTop.scale.set(.056,4.9,.056);railTop.rotation.z=-Math.atan2(4.08,2.65)
 put(marble,2.96,-.1,11.4,1.86,.2,1.54)
 put(wood,0,-.35,12.22,8,7.57,.12)
 put(wood,0,-1.98,10.58,2.76,3.65,.12)
 put(marble,0,-.11,5.34,7.95,.22,10.63)
 put(marble,0,3.19,6.12,8,.18,12.2)
 put(wood,0,1.54,.11,8,3.13,.13)
 for(const s of [-1,1]){
  put(wood,s*3.91,-.35,6.15,.14,7.48,12.18)
  put(lamp,s*3.79,3.02,6.12,.04,.052,12)
  put(gold,s*.72,.004,5.27,.025,.007,9.84)
 }
 plaque(2.94,2.13,10.69,1.35,.34,label('EXIT ↓'))
 plaque(-2.47,2.65-Y,12.13,1.62,.41,label('SPA →'),Math.PI)
 // Reception and tea lounge.
 plaque(-2.44,1.64,8.385,2.64,2.89,tex('lotus'))
 const onyx=new T.MeshBasicMaterial({map:photo('./assets/moon/onyx.webp',2,1)})
 put(onyx,-2.6,.54,9.89,1.95,1.06,.64,rounded)
 put(marble,-2.6,1.09,9.89,2.04,.095,.73,rounded)
 put(gold,-2.6,.074,9.89,2,.093,.68,rounded)
 put(jade,-2.1,1.29,9.87,.42,.28,.06)
 put(linen,3.15,.26,8.98,1.28,.53,1.29,rounded)
 put(linen,3.65,.71,8.98,.27,.9,1.37,rounded)
 put(jade,3.41,.75,8.77,.19,.46,.49,rounded)
 put(wood,1.81,.235,8.88,.83,.46,.75,rail)
 put(gold,1.81,.47,8.88,.59,.022,.49,rail)
 for(const x of [1.69,1.93])put(linen,x,.54,8.88,.12,.12,.12,rail)
 put(fret,2.43,1.57,8.358,2.76,3.03,.045)
 put(fret,0,2.87,8.34,2.13,.48,.14)
 for(const s of [-1,1])for(let i=0;i<9;i++){
  const a=(i+.5)*Math.PI/18
  put(fret,s*.97*Math.sin(a),2.08+.62*Math.cos(a),8.34,.22,.46,.14)
  put(gold,s*.92*Math.sin(a),1.864+.62*Math.cos(a),8.416,.18,.038,.03)
 }
 const petal=new T.SphereGeometry(1,12,8)
 for(const [x,d,h] of [[.34,9.41,2.52],[1.02,9.54,2.72],[.69,9,2.81]]){
  put(gold,x,(3.12+h)/2,d,.018,3.12-h,.018,rail)
  for(let j=0;j<8;j++){
   const a=j*Math.PI/4
   put(lamp,x+.144*Math.sin(a),h,d+.144*Math.cos(a),.081,.18,.056,petal,a)
  }
 }
 for(const x of [-1.08,1.11]){
  put(gold,x,.26,8.73,.32,.51,.32,rail)
  for(let j=0;j<8;j++)put(jade,x+.115*Math.cos(j),.68+.15*Math.sin(j),8.73+.108*Math.sin(j),.057,.36,.074,petal,j)
 }
 // Three pairs of private rooms with sliding teak doors.
 for(let j=0;j<3;j++)for(const side of [-1,1]){
  const d=7.28-j*2.04,id=201+luxRooms.length
  put(wood,side*2.38,1.54,d+1.02,3.04,3.12,.1)
  for(const a of [-1,1])put(wood,side*.95,1.52,d+.8*a,.13,3.08,.46)
  put(wood,side*.95,2.71,d,.13,.8,1.2)
  const door=part(lux,cube,wood,side*.95,Y+1.16,d)
  door.scale.set(.091,2.32,1.16)
  luxRooms.push({id,side,d,door})
  plaque(side*.874,1.62,d+.787,.38,.164,label(String(id)),-side*Math.PI/2)
  put(lamp,side*.86,2,d+.79,.09,.3,.12,rail)
  put(lamp,side*2.41,2.96,d+.94,2.9,.032,.045)
  put(fret,side*3.81,1.64,d,.048,1.92,1.66)
  put(wood,side*2.51,.37,d-.32,1.99,.72,.81,rounded)
  put(linen,side*2.51,.795,d-.32,2.04,.166,.86,rounded)
  put(weave,side*2.05,.887,d-.32,.49,.029,.864)
  put(linen,side*3.24,.934,d-.32,.32,.101,.58,rounded)
  put(gold,side*2.49,.078,d-.32,2.02,.04,.85)
 }
 // Wash and sauna area at the far end.
 for(const s of [-1,1]){
  put(wood,s*2.38,1.55,2.18,3.02,3.1,.095)
  put(lamp,s*2.38,2.85,1.93,2.8,.034,.034)
 }
 plaque(0,2.55,2.23,1.64,.43,label('BATH • SAUNA'))
 put(wood,0,2.56,2.18,1.83,1.02,.07)
 for(let j=0;j<10;j++)put(wood,3.31,.47, .36+j*.172,.92,.12,.159)
 put(wood,3.31,.23,1.14,.81,.44,1.67)
 for(let j=0;j<12;j++)put(gold,3.83,1.4,.31+j*.155,.04,2.52,.027)
 put(marble,-3,.08,1.13,1.18,.16,1.69,rounded)
 for(const s of [-1,1]){
  put(marble,-3+s*.55,.36,1.13,.12,.65,1.77,rounded)
  put(marble,-3,.36,1.13+s*.81,1.18,.65,.14,rounded)
  put(gold,-3+s*.55,.679,1.13,.095,.018,1.68)
 }
 put(gold,-3.4,.89,.41,.051,.52,.051,rail)
 put(gold,-3.4,1.14,.55,.05,.05,.32)
 plaque(-2.77,1.93,.206,1.18,.28,label('SOAK'))
 plaque(2.77,1.93,.206,1.18,.28,label('SAUNA'))
 put(new T.MeshPhongMaterial({color:0x4fa6a6,shininess:90,transparent:true,opacity:.76}),-3,.65,1.13,1.04,.018,1.55,rounded)
 for(const s of [-1,1])put(new T.MeshPhongMaterial({color:0xa5dddb,transparent:true,opacity:.29}),s*.78,1.24,.66,.03,2.47,1.05)
 put(gold,0,2.38,.69,.41,.055,.41,rail)
 lux.rain=new T.InstancedMesh(rail,new T.MeshBasicMaterial({color:0xafdcff,transparent:true,opacity:.49}),48)
 lux.rain.frustumCulled=false;lux.rain.visible=false;lux.add(lux.rain)
 for(const [m,shapes] of batches)for(const [shape,matrices] of shapes){
  const mesh=new T.InstancedMesh(shape,m,matrices.length)
  matrices.forEach((matrix,i)=>mesh.setMatrixAt(i,matrix))
  mesh.receiveShadow=true;lux.add(mesh)
 }
 lux.updateMatrixWorld(true)
}
makeLux()
function luxPeople(){
 for(let i=0;i<7;i++){
  const parts=spaStaff[0].resident.children.filter(o=>o.isSkinnedMesh).map(o=>{
   const m=o.material.clone()
   if(o.name==='lin'){
    m.customProgramCacheKey=()=>'lux-emerald'
    m.onBeforeCompile=shader=>{
     o.material.onBeforeCompile(shader)
     shader.fragmentShader=shader.fragmentShader.replace('vec3(.18,.235,.116)','vec3(.012,.16,.104)').replace('vec3(.092,.114,.074)','vec3(.009,.065,.038)')
    }
   }
   if(/hair/i.test(o.name))m.color.set([0x241517,0x37211b,0x171619,0x684237][i%4])
   const mesh=new T.SkinnedMesh(o.geometry,m)
   mesh.name=o.name;mesh.frustumCulled=false
   return mesh
  })
  const n=pedestrian(parts,false,true,false,kit[1])
  lux.add(n.resident);luxStaff.push(n)
  const r=luxRooms[i-1]
  if(r){
   r.staff=n
   n.resident.position.set(r.side*2.76,spaY,r.d+.49)
   n.resident.rotation.y=Math.PI
  }else n.resident.position.set(-2.61,spaY,9.16)
  n.walkPose(0,0)
 }
}
let luxGuide='Rooms 201–206 • Bath at far end'
function luxHint(){
 const x=playerEye.z-luxZ,d=-5-playerEye.x
 spaChoice=null
 if(luxUp()&&!held&&!jumpHeight&&!jumpSpeed){
  let a
  if(d>8.31){
   if(x<-.49)a={type:'desk',label:'LUX • Treatment guide'}
   if(x>1.26)a={type:'lounge',label:'Sit in lounge'}
  }else if(d<2.16){
   a=x< -1.05?{type:'bath',label:'Soaking tub'}:x>1.05?{type:'sauna',label:'Sauna'}:{type:'shower',label:'Rain shower'}
  }else{
   const room=luxRooms.find(r=>r.side*x>1.12&&Math.abs(d-r.d)<.83)
   if(room)a={type:'private',label:'LUX • Suite '+room.id,room}
  }
  if(a)spaChoice={...a,lux:true,x,z:d}
 }
 spaButton.hidden=!spaChoice||!spaMenu.hidden
 if(spaChoice)spaButton.textContent=spaChoice.label+(compact?'':' [E]')
}
function tickLux(){
 const x=playerEye.z-luxZ,d=-5-playerEye.x,Y=spaY
 const a=session?.lux?session:null
 venueLabel.textContent='LUX  /  '+(held?'Return drink to use spa':a?a.name:luxUp()?luxGuide:'Royal Spa ↑')
 reflection.visible=false
 activeLight.position.set(playerEye.x,playerEye.y+.72,playerEye.z)
 activeLight.color.set(0xffe2b0);activeLight.intensity=4
 downlight.intensity=0
 signs.forEach((l,i)=>{
  l.position.copy(luxWorld([-2,1.73,0,0][i],2.63,[9.43,9.38,6.21,1.62][i]))
  l.color.set(0xffcd88);l.intensity=8
 })
 for(const r of luxRooms){
  const near=Math.abs(d-r.d)<.96&&x*r.side>.08
  r.door.position.z=r.d+(!a&&near?1.05:0)
  r.staff.resident.visible=a?a.room===r:near
  if(!a)r.staff.walkPose(0,0)
 }
 luxStaff.forEach((n,i)=>{if(n.resident.visible)n.idleNPC(elapsed+i)})
 lux.rain.visible=a?.type==='shower'
 if(!a)return
 const t=elapsed-a.start,actor=player.resident
 actor.visible=true;player.footShadow.visible=false;player.walkPose(0,0)
 function shot(x,h,d,u,v,w){camera.position.copy(luxWorld(x,h,d));camera.lookAt(luxWorld(u,v,w))}
 if(a.room){
  const {side:s,d:z,staff:n}=a.room
  actor.position.set(s*1.65,Y+1.025,z-.32)
  actor.rotation.set(Math.PI/2,s*Math.PI/2,0,'YXZ')
  const leg=a.name.includes('Leg'),head=a.name.includes('Head')
  const along=leg?.59:head?1.47:1.14
  n.resident.position.set(s*(1.65+along),Y,z+.34)
  n.resident.rotation.set(0,Math.PI,0)
  const rate=a.name.includes('Oil')?1.5:a.name.includes('Aroma')?1.12:2.85
  for(let i=0;i<2;i++){
   const press=Math.sin(t*rate+i*1.78)
   spaReach(n,i,actor.localToWorld(new T.Vector3((i?1:-1)*.105,along+.12*press,-.13-.03*press)))
  }
  shot(s*1.13,2.09,z+.76,s*2.69,1.16,z-.19)
 }else if(a.type==='shower'){
  actor.position.set(0,Y+.02,.69);actor.rotation.set(0,0,0)
  for(const l of player.limbs){l.arm.rotation.x=-1.55+.16*Math.sin(2*t);l.elbow.rotation.x=-1.25}
  for(let i=0;i<48;i++){
   temp.position.set(.18*Math.cos(i*17),Y+2.31-(t*3.3+i*.345)%2.25,.69+.18*Math.sin(i*9))
   temp.scale.set(.006,.125,.006);temp.updateMatrix();lux.rain.setMatrixAt(i,temp.matrix)
  }
  lux.rain.instanceMatrix.needsUpdate=true
  shot(0,1.53,2.54,0,1,.68)
 }else{
  player.sitPose()
  const bath=a.type==='bath',wait=a.type==='lounge'
  actor.position.set(bath?-3.18:3.18,Y+(bath?-.58:-.39),wait?9.12:1.13)
  actor.rotation.set(0,bath?Math.PI/2:-Math.PI/2,0)
  if(wait)shot(.64,1.61,10.21,3,.97,9.12)
  else shot(bath?-1.18:1.09,1.78,1.94,bath?-3:3,.84,1.09)
 }
}

function spaHint(){
 if(atLux()){luxHint();return}
 const p=spaPoint(playerEye)
 if(!inSpa(playerEye.x,playerEye.z)||p.z<16||held||jumpHeight||jumpSpeed){spaChoice=null;spaButton.hidden=true;return}
 let best=Infinity
 spaChoice=null
 for(const a of spaSpots){
  if((p.z>26.8)!==(a.z>26.8)||a.z>26.8&&a.x*p.x<0)continue
  if(a.type==='lock'&&p.z<27.18)continue
  if(a.type==='sauna'&&p.z<33.82)continue
  const dist=Math.hypot(p.x-a.x,p.z-a.z)
  if(dist<a.range&&dist<best){best=dist;spaChoice=a}
 }
 spaButton.hidden=!spaChoice||!spaMenu.hidden
 if(spaChoice){
  const a=spaChoice
  const title=a.type==='lock'?(lockSide?'Unlock suite':'Lock suite'):a.type==='change'?(robe?'Wear street clothes':'Change into spa wrap'):a.label
  spaButton.textContent=title+(compact?'':' [E]')
 }
}
function endSpa(){
 spaMenu.hidden=true;release()
 if(!session)return
 const {saved,angle,wasDressed,wet}=session
 scene.add(player.resident)
 player.resident.rotation.set(0,angle,0)
 playerEye.copy(saved);camera.rotation.copy(session.view)
 if(wet)setWrap(wasDressed)
 if(session.lux)lux.rain.visible=false
 session=null
 herbalBall.visible=false
 for(const w of spaMist)w.visible=false
 for(const o of spaWater)o.rain.visible=false
 movementActions.style.display=''
 player.walkPose(0,0)
 updatePlayer(0,0,0)
}
function spaUse(){
 if(session||!spaMenu.hidden){endSpa();return}
 spaHint()
 const a=spaChoice
 if(!a)return
 if(a.type==='lock'){lockSide=lockSide?0:Math.sign(a.x);spaHint();return}
 if(a.type==='change'){setWrap(!robe);spaHint();return}
 const options=a.lux&&a.type==='desk'?['Traditional Thai • 201–206','Oil & aroma • 201–206','Head & legs • 201–206','Bath, shower & sauna • far end']:
  a.lux&&a.type==='private'?['Traditional Thai','Oil massage','Aromatherapy','Head & shoulders','Leg massage']:
  a.type==='desk'?['Thai • right mats','Foot • left chairs','Oil • private suites','Bath & sauna • suites']:
  a.type==='private'?['Oil massage','Aromatherapy','Herbal compress','Head & shoulders']:
  a.type==='thai'?['Traditional Thai','Back & shoulders','Leg massage']:a.type==='foot'?['Foot massage','Reflexology']:null
 release()
 if(document.pointerLockElement===canvas)document.exitPointerLock()
 if(!options){beginSpa(a,a.label);return}
 spaTitle.textContent=a.lux?a.label:a.type==='desk'?'BAAN MALI  •  Treatment guide':a.label
 spaButton.hidden=true;spaMenu.hidden=false
 spaOptions.forEach((b,i)=>{
  b.hidden=i>=options.length;b.textContent=options[i]||''
  b.onclick=()=>{
   spaMenu.hidden=true
   if(a.lux&&a.type==='desk')luxGuide=options[i]
   else if(a.type==='desk')spaGuide=options[i]
   else beginSpa(a,options[i])
  }
 })
}
function beginSpa(a,name){
 const wet=['bath','shower','sauna'].includes(a.type)
 session={...a,name,wet,wasDressed:robe,saved:playerEye.clone(),view:camera.rotation.clone(),angle:player.resident.rotation.y,start:elapsed}
 if(a.lux)lux.add(player.resident);else spa.add(player.resident)
 if(wet)setWrap(true)
 movementActions.style.display='none'
 spaButton.hidden=false;spaButton.textContent='Finish • '+name
}
spaButton.onclick=spaUse
document.querySelector('#spaClose').onclick=endSpa
function spaReach(n,i,target){
 const {arm,elbow}=n.limbs[i],side=i?1:-1
 const reach=n.reach.clone();reach.x*=side
 const dir=arm.parent.worldToLocal(target).sub(arm.position)
 const a=elbow.position.length(),b=reach.length(),d=T.MathUtils.clamp(dir.length(),.14,a+b-.001)
 dir.normalize()
 const along=(d*d+a*a-b*b)/(2*d)
 const upper=new T.Vector3(side,-.3,0)
 upper.addScaledVector(dir,-upper.dot(dir)).normalize().multiplyScalar(Math.sqrt(Math.max(0,a*a-along*along))).addScaledVector(dir,along)
 arm.quaternion.setFromUnitVectors(elbow.position.clone().normalize(),upper.clone().normalize())
 elbow.quaternion.setFromUnitVectors(reach.normalize(),dir.multiplyScalar(d).sub(upper).normalize().applyQuaternion(arm.quaternion.clone().invert()))
}
function spaTick(){
 const p=spaPoint(playerEye),Y=spaY
 spa.visible=playerEye.z< -42
 lux.visible=venueAt(playerEye.x,playerEye.z)===venues[8]&&(playerEye.x< -7||atLux())
 if(atLux()){tickLux();return}
 if(!inSpa(playerEye.x,playerEye.z))return
 const active=session
 if(p.z<26.4&&robe)setWrap(false)
 for(const {s,door} of spaDoors){
  const open=lockSide!==s&&Math.abs(p.z-26.8)<1.72&&Math.abs(p.x-s*2.08)<1.48
  door.position.x=s*(open?3.86:2.08)
 }
 venueLabel.textContent=held?'BAAN MALI  /  Return drink to use spa':active?'BAAN MALI  /  '+active.name:p.z<16?'BAAN MALI  /  SPA ↑':p.z<26.8?'BAAN MALI  /  '+spaGuide:'SUITE 0'+(p.x>0?1:2)+(lockSide?'  •  Locked':'')
 reflection.visible=false
 activeLight.position.set(playerEye.x,p.y+.92,playerEye.z);activeLight.color.set(0xffdfae);activeLight.intensity=4
 signs.forEach((l,i)=>{
  l.position.copy(spaWorld(i%2?3.45:-3.45,Y+2.79,[19.4,22.5,29.8,34][i]))
  l.color.set(0xffc078);l.intensity=9
 })
 downlight.intensity=0
 for(const {s,water,rain} of spaWater){
  water.position.y=Y+.51+.008*Math.sin(elapsed*2.7)
  rain.visible=active?.type==='shower'&&Math.sign(active.x)===s
  if(rain.visible){
   for(let j=0;j<rain.count;j++){
    temp.position.set(s*4.95+.213*Math.sin(j*23),Y+2.45-(elapsed*3.72+j*.357)%2.35,35.83+.211*Math.cos(j*3.45))
    temp.scale.set(.009,.15,.009);temp.updateMatrix();rain.setMatrixAt(j,temp.matrix)
   }
   rain.instanceMatrix.needsUpdate=true;rain.frustumCulled=false
  }
 }
 for(let i=0;i<spaStaff.length;i++){
  const n=spaStaff[i]
  n.idleNPC(elapsed+i)
  if(i>=3){
   const foot=i===3
   n.resident.visible=p.z<26.7&&(!active||(foot?active.type!=='foot':active.type!=='thai'))
   if(!n.resident.visible)continue
   const a=n.resident
   if(n.footShadow)n.footShadow.visible=false
   if(foot){
    a.position.set(5.19,Y-.24,18.31);a.rotation.set(0,-Math.PI/2,0);n.sitPose()
    for(const l of n.limbs){l.knee.rotation.x=.31;l.hip.rotation.x=-1.56}
   }else{
    a.position.set(-5.52,Y+.564,20.34);a.rotation.set(Math.PI/2,Math.PI/2,0,'YXZ')
   }
   for(let j=0;j<2;j++){
    const wave=.073*Math.cos(elapsed*2+j)
    spaReach(spaStaff[i-2],j,foot?spaWorld(4.13+wave,Y+.74,18.31+.08*(j?1:-1)):a.localToWorld(new T.Vector3(j?.08:-.08,1.23+wave,-.14)))
   }
   continue
  }
  if(i){
   n.resident.visible=p.z<26.7
   n.resident.position.set(i===1?3.23:-4.17,Y+(i===1?-.47:0),i===1?18.31:20.88)
   n.resident.rotation.set(0,i===1?Math.PI/2:-Math.PI/2,0)
   n.walkPose(0,0)
   if(i===1)n.sitPose()
   if(n.footShadow)n.footShadow.visible=false
   if(i===2){
    n.resident.position.y=Y-.42
    for(const l of n.limbs){l.hip.rotation.x=-.92;l.knee.rotation.x=2.18}
   }
   for(const [k,l] of n.limbs.entries()){l.arm.rotation.z=k?-1.36:1.36;l.elbow.rotation.z=k?-.112:.112}
  }
 }
 if(!active)return
 const {type,name}=active,s=Math.sign(active.x),z=active.z,t=elapsed-active.start
 if(active.wet)spaMist.forEach((o,i)=>{
  const f=(t*.34+i*.179)%1
  o.visible=true
  o.position.set(s*((type==='bath'?4.59:type==='sauna'?2.3:4.94)+.27*Math.sin(i*4+t)),Y+(type==='bath'?.52:type==='sauna'?.89:.08)+f*1.22,type==='sauna'?34.37:type==='bath'?32.94:35.81)
  o.scale.setScalar(.27+.69*f);o.material.opacity=.12*Math.sin(f*Math.PI)
 })
 const actor=player.resident
 actor.visible=true;player.footShadow.visible=false
 player.walkPose(0,0)
 const shot=(x,h,z,tx,th,tz)=>{camera.position.copy(spaWorld(x,Y+h,z));camera.lookAt(spaWorld(tx,Y+th,tz))}
 if(type==='shower'){
  actor.position.set(s*4.95,Y+.03,35.83);actor.rotation.set(0,Math.PI,0)
  for(const l of player.limbs){l.arm.rotation.x=-1.5+.25*Math.sin(t*2);l.elbow.rotation.x=-1.23}
  shot(s*4.47,1.73,33.65,s*4.95,1.15,35.82)
 }else if(type==='bath'||type==='sauna'){
  const tub=type==='bath'
  player.sitPose()
  actor.position.set(s*(tub?5.26:1.44),Y+(tub?-.69:-.44),tub?32.94:35.79)
  actor.rotation.set(0,tub?-s*Math.PI/2:Math.PI,0)
  if(tub){
   for(const l of player.limbs){l.knee.rotation.x=.35;l.hip.rotation.x=-1.73}
   shot(s*3.14,1.91,34.15,s*4.9,.65,32.94)
  }else shot(s*1.27,1.77,33.95,s*1.39,.78,35.67)
 }else{
  const foot=type==='foot',privateBed=type==='private'
  const n=spaStaff[foot?1:2]
  n.resident.visible=true
  n.walkPose(0,0)
  if(foot){
   n.sitPose()
   actor.position.set(5.19,Y-.21,z);actor.rotation.set(0,-Math.PI/2,0);player.sitPose()
   for(const l of player.limbs){l.knee.rotation.x=.29;l.hip.rotation.x=-1.55}
   n.resident.position.set(3.23,Y-.47,z)
   shot(3.25,1.74,z-1.56,4.33,.91,z)
  }else{
   const h=privateBed?.89:.428
   const offset=name.includes('Leg')?-.46:name.includes('Head')?.55:.23
   actor.position.set(privateBed?s*4.72:-5.52,Y+h+.142,privateBed?28.65:z)
   actor.rotation.set(Math.PI/2,privateBed?0:Math.PI/2,0,'YXZ')
   n.resident.position.set(privateBed?s*4.23:-4.57+offset,Y+(privateBed?0:-.42),privateBed?29.6+offset:z+.49)
   n.resident.rotation.set(0,privateBed?s*Math.PI/2:Math.PI,0)
   if(!privateBed)for(const l of n.limbs){l.hip.rotation.x=-.92;l.knee.rotation.x=2.18}
   if(privateBed)shot(s*3.26,2.26,28.12,s*4.6,1.11,29.6)
   else shot(-2.78,1.88,z-.86,-4.55,.86,z)
  }
  for(let i=0;i<2;i++){
   const rhythm=name.includes('Oil')?1.5:name.includes('Aroma')?1.13:name.includes('Herbal')?1.94:name.includes('Reflex')?4.1:2.85
   const pulse=Math.sin(t*rhythm+i*(name.includes('Thai')?.28:2.4))
   const along=foot?.09:name.includes('Leg')?.53:name.includes('Head')?1.51:1.2
   const local=new T.Vector3((i?1:-1)*.086,along+.095*pulse,foot?.08:-.139-.02*pulse)
   if(name==='Herbal compress'&&i===0){
    herbalBall.visible=true
    local.z-=.09;herbalBall.position.copy(spa.worldToLocal(actor.localToWorld(local.clone())))
   }
   spaReach(n,i,foot?spaWorld(4.13+.06*pulse,Y+.74,z+(i?1:-1)*.09):actor.localToWorld(local))
  }
 }
}

const pad=document.querySelector('#pad') as HTMLElement
const knob=document.querySelector('i')!
const stick=new T.Vector2(),keys=new Set<string>()
let look=-1,move=-1,lastX=0,lastY=0
const playerEye=new T.Vector3()
// Unlock on a real gesture (including iOS), download only near the rooftop.
const djMusic=document.querySelector('#djMusic')
let musicContext,musicGain,musicSource,musicLoading=false,mutedDJ=false,djLevel=0
function unlockDJ(){
 if(mutedDJ||!window.AudioContext)return
 if(!musicContext){
  musicContext=new AudioContext()
  musicGain=musicContext.createGain()
  musicGain.gain.value=0
  musicGain.connect(musicContext.destination)
 }
 if(musicContext.state!=='running')musicContext.resume().catch(()=>{})
}
for(const event of ['pointerdown','touchend','keydown'])document.addEventListener(event,unlockDJ,{passive:true})
async function prepareDJ(){
 musicLoading=true
 try{
  const response=await fetch('./assets/moon/night.mp3')
  if(!response.ok)throw Error('DJ audio unavailable')
  const buffer=await musicContext.decodeAudioData(await response.arrayBuffer())
  const source=musicContext.createBufferSource()
  source.buffer=buffer;source.loop=true
  source.loopEnd=Math.min(30,buffer.duration)
  source.connect(musicGain);source.start()
  musicSource=source
 }catch(err){console.warn(err);mutedDJ=true}
 finally{musicLoading=false}
}
function mixDJ(level){
 djLevel=level
 djMusic.hidden=level<=0
 const locked=musicContext?.state!=='running'
 const label=mutedDJ||locked?'Play DJ':'Mute DJ'
 if(djMusic.textContent!==label)djMusic.textContent=label
 if(!musicGain)return
 if(level>0&&!musicSource&&!musicLoading&&!mutedDJ)prepareDJ()
 const volume=mutedDJ||document.hidden?0:level
 if(musicGain.level!==volume){
  musicGain.level=volume
  musicGain.gain.setTargetAtTime(volume,musicContext.currentTime,.12)
 }
}
djMusic.onclick=()=>{
 mutedDJ=!mutedDJ&&musicContext?.state==='running'
 unlockDJ();mixDJ(djLevel);djMusic.blur()
}
document.addEventListener('visibilitychange',()=>{
 if(document.hidden)musicContext?.suspend().catch(()=>{})
 else if(!mutedDJ&&musicContext)unlockDJ()
 mixDJ(djLevel)
})

const viewButton=document.querySelector('#viewMode')
const jumpButton=document.querySelector('#jump')
const runButton=document.querySelector('#sprint')
let player,firstPerson=false,jumpHeight=0,jumpSpeed=0,armLength=3.05,sprintTouch=-1
const seatButton=document.querySelector('#seat')
const movementActions=document.querySelector("#actions")
let seated=null
const standPoint=new T.Vector3()
const standRotation=new T.Euler()
function nearestSeat(){
 if(atLux())return null
 if(jumpHeight||jumpSpeed)return null
 let best=null,score=Infinity
 for(const seat of seats){
  const dx=seat.x-playerEye.x,dz=seat.z-playerEye.z
  const dist=dx*dx+dz*dz
  if(dist>seat.range*seat.range||dist>=score)continue
  if(!seat.tide&&!seat.roof&&!seat.yard&&!seat.lounge&&seat.sofa&&dz*Math.cos(seat.yaw)>0)continue
  if(!seat.nova&&!seat.sofa&&dx*Math.sin(seat.yaw)<0)continue
  score=dist;best=seat
 }
 return best
}
const snookerScene=new T.Scene()
snookerScene.background=new T.Color(0x071518)
const overhead=new T.OrthographicCamera(-1,1,1,-1,.01,5)
overhead.position.y=2;overhead.up.set(0,0,-1);overhead.lookAt(0,0,0)
const lamp=new T.PointLight(0xfff3dd,5.2,5)
lamp.position.set(-.28,1.45,-.24)
const rim=new T.DirectionalLight(0xd9eeff,1.1);rim.position.set(1,2,.45)
snookerScene.add(lamp,rim,new T.HemisphereLight(0xfffaf2,0xb2bec4,1.34))
const guide=new T.Group()
snookerScene.add(guide)
const cueMat=new T.MeshPhongMaterial({color:0xe6bb78})
const shaft=part(guide,new T.CylinderGeometry(.006,.014,.97,16),cueMat,-.53,.052,0)
shaft.rotation.z=-Math.PI/2
const cueTip=part(guide,rail,new T.MeshBasicMaterial({color:0x71cfee}),-.039,.052,0)
cueTip.scale.set(.012,.013,.012)
const trace=line(guide,[new T.Vector3(0,.043,0),new T.Vector3(1,.043,0)],new T.LineDashedMaterial({color:0xfff9de,dashSize:.024,gapSize:.015}))
trace.computeLineDistances()
const ghost=part(guide,new T.TorusGeometry(R,.0017,6,32),ink,0,.043,0)
ghost.rotation.x=Math.PI/2
const hud=document.querySelector('#snooker'),playCue=document.querySelector('#playCue')
const power=document.querySelector('#power'),strike=document.querySelector('#strike')
const board=document.querySelector('#score'),notice=document.querySelector('#notice')
let match=null,aim=0,dragCue=-1
function nearbyTable(){
 if(atLux())return null
 const room=venueAt(playerEye.x,playerEye.z)
 if(!room?.table||held||seated||jumpHeight||jumpSpeed)return null
 const dx=Math.max(0,Math.abs(Math.abs(playerEye.x)-9.75)-1.18)
 const dz=Math.max(0,Math.abs(playerEye.z-room.z)-.67)
 return Math.hypot(dx,dz)<.87?room.table:null
}
function enterTable(){
 if(!playing||match)return
 const t=nearbyTable()
 if(!t)return
 release()
 if(document.pointerLockElement===canvas)document.exitPointerLock()
 match=t
 t.saved=t.root.position.clone()
 snookerScene.add(t.root);t.root.position.set(0,0,0);t.root.rotation.y=0
 aim=-.03;power.value='65'
 document.body.classList.add('atTable');hud.hidden=false
 venueLabel.style.display='none'
 showScore()
}
function leaveTable(){
 if(!match)return
 const t=match
 t.venue.front.add(t.root);t.root.position.copy(t.saved);t.root.rotation.y=Math.PI/2
 match=null;dragCue=-1;release()
 document.body.classList.remove('atTable');hud.hidden=true;venueLabel.style.display=''
}
function showScore(){
 const t=match
 board.textContent='Score '+t.score+'   ·   Shots '+t.shots+'   ·   '+(t.target===8?'Finished':'On '+(t.target?ballNames[t.target]:'any colour'))
 notice.textContent=t.rolling?'Balls in motion':t.message
 strike.disabled=t.rolling||t.target===8
}
function shoot(){
 const t=match
 if(!t||t.rolling||t.target===8)return
 const speed=.16+Number(power.value)*.037
 Object.assign(t,{first:0,pots:[],rolling:true,remainder:0})
 t.shots++
 t.balls[0].vx=Math.cos(aim)*speed;t.balls[0].vz=Math.sin(aim)*speed
 showScore()
}
function rack(){
 const t=match
 if(!t)return
 for(const b of t.balls)Object.assign(b,{x:b.hx,z:b.hz,vx:0,vz:0,out:false})
 Object.assign(t,{target:1,score:0,shots:0,rolling:false,message:'Drag to aim'})
 aim=-.03;syncBalls(t);showScore()
}
document.querySelector('#ccw').onclick=()=>{aim-=.004}
document.querySelector('#cw').onclick=()=>{aim+=.004}
if(compact)playCue.textContent='Play snooker'
playCue.onclick=enterTable
strike.onclick=shoot
document.querySelector('#rack').onclick=rack
document.querySelector('#leaveCue').onclick=leaveTable
function pointCue(e){
 if(!match||match.rolling)return
 const x=sideways?e.clientY: e.clientX,y=sideways?innerWidth-e.clientX:e.clientY
 const w=sideways?innerHeight:innerWidth,h=sideways?innerWidth:innerHeight
 const b=match.balls[0],dx=(2*x/w-1)*overhead.right-b.x,dz=(2*y/h-1)*overhead.top-b.z
 if(Math.hypot(dx,dz)>.012)aim=Math.atan2(dz,dx)
}
function renderTable(dt){
 const t=match
 const w=sideways?innerHeight:innerWidth,h=sideways?innerWidth:innerHeight
 const height=Math.max(2.48*h/w,1.35*h/Math.max(100,h-112))
 overhead.top=height/2;overhead.bottom=-height/2;overhead.right=height*w/h/2;overhead.left=-overhead.right
 overhead.updateProjectionMatrix()
 if(t.rolling){
  t.remainder+=dt
  while(t.rolling&&t.remainder>=1/300){advance(t,1/300);t.remainder-=1/300}
  syncBalls(t)
  if(!t.rolling)showScore()
 }
 guide.visible=!t.rolling&&t.target!==8
 if(guide.visible){
  shaft.position.x=-.533-Number(power.value)*.0012
  cueTip.position.x=shaft.position.x+.49
  const b=t.balls[0],x=Math.cos(aim),z=Math.sin(aim)
  guide.position.set(b.x,0,b.z);guide.rotation.y=-aim
  let d=Math.min((L-R-Math.sign(x)*b.x)/Math.abs(x),(W-R-Math.sign(z)*b.z)/Math.abs(z))
  for(const o of t.balls){
   if(o===b||o.out)continue
   const dx=o.x-b.x,dz=o.z-b.z,a=dx*x+dz*z,cross=dx*z-dz*x
   if(a>0&&Math.abs(cross)<2*R)d=Math.min(d,a-Math.sqrt(4*R*R-cross*cross))
  }
  trace.scale.x=ghost.position.x=Math.max(.001,d)
 }
 renderer.render(snookerScene,overhead)
}
const tray=document.querySelector('#drinks')
const grab=document.querySelector('#grab'),cycleDrink=document.querySelector('#cycleDrink')
const putBack=document.querySelector('#putBack')
const carry=new T.Group()
scene.add(carry)
let held=null,choices=[],chosen=null,sipTime=0,barRoom=null
function barHint(){
 if(atLux()&&!held){tray.hidden=true;choices=[];chosen=null;return}
 const room=venueAt(playerEye.x,playerEye.z)
 if(barRoom!==room){
  if(barRoom)for(const o of barRoom.servings){o.item.visible=o===held;o.base.visible=false}
  barRoom=room
 }
 choices=[]
 if(room)for(const o of room.servings){
  const dist=Math.hypot(playerEye.x-o.x,playerEye.z-o.z)
  o.base.visible=dist<7
  o.item.visible=o===held||dist<7
  if(dist<1.56&&!jumpHeight&&!jumpSpeed){o.dist=dist;choices.push(o)}
 }
 choices.sort((a,b)=>a.dist-b.dist)
 if(!choices.includes(chosen))chosen=null
 const current=held||chosen||choices[0]
 tray.hidden=!current
 if(!current)return
 const name=drinks[current.id][0]
 const label=(held?(sipTime?'Drinking…':held.remaining?'Drink · '+name+'  '+held.remaining+'/3':'Empty · '+name):'Pick up · '+name)+(compact?'':' [G]')
 if(grab.textContent!==label)grab.textContent=label
 grab.disabled=!!held&&(!held.remaining||!!sipTime)
 cycleDrink.hidden=!!held||choices.length<2
 putBack.hidden=!held
 putBack.disabled=!!sipTime
}
function useDrink(){
 if(!playing||match||sipTime)return
 if(held){
  if(held.remaining)sipTime=1.48
 }else{
  barHint()
  held=chosen||choices[0]
  if(!held)return
  held.item.visible=false
  carry.add(held.item)
  held.item.visible=true
  held.item.position.set(0,0,0)
  chosen=null
  drinkPose(0)
 }
 barHint()
 if(held)held.item.visible=true
}
function returnDrink(){
 if(!held||sipTime||match)return
 const o=held
 o.base.parent.add(o.item)
 o.item.position.copy(o.base.position);o.item.position.y+=.004
 o.item.rotation.set(0,0,0)
 o.remaining=3
 o.item.children[drinkKits[o.id].liquid].scale.y=1
 o.item.children[drinkKits[o.id].liquid].visible=true
 const {arm,elbow}=player.limbs[0]
 arm.rotation.set(0,0,1.37);elbow.rotation.set(0,0,.112)
 o.item.visible=o.base.visible
 held=null;carry.visible=false
 barHint()
}
function nextDrink(){
 if(!held&&choices.length>1){
  chosen=choices[(choices.indexOf(chosen||choices[0])+1)%choices.length]
  barHint()
 }
}
grab.onclick=useDrink;cycleDrink.onclick=nextDrink;putBack.onclick=returnDrink
function drinkPose(dt){
 if(!held)return
 const k=drinks[held.id][6],h=heights[k]
 const old=sipTime
 sipTime=Math.max(0,sipTime-dt)
 if(old>.58&&sipTime<=.58)held.remaining--
 const smooth=T.MathUtils.smoothstep
 const lift=smooth(1.48-sipTime,0,.55)*smooth(sipTime,0,.5)
 const liquid=held.item.children[drinkKits[held.id].liquid]
 liquid.scale.y=T.MathUtils.damp(liquid.scale.y,held.remaining/3,12,dt)
 liquid.visible=liquid.scale.y>.018
 carry.visible=true;held.item.visible=true
 const {resident,limbs}=player
 const angle=-lift*(k>=3?1.08:1.4)
 const handY=h*.38
 if(firstPerson||!resident.visible){
  carry.position.set(.176-.15*lift,-.236+(.17-h*Math.cos(angle*.82))*lift-.04*Math.sin(lift*Math.PI),-.39+(.267-h*Math.sin(-angle*.82))*lift)
  carry.position.applyQuaternion(camera.quaternion).add(camera.position)
  carry.quaternion.copy(camera.quaternion)
  carry.rotateX(-angle*.82);carry.rotateY(-.25*(1-lift))
  return
 }
 const {arm,elbow}=limbs[0]
 const root=arm.parent
 const base=new T.Vector3(-.26,seated?1.27:1.136,.315)
 const lip=new T.Vector3(-.01,1.558,.114)
 base.lerp(lip.add(new T.Vector3(0,-h*Math.cos(angle),-h*Math.sin(angle))),lift)
 const target=base.clone().add(new T.Vector3(-.024,handY*Math.cos(angle),handY*Math.sin(angle)))
 // Solve shoulder and elbow together, keeping the elbow outside the torso.
 const axis=target.sub(arm.position)
 const len=axis.length(),upper=elbow.position.length(),lower=.338
 axis.normalize()
 const along=(upper*upper+len*len-lower*lower)/(2*len)
 const bend=new T.Vector3(-.65,-1,0)
 bend.addScaledVector(axis,-axis.dot(bend)).normalize()
 const bone=bend.multiplyScalar(Math.sqrt(Math.max(0,upper*upper-along*along))).addScaledVector(axis,along)
 arm.quaternion.setFromUnitVectors(elbow.position.clone().normalize(),bone.clone().normalize())
 const local=axis.multiplyScalar(len).sub(bone).normalize().applyQuaternion(arm.quaternion.clone().invert())
 elbow.quaternion.setFromUnitVectors(new T.Vector3(-1,0,0),local)
 carry.position.copy(base).add(root.position).multiply(resident.scale).applyQuaternion(resident.quaternion).add(resident.position)
 carry.quaternion.copy(resident.quaternion)
 carry.rotateX(angle);carry.rotateY(.36)
}
function seatHint(){
 barHint()
 playCue.hidden=!nearbyTable()
 const seat=seated||nearestSeat()
 seatButton.hidden=!seat
 if(!seat)return
 const text=(seated?'Stand up':seat.sofa?'Sit on sofa':'Sit on chair')+(compact?'':'  [E]')
 if(seatButton.textContent!==text)seatButton.textContent=text
}
function toggleSeat(){
 if(!playing)return
 if(seated){
  seated=null
  playerEye.copy(standPoint)
  camera.rotation.copy(standRotation)
  player.resident.rotation.y=camera.rotation.y+Math.PI
 }else{
  const seat=nearestSeat()
  if(!seat)return
  standPoint.copy(playerEye)
  standRotation.copy(camera.rotation)
  seated=seat
  armLength=3.05
  playerEye.set(seat.x,seat.top+1.60-.88,seat.z)
  player.resident.rotation.y=seat.yaw
  camera.rotation.set(firstPerson?-.08:-.22,seat.yaw+(firstPerson?Math.PI:seat.sofa?-.72:seat.angle),0,'YXZ')
 }
 movementActions.style.display=seated?"none":""
 release()
 seatHint()
 updatePlayer(0,0,0)
}
seatButton.onclick=()=>{seatButton.blur();toggleSeat()}

function switchCamera(){
 if(boothCam)toggleBooth()
 if(!playing)return
 firstPerson=!firstPerson
 if(seated)camera.rotation.y=seated.yaw+(firstPerson?Math.PI:seated.sofa?-.72:seated.angle)
 viewButton.textContent=firstPerson?'Third person':'First person'
 camera.rotation.x=T.MathUtils.clamp(camera.rotation.x,-1.1,firstPerson?1.3:.34)
 updatePlayer(0,0,0)
}
function jump(){
 if(playing&&!session&&spaMenu.hidden&&!seated&&jumpHeight===0&&jumpSpeed===0)jumpSpeed=4.85
}
viewButton.onclick=()=>{viewButton.blur();switchCamera()}
jumpButton.onclick=()=>{jumpButton.blur();jump()}
runButton.onpointerdown=e=>{
 if(!playing)return
 runButton.setPointerCapture(e.pointerId)
 sprintTouch=e.pointerId
 runButton.classList.add('active')
}
function stopSprint(){
 sprintTouch=-1
 runButton.classList.remove('active')
}
runButton.onlostpointercapture=runButton.onpointercancel=runButton.onpointerup=stopSprint
const boom=new T.Vector3(),pivot=new T.Vector3()
function updatePlayer(dt,dx,dz){
 if(greeting)releaseLean(greeting)
 const {resident,walkPose,idleNPC,footShadow}=player
 const distance=Math.hypot(dx,dz)
 const speed=distance/Math.max(.001,dt)
 if(distance>.00001){
  const delta=Math.atan2(dx,dz)-resident.rotation.y
  resident.rotation.y+=Math.atan2(Math.sin(delta),Math.cos(delta))*(1-Math.exp(-18*dt))
 }
 if(jumpSpeed||jumpHeight){
  jumpHeight+=dt*(jumpSpeed-7.5*dt)
  jumpSpeed-=15*dt
  if(jumpHeight<=0)jumpSpeed=jumpHeight=0
 }
 resident.position.set(playerEye.x,playerEye.y-1.60+jumpHeight,playerEye.z)
 footShadow.position.y=.009-jumpHeight/resident.scale.y
 footShadow.material.opacity=.81-.39*jumpHeight
 footShadow.visible=!seated
 if(seated)player.sitPose()
 else walkPose(distance,speed,jumpHeight)
 idleNPC(elapsed)
 if(firstPerson){
  resident.visible=false
  camera.position.copy(playerEye)
  camera.position.y+=jumpHeight
  return
 }
 pivot.copy(playerEye)
 pivot.y+=jumpHeight*.68-.42
 boom.set(0,0,1).applyQuaternion(camera.quaternion)
 let limit=3.05
 // Pull in before the camera crosses a wall, counter, floor or ceiling.
 for(let d=.12;d<=3.12;d+=.1){
  const x=pivot.x+boom.x*d,y=pivot.y+boom.y*d,z=pivot.z+boom.z*d
  if(atLux()){
   const local=z-luxZ,depth=-x-5
   if(!luxWalk(local,depth)||y<luxHeight(local,depth)+.12||y>spaY+3.02){
    limit=Math.max(0,d-.14);break
   }
   continue
  }
  if(playerEye.x< -13.5&&venueAt(playerEye.x,playerEye.z)?.skyBar){
   if(Math.abs(z+12)>3.68||x< -48.58||y<skyFloor(x,z)+.08||(!seated&&!clearScenery(x,z))||x> -14&&y>3.03){
    limit=Math.max(0,d-.14);break
   }
   continue
  }
  if(seated?.tide){
   if(z> -16.3||z< -31.5||y<.56||y>3.12){limit=Math.max(0,d-.12);break}
   continue
  }
  if(seated?.yard){
   if(Math.abs(z-4)>3.68||x<14||y<.56||y>3.8){limit=Math.max(0,d-.12);break}
   continue
  }
  if(seated?.nova){
   if(Math.hypot(x-45,z-venues[7].z-novaX)<4.25||y>basementY+5.5){limit=Math.max(0,d-.12);break}
   continue
  }
  if(seated&&seated.top<0){
   if(Math.abs(z-venueAt(seated.x,seated.z).z)>3.45||x<22||x>32.4||y>basementY+3.8){limit=Math.max(0,d-.12);break}
   continue
  }
  if(seated){
   if(Math.abs(x)>13.6||Math.abs(z-venueAt(seated.x,seated.z).z)>3.55||y<.65||y>3.05){limit=Math.max(0,d-.12);break}
   continue
  }
  if(playerEye.x>14.5&&venueAt(playerEye.x,playerEye.z)?.yard&&y<.52){limit=Math.max(0,d-.13);break}
  if(x>13.55&&venueAt(x,z)?.underground){
   const depth=x-5
   const ceiling=venueAt(x,z)?.casino&&depth>28.5?basementY+5.58:depth<17?clubHeight(depth)+2.77:basementY+3.87
   if(!clearScenery(x,z)||y<(venueAt(x,z)?.casino&&depth>=17?basementY:clubHeight(depth))+.16||y>ceiling){limit=Math.max(0,d-.17);break}
   continue
  }
  if(inSpa(x,z)||inSpa(playerEye.x,playerEye.z)){
   const h=spaFloor(x-spaOriginX)
   if(!clearScenery(x,z)||y>h+3.34||y<h+.1){limit=Math.max(0,d-.12);break}
   continue
  }
  if(z>9.8||z< -73.8||y<playerEye.y-1.28||Math.abs(x)>4.55&&(y>3.02||!clearScenery(x,z))){
   limit=Math.max(0,d-.16)
   break
  }
 }
 armLength=Math.min(limit,T.MathUtils.damp(armLength,limit,9,dt))
 resident.visible=armLength>.76
 camera.position.copy(pivot).addScaledVector(boom,armLength)
}

camera.rotation.order='YXZ'
function release(){
 stopSprint();keys.clear();move=look=-1;stick.set(0,0);knob.style.transform=''
}
function reset(){
 release();playerEye.set(.25,1.61,6.78)
 camera.position.copy(playerEye)
 camera.rotation.set(-.16,.064,0,'YXZ')
 jumpHeight=jumpSpeed=0
 if(player){player.resident.rotation.y=Math.PI+.064;updatePlayer(0,0,0)}
}
reset()
const canvas=renderer.domElement
const hint=document.querySelector('footer')!
let useDrag=!canvas.requestPointerLock
function showControls(){
 const action=document.pointerLockElement===canvas?'Mouse to look　 /　 Esc to release':useDrag?'Drag to look':'Click to enable mouse look'
 hint.textContent='WASD to walk　 /　 '+action+'　 /　 Shift to run　 /　 Space to jump　 /　 V for view'
}
function turn(dx,dy,sensitivity){
 if(boothCam||session||!spaMenu.hidden)return
 camera.rotation.y-=dx*sensitivity
 camera.rotation.x=T.MathUtils.clamp(camera.rotation.x-dy*sensitivity,-1.3,firstPerson?1.3:.34)
}
function fallback(){
 useDrag=true
 showControls()
}
document.addEventListener('pointerlockchange',()=>{
 release()
 showControls()
})
document.addEventListener('pointerlockerror',fallback)
document.addEventListener('mousemove',e=>{
 if(document.pointerLockElement===canvas)turn(e.movementX,e.movementY,.0023)
})
showControls()
resize()
window.onresize=resize
if(compact){
 const orient=window.screen?.orientation
 async function landscape(){
  try{await orient?.lock?.('landscape')}catch{/* The rotated layout remains usable. */}
 }
 const refresh=()=>requestAnimationFrame(resize)
 function fullscreenChanged(){
  if(document.fullscreenElement||document.webkitFullscreenElement)landscape()
  else orient?.unlock?.()
  refresh()
 }
 document.addEventListener('fullscreenchange',fullscreenChanged)
 document.addEventListener('webkitfullscreenchange',fullscreenChanged)
 orient?.addEventListener?.('change',refresh)
 window.visualViewport?.addEventListener('resize',refresh)
 landscape()
}
window.onblur=()=>{
 release()
 if(document.pointerLockElement===canvas)document.exitPointerLock()
}
const reelBox=document.querySelector('#novaReels')
const reelFaces=[0,1,2].map(i=>document.querySelector('#reel'+i))
function revealSlots(values){
 reelFaces.forEach((el,i)=>{
  el.textContent='♦♣♥♠7'[values[i]]
  el.style.color=['#a30d26','#1d3155','#b51d35','#132544','#ae5511'][values[i]]
  el.animate?.([{transform:'translateY(-12%)',filter:'blur(7px)'},{transform:'translateY(5%)',offset:.8},{transform:'none',filter:'none'}],240+125*i)
 })
}
const pitButton=document.querySelector('#pitPlay'),casinoUI=document.querySelector('#casinoUI')
const result=document.querySelector('#pitResult'),balance=document.querySelector('#balance')
const betA=document.querySelector('#betA'),betB=document.querySelector('#betB')
let chips=200,game=-1,deck=[],hand=[],dealer=[],shown=0
const bets=[['Red','Black'],['Deal'],['Spin'],['Player','Banker'],['Higher','Lower'],['Deal'],['Seven','Other'],['Spin']]
const rank=c=>c%13+1,card=c=>'A23456789TJQK'[c%13]+'♠♥♦♣'[Math.floor(c/13)]
const draw=()=>deck.splice(Math.floor(Math.random()*deck.length),1)[0]
const dice=n=>Math.floor(Math.random()*n)
function cardTotal(cards){
 let value=cards.reduce((s,c)=>s+Math.min(10,rank(c)),0)
 if(value<=11&&cards.some(c=>rank(c)===1))value+=10
 return value
}
function buttons(a,b=''){
 betA.textContent=a;betB.hidden=!b;betB.textContent=b
 balance.textContent=chips+' chips  •  Free play'
}
function nextBet(){
 if(chips<10){buttons('Refill 200 free chips');return}
 if(game===4){
  shown=draw()
  buttons('Higher than '+card(shown),'Lower than '+card(shown))
 }else buttons(bets[game][0],bets[game][1])
}
function pay(label,net){
 chips+=net
 result.textContent=label+'  ·  '+(net>0?'+'+net:net===0?'Push':net)
 hand=[];nextBet()
}
function deal(b){
 if(game<0)return
 if(chips<10){chips=200;result.textContent='Free refill';nextBet();return}
 const even=(label,won)=>pay(label,won?10:-10)
 if(!hand.length)deck=Array.from({length:52},(_,i)=>i)
 if(game===0){
  const n=dice(37),red=[1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36].includes(n)
  even(n+(n?red?' Red':' Black':' Green'),n!==0&&red!==b)
 }else if(game===1){
  if(!hand.length){hand=[draw(),draw()];dealer=[draw(),draw()]}
  else if(!b)hand.push(draw())
  if(!b&&cardTotal(hand)<21){
   result.textContent=hand.map(card).join(' ')+' ('+cardTotal(hand)+')  •  Dealer '+card(dealer[0])
   buttons('Hit','Stand');return
  }
  while(cardTotal(dealer)<17&&cardTotal(hand)<=21)dealer.push(draw())
  const a=cardTotal(hand),d=cardTotal(dealer)
  pay(hand.map(card).join(' ')+' ('+a+') vs '+dealer.map(card).join(' ')+' ('+d+')',a>21?-10:d>21?10:10*Math.sign(a-d))
 }else if(game===2){
  const reels=[dice(5),dice(5),dice(5)]
  revealSlots(reels)
  pay(reels.map(i=>'♦♣♥♠7'[i]).join('   '),[0,70,5,-10][new Set(reels).size])
 }else if(game===3){
  const value=()=>{const n=rank(draw());return n<10?n:0}
  let a=(value()+value())%10,d=(value()+value())%10
  if(Math.max(a,d)<8){
   const third=a<=5?value():-1
   if(third>=0)a=(a+third)%10
   if(third<0?d<=5:d<=2||d===3&&third!==8||d===4&&third>=2&&third<=7||d===5&&third>=4&&third<=7||d===6&&third>=6&&third<=7)d=(d+value())%10
  }
  pay('Player '+a+'  /  Banker '+d,10*Math.sign(a-d)*(b?-1:1))
 }else if(game===4){
  deck.splice(shown,1)
  const c=draw()
  pay(card(shown)+' → '+card(c),10*Math.sign(rank(c)-rank(shown))*(b?-1:1))
 }else if(game===5){
  const cards=[draw(),draw(),draw()],r=cards.map(rank).sort((a,b)=>a-b)
  const flush=cards.every(c=>Math.floor(c/13)===Math.floor(cards[0]/13))
  const straight=new Set(r).size===3&&(r[2]-r[0]===2||r.join()==='1,12,13')
  pay(cards.map(card).join('  '),straight&&flush?400:r[0]===r[2]?300:straight?60:flush?30:new Set(r).size===2?10:-10)
 }else if(game===6){
  const a=dice(6)+1,d=dice(6)+1
  pay(a+' + '+d+' = '+(a+d),a+d===7?b?-10:50:b?2:-10)
 }else{
  const prize=[0,5,0,10,0,15,0,50][dice(8)]
  pay('Wheel landed on '+prize,prize-10)
 }
}
function nearbyPit(){
 if(playerEye.x<22.2||seated||jumpHeight)return
 const close=t=>Math.hypot(playerEye.x-5-t.d,playerEye.z-venues[7].z-t.x)<2.45
 return pits.find(close)||cabinets.find(close)
}
function openPit(){
 const table=nearbyPit()
 if(!table||game>=0)return
 release()
 if(document.pointerLockElement===canvas)document.exitPointerLock()
 game=table.i;reelBox.hidden=game!==2
 if(game===2)revealSlots([4,4,4])
 casinoUI.hidden=false;pitButton.hidden=true
 document.querySelector('#pitName').textContent=table.name
 result.textContent=['Pick a colour • zero loses','Reach 21 without going over','Pair +5 • triple +70','Closest to nine wins','Ace low • ties push','Pair or better wins','Seven +50 • Other +2','Spin for up to 50 chips'][game]
 deck=Array.from({length:52},(_,i)=>i);nextBet()
}
function leavePit(){
 if(hand.length)chips-=10
 game=-1;hand=[];casinoUI.hidden=true;release()
}
betA.onclick=()=>deal(false);betB.onclick=()=>deal(true)
pitButton.onclick=openPit;document.querySelector('#pitExit').onclick=leavePit
window.onkeydown=e=>{
 if(session||!spaMenu.hidden){
  if(!e.repeat&&(e.code==='Escape'||e.code==='KeyE'))endSpa()
  return
 }
 if(playing&&(atLux()||inSpa(playerEye.x,playerEye.z))&&e.code==='KeyE'&&!e.repeat){spaUse();return}
 if(game>=0){if(e.code==='Escape')leavePit();return}
 if(playing&&e.code==='KeyP'&&!e.repeat&&nearbyPit()){openPit();return}
 if(!playing||e.altKey||e.ctrlKey||e.metaKey)return
 if(match){
  if(e.code==='Escape')leaveTable()
  else if(e.target===power)return
  else if(e.code==='Space'&&e.target?.tagName!=='BUTTON'){e.preventDefault();if(!e.repeat)shoot()}
  else if(e.code==='ArrowLeft'||e.code==='ArrowRight')aim+=e.code==='ArrowLeft'?-.004:.004
  return
 }
 if(e.code==='KeyG'||e.code==='KeyB'||e.code==='KeyR'){
  if(!e.repeat)(e.code==='KeyG'?useDrink:e.code==='KeyB'?nextDrink:returnDrink)()
  return
 }
 if(e.code==='KeyC'&&!e.repeat){toggleBooth();return}
 if(e.code==='KeyP'){if(!e.repeat)enterTable();return}
 if(e.code==='KeyE'){if(!e.repeat)toggleSeat();return}
 if(e.code==='Space'){
  if(e.target?.tagName==='BUTTON'&&document.pointerLockElement!==canvas)return
  e.preventDefault()
  if(!e.repeat)jump()
 }else if(e.code==='KeyV'){
  if(!e.repeat)switchCamera()
 }else keys.add(e.code)
}
window.onkeyup=e=>keys.delete(e.code)
window.onpointerdown=e=>{
 if(session||!spaMenu.hidden)return
 if(game>=0)return
 if(match){
  if(e.target===canvas){dragCue=e.pointerId;canvas.setPointerCapture(dragCue);pointCue(e)}
  return
 }
 if(!playing)return
 if((e.target as Element).closest('button'))return
 if(e.pointerType==='mouse'&&e.target===canvas&&!useDrag){
  if(e.button!==0||document.pointerLockElement===canvas)return
  try{
   Promise.resolve(canvas.requestPointerLock()).catch(fallback)
  }catch{fallback()}
  if(!useDrag)return
 }
 if(pad.contains(e.target as Node))move=e.pointerId
 else {look=e.pointerId;lastX=e.clientX;lastY=e.clientY}
 ;(e.target as Element).setPointerCapture(e.pointerId)
}
window.onpointermove=e=>{
 if(match){if(e.pointerId===dragCue)pointCue(e);return}
 if(e.pointerId===look){
  const dx=e.clientX-lastX,dy=e.clientY-lastY
  turn(sideways?dy:dx,sideways?-dx:dy,.005)
  lastX=e.clientX;lastY=e.clientY
 }
 if(e.pointerId===move){
  const r=pad.getBoundingClientRect()
  const dx=e.clientX-r.x-54,dy=e.clientY-r.y-54
  stick.set(sideways?dy:dx,sideways?-dx:dy).divideScalar(42).clampLength(0,1)
  knob.style.transform='translate('+stick.x*42+'px,'+stick.y*42+'px)'
 }
}
window.onpointercancel=window.onpointerup=e=>{
 if(e.pointerId===dragCue)dragCue=-1
 if(e.pointerId===look)look=-1
 if(e.pointerId===move){move=-1;stick.set(0,0);knob.style.transform=''}
}
const venueLabel=document.createElement('div')
venueLabel.style.cssText='position:fixed;left:5%;top:calc(6% + 51px);font:600 12px system-ui;color:white;text-shadow:0 1px 4px black;pointer-events:none'
document.body.append(venueLabel)
function venueAt(x,z){
 if(x< -17.36&&z< -16&&z> -32)return venues[6]
 if((x>=33.1&&z< -3.7&&z> -31.3)||(x>=22.15&&z< -16.01&&z> -24))return venues[7]
 if(Math.abs(x)<4.3)return null
 const row=Math.floor((8-z)/8)
 return venues[row*2+(x>0?1:0)]
}
// NPC 01: two game-specific meshes baked from the posed FBX (body and hair).
async function loadPart(part){
 const [packed,texture]=(await downloads.get(paths(1,'base')[part])).trim().split('.')
 const bytes=Uint8Array.from(atob(packed),ch=>ch.charCodeAt(0))
 const stream=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))
 const data=new Uint8Array(await new Response(stream).arrayBuffer())
 const header=new DataView(data.buffer)
 const n=header.getUint32(0,true),count=header.getUint32(4,true)
 if(8+13*n+count*2!==data.length||n>65535)throw Error('Invalid NPC data')
 const geometry=new T.BufferGeometry()
 const pos=new Float32Array(n*3),norm=new Float32Array(n*3),uv=new Float32Array(n*2)
 const breath=new Float32Array(n*3),turn=new Float32Array(n*3)
 const word=(j,i)=>data[8+j*n+i]+256*data[8+(j+1)*n+i]
 const signed=(v,bits)=>v>=2**(bits-1)?v-2**bits:v
 for(let i=0;i<n;i++){
  const offset=i*3
  for(let a=0;a<3;a++){
   pos[offset+a]=signed(word(2*a,i),16)/12000
   norm[offset+a]=signed(data[8+(10+a)*n+i],8)/127
  }
  uv[i*2]=word(6,i)/65535
  uv[i*2+1]=word(8,i)/65535
  const x=pos[offset],y=pos[offset+1],z=pos[offset+2]
  const neck=T.MathUtils.smoothstep(y,1.43,1.53)
  const chest=T.MathUtils.smoothstep(y,1.02,1.4)
  breath[offset+1]=.005*chest
  breath[offset+2]=.006*chest*(1-neck)
  turn[offset]=neck*(.12*z-.0072*x)
  turn[offset+2]=neck*(-.12*x-.0072*z)
 }
 const indices=new Uint16Array(count)
 let idx=0
 for(let i=0;i<count;i++){
  idx=(idx+header.getUint16(8+n*13+i*2,true))&65535
  if(idx>=n)throw Error('NPC triangle outside vertex range')
  indices[i]=idx
 }
 geometry.setIndex(new T.BufferAttribute(indices,1))
 geometry.setAttribute('position',new T.BufferAttribute(pos,3))
 geometry.setAttribute('normal',new T.BufferAttribute(norm,3))
 geometry.setAttribute('uv',new T.BufferAttribute(uv,2))
 geometry.morphTargetsRelative=true
 geometry.morphAttributes.position=[new T.BufferAttribute(breath,3),new T.BufferAttribute(turn,3)]
 const map=await new T.TextureLoader().loadAsync('data:image/webp;base64,'+texture)
 map.colorSpace=T.SRGBColorSpace
 const mesh=new T.Mesh(geometry,new T.MeshStandardMaterial({map,side:part?T.DoubleSide:T.FrontSide,alphaTest:part ? .42 : 0,roughness:.78,emissiveMap:map,emissive:0x747078}))
 mesh.receiveShadow=true
 return mesh
}
// NPC 02 shares the atlas and materials but has her own mesh and skeleton.
function tailor(source,hair){
 const geometry=source.geometry.clone()
 const {position,uv,normal}=geometry.attributes
 const smooth=T.MathUtils.smoothstep
 for(let i=0;i<position.count;i++){
  const x=position.getX(i),y=position.getY(i),z=position.getZ(i)
  const face=smooth(y,1.485,1.545)
  const cheek=Math.exp(-(((y-1.59)/.04)**2))
  position.setXYZ(i,x*(1+face*(.035+.09*cheek)),y-.012*face,z*(1-.052*face))
 }
 if(!hair){
  // Trim only the denim submesh in the packed body. Keep both sneaker meshes.
  const hem=.689,indices=[],crossing=new Set()
  const src=geometry.index.array
  for(let i=0;i<src.length;i+=3){
   const tri=[src[i],src[i+1],src[i+2]]
   if(tri.every(j=>j<4500)){
    if(tri.every(j=>position.getY(j)<hem))continue
    for(const j of tri)if(position.getY(j)<hem)crossing.add(j)
   }
   indices.push(...tri)
  }
  for(const j of crossing)position.setY(j,hem)
  const p=Array.from(position.array),tex=Array.from(uv.array),norm=Array.from(normal.array)
  // Ankle, calf, knee and thigh rings use a skin swatch from the shared atlas.
  const profile=[
   [.064,.092,-.022,.029,.033],[.105,.092,-.025,.03,.035],
   [.15,.092,-.024,.029,.033],[.215,.094,-.026,.035,.039],
   [.285,.095,-.029,.043,.047],[.345,.096,-.027,.048,.053],
   [.395,.096,-.019,.046,.049],[.45,.095,-.008,.041,.044],
   [.485,.094,.001,.043,.047],[.52,.092,.008,.046,.049],
   [.56,.092,.009,.048,.051],[.61,.091,.009,.054,.057],
   [.664,.09,.01,.059,.061],[.714,.089,.01,.062,.065]]
  function rings(side,rows,denim){
   const base=p.length/3,N=24
   rows.forEach(([y,cx,cz,rx,rz],row)=>{
    for(let k=0;k<=N;k++){
     const a=k/N*Math.PI*2,s=Math.sin(a),c=Math.cos(a)
     p.push(side*cx+rx*s,y,cz+rz*c)
     norm.push(s,0,c)
     tex.push(denim ? .3+.04*s:.776+.02*s,denim ? .31+(y-hem)*.8:.14+(y-.06)*.093)
     if(k<N&&row>0){
      const j=base+row*(N+1)+k
      indices.push(j-N-1,j-N,j,j-N,j+1,j)
     }
    }
   })
  }
  for(const side of [-1,1]){
   rings(side,profile,false)
   rings(side,[[.69,.09,.011,.057,.059],[.681,.09,.011,.073,.077],[.685,.09,.011,.074,.078],[.709,.09,.011,.074,.078],[.712,.09,.011,.066,.068]],true)
  }
  geometry.setIndex(indices)
  for(const [key,array,size] of [['position',p,3],['uv',tex,2],['normal',norm,3]]){
   geometry.setAttribute(key,new T.Float32BufferAttribute(array,size))
  }
  geometry.morphAttributes.position=geometry.morphAttributes.position.map(attr=>{
   const data=new Float32Array(p.length);data.set(attr.array)
   return new T.BufferAttribute(data,3)
  })
 }
 return new T.Mesh(geometry,source.material)
}
function accessories(head,torso){
 const bronze=new T.MeshStandardMaterial({color:0xe9b770,metalness:.35,roughness:.38})
 const teal=new T.MeshStandardMaterial({color:0x168486,roughness:.63})
 const hair=new T.MeshStandardMaterial({color:0x301e1a,roughness:.63})
 const trim=new T.MeshStandardMaterial({color:0x15212c})
 function put(parent,geo,mat,x,y,z){
  const mesh=new T.Mesh(geo,mat);mesh.position.set(x,y,z);parent.add(mesh);return mesh
 }
 const bun=put(head,new T.SphereGeometry(.067,24,16),hair,0,1.758,-.023)
 bun.scale.set(1.06,.84,.96)
 put(head,new T.TorusGeometry(.048,.008,8,32),teal,0,1.719,-.016).rotation.x=Math.PI/2
 for(let i=0;i<6;i++){
  const lock=put(head,new T.TorusGeometry(.059,.009,7,28),hair,0,1.758,-.023)
  lock.rotation.y=i*.53;lock.scale.y=.84
 }
 for(const d of [-1,1]){
  put(head,new T.TorusGeometry(.031,.0028,8,32),trim,d*.037,1.619,.153).scale.y=.87
  put(head,new T.BoxGeometry(.004,.004,.137),bronze,d*.071,1.622,.089).rotation.y=-d*.15
 }
 put(head,new T.BoxGeometry(.015,.003,.003),bronze,0,1.626,.155)
 const strap=new T.CatmullRomCurve3([[-.112,1.02,.147],[0,1.19,.181],[.102,1.419,.068],[.108,1.449,0],[.095,1.399,-.077],[-.118,1.025,-.092],[-.147,.99,.062],[-.112,1.02,.147]].map(v=>new T.Vector3(...v)))
 put(torso,new T.TubeGeometry(strap,48,.013,8),trim,0,0,0)
 const bag=put(torso,new T.BoxGeometry(.179,.143,.07),teal,-.088,1.018,.146)
 put(bag,new T.BoxGeometry(.18,.066,.012),teal,0,.033,.041)
 put(bag,new T.BoxGeometry(.033,.023,.012),bronze,0,.002,.052)
 bag.rotation.z=.14
}

const pedestrians=[]
// RadientFaceAI FBX, revision 2e23410. Original UVs and weights, with
// Rigify twist/finger groups merged into the nearest walking joint.
// Radiance from the opposing rows of shop lights. Keep it local to Iris
// so the street's exposure and dark areas are unchanged.
function shopReflections(){
 const w=256,h=128,pixels=new Uint16Array(w*h*4)
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const a=2*Math.PI*(x/w-.5),e=Math.PI*(y/h-.5)
  const panel=(angle,height,width,span)=>Math.exp(-(((a-angle)/width)**2+((e-height)/span)**2))
  const pink=panel(-2.7,.19,.13,.53)*6
  const cyan=panel(.25,.27,.14,.46)*5
  const white=panel(1.98,.52,.32,.15)*7+panel(-.9,.65,.4,.1)*4
  const rgb=[white+pink+.14*cyan,white*.89+pink*.14+cyan*.73,white*.8+.4*pink+cyan,1]
  for(let i=0;i<4;i++)pixels[(y*w+x)*4+i]=T.DataUtils.toHalfFloat(rgb[i])
 }
 const t=new T.DataTexture(pixels,w,h,T.RGBAFormat,T.HalfFloatType)
 t.mapping=T.EquirectangularReflectionMapping
 t.needsUpdate=true
 return t
}
const reflections=hdr?shopReflections():null
async function loadCharacterPart(name,id=3,shared=null){
 const [packed,base,detail]=(await chunks(name,id)).split('.')
 const bytes=Uint8Array.from(atob(packed),ch=>ch.charCodeAt(0))
 const stream=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))
 const buffer=await new Response(stream).arrayBuffer()
 const [n,count]=new Uint32Array(buffer,0,2)
 if(n>65535||8+n*21+count*2!==buffer.byteLength)throw Error('Invalid FBX part '+name)
 const data=new Uint8Array(buffer,8),g=new T.BufferGeometry()
 let column=0
 function attribute(key,size,Type,scale=1,normalized=false){
  const a=new Type(n*size)
  for(let k=0;k<size;k++){
   const offset=column*n
   for(let i=0;i<n;i++){
    let v=data[offset+i]
    if(Type===Float32Array){
     v+=256*data[offset+n+i]
     if(key==='position'&&v>=32768)v-=65536
    }
    a[i*size+k]=v/scale
   }
   column+=Type===Float32Array?2:1
  }
  g.setAttribute(key,new T.BufferAttribute(a,size,normalized))
 }
 attribute('position',3,Float32Array,16000)
 attribute('uv',2,Float32Array,65535)
 attribute('normal',3,Int8Array,1,true)
 attribute('skinIndex',4,Uint8Array)
 attribute('skinWeight',4,Uint8Array,1,true)
 g.setIndex(new T.BufferAttribute(new Uint16Array(buffer.slice(8+n*21)),1))
 const texture=async s=>{
  const t=await new T.TextureLoader().loadAsync('data:image/webp;base64,'+s)
  t.anisotropy=compact?2:4
  return t
 }
 if(id==='harpy'){
  const [map,normalMap]=await Promise.all([texture(base),texture(detail)])
  map.colorSpace=T.SRGBColorSpace
  const mesh=new T.SkinnedMesh(g,new T.MeshStandardMaterial({map,normalMap,normalScale:new T.Vector2(.48,.48),side:T.DoubleSide,roughness:.57,envMap:reflections,envMapIntensity:.54}))
  mesh.name='harpy';mesh.receiveShadow=true;mesh.frustumCulled=false
  return mesh
 }
 if(id===9){
  // Mira shares Lin's CC0 face and eyes. The outfit and accessories use
  // the material ranges exported with Mira's mesh.
  const [silk,twill]=await Promise.all([texture(base),texture(detail)])
  silk.colorSpace=twill.colorSpace=T.SRGBColorSpace
  const materials={
   Skin:{map:shared[0].material.map,normalMap:shared[0].material.normalMap,normalScale:new T.Vector2(.5,.5)},
   Eyes:{map:shared[1].material.map,roughness:.21},
   'Honey brown':{color:0x855332},Ivory:{map:silk,roughness:.39},
   Sand:{map:twill,roughness:.72},Camel:{color:0xa57855,roughness:.32},
   Sash:{color:0x704326},Brass:{color:0xf7bd66,metalness:.78,roughness:.23},
   Scarf:{color:0xf2cb9b}
  }
  let offset=0
  const slots=profile9.groups.map(([key,length],slot)=>{
   g.addGroup(offset,length,slot)
   offset+=length
   return new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.55,envMap:reflections,envMapIntensity:.5,...materials[key]})
  })
  if(offset!==count)throw Error('Invalid Mira material groups')
  const mira=new T.SkinnedMesh(g,slots)
  mira.name='mira'
  mira.receiveShadow=true
  mira.frustumCulled=false
  return mira
 }
 const map=await texture(name==='body'?await chunks(ultra?'ultra':'skin'):base)
 map.colorSpace=T.SRGBColorSpace
 const mat=name==='body'?new T.MeshPhysicalMaterial({
  map,normalMap:await texture(await chunks('normal')),normalScale:new T.Vector2(.85,.85),
  roughnessMap:await texture(await chunks('rough')),roughness:.52,
  ior:1.46,specularIntensity:1,clearcoat:.13,clearcoatRoughness:.28,
  envMap:reflections,envMapIntensity:.86,side:T.DoubleSide
 }):new T.MeshStandardMaterial({map,roughness:name==='eyes' ? .24 : .76,side:T.DoubleSide})
 if(detail){
  mat.normalMap=await texture(detail)
  mat.normalScale.setScalar(.55)
 }
 if(name==='eyes'||name==='hair'){
  mat.envMap=reflections
  mat.envMapIntensity=name==='eyes'?1.1:.35
  mat.roughness=name==='eyes'?.16:.42
 }
 if(name==='hair'){mat.alphaTest=.37;mat.alphaToCoverage=true}
 if(id!==3){
  mat.envMap=reflections
  mat.envMapIntensity=.43
  mat.roughness=.52
  if(name==='kai'||name==='lin')kitOutfit(mat,id===6)
  else if(name==='brown'||name==='hazel')mat.roughness=.16
  else{mat.alphaTest=.32;mat.color.set(id===5?0x48312a:0x642936)}
 }
 const mesh=new T.SkinnedMesh(g,mat)
 mesh.name=name
 mesh.receiveShadow=true
 mesh.frustumCulled=false
 return mesh
}

// Mali shares the FBX maps. Fit opaque fabric in the bind pose, before
// skinning, so both the seams and the pattern follow her walking rig.
function maliParts(source){
 return source.filter(m=>['body','eyes','hair'].includes(m.name)).map(m=>{
  const body=m.name==='body'
  const g=body?m.geometry.clone():m.geometry
  const material=m.material.clone()
  if(m.name==='hair')material.color.set(0x462536)
  if(body){
   const p=g.attributes.position
   const fit=new Float32Array(p.count)
   const smooth=T.MathUtils.smoothstep
   for(let i=0;i<p.count;i++){
    const x=Math.abs(p.getX(i)),y=p.getY(i),z=p.getZ(i)
    const front=smooth(z,-.05,.09)
    const neckline=1.334+front*(.076+.03*smooth(x,0,.078))-.075*smooth(x,.115,.18)
    const band=Math.min(y-1.229,neckline-y,.184-x)
    const strap=Math.min(y-1.292,1.517-y,.013-Math.abs(x-.092-.019*smooth(y,1.32,1.5)))
    const waist=1.043+.033*smooth(x,.04,.175)
    const leg=.802+(.136+.044*front)*smooth(x,.032,.192)
    const bottom=Math.min(waist-y,y-leg,.218-x)
    fit[i]=Math.max(band,strap,bottom)
    if(band>0&&z>.17){
     const edge=smooth(band,0,.028)
     p.setZ(i,z+edge*(.003-.84*Math.max(0,z-.246)))
    }
    // Slightly narrower jaw, preserving the eye sockets and hairline.
    if(y>1.505&&y<1.623)p.setX(i,p.getX(i)*(1-.084*Math.sin((y-1.505)*Math.PI/.118)))
   }
   g.setAttribute('fabricDistance',new T.BufferAttribute(fit,1))
   material.color.set(0xffe2cf)
   material.customProgramCacheKey=()=>'mali-swimwear-v1'
   material.onBeforeCompile=shader=>{
    shader.vertexShader='attribute float fabricDistance; varying float vFit; varying vec2 vWeave;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
     #include <begin_vertex>
     vFit=fabricDistance;
     vWeave=position.xy;
    `)
    shader.fragmentShader='varying float vFit; varying vec2 vWeave;\n'+shader.fragmentShader
     .replace('#include <map_fragment>',`
      #include <map_fragment>
      float seamWidth=clamp(fwidth(vFit)*0.55,0.0004,0.003);
      float fabric=smoothstep(-seamWidth,seamWidth,vFit);
      float piping=1.0-smoothstep(0.006-seamWidth,0.006+seamWidth,vFit);
      float stripe=0.5+0.5*cos(171.0*(vWeave.y-abs(vWeave.x)*0.46));
      vec3 teal=mix(vec3(0.003,0.17,0.19),vec3(0.005,0.43,0.38),stripe);
      diffuseColor.rgb=mix(diffuseColor.rgb,mix(teal,vec3(0.97,0.56,0.13),piping),fabric);
     `)
     .replace('#include <roughnessmap_fragment>',`
      #include <roughnessmap_fragment>
      roughnessFactor=mix(roughnessFactor,mix(0.56,0.29,piping),fabric);
     `)
     .replace('#include <normal_fragment_maps>',`
      vec3 fabricNormal=normal;
      #include <normal_fragment_maps>
      normal=normalize(mix(normal,fabricNormal,fabric));
     `)
   }
  }
  const part=new T.SkinnedMesh(g,material)
  part.name=m.name
  part.receiveShadow=true
  part.frustumCulled=false
  return part
 })
}

// Quaternius Universal Base Characters (CC0). Coordinates below are the
// original FBX bind positions in metres, converted to Three's Y-up axes.
const kit=[
 {id:5,parts:['kai','brown','parted'],hip:[.97,-.003],knee:[-.471,-.027],foot:[-.436,-.026],shoulder:[.184,1.425,-.055],elbow:[.282,-.013],neck:[1.6,-.017]},
 {id:6,parts:['lin','hazel','longhair'],hip:[1.007,-.036],knee:[-.444,-.012],foot:[-.507,-.024],shoulder:[.131,1.4,-.082],elbow:[.244,-.017],neck:[1.534,-.064]}
]
function kitOutfit(mat,lin){
 mat.customProgramCacheKey=()=>lin?'lin-coral':'kai-navy'
 mat.onBeforeCompile=shader=>{
  shader.vertexShader='varying vec3 vGarment;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   vGarment=position;
  `)
  shader.fragmentShader='varying vec3 vGarment;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
   #include <map_fragment>
   float across=abs(vGarment.x);
   float high=vGarment.y;
   float collar=${lin?'1.395':'1.478'}+0.052*smoothstep(0.0,0.093,across);
   float sleeve=${lin?'0.208':'0.342'};
   float hem=${lin?'0.80':'0.635'};
   float waist=${lin?'1.101':'1.036'};
   float edge=min(min(high-hem,collar-high),sleeve-across);
   float cloth=smoothstep(-0.003,0.003,edge);
   vec3 topDye=${lin?'vec3(0.93,0.09,0.055)':'vec3(0.012,0.044,0.14)'};
   vec3 shortsDye=${lin?'vec3(0.021,0.078,0.18)':'vec3(0.42,0.29,0.16)'};
   vec3 dye=high>waist?topDye:shortsDye;
   float trim=min(abs(high-waist),min(abs(high-hem-0.021),abs(collar-high-0.009)));
   dye=mix(vec3(0.96,0.78,0.51),dye,smoothstep(0.004,0.007,trim));
   diffuseColor.rgb=mix(diffuseColor.rgb,dye,cloth);
  `)
 }
}

// Arin uses the Quaternius male rig. Each copy owns its deformed vertices
// and materials, while the underlying skin, hair and eye maps stay shared.
// Recompute deformed meshes in floating point. Small face cross-products
// round to zero if accumulated directly in the packed signed-byte attribute.
function refreshNormals(g){
 const prior=g.getAttribute('normal')
 g.deleteAttribute('normal')
 g.computeVertexNormals()
 const normal=g.getAttribute('normal')
 const v=new T.Vector3()
 for(let i=0;i<normal.count;i++){
  v.fromBufferAttribute(normal,i)
  if(v.lengthSq()<.5){
   v.fromBufferAttribute(prior,i)
   if(v.lengthSq()<.5)v.set(0,1,0)
   v.normalize()
   normal.setXYZ(i,v.x,v.y,v.z)
  }
 }
}
// Two seamless fabric tiles. Keep thread detail in the mip chain to
// prevent the pattern from flickering on distant pedestrians.
function wovenTile(twill){
 const size=256,data=new Uint8Array(size*size*4)
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  const i=(y*size+x)*4
  const grain=((x*157+y*97+x*y*17)%113)/113
  const thread=twill?((x+y)%8<4):((x>>2)^(y>>2))&1
  const seam=twill?(x%64<3||y%64<3):((x+y)%128<3)
  const value=Math.floor(180+thread*38+grain*30-(seam?43:0))
  data[i]=data[i+1]=data[i+2]=value
  data[i+3]=255
 }
 const tile=new T.DataTexture(data,size,size)
 tile.wrapS=tile.wrapT=T.RepeatWrapping
 tile.generateMipmaps=true
 tile.minFilter=T.LinearMipmapLinearFilter
 tile.magFilter=T.LinearFilter
 tile.needsUpdate=true
 return tile
}

function arinParts(source){
 return source.map(original=>{
  const g=original.geometry.clone(),mat=original.material.clone()
  const p=g.attributes.position,smooth=T.MathUtils.smoothstep
  for(let i=0;i<p.count;i++){
   let x=p.getX(i),y=p.getY(i),z=p.getZ(i)
   const jaw=smooth(y,1.535,1.58)*(1-smooth(y,1.595,1.67))
   x*=1+.135*jaw
   z+=.008*jaw*smooth(z,.01,.06)
   if(original.name==='parted'){
    const crown=smooth(y,1.71,1.8)
    y+=crown*(.03+.012*Math.cos(72*x))
    x+=.026*crown
    z+=.021*crown
   }
   if(original.name==='kai'){
    const coat=smooth(y,.89,1.04)*(1-smooth(y,1.43,1.52))*(1-smooth(Math.abs(x),.17,.24))
    x*=1+.115*coat
    z*=1+.15*coat
    const leg=smooth(y,.095,.2)*(1-smooth(y,.73,.92))
    x+=(x-Math.sign(x)*.082)*leg*.17
    z*=1+.15*leg
    if(y<.15){
     const shoe=1-smooth(y,.085,.15)
     x+=(x-Math.sign(x)*.082)*shoe*.17
     z*=1+shoe*.095
     y+=.012*shoe*smooth(y,.014,.045)
    }
   }
   p.setXYZ(i,x,y,z)
  }
  refreshNormals(g)
  if(original.name==='parted')mat.color.set(0xffdfbd)
  if(original.name==='kai'){
   mat.color.set(0xffffff)
   const textile=wovenTile(false)
   mat.envMapIntensity=.64
   mat.customProgramCacheKey=()=>'arin-woven-2'
   mat.onBeforeCompile=shader=>{
    shader.uniforms.uTextile={value:textile}
    shader.vertexShader='varying vec3 vCut;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
     #include <begin_vertex>
     vCut=position;
    `)
    shader.fragmentShader='uniform sampler2D uTextile; varying vec3 vCut;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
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
    `).replace('#include <roughnessmap_fragment>',`
     #include <roughnessmap_fragment>
     roughnessFactor=mix(roughnessFactor,h<0.138?0.31:(h>0.985?0.46:0.78),coverage);
    `)
   }
  }
  const part=new T.SkinnedMesh(g,mat)
  part.name='arin-'+original.name
  part.receiveShadow=true
  part.frustumCulled=false
  return part
 })
}

// Nara is a variant of Lin's CC0 Quaternius rig. Keep the source geometry
// intact and share the decoded textures and their GPU allocations.
function naraParts(source){
 return source.map(original=>{
  const g=original.geometry.clone(),mat=original.material.clone()
  const p=g.attributes.position,smooth=T.MathUtils.smoothstep
  for(let i=0;i<p.count;i++){
   let x=p.getX(i),y=p.getY(i),z=p.getZ(i)
   const jaw=smooth(y,1.46,1.52)*(1-smooth(y,1.53,1.59))
   x*=1+.09*jaw
   z+=jaw*.006*smooth(z,-.04,.01)
   if(original.name==='longhair'){
    const crown=smooth(y,1.64,1.735)
    x-=.022*crown
    y+=.018*crown
    const back=1-smooth(z,-.115,-.06)
    y+=back*.055*(1-smooth(y,1.49,1.64))
    z-=.018*back
   }
   if(original.name==='lin'){
    const coat=smooth(y,.96,1.09)*(1-smooth(y,1.4,1.49))*(1-smooth(Math.abs(x),.13,.21))
    x*=1+.105*coat
    z+=.12*coat*(z+.065)
    const leg=smooth(y,.085,.19)*(1-smooth(y,.68,.92))
    x+=(x-Math.sign(x)*.082)*.24*leg
    z+=(z+.05)*.25*leg
    const shoe=1-smooth(y,.06,.13)
    x+=(x-Math.sign(x)*.082)*.135*shoe
    z+=.012*shoe*smooth(z,-.025,.05)
   }
   p.setXYZ(i,x,y,z)
  }
  refreshNormals(g)
  if(original.name==='longhair')mat.color.set(0xffc4a2)
  if(original.name==='lin'){
   mat.color.set(0xffffff)
   const textile=wovenTile(true)
   mat.envMapIntensity=.64
   mat.customProgramCacheKey=()=>'nara-teal-twill-v2'
   mat.onBeforeCompile=shader=>{
    shader.uniforms.uTextile={value:textile}
    shader.vertexShader='varying vec3 vTailor;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
     #include <begin_vertex>
     vTailor=position;
    `)
    shader.fragmentShader='uniform sampler2D uTextile; varying vec3 vTailor;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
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
    `).replace('#include <roughnessmap_fragment>',`
     #include <roughnessmap_fragment>
     roughnessFactor=mix(roughnessFactor,h<0.14?0.27:(h>1.056?0.48:0.79),fabric);
    `)
   }
  }
  const part=new T.SkinnedMesh(g,mat)
  part.name='nara-'+original.name
  part.receiveShadow=true
  part.frustumCulled=false
  return part
 })
}

function pedestrian(parts,second,third=false,mali=false,model=null){
const resident=new T.Group()
const profile=model?.profile??profiles[(model?.id??(mali?4:third?3:second?2:1))-1]
resident.name=profile.title
resident.visible=false
scene.add(resident)
// Rebuild walking joints in the baked mesh's metre-scale coordinate system.
const animatedParts=[]
const walker=new T.Group()
resident.add(walker)
const pelvis=new T.Bone()
const limbs=[]
function joint(parent,x,y,z){
 const bone=new T.Bone()
 bone.position.set(x,y,z)
 parent.add(bone)
 return bone
}
const bones=[pelvis]
for(const sign of [-1,1]){
 const hip=joint(pelvis,sign*.09,.94,0)
 const knee=joint(hip,0,-.42,0)
 const ankle=joint(knee,0,-.42,0)
 const arm=joint(pelvis,sign*.156,1.406,0)
 const elbow=joint(arm,sign*.064,-.25,-.025)
 limbs.push({hip,knee,ankle,arm,elbow})
 bones.push(hip,knee,ankle,arm,elbow)
}
let neck
if(third){
 for(const [i,side] of [-1,1].entries()){
  const {hip,knee,ankle,arm,elbow}=limbs[i]
  if(model){
   hip.position.set(side*.082,...model.hip)
   knee.position.set(0,...model.knee)
   ankle.position.set(0,...model.foot)
   arm.position.set(side*model.shoulder[0],model.shoulder[1],model.shoulder[2])
   elbow.position.set(side*model.elbow[0],model.elbow[2]??0,model.elbow[1])
   continue
  }
  hip.position.set(side*.055,.961,-.003)
  knee.position.set(side*.061,-.46,.015)
  ankle.position.set(side*.011,-.395,-.019)
  arm.position.set(side*.162,1.404,.02)
  elbow.position.set(side*.143,-.21,-.008)
 }
 neck=joint(pelvis,0,...(model?model.neck:[1.50,.008]))
 bones.push(neck)
}
function rig(mesh){
 const g=mesh.geometry,p=g.attributes.position
 const ids=new Uint16Array(p.count*4),weights=new Float32Array(p.count*4)
 const smooth=T.MathUtils.smoothstep
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),y=p.getY(i),j=4*i,b=x<0?1:6
  const arm=smooth(Math.abs(x),.149,.172)*smooth(y,second ? .72 : .65,second ? .748 : .72)*(1-smooth(y,1.32,1.47))
  const leg=(1-arm)*(1-smooth(y,.83,1.03))*smooth(Math.abs(x),0,.05)
  const knee=1-smooth(y,.45,.58),ankle=1-smooth(y,.065,.15)
  const elbow=1-smooth(y,1.10,1.21)
  ids[j+1]=b;ids[j+2]=b+1;ids[j+3]=b+2
  weights[j]=1-leg;weights[j+1]=leg*(1-knee);weights[j+2]=leg*(knee-ankle);weights[j+3]=leg*ankle
  if(arm>0){
   ids[j+2]=b+3;ids[j+3]=b+4
   weights[j]=1-arm-leg;weights[j+2]=arm*(1-elbow);weights[j+3]=arm*elbow
  }
 }
 g.setAttribute('skinIndex',new T.BufferAttribute(ids,4))
 g.setAttribute('skinWeight',new T.BufferAttribute(weights,4))
 const body=new T.SkinnedMesh(g,mesh.material)
 body.add(pelvis)
 body.bind(new T.Skeleton(bones))
 body.receiveShadow=true
 body.frustumCulled=false
 return body
}
const stroll={phase:0,speed:0,pause:profile.pause,goal:new T.Vector3(profile.goal[0],0,profile.goal[1]),pace:1.04,blocked:0}
function destination(){
 const p=resident.position,g=stroll.goal
 do{
  g.set((Math.random()-.5)*7.3,0,T.MathUtils.clamp(p.z+(Math.random()-.5)*42,-70.6,6.5))
 }while(Math.hypot(g.x-p.x,g.z-p.z)<4)
 stroll.pace=(second ? .77 : .86)+Math.random()*.4
}
function walkPose(distance,speed,air=0){
 const running=model?.id===7?T.MathUtils.smoothstep(speed,2.4,5):0
 const stride=model?.id===7?1.48+.92*running:second ? .99 : 1.08
 stroll.phase=(stroll.phase+distance/stride)%1
 const blend=T.MathUtils.smoothstep(speed,0,.79)
 const sway=Math.sin(stroll.phase*Math.PI*2)
 const drop=blend*(.012+.037*(1-sway*sway))
 pelvis.position.set(.021*sway*blend,-drop,0)
 for(let i=0;i<2;i++){
  const {hip,knee,ankle,arm,elbow}=limbs[i]
  const t=(stroll.phase+i*.5)%1,u=Math.max(0,t*2-1)
  const forward=blend*Math.min(.405,stride*.25)*(t<.5?1-4*t:-Math.cos(Math.PI*u))
  const lift=blend*(.096+.085*running)*Math.sin(Math.PI*u)**2
  const height=.84-drop-lift
  const half=Math.acos(Math.min(1,Math.hypot(height,forward)/.84))
  hip.rotation.x=-Math.atan2(forward,height)-half
  knee.rotation.x=2*half
  ankle.rotation.x=-hip.rotation.x-knee.rotation.x
  arm.rotation.x=forward*.94
  elbow.rotation.x=-blend*.13-forward*.23-running*.55
  if(air>0){
   hip.rotation.x-=air*(i ? .34 : .67)
   knee.rotation.x+=air*.8
   arm.rotation.x+=air*(i?-.4:.4)
  }
 }
 walker.position.copy(pelvis.position)
}
function sitPose(){
 pelvis.position.set(0,0,0)
 for(const {hip,knee,ankle,arm,elbow} of limbs){
  hip.rotation.x=-1.52
  knee.rotation.x=1.66
  ankle.rotation.x=-.14
  arm.rotation.x=-.32
  elbow.rotation.x=-.91
 }
}
function roam(dt){
 if(!resident.visible)return
 const p=resident.position,s=stroll,g=s.goal
 const dx=g.x-p.x,dz=g.z-p.z,d=Math.hypot(dx,dz)
 if(s.pause>0){
  s.pause-=dt
  if(s.pause<=0&&d<.35)destination()
  walkPose(0,0)
  return
 }
 if(d<.05){s.pause=1+Math.random()*3;s.speed=0;walkPose(0,0);return}
 const ax=playerEye.x-p.x,az=playerEye.z-p.z
 const along=(ax*dx+az*dz)/d,offset=(ax*dz-az*dx)/d
 let heading=Math.atan2(dx,dz)
 if(along>0&&along<1.75&&Math.abs(offset)<.98){
  const side=Math.abs(p.x)>2.9?-Math.sign(p.x*dz||1):(offset>=0?-1:1)
  heading+=side*1.29*(1-Math.abs(offset))*(1-along/2.4)
 }
 for(const peer of pedestrians){
  if(peer.resident===resident)continue
  const q=peer.resident.position,rx=q.x-p.x,rz=q.z-p.z
  const ahead=(rx*dx+rz*dz)/d,lateral=(rx*dz-rz*dx)/d
  if(ahead>0&&ahead<2&&Math.abs(lateral)<.94){
   heading+=(lateral>.04?-1:1)*1.38*(1-Math.abs(lateral))*(1-ahead/2.5)
  }
 }
 const delta=heading-resident.rotation.y
 const angle=Math.atan2(Math.sin(delta),Math.cos(delta))
 resident.rotation.y+=T.MathUtils.clamp(angle,-dt*3.3,dt*3.3)
 const desired=Math.min(s.pace,d*2.6)*Math.max(0,Math.cos(angle))
 s.speed+=T.MathUtils.clamp(desired-s.speed,-dt*3,dt*1.8)
 const x=T.MathUtils.clamp(p.x+Math.sin(resident.rotation.y)*dt*s.speed,-3.88,3.88)
 const z=T.MathUtils.clamp(p.z+Math.cos(resident.rotation.y)*dt*s.speed,-71,7)
 let step=Math.hypot(x-p.x,z-p.z)
 const separation=Math.hypot(x-playerEye.x,z-playerEye.z)
 if(separation<.66&&separation<Math.hypot(ax,az))step=0
 for(const peer of pedestrians){
  if(peer.resident===resident)continue
  const q=peer.resident.position
  if(Math.hypot(x-q.x,z-q.z)<.76)step=0
 }
 if(step>0)p.set(x,p.y,z)
 s.blocked=step<dt*.08?s.blocked+dt:0
 if(s.blocked>1.15){destination();s.blocked=0}
 walkPose(step,step/Math.max(dt,.0001))
}

 if(third){
  resident.add(pelvis)
  pelvis.updateMatrixWorld(true)
  const skeleton=new T.Skeleton(bones)
  for(const mesh of parts){
   mesh.bind(skeleton)
   resident.add(mesh)
  }
  for(const [i,side] of [-1,1].entries()){
   if(model?.id==='harpy')continue
   if(model?.armRest!=null){
    limbs[i].arm.rotation.z=-side*model.armRest
    limbs[i].elbow.rotation.z=-side*.085
    continue
   }
   if(model){
    limbs[i].arm.rotation.z=-side*(model.id===9?1.24:model.id===8?1.32:model.id===6?1.36:model.id===7?1.37:1.43)
    limbs[i].elbow.rotation.z=-side*.112
    continue
   }
   limbs[i].arm.rotation.z=-side*.352
   limbs[i].elbow.rotation.z=-side*.15
  }
  if(model?.id===8)resident.scale.set(1.035,.987,1.06)
  if(model?.id===7)resident.scale.set(1.055,1.032,1.055)
  if(mali){
   resident.scale.set(.965,.943,.97)
   stroll.pace=.94
  }
 }else{
 const body=rig(parts[0])
 animatedParts.push(body,parts[1])
 resident.add(body)
 walker.add(parts[1])
 }
 resident.position.set(...profile.spawn.slice(0,3))
 resident.rotation.y=profile.spawn[3]
 resident.visible=true
 moon.shadow.needsUpdate=true
 const previous=origin
 origin=resident
 shadow(0,.009,0,.83,.62,.81)
 origin=previous
function idleNPC(time){
 if(third){
  if(model)time+=profile.pause*2
  if(mali)time+=3.4
  neck.rotation.y=Math.sin(time*.67)*.16
  neck.rotation.x=Math.cos(time*1.52)*.024
  return
 }
 if(second)time+=2.19
 for(const mesh of animatedParts){
  mesh.morphTargetInfluences[0]=Math.sin(time*1.78)*.5+.5
  mesh.morphTargetInfluences[1]=Math.sin(time*.64)*.65+.18*Math.sin(time*1.17)
 }
}

 const head=new T.Group()
 if(second){
  resident.scale.set(.98,.916,.97)
  walker.add(head)
  accessories(head,walker)
 }
 const lip=model?.id==='harpy'?[1.517,.088]:third?(model?(model.id===5?[1.645,.106]:[1.568,.063]):[1.616,.144]):[1.562,.15]
 return {resident,limbs,walker,lip:new T.Vector3(0,...lip),reach:greetingReach(model?.id??(third?3:1)),stroll,animatedParts,roam,idleNPC,head,walkPose,sitPose,
  footShadow:resident.children.find(o=>o.geometry===contactDisc)}
}
async function addHarpy(){
 const mesh=await loadCharacterPart('harpy','harpy')
 const model={id:'harpy',profile:harpyProfile,hip:[.891,-.014],knee:[-.414,-.009],foot:[-.387,-.026],shoulder:[.132,1.365,.016],elbow:[.093,-.248,-.021],neck:[1.46,.018]}
 const npc=pedestrian([mesh],false,true,false,model)
 pedestrians.push(npc)
}
// Share the street meshes and texture maps. Each performer has a separate skeleton.
// Reduce distant dancers once per source mesh. Keep UV seams and skinning attributes.
const danceLODs=new WeakMap()
function danceGeometry(g){
 if(g.index.count<4500)return g
 if(danceLODs.has(g))return danceLODs.get(g)
 const {position:p,uv}=g.attributes,grid=new Map(),ids=new Uint32Array(p.count)
 const idx=[]
 for(let i=0;i<p.count;i++){
  const step=p.getY(i)>1.48?.018:.034
  const cell=Math.round(p.getX(i)/step)+128*Math.round(p.getZ(i)/step)+16384*Math.round(p.getY(i)/step)
  let j=grid.get(cell)
  if(j===undefined){grid.set(cell,i);j=i}
  ids[i]=Math.abs(uv.getX(i)-uv.getX(j))+Math.abs(uv.getY(i)-uv.getY(j))<.072?j:i
 }
 const src=g.index.array
 for(let i=0;i<src.length;i+=3){
  const a=ids[src[i]],b=ids[src[i+1]],c=ids[src[i+2]]
  if(a!==b&&a!==c&&b!==c)idx.push(a,b,c)
 }
 const lod=new T.BufferGeometry()
 for(const [key,value] of Object.entries(g.attributes))lod.setAttribute(key,value)
 lod.setIndex(idx);danceLODs.set(g,lod)
 return lod
}
function populateB1(room){
 const troupe=[]
 const palette=[0xffffff,0xff8eab,0x85aaff,0xd9a2ff,0xffcf90,0x8dffff]
 function add(index,x,d,kind,variant){
  const reference=pedestrians[index]
  const pieces=reference.resident.children.filter(m=>m.isSkinnedMesh).map(m=>{
   const mat=m.material.clone()
   mat.onBeforeCompile=m.material.onBeforeCompile
   mat.customProgramCacheKey=m.material.customProgramCacheKey
   if(!/body|eye|kai|lin|hair/i.test(m.name))mat.color.multiply(new T.Color(palette[variant%6]))
   if((room.casino||room.lounge)&&index>=4){
    const staff=kind==='staff'||kind==='dealer',show=room.lounge?kind==='performer':kind==='dancer'
    const shader=mat.onBeforeCompile,key=mat.customProgramCacheKey()
    const tint=['.022,.04,.095','.123,.014,.033','.018,.014,.017','.7,.59,.41','.06,.23,.23','.23,.11,.32'][variant%6]
    mat.customProgramCacheKey=()=>key+(room.lounge?'-xs-':'-nova-')+(staff?'vest':show?(room.volt&&variant===4?'red':'glitter'):tint)
    mat.onBeforeCompile=function(program,renderer){
     shader.call(this,program,renderer)
     const dye=staff?'(high>waist && (across>.205 || (high>1.25 && across<(high-1.25)*.31)) ? vec3(.91,.82,.7) : vec3(.017,.011,.02))':
      show?'vec3(.58,.008,.035)*(0.78+1.7*pow(abs(sin(278.*vGarment.x)*cos(311.*vGarment.y)),9.))':
      'high>waist?vec3('+tint+'):vec3(.025,.021,.034)'
     program.fragmentShader=program.fragmentShader.replace('high>waist?topDye:shortsDye',dye)
      .replace('h>1.056?jacket:suit',show?'vec3(.65,.006,.038)*(0.88+2.1*pow(abs(sin(220.*vTailor.x)*cos(310.*vTailor.y)),8.))':'h>1.056?jacket:suit')
      .replace('float hem=0.635;', 'float hem=0.105;')
     if(room.lounge&&show&&(!room.volt||variant===2))program.fragmentShader=program.fragmentShader.replace('vec3(.58,.008,.035)','vec3(.75,.8,.92)')
    }
    if(show&&/hair/i.test(m.name))mat.color.set([0x3c1812,0x281424,0x211821,0xa66c48,0x461f19][variant-1])
    if(show){mat.roughness=.32;mat.metalness=.13}
   }else if(kind==='dj'){
    const shader=mat.onBeforeCompile,key=mat.customProgramCacheKey()
    mat.customProgramCacheKey=()=>key+'-b1-shirt'
    mat.onBeforeCompile=function(program,renderer){
     shader.call(this,program,renderer)
     program.fragmentShader=program.fragmentShader.replace('vec3(0.012,0.044,0.14)','vec3(.012,.009,.016)')
    }
   }else if(!room.lounge&&!room.casino&&kind==='dancer'&&mat.emissive&&mat.map){
    mat.emissiveMap=mat.map
    mat.emissive.set(0xa31038)
   }
   const mesh=new T.SkinnedMesh(m.geometry,mat)
   mesh.name=m.name;mesh.frustumCulled=false
   mesh.userData.detail=m.geometry
   mesh.userData.far=kind==='dj'?m.geometry:danceGeometry(m.geometry)
   return mesh
  })
  const model=index===4?kit[0]:index===5?kit[1]:index===6?{...kit[1],id:8}:null
  const n=pedestrian(pieces,false,true,index===3,model)
  room.lower.add(n.resident)
  n.resident.position.set(x,basementY+(kind==='dj'?.428:.023),-d)
  const phase=variant*2.39996
  n.resident.scale.multiplyScalar(kind==='dj'?(variant===1?.94:1):.98+.063*Math.sin(phase))
  const yaw=kind==='dj'?0:Math.PI+.52*Math.cos(phase)
  n.resident.rotation.y=yaw
  n.resident.name='B1 '+kind+' '+variant
  troupe.push({n,x,d,yaw,phase,kind,variant,rest:n.limbs.map(l=>l.arm.rotation.z)})
 }
 if(room.lounge||room.yard||room.skyBar||room.beach){
  function spawn(index,x,d,h,yaw,kind,variant){
   add(index,x,d,kind,variant)
   const member=troupe[troupe.length-1],n=member.n
   member.yaw=yaw
   if(kind==="performer"||kind==="dj")n.resident.traverse(m=>{if(m.isSkinnedMesh)m.layers.enable(room.skyBar?6:room.yard?5:room.volt?4:3)})
   n.resident.position.y=h
   n.resident.rotation.y=yaw
   if(kind==='seated'){
    n.resident.position.y+=.09-n.limbs[0].hip.position.y*n.resident.scale.y
    n.sitPose()
    if(n.footShadow)n.footShadow.visible=false
   }
   return n
  }
  if(room.beach){
   spawn(4,7.87,28.72,1.14,0,'dj',2)
   spawn(4,7.02,16.8,.42,-Math.PI/2,'staff',3)
   for(const d of [16.61,20.81,23.69])spawn(d===20.81?4:5,-2.78,d+.43,.91,Math.PI/2,'seated',3)
   for(const d of [14.57,18.65])for(const x of [-1.22,-.14])spawn(x< -1?6:4,x,d,.94,d<16?Math.PI:0,'seated',d<16?1:2)
   for(let j=0;j<4;j++)for(let k=0;k<5;k++){
    const i=j*5+k
    spawn([4,5,6,3,2][(i+j)%5],5.39+k*1.23+.16*Math.sin(i),22.55+j*1.31+.18*Math.cos(i),.54,Math.PI+1.52*Math.sin(i*4),'dancer',i)
   }
   for(let i=0;i<4;i++)spawn([4,6,5,3][i],[-1.73,-.50,.32,-2.41][i],i%2?30.7:25.96,.42,i%2?0:Math.PI,'volley',i)
   room.troupe=troupe
   return
  }
  if(room.skyBar){
   const y=roofY
   spawn(4,0,43.17,y+.43,0,'dj',2)
   spawn(4,3.39,30.64,y+.01,-Math.PI/2,'staff',3)
   for(const d of [34.62,36.65])spawn(d<36?5:6,3.04,d+.4,y+.52,-Math.PI/2,'seated',4)
   for(let j=0;j<3;j++)for(let k=0;k<6;k++){
    const id=j*6+k
    spawn([5,4,6,2,3][id%5],(k-2.5)*1.08+.13*Math.sin(id),38.56+j*1.29+.11*Math.cos(id),y+.43,Math.PI+1.62*Math.sin(id*5),'dancer',id)
   }
   for(let i=0;i<2;i++){
    const n=spawn(4+i,-2.84+i*1.24,32.58+i*.47,y-1.17,i? -1.95:1.19,'bather',i)
    if(n.footShadow)n.footShadow.visible=false
   }
   room.troupe=troupe
   return
  }
  if(room.yard){
   spawn(4,0,27,.65,0,'dj',2)
   spawn(5,3.26,16,.45,-Math.PI/2,'staff',1)
   for(const d of [16.85,19.37])spawn(d<18?4:5,-3.13,d+.41,.99,Math.PI/2,'seated',3)
   for(let j=0;j<3;j++)for(let k=0;k<6;k++){
    const i=j*6+k
    spawn([4,5,6,2,3][i%5],(k-2.5)*1.09+.15*Math.sin(i),22.7+j*1.13+.13*Math.cos(i),.66,Math.PI+1.58*Math.sin(i*3.4),'dancer',i)
   }
   for(let i=0;i<4;i++){
    const n=spawn([4,5,6,4][i],i%2?-.12:-1.51,15.85+i*.96,-.73,i%2?-1.1:1.51,'bather',i)
    if(n.footShadow)n.footShadow.visible=false
   }
   room.troupe=troupe
   return
  }
  spawn(4,0,13.91,1.23,0,'dj',2)
  for(const side of [-1,1])spawn(5,side*(room.volt?.65:2.22),room.roundStage?.d??12.61,room.volt?.85:1.54,0,'performer',side+3)
  spawn(room.volt?4:5,-3.05,4.78,.45,Math.PI/2,'staff',3)
  const host=spawn(5,1.1,5,.45,0,'server',4)
  part(host.resident,rail,metalMaterial,0,1.12,.33).scale.set(.41,.014,.41)
  const glass=drinkKits[12].group.clone()
  glass.position.set(0,1.128,.33);host.resident.add(glass)
  for(let j=0;j<3;j++){
   spawn(4+j,-1.54,3.06+j*2.08,1.29,-Math.PI/2,'seated',j)
   spawn(6-j,3.016,3.01+j*2.38,1.2,-Math.PI/2,'seated',j+3)
  }
  if(room.volt){
   for(const side of [-1,1])for(let j=0;j<4;j++)for(let k=0;k<2;k++){
    const id=j*2+k+(side>0?8:0)
    spawn([4,6,3,5,2][id%5],side*(2.24+.85*k+.08*Math.sin(id)),8.98+j*.885+.09*Math.cos(id),.455,-side*1.5+.79*Math.sin(id*4),'dancer',id)
   }
   for(let j=0;j<2;j++)spawn([6,4][j],(j-.5)*3.28,11.77,.455,.65*Math.cos(j*4),'dancer',16+j)
  }else for(let j=0;j<4;j++)for(let k=0;k<7;k++){
   if(k===3&&j%2===0||k===6&&j===0)continue
   const id=j*7+k
   spawn([4,5,6,3,2][id%5],(k-3)*.94+.126*Math.sin(id*5),8.63+j*.91+.13*Math.cos(id*3),.455,Math.PI+1.74*Math.sin(id*7),'dancer',id)
  }
  room.troupe=troupe
  return
 }
 if(room.casino){
  for(let i=0;i<5;i++){
   const x=novaX+(i-2)*1.048,d=novaD-.77+.27*Math.abs(i-2)
   add(i%2?6:5,x,d,'dancer',i+1)
   const member=troupe[i]
   member.yaw=(i-2)*.19
   member.n.resident.position.y=basementY+1.41
   member.n.resident.scale.setScalar(1+.025*Math.sin(i*7))
   member.n.resident.traverse(o=>{if(o.isSkinnedMesh)o.layers.enable(2)})
  }
  novaGuests.forEach(({x,d,kind,yaw},i)=>{
   if(compact&&kind==='seated'&&i%3===0)return
   const role=kind==='dealer'||kind==='staff'
   add(role?4:[4,5,6,4,4,5,6][i%7],x,d,kind,7+i)
   const m=troupe[troupe.length-1]
   m.yaw=yaw
   if(kind==='seated'||kind==='player'){
    m.n.resident.position.y=basementY+(kind==='player'?.615:Math.hypot(x-novaX,d-novaD)<5?.81:.705)-m.n.limbs[0].hip.position.y*m.n.resident.scale.y+.09
    m.n.sitPose()
    if(m.n.footShadow)m.n.footShadow.visible=false
   }
  })
  room.troupe=troupe
  return
 }
 if(room.velvet){
  add(5,-1.06,26,'performer',1)
  add(6,1.06,26,'performer',2)
  room.troupe=troupe
  return
 }
 add(4,-.44,26.15,'dj',1)
 add(4,.44,26.14,'dj',2)
 const models=[5,4,6,3,4,5,6,4,5,2,6,4,5]
 const columns=compact?[-2.06,-1.33,-.6,.13,.86,1.59,2.32,3.05]:[-2.13,-1.53,-.93,-.33,.27,.87,1.47,2.07,2.67,3.27]
 const rows=compact?7:9
 for(let j=0;j<rows;j++)for(let k=0;k<columns.length;k++){
  const i=j*columns.length+k
  const d=17.87+j*(5.98/(rows-1))+.11*Math.sin(i*2.47)
  if(!j&&columns[k]>1.4)continue
  add(models[(i+4*j)%models.length],columns[k]-(k===0?.17:0)+.085*Math.cos(i*1.84),d,'dancer',i+3)
 }
 room.troupe=troupe
}
function animateB1(room,time,p){
 const live=room.lower.visible&&(room.lounge||room.yard||room.skyBar||room.beach||p.x>18)
 const beat=time*2*Math.PI*128/60
 for(const {n,x,d,yaw,phase,kind,variant,rest} of room.troupe){
  const actor=n.resident
  actor.visible=live
  if(!live)continue
  if(room.casino&&kind!=='dancer'){
   const dx=5+d-p.x,dz=room.z+x-p.z
   if(!boothCam&&dx*Math.sin(camera.rotation.y)+dz*Math.cos(camera.rotation.y)>3.6){
    actor.visible=false;continue
   }
  }
  const dj=kind==='dj',t=beat+phase
  const sway=Math.sin(t*.5+phase),bounce=.5+.5*Math.sin(t)
  const root=n.limbs[0].hip.parent
  const patrol=kind==='server'?2.16*Math.sin(time*.54):0
  const gap=Math.hypot(p.x-room.side*(5+d+patrol),p.z-room.z-room.side*x)
  for(const piece of actor.children)if(piece.isSkinnedMesh)
   piece.geometry=!boothCam&&gap<1.65?piece.userData.detail:piece.userData.far
  if(kind==='volley'){
   const reach=Math.pow(Math.max(0,Math.cos(time*Math.PI/1.65+variant*Math.PI)),variant<2?10:3)
   actor.visible=gap>.5
   actor.position.y=.42+reach*(variant<2?.29:.024)
   actor.rotation.y=yaw+.12*sway
   n.idleNPC(time+phase)
   for(const {arm,elbow} of n.limbs){arm.rotation.x=-.49-reach*(variant<2?2.42:.54);elbow.rotation.x=-.38}
   continue
  }
  if(kind==='bather'){
   actor.visible=gap>.53
   actor.position.y=(room.skyBar?roofY-1.17:-.73)+.025*sway
   actor.rotation.y=yaw+.17*sway
   n.idleNPC(time+phase)
   for(const {arm,elbow} of n.limbs){arm.rotation.x=-.92+.14*sway;elbow.rotation.x=-.57}
   continue
  }
  if(room.lounge&&kind==='server'){
   actor.position.z=-d-patrol
   actor.rotation.y=Math.PI/2+1.57*Math.tanh(5*Math.cos(time*.54))
   actor.visible=gap>.55
   n.walkPose(Math.abs(actor.position.z-(n.lastZ??actor.position.z)),1.17*Math.abs(Math.cos(time*.54)))
   n.lastZ=actor.position.z
   for(const {arm,elbow} of n.limbs){arm.rotation.x=-.36;elbow.rotation.x=-1.19}
   continue
  }
  if(room.casino&&kind!=='dancer'||(room.lounge||room.yard||room.skyBar||room.beach)&&(kind==='staff'||kind==='seated')){
   actor.visible=gap>.45
   if(!actor.visible)continue
   const serving=kind==='staff'||kind==='dealer'
   actor.rotation.y=yaw+.058*sway
   n.idleNPC(time+phase)
   root.rotation.z=.018*sway
   for(let i=0;i<2;i++){
    const {arm,elbow}=n.limbs[i]
    arm.rotation.z=rest[i]+(2*i-1)*.09
    arm.rotation.x=serving?-.48+.33*Math.sin(time*1.6+phase+i):-.22+.08*sway
    elbow.rotation.x=serving?-.78+.24*sway:-.74+.24*Math.cos(time+phase+i)
   }
   continue
  }
  const shift=dj||boothCam?0:Math.sign(x-room.side*(p.z-room.z))*.43*(1-T.MathUtils.smoothstep(gap,.18,.7))
  actor.position.x=x+shift
  if(!boothCam&&!dj&&Math.hypot(p.x-room.side*(5+d),p.z-room.z-room.side*actor.position.x)<.36){actor.visible=false;continue}
  actor.rotation.y=yaw+.17*sway
  if(room.casino||kind==='performer'){
   const turn=T.MathUtils.smoothstep((time+variant*.56)%8,6.4,7.95)
   actor.rotation.y+=2*Math.PI*turn+.15*Math.sin(time*2.4)
  }
  root.position.set(.033*sway,-(dj?.016:.044)*bounce,0)
  root.rotation.z=.042*sway
  n.idleNPC(time+phase)
  for(let i=0;i<2;i++){
   const {arm,elbow,hip,knee,ankle}=n.limbs[i]
   const side=2*i-1
   const lift=dj?0:T.MathUtils.smoothstep(Math.sin(.164*t+side*2+phase),-.22,.67)
   const bend=.08+(dj?.1:.24)*bounce
   hip.rotation.x=-bend+.043*sway*side;knee.rotation.x=bend*2;ankle.rotation.x=-bend
   arm.rotation.z=rest[i]+side*(dj?.04:.16+.13*lift)
   arm.rotation.x=dj?-.59+.16*Math.sin(t*.43+side):-.17-lift*2.36+.13*sway*side
   elbow.rotation.x=dj?-.85+.21*Math.cos(t*.43+side):-.84+.51*lift+.17*Math.cos(t+side)
  }
 }
}
const djView=document.querySelector('#djView')
let boothCam=false
const priorView=new T.Euler()
function toggleBooth(){
 if(!boothCam&&djView.hidden)return
 if(boothCam){camera.rotation.copy(priorView);camera.fov=70;camera.updateProjectionMatrix()}
 else priorView.copy(camera.rotation)
 boothCam=!boothCam
 djView.textContent=boothCam?'Exit DJ view':'DJ view'
 djView.blur()
}
djView.onclick=toggleBooth
function updateBooth(moving){
 const room=venues[3]
 const current=venueAt(playerEye.x,playerEye.z)
 const panorama=current?.casino&&playerEye.x>32&&!seated&&pitButton.hidden&&(tray.hidden||!!held)
 djView.hidden=!panorama&&(playerEye.x<22.1||current!==room)
 if(boothCam&&(moving||djView.hidden||jumpHeight))toggleBooth()
 const caption=panorama?(boothCam?'Exit casino view':'Casino view'):(boothCam?'Exit DJ view':'DJ view')
 if(djView.textContent!==caption)djView.textContent=caption
 if(!boothCam)return
 player.resident.visible=false
 carry.visible=false
 if(panorama){
  camera.fov=Math.max(55,2*Math.atan(.86/camera.aspect)*180/Math.PI)
  camera.updateProjectionMatrix()
  camera.position.set(34.15,basementY+2.48,current.z+novaX)
  camera.rotation.set(.012,-Math.PI/2,0,'YXZ')
  return
 }
 const fov=Math.max(52,2*Math.atan(.73/camera.aspect)*180/Math.PI)
 if(camera.fov!==fov){camera.fov=fov;camera.updateProjectionMatrix()}
 camera.position.set(32.77,basementY+2.55,room.z)
 camera.rotation.set(-.23,Math.PI/2,0,'YXZ')
}
let streamCrowd=async()=>{}
const readyNPC=Promise.all([...downloads.values(),...streetPhotos]).then(async()=>{
 progress(92,'Preparing characters · '+quality)
 const parts=await Promise.all([loadPart(0),loadPart(1)])
 const second=parts.map((m,index)=>tailor(m,index===1))
 pedestrians.push(pedestrian(parts,false),pedestrian(second,true))

 const meshes=await Promise.all([loadCharacterPart('body'),loadCharacterPart('jean'),loadCharacterPart('shirt'),loadCharacterPart('eyes'),loadCharacterPart('hair')])
 pedestrians.push(pedestrian(meshes,false,true),pedestrian(maliParts(meshes),false,true,true))
 let arin,naraMeshes,linParts
 for(const model of kit){
  const parts=await Promise.all(model.parts.map(name=>loadCharacterPart(name,model.id)))
  if(model.id===5)arin=arinParts(parts)
  if(model.id===6){linParts=parts;naraMeshes=naraParts(parts)}
  pedestrians.push(pedestrian(parts,false,true,false,model))
 }
 player=pedestrian(arin,false,true,false,{...kit[0],id:7})
 reset()
 pedestrians.push(pedestrian(naraMeshes,false,true,false,{...kit[1],id:8}))
 const mira=await loadCharacterPart('mira',9,linParts)
 pedestrians.push(pedestrian([mira],false,true,false,{...kit[1],id:9}))
 const gltfLoader=new GLTFLoader()
 const glbProfiles=[profile10,profile11,profile12,profile13,profile14,profile15,profile16,profile17,profile18]
 // These remesh exports share a UV atlas. Hana only ships a normal map.
 // Share the diffuse image, never the mutable material or the skeleton.
 function limitMaps(root){
  const seen=new Set()
  root.traverse(o=>{
   if(!o.isMesh)return
   for(const mat of [o.material].flat())for(const texture of Object.values(mat)){
    if(!texture?.isTexture||seen.has(texture.source)||!texture.image)continue
    seen.add(texture.source)
    const image=texture.image
    const limit=texture===mat.map?1024:512
    const ratio=limit/Math.max(image.width,image.height)
    if(!(ratio<1))continue
    const canvas=document.createElement('canvas')
    canvas.width=Math.max(1,Math.round(image.width*ratio))
    canvas.height=Math.max(1,Math.round(image.height*ratio))
    const ctx=canvas.getContext('2d')
    if(!ctx)continue
    ctx.drawImage(image,0,0,canvas.width,canvas.height)
    texture.image=canvas
    texture.needsUpdate=true
   }
  })
 }
 function streetFabric(material,id,whole){
  const colors=['#126582','#893258','#303865','#16705e','#833132','#273989','#704369','#08716e','#703041']
  const dye=new T.Color(colors[id-10])
  material.metalness=0
  material.roughness=.68
  material.customProgramCacheKey=()=>whole?'street-outfit-v1':'street-weave-v1'
  material.onBeforeCompile=shader=>{
   shader.uniforms.fabricDye={value:dye}
   shader.vertexShader='varying vec3 clothPos;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    clothPos=position;
   `)
   shader.fragmentShader='uniform vec3 fabricDye; varying vec3 clothPos;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
    #include <map_fragment>
    float h=clothPos.y;
    float w=abs(clothPos.x);
    float thread=(clothPos.x+clothPos.z)*360.0;
    float weave=1.0+0.09*sin(thread)*sin(h*420.0)*(1.0-smoothstep(0.5,3.0,fwidth(thread)));
    vec3 fabric=fabricDye*weave;
    ${whole?`
     float collar=1.335+0.068*smoothstep(0.0,.12,w);
     float edge=min(min(h-.734,collar-h),.242-w);
     float belt=abs(h-1.025);
     fabric=mix(vec3(.026,.022,.057)*weave,fabric,smoothstep(1.018,1.032,h));
     float trim=min(min(abs(h-.754),abs(h-collar+.012)),belt);
     fabric=mix(fabric,vec3(.86,.51,.18),1.0-smoothstep(.003,.006,trim));
     diffuseColor.rgb=mix(diffuseColor.rgb,fabric, smoothstep(-.003,.003,edge));
    `:`
     float stripe=abs(fract(h*13.0)-.5);
     diffuseColor.rgb=mix(fabric,fabric*1.6,1.0-smoothstep(.025,.05,stripe));
    `}
   `)
  }
  return material
 }
 function glbPedestrian(profile,gltf,atlas){
  // Convert quantized GLBs to the street rig's metre-space bind pose once.
  // Sora's file contains only a dress, so give it a separate copy of Lin's body.
  const dress=profile.id===12
  const root=gltf.scene,parts=[]
  root.updateMatrixWorld(true)
  const box=new T.Box3().setFromObject(root),center=box.getCenter(new T.Vector3())
  const scale=1.67/(box.max.y-box.min.y)
  const v=new T.Vector3(),smooth=T.MathUtils.smoothstep
  let width=0,tipY=0
  root.traverse(o=>{
   if(!o.isMesh)return
   const g=o.geometry.clone(),count=g.attributes.position.count
   const p=new T.BufferAttribute(new Float32Array(count*3),3)
   for(let i=0;i<count;i++){
    o.getVertexPosition(i,v).applyMatrix4(o.matrixWorld)
    if(dress)v.set(v.x*1.09,v.y*.96,v.z*1.13-.063)
    else v.set((v.x-center.x)*scale,(v.y-box.min.y)*scale,(v.z-center.z)*scale)
    if(v.y>.66&&v.y<1.51&&Math.abs(v.x)>width){width=Math.abs(v.x);tipY=v.y}
    p.setXYZ(i,v.x,v.y,v.z)
   }
   g.setAttribute('position',p)
   g.morphAttributes={}
   g.deleteAttribute('tangent')
   g.deleteAttribute('normal')
   g.computeVertexNormals()
   g.computeBoundingBox()
   g.computeBoundingSphere()
   let mat=o.material
   const remesh=mat.name==='remesh_11_combined_Bake'
   const garment=/fabric|shirt|dress|skirt|jacket|shorts|pants|coat|trouser|cloth/i.test(o.name+' '+mat.name)
   if(remesh){
    mat=mat.clone()
    mat.map=mat.map||atlas||null
    mat.color.set(mat.map?0xffffff:0xbf8160)
    mat.opacity=1
    mat.transparent=false
    streetFabric(mat,profile.id,true)
   }else if(!mat.map&&(dress||garment)){
    mat=streetFabric(new T.MeshStandardMaterial({side:T.DoubleSide}),profile.id,false)
   }else if(!mat.map&&!mat.vertexColors&&box.max.y-box.min.y>0&&g.boundingBox.max.y-g.boundingBox.min.y>1.22){
    mat=streetFabric(new T.MeshStandardMaterial({color:0xbc8265,side:mat.side}),profile.id,true)
   }
   const mesh=new T.SkinnedMesh(g,mat)
   mesh.name=o.name
   mesh.frustumCulled=false
   mesh.receiveShadow=true
   parts.push(mesh)
  })
  // Estimate the arm slope for T, A and relaxed poses.
  const angle=Math.atan2(Math.max(0,1.35-tipY),Math.max(.04,width-.14))
  const cos=Math.cos(angle),sin=Math.sin(angle)
  const config=dress?{...kit[1],profile}:{id:profile.id,profile,hip:[.92,0],knee:[-.42,0],foot:[-.42,0],
   shoulder:[.14,1.35,-.025],elbow:[.235*cos,0,-.235*sin],neck:[1.48,0],armRest:Math.max(0,1.39-angle)}
  for(const mesh of parts){
   const g=mesh.geometry,p=g.attributes.position
   const indices=new Uint16Array(p.count*4),weights=new Float32Array(p.count*4)
   for(let i=0;i<p.count;i++){
    const x=Math.abs(p.getX(i)),y=p.getY(i),k=i*4,b=p.getX(i)<0?1:6
    const along=(x-.14)*cos+(1.35-y)*sin
    const across=Math.abs((x-.14)*sin+(y-1.35)*cos)
    const arm=dress?0:smooth(x,.126,.195)*(1-smooth(across,.085,.155))*smooth(y,.62,.75)
    const leg=(1-arm)*(1-smooth(y,.79,.99))*smooth(x,0,.055)
    const knee=1-smooth(y,.43,.56),foot=1-smooth(y,.065,.155)
    const elbow=smooth(along,.195,.275)
    const head=smooth(y,1.455,1.535)*(1-arm)
    indices[k+1]=b
    weights[k+1]=leg*(1-knee)
    if(arm>0){
     indices[k+2]=b+3;indices[k+3]=b+4
     weights[k+2]=arm*(1-elbow);weights[k+3]=arm*elbow
    }else if(head>0){
     indices[k+2]=11;weights[k+2]=head
    }else{
     indices[k+2]=b+1;indices[k+3]=b+2
     weights[k+2]=leg*(knee-foot);weights[k+3]=leg*foot
    }
    weights[k]=Math.max(0,1-weights[k+1]-weights[k+2]-weights[k+3])
   }
   g.setAttribute('skinIndex',new T.BufferAttribute(indices,4))
   g.setAttribute('skinWeight',new T.BufferAttribute(weights,4))
  }
  if(dress)for(const source of linParts){
   const mesh=new T.SkinnedMesh(source.geometry,source.material)
   mesh.frustumCulled=false
   mesh.receiveShadow=true
   parts.push(mesh)
  }
  const npc=pedestrian(parts,false,true,false,config)
  if(!dress)npc.reach.set(.31*cos,-.31*sin,0)
  return npc
 }
 // Start optional models after the first playable frame. Keep only the
 // shared diffuse texture between decodes, not all nine source scenes.
 streamCrowd=async()=>{
  if(safeMode)return
  let atlas
  for(const profile of glbProfiles){
   await new Promise(resolve=>requestAnimationFrame(resolve))
   if(renderer.getContext().isContextLost())return
   try{
    const gltf=await gltfLoader.loadAsync('./'+profile.glb[0])
    if(compact)limitMaps(gltf.scene)
    if(profile.id===15)gltf.scene.traverse(o=>{
     if(o.material?.name==='remesh_11_combined_Bake')atlas=o.material.map
    })
    pedestrians.push(glbPedestrian(profile,gltf,atlas))
   }catch(err){
    console.error('Failed to load GLB NPC',profile.title,err)
   }
  }
 }
 await addHarpy()
 populateB1(venues[6])
 if(typeof location!=='undefined'&&location.hash==='#tide'){
  playerEye.set(-1,1.61,venues[6].z);camera.rotation.set(-.04,Math.PI/2,0,'YXZ')
  player.resident.rotation.y=-Math.PI/2;updatePlayer(0,0,0)
 }
 populateB1(venues[4])
 if(typeof location!=='undefined'&&location.hash==='#moon'){
  playerEye.set(-1,1.61,venues[4].z);camera.rotation.set(-.04,Math.PI/2,0,'YXZ')
  player.resident.rotation.y=-Math.PI/2;updatePlayer(0,0,0)
 }
 populateB1(venues[1])
 if(typeof location!=='undefined'&&location.hash==='#palm'){
  playerEye.set(1.05,1.61,venues[1].z);camera.rotation.set(-.04,-Math.PI/2,0,'YXZ')
  player.resident.rotation.y=Math.PI/2;updatePlayer(0,0,0)
 }
 populateB1(venues[0])
 if(typeof location!=='undefined'&&location.hash==='#volt'){
  playerEye.set(-1,1.61,venues[0].z);camera.rotation.set(-.02,Math.PI/2,0,'YXZ')
  player.resident.rotation.y=-Math.PI/2;updatePlayer(0,0,0)
 }
 populateB1(venues[2])
 if(typeof location!=='undefined'&&location.hash==='#xs'){
  playerEye.set(-1,1.61,venues[2].z);camera.rotation.set(-.02,Math.PI/2,0,'YXZ')
  player.resident.rotation.y=-Math.PI/2;updatePlayer(0,0,0)
 }
 populateB1(venues[3])
 populateB1(venues[5])
 populateB1(venues[7])
 spaPeople()
 luxPeople()
 if(typeof location!=='undefined'&&location.hash==='#lux'){
  playerEye.set(-1,1.61,luxZ);camera.rotation.set(-.04,Math.PI/2,0,'YXZ')
  player.resident.rotation.y=-Math.PI/2;updatePlayer(0,0,0)
 }
 if(typeof location!=='undefined'&&location.hash==='#spa'){
  playerEye.set(1.05,1.61,venues[19].z);camera.rotation.set(-.055,-Math.PI/2,0,'YXZ')
  player.resident.rotation.y=Math.PI/2;updatePlayer(0,0,0)
 }
 downloads.clear()
})
// Forearm-to-fingertip offsets measured in each mesh's bind pose.
function greetingReach(id){
 if(id==='harpy')return new T.Vector3(.069,-.264,-.024)
 if(id<=2)return new T.Vector3(.012,-.362,.152)
 if(id<=4)return new T.Vector3(.198,-.345,0)
 return id===5?new T.Vector3(.441,0,.061):new T.Vector3(.36,0,.057)
}
const greetingRange=1.55,holdStart=.52
let greeting=null
function nextContact(g){
 if(!g.bag.length){
  g.bag=['hand','arm','shoulder']
  for(let i=2;i>0;i--){
   const j=Math.floor(Math.random()*(i+1))
   ;[g.bag[i],g.bag[j]]=[g.bag[j],g.bag[i]]
  }
  if(g.bag[2]===g.spot)[g.bag[0],g.bag[2]]=[g.bag[2],g.bag[0]]
 }
 g.spot=g.bag.pop()
 g.from=g.to??0
 g.to=g.spot==='hand'?1:g.spot==='arm'?.26+Math.random()*.24:0
 g.start=g.tap
 g.next=g.tap+2.1+Math.random()*.85
}
// Lean from the hips, counter-rotate the legs and flex both knees to keep feet planted.
function leanPose(person,axis,angle,drop){
 const root=person.limbs[0].arm.parent
 const hipY=person.limbs[0].hip.position.y
 root.quaternion.setFromAxisAngle(axis,angle)
 root.position.set(0,-hipY,0).applyQuaternion(root.quaternion)
 root.position.y+=hipY-drop
 const bend=Math.acos(Math.max(0,1-drop/.91))
 for(const leg of person.limbs){
  leg.hip.quaternion.copy(root.quaternion).invert()
  leg.hip.rotateX(-bend)
  leg.knee.rotation.x=2*bend
  leg.ankle.rotation.x=-bend
 }
 person.walker.position.copy(root.position)
 person.walker.quaternion.copy(root.quaternion)
}
const leanAxis=new T.Vector3(1,0,0)
function releaseLean(g){
 if(!g.leaning)return
 leanPose(g.npc,leanAxis,0,0)
 leanPose(player,leanAxis,0,0)
 g.leaning=false
}
function cheekPose(g,weight){
 const actor=g.npc.resident,hero=player.resident
 const lip=g.npc.lip
 const cheek=new T.Vector3(.081*g.sign,1.635,.043)
 hero.localToWorld(cheek)
 const toward=actor.position.clone().sub(cheek);toward.y=0
 const distance=toward.length()
 toward.normalize().applyQuaternion(hero.quaternion.clone().invert())
 const axis=new T.Vector3(toward.z,0,-toward.x)
 const hip=g.npc.limbs[0].hip.position.y
 const rise=lip.y-hip
 const gap=distance-lip.z*actor.scale.z-.008
 const pitch=Math.min(.42,Math.max(0,gap*.64))
 const advance=(rise*Math.sin(pitch)+lip.z*Math.cos(pitch))*actor.scale.z
 const cheekOffset=new T.Vector3(.081*g.sign,0,.043).dot(toward)
 let playerLean=Math.asin(T.MathUtils.clamp((distance-advance-.005)/.69,0,.58))
 for(let i=0;i<2;i++){
  const reach=.665*Math.sin(playerLean)+cheekOffset*(1-Math.cos(playerLean))
  playerLean+=T.MathUtils.clamp((distance-advance-.005)/hero.scale.x-reach,-.035,.035)
 }
 const facing=Math.atan2(cheek.x-actor.position.x,cheek.z-actor.position.z)
 const straight=Math.atan2(hero.position.x-actor.position.x,hero.position.z-actor.position.z)
 const delta=facing-straight
 actor.rotation.y=straight+weight*Math.atan2(Math.sin(delta),Math.cos(delta))
 const lipsY=(hip+rise*Math.cos(pitch)-lip.z*Math.sin(pitch))*actor.scale.y
 const yDiff=cheek.y-hero.scale.y*(.665*(1-Math.cos(playerLean))+cheekOffset*Math.sin(playerLean))-lipsY
 leanPose(g.npc,leanAxis,pitch*weight,Math.max(0,-yDiff)*weight)
 leanPose(player,axis,playerLean*weight,T.MathUtils.clamp(yDiff/player.resident.scale.y,0,.23)*weight)
 if(held&&hero.visible&&!firstPerson){
  const root=player.limbs[0].arm.parent
  hero.worldToLocal(carry.position)
  carry.position.applyQuaternion(root.quaternion).add(root.position)
  hero.localToWorld(carry.position)
  carry.quaternion.premultiply(hero.quaternion.clone().invert()).premultiply(root.quaternion).premultiply(hero.quaternion)
 }
 g.leaning=true
}
function touchTarget(g){
 if(g.tap>=g.next)nextContact(g)
 const part=player.limbs[g.sign>0?1:0]
 const start=part.arm.getWorldPosition(new T.Vector3())
 const elbow=part.elbow.getWorldPosition(new T.Vector3())
 const palm=part.elbow.localToWorld(new T.Vector3(.345*g.sign,0,.045))
 const blend=T.MathUtils.smoothstep(g.tap-g.start,0,.72)
 let t=T.MathUtils.lerp(g.from,g.to,blend)
 if(held&&g.sign<0&&sipTime)t=Math.min(t,.42)
 const target=t<.5?start.lerp(elbow,t*2):elbow.lerp(palm,2*t-1)
 const surface=g.npc.resident.position.clone().sub(target)
 surface.y=0
 target.addScaledVector(surface.normalize(),.077-.038*t)
 target.y+=.035*(1-t)
 return target
}
function endGreeting(g){
 g.limb.arm.quaternion.copy(g.restArm)
 g.limb.elbow.quaternion.copy(g.restElbow)
 g.npc.stroll.speed=0
 g.npc.stroll.pause=.25
 g.npc.stroll.blocked=0
 g.npc.passed=g.tap>0&&Math.hypot(playerEye.x-g.npc.resident.position.x,playerEye.z-g.npc.resident.position.z)<=greetingRange
 g.npc.retry=g.npc.passed?0:1.25
 greeting=null
}
function beginGreeting(npc){
 const actor=npc.resident
 const toward=actor.position.clone().sub(player.resident.position)
 const right=new T.Vector3(1,0,0).applyQuaternion(player.resident.quaternion)
 const sign=right.dot(toward)>=0?1:-1
 const across=new T.Vector3(-toward.z,0,toward.x)
 const side=across.dot(right)*sign>=0?1:-1
 const limb=npc.limbs[side===1?1:0]
 const restArm=limb.arm.quaternion.clone(),restElbow=limb.elbow.quaternion.clone()
 const reach=npc.reach.clone();reach.x*=side
 greeting={npc,limb,restArm,restElbow,side,sign,reach,age:0,tap:0,withdraw:0,bag:[],next:0,kiss:0}
}
function stepGreeting(g,dt,allowed){
 const {npc,limb,restArm,restElbow,side,sign,reach}=g
 const actor=npc.resident,p=actor.position
 const {arm,elbow}=limb
 const x=playerEye.x-p.x,z=playerEye.z-p.z,d=Math.hypot(x,z)
 releaseLean(g)
 g.age+=dt
 if(!g.withdraw&&(!allowed||d>1.92||(!g.tap&&g.age>4)||g.tap&&(d>.79||Math.hypot(playerEye.x-g.anchor.x,playerEye.z-g.anchor.z)>.018)))g.withdraw=1
 if(g.withdraw){
  const k=1-Math.exp(-18*dt)
  arm.quaternion.slerp(restArm,k);elbow.quaternion.slerp(restElbow,k)
  g.withdraw+=dt
  if(g.withdraw>=1.27)endGreeting(g)
  return
 }
 const delta=Math.atan2(x,z)-actor.rotation.y
 const turn=Math.atan2(Math.sin(delta),Math.cos(delta))
 actor.rotation.y+=T.MathUtils.clamp(turn,-dt*5,dt*5)
 if(!g.tap){
  const step=Math.min(Math.max(0,d-.66),dt*.94*Math.max(0,Math.cos(turn)))
  // Move alongside the player so the hand and cheek are both reachable.
  const lateral=sign*(-x*Math.cos(player.resident.rotation.y)+z*Math.sin(player.resident.rotation.y))
  const shift=lateral<.54&&d<1.28&&Math.abs(turn)<.42
  const stride=shift?Math.min(step,.36*dt):step
  const slide=shift?Math.min(.72*dt,.55-lateral)*side:0
  const nx=p.x+(x*stride+z*slide)/(d||1),nz=p.z+(z*stride-x*slide)/(d||1)
  if((step>0||slide)&&(Math.abs(nx)>3.88||nz>7||nz< -71||pedestrians.some(other=>{
   const q=other.resident.position
   return other!==npc&&Math.hypot(q.x-nx,q.z-nz)<.76
  }))){endGreeting(g);return}
  p.set(nx,p.y,nz)
  const moved=Math.hypot(stride,slide)
  npc.walkPose(moved,moved/Math.max(dt,.001))
  if(shift||d>.674||Math.abs(turn)>.12)return
  g.anchor=playerEye.clone()
  npc.walkPose(0,0)
  restArm.copy(arm.quaternion);restElbow.copy(elbow.quaternion)
 }
 g.tap+=dt
 if(g.tap>=holdStart+10.1&&g.kiss<2.25&&(g.kiss||!sipTime))g.kiss+=dt
 const kiss=T.MathUtils.smoothstep(g.kiss,0,.85)*(1-T.MathUtils.smoothstep(g.kiss,1.35,2.2))
 const target=touchTarget(g)
 actor.worldToLocal(target)
 const direction=target.sub(arm.position)
 const a=elbow.position.length(),b=reach.length()
 const vertical=Math.sqrt(Math.max(0,(a+b-.006)**2-direction.x**2-direction.z**2))
 const drop=T.MathUtils.clamp(-direction.y-vertical,0,.195)
 if(kiss>0)cheekPose(g,kiss)
 else if(drop>0){
  leanPose(npc,leanAxis,0,drop)
  g.leaning=true
  direction.y+=drop
 }
 const span=direction.length()
 direction.normalize()
 const length=Math.min(a+b-.002,Math.max(.16,span))
 const along=(length*length+a*a-b*b)/(2*length)
 const upper=new T.Vector3(side*.68,-1,0)
 upper.addScaledVector(direction,-upper.dot(direction)).normalize()
 upper.multiplyScalar(Math.sqrt(Math.max(0,a*a-along*along))).addScaledVector(direction,along)
 const shoulderQ=new T.Quaternion().setFromUnitVectors(elbow.position.clone().normalize(),upper.clone().normalize())
 const forearm=direction.multiplyScalar(length).sub(upper).normalize().applyQuaternion(shoulderQ.clone().invert())
 const elbowQ=new T.Quaternion().setFromUnitVectors(reach.clone().normalize(),forearm)
 const weight=T.MathUtils.smoothstep(g.tap,.07,holdStart)*(1-.98*kiss)
 arm.quaternion.copy(restArm).slerp(shoulderQ,weight)
 elbow.quaternion.copy(restElbow).slerp(elbowQ,weight)

}
function chooseGreeting(dt){
 const allowed=playerEye.z<7.5&&playing&&!!player&&!match&&!seated&&!jumpHeight&&!jumpSpeed&&Math.abs(playerEye.x)<4.12
 let nearest=null,best=greetingRange
 for(const npc of pedestrians){
  const p=npc.resident.position
  const distance=Math.hypot(playerEye.x-p.x,playerEye.z-p.z)
  if(distance>greetingRange){npc.passed=false;npc.retry=0}
  if(npc.retry>0){npc.retry-=dt;continue}
  if(!allowed||greeting||npc.passed||!npc.resident.visible||distance>best)continue
  nearest=npc;best=distance
 }
 if(nearest)beginGreeting(nearest)
 return allowed
}
function updateCrowd(dt,time){
 const allowed=chooseGreeting(dt)
 for(const npc of pedestrians){
  if(greeting?.npc===npc)stepGreeting(greeting,dt,allowed)
  else npc.roam(dt)
  npc.idleNPC(time)
  if(!npc.animatedParts.length)continue
  npc.head.rotation.y=.12*npc.animatedParts[1].morphTargetInfluences[1]
  npc.head.position.y=.005*npc.animatedParts[1].morphTargetInfluences[0]
 }
}
function palmPool(x,z){return x>18&&x<25&&z>2&&z<4.4}
function clearAt(x,z){
 if(skyPool(x,z)!==skyPool(playerEye.x,playerEye.z)&&(x< -33.12||z< -11.31||z> -8.68))return false
 if(palmPool(x,z)!==palmPool(playerEye.x,playerEye.z)&&(x>18.12||z<2.31||z>4.09))return false
 for(const {resident} of pedestrians)if(Math.hypot(x-resident.position.x,z-resident.position.z)<.49)return false
 return clearScenery(x,z)
}
function clearScenery(x,z){
 if(luxUp())return luxWalk(z-luxZ,-x-5)
 if(venueAt(x,z)===venues[8]&&x< -13.55)return luxWalk(z-luxZ,-x-5)
 if(inSpa(x,z))return spaWalk(spaOriginZ-z,x-spaOriginX)
 if(z>7.5)return false
 if(z< -71.5)return false
 const room=venueAt(x,z)
 if(!room)return true
 const depth=Math.abs(x)-5
 const local=room.side*(z-room.z)
 if(depth<-.46)return true
 if(room.underground&&depth>8.55)return room.casino?casinoRoute(local,depth):room.velvet?velvetRoute(local,depth):clubRoute(local,depth)
 if(room.beach&&depth>8.55){
  if(depth<9.45)return local>1.68&&local<3.28
  if(depth>34.1||local< -3.52||local>(depth<12.72?3.52:11.5))return false
  return !room.obstacles.some(([l,r,f,b])=>local>l&&local<r&&depth>f&&depth<b)
 }
 if(room.skyBar&&depth>8.55){
  if(depth<26)return local>1.72&&local<3.24
  if(depth>41.56||Math.abs(local)>3.54)return false
  if(depth<26.23&&local<1.72)return false
  return !room.obstacles.some(([l,r,f,b])=>local>l&&local<r&&depth>f&&depth<b)
 }
 if(room.yard&&depth>8.55){
  if(depth<9.45)return local>1.68&&local<3.28
  if(depth>25.46||Math.abs(local)>3.49)return false
  return !room.obstacles.some(([l,r,f,b])=>local>l&&local<r&&depth>f&&depth<b)
 }
 if(room.roundStage&&Math.hypot(local,depth-room.roundStage.d)<room.roundStage.r+.26)return false
 if(room.lounge&&depth<.56&&Math.abs(local)>1.53)return false
 if(depth>(room.lounge?12:8.58)||Math.abs(local)>3.52)return false
 return !room.obstacles.some(([l,r,f,b])=>local>l&&local<r&&depth>f&&depth<b)
}
let elapsed=0
function movePlayer(dt){
 elapsed+=dt
 const p=playerEye
 const travel=seated||session||!spaMenu.hidden?0:dt*((sprintTouch!==-1||keys.has('ShiftLeft')||keys.has('ShiftRight'))?5:2.4)
 // Short steps let the player slide around corners without crossing thin rails.
 const steps=Math.ceil(travel/.09)||1
 for(let step=0;step<steps;step++){
  const x=p.x+v.x*travel/steps,z=p.z+v.z*travel/steps
  if(clearAt(x,p.z))p.x=x
  if(clearAt(p.x,z))p.z=z
 }
 for(const venue of venues){
  const visible=Math.abs(p.z-venue.z)<85 && (Math.abs(p.x)<6.5||venue.side===Math.sign(p.x)||Math.abs(p.z-venue.z)<26)
  venue.stock.visible=Math.abs(p.z-venue.z)<18
  venue.front.visible=venue.instances.visible=visible
 }
 const room=venueAt(p.x,p.z),depth=Math.abs(p.x)-5
 const vip=room?.lounge&&depth>1.4&&depth<8.6?.17*T.MathUtils.smoothstep(room.z-p.z,1.25,1.55):0
 const yardRise=room?.yard?(palmPool(p.x,p.z)?-1.17*T.MathUtils.clamp((depth-13)/1.8,0,1):.21*T.MathUtils.smoothstep(depth,21.75,22.25)):0
 const sandRise=room?.beach&&depth>12.4?(depth>21.86&&depth<29.32&&room.z-p.z>4.5&&room.z-p.z<11.24?.09:depth<30.8&&Math.abs(room.z-p.z-2.63)<.83?0:-.032):0
 const rise=sandRise+yardRise+vip+.19*T.MathUtils.smoothstep(depth,-.7,-.24)+(room?.club ? .25*T.MathUtils.smoothstep(depth,-.09,.95):0)
 const below=room?.underground&&depth>8.55
 if(!seated){
  if(atLux())p.y=1.61+luxHeight(p.z-luxZ,depth)
  else if(room?.skyBar&&depth>8.55)p.y=1.61+skyFloor(p.x,p.z)
  else if(inSpa(p.x,p.z))p.y=1.61+spaFloor(p.x-spaOriginX)
  else if(below)p.y=1.61+(room.casino&&depth>=17?basementY:clubHeight(depth))
  else p.y=T.MathUtils.damp(p.y,1.61+rise,13,dt)
 }
 for(const xs of [venues[0],venues[2]]){
 xs.lower.visible=(room===xs||Math.abs(p.z-xs.z)<5.5&&p.x>=-5&&p.x<4)
 xs.mirror.visible=room===xs&&depth>0
 if(xs.lower.visible){
  if(xs.ball)xs.ball.rotation.y=elapsed*.63
  xs.beams.forEach((pivot,i)=>{
   pivot.rotation.z=(i%2?-1:1)*(.54+.24*Math.sin(elapsed*1.5+i*.76))
   pivot.rotation.x=.35*Math.sin(elapsed*1.1+i)
  })
  animateB1(xs,elapsed,p)
 }
 }
 const roof=venues[4]
 const tide=venues[6]
 tide.lower.visible=room===tide&&depth>3
 tide.skyline.visible=tide.surf.visible=tide.lower.visible
 if(tide.lower.visible)tideTick(tide,elapsed)
 animateB1(tide,elapsed,p)
 const stageGap=Math.hypot(depth-28,tide.z-p.z-7.87)
 mixDJ(room===tide?.67*(1-T.MathUtils.smoothstep(stageGap,2,22)):room===roof?T.MathUtils.smoothstep(depth,10,26)*(.22+.43*T.MathUtils.smoothstep(depth,26,42)):0)
 roof.horizon.visible=roof.bay.visible=room===roof&&depth>10
 roof.lower.visible=room===roof&&depth>19
 roof.seaMirror.visible=room===roof&&depth>22
 if(roof.lower.visible){
  roof.tide.value=elapsed*1.75
  roof.wave.offset.set(.032*Math.sin(elapsed),elapsed*.024)
  roof.spots.forEach((o,i)=>{o.rotation.x=-.96+.24*Math.sin(elapsed+i);o.rotation.z=.48*Math.sin(elapsed*1.4+i)})
  animateB1(roof,elapsed,p)
 }
 const yard=venues[1]
 yard.lower.visible=room===yard&&depth>3
 yard.waterMirror.visible=room===yard&&depth>8.2
 if(yard.lower.visible){tickPalm(yard,elapsed);animateB1(yard,elapsed,p)}
 const basement=venues[3]
 basement.lower.visible=room===basement&&depth>0
 if(basement.lower.visible)basement.beams.forEach((beam,i)=>{
  beam.rotation.x=.11+.16*Math.sin(elapsed*.87+i*.73)
  beam.rotation.z=(i<8?-.184*(i-3.5):-.48*(i-9.5))+.14*Math.sin(elapsed*1.23+i*.47)
 })
 animateB1(basement,elapsed,p)
 venues[5].lower.visible=room===venues[5]&&depth>0
 performVelvet(venues[5],elapsed)
 venues[7].lower.visible=room===venues[7]&&depth>0
 animateB1(venues[7],elapsed,p)
 const pit=game<0&&nearbyPit()
 pitButton.hidden=!pit
 if(pit)pitButton.textContent='Play '+pit.name+(compact?'':' [P]')
 const inside=room&&depth>0
 const title=room===venues[8]&&inside?"LUX  /  ROYAL SPA ↑ BACK RIGHT":room===tide&&inside?(depth<9?'TIDE  /  BEACH ↗ BACK RIGHT':'TIDE  /  BEACH CLUB'):room===roof&&inside?(depth<9?'MOON  /  ROOFTOP ↗ BACK RIGHT':depth<25.7?'MOON  /  SKY BAR STAIRS':skyPool(p.x,p.z)?'MOON  /  POOL • EXIT VIA STEPS':'MOON  /  ROOFTOP SKY BAR'):room===yard&&inside?(depth<9?'PALM  /  POOL PARTY ↗ BACK RIGHT':palmPool(p.x,p.z)?'PALM  /  POOL • EXIT VIA STEPS':'PALM  /  BACKYARD POOL CLUB'):room===venues[19]&&inside?'GLOW  /  BAAN MALI ↑ BACK RIGHT':room?.casino&&inside?(below?(depth<16.6?'NOVA  /  CASINO STAIRS':'NOVA  /  CASINO   •   ROUND BAR'):'NOVA  /  CASINO → BACK RIGHT'):room?.velvet&&inside?(below?(depth<16.6?'VELVET  /  B1 STAIRS':'VELVET  /  LIVE STAGE'):'VELVET  /  B1 → BACK RIGHT'):below?(depth<16.6?'WOOD BALL  /  B1 STAIRS':'WOOD BALL  /  UNDERGROUND PARTY'):room?.underground&&inside?'WOOD BALL  /  B1 → BACK RIGHT':inside?room.name+'  /  '+(room.club?'DJ CLUB':room.pool?'SNOOKER LOUNGE':'SPORTS BAR'):''
 if(venueLabel.textContent!==title)venueLabel.textContent=title
 illuminate(p,room,depth)
 updateVotives(p,elapsed)
 activeLight.intensity=inside?Math.min(1,depth/3)*9:0
 if(inside){
  activeLight.position.set(room.side*9.3,2.8,room.z+(room.club?Math.cos(elapsed*.93)*.86:0))
  activeLight.color.set(room.club?room.color:0xffcd9b)
 }
 if(room===tide&&depth>8){
  activeLight.position.set(-21.61,1.27,tide.z+.52)
  activeLight.color.set(0xff7922);activeLight.intensity=9+1.44*Math.sin(elapsed*11)+.87*Math.cos(elapsed*19)
  downlight.position.set(-32.31,5.31,tide.z-7.8)
  downlight.target.position.set(-29.7,.5,tide.z-7.82+1.66*Math.sin(elapsed))
  downlight.color.set(0xffdfa2);downlight.intensity=34
  signs.forEach((l,i)=>{
   l.position.set(-5-[16.54,22.5,25.96,26.45][i],3,tide.z-[6.1,-1.66,5.14,9.93][i])
   l.color.set([0xffb064,0xffcf80,0x12fff1,0xff4636][i]);l.intensity=[14,10,15,14][i]
  })
 }
 if(room===roof&&depth>8){
  const y=roofY
  activeLight.position.set(-35.46,y+2.18,roof.z-2.37);activeLight.color.set(0xffc890)
  downlight.position.set(-44.9,y+4.6,roof.z)
  downlight.target.position.set(-46.14,y+.57,roof.z+1.41*Math.sin(elapsed))
  downlight.color.set(0xffecd6);downlight.intensity=32
  signs.forEach((l,i)=>{
   l.position.set(-5-[30.58,35.5,39.16,41.58][i],y+[.82,2.32,2.47,2.91][i],roof.z+[2,-2.03,2.15,-1.87][i])
   l.color.set([0x20bfff,0xffbd7b,0x4b7aff,0xb055ff][i]);l.intensity=[6,8,14,11][i]
  })
  if(depth<26){
   activeLight.position.set(p.x,p.y+1,p.z);activeLight.intensity=5
  }
 }
 if(room===yard&&depth>8){
  activeLight.position.set(21,2.8,6.34);activeLight.color.set(0xffc170)
  downlight.position.set(28.7,4.91,4)
  downlight.target.position.set(29.6,.7,4+Math.sin(elapsed)*1.86)
  downlight.color.set(0xffddbd);downlight.intensity=33
  signs.forEach((l,i)=>{
   l.position.set(18.5+3.82*i,i<2?1.4:3.24,4+[-1.38,-.51,-2.67,1.46][i])
   l.color.set([0x4affef,0x13dfff,0xffb153,0x934bff][i]);l.intensity=i<2?5:14
  })
 }
 if(room?.volt&&inside){
  activeLight.position.set(-9.6,2.74,room.z+2)
  activeLight.color.set(0xffcb8e)
  downlight.position.set(-12.65,4.72,room.z)
  downlight.target.position.set(-15.36,1.53,room.z+.53*Math.sin(elapsed))
  downlight.color.set(0xffece5);downlight.intensity=31
  signs.forEach((light,i)=>{
   light.position.set(i<2?-14.77:i===2?-10:-17.1,i<2?2.9:3.2,room.z+[2.43,-2.43,-2.3,0][i])
   light.color.set(i===2?0xffac79:i===3?0xffdfc7:0xff1229)
   light.intensity=i<2?13+3*Math.sin(elapsed*5+i):8
  })
 }
 if(room===venues[2]&&inside){const xs=room
  activeLight.position.set(-10,2.73,xs.z+1.68)
  activeLight.color.set(0xffcb87)
  downlight.position.set(-15,4.75,xs.z)
  downlight.target.position.set(-17.5,1.45,xs.z+1.1*Math.sin(elapsed))
  downlight.color.set(0xffede0);downlight.intensity=35
  signs.forEach((light,i)=>{
   light.position.set(-14.45-2.9*(i>>1),3.63,xs.z+(i%2?-2.1:2.1))
   light.color.set(i%2?0x994aff:0x27deff)
   light.intensity=10+3*Math.sin(elapsed*6+i)
  })
 }
 if(below){
  const stage=depth>16.55
  activeLight.position.set(p.x,p.y+1.01,p.z)
  activeLight.color.set(stage?0xff3676:0xffd1ad)
  activeLight.intensity=stage?20:8
  downlight.intensity=stage?65+9*Math.sin(elapsed*13.4):0
  if(stage&&room.casino){
   activeLight.color.set(0xffe0b2);activeLight.intensity=5
   signs.forEach((light,j)=>{
    const a=j*Math.PI/2+elapsed*.19
    light.position.set(45+2.6*Math.cos(a),basementY+3.96,room.z+novaX+2.6*Math.sin(a))
    light.color.set([0xff88aa,0xaca3ff,0xffcb92,0xffdea9][j]);light.intensity=17
   })
   downlight.position.set(42.2,1.11,room.z+novaX)
   downlight.target.position.set(45,basementY+1.35,room.z+novaX+.6*Math.cos(elapsed))
   downlight.color.set(0xffebcf);downlight.intensity=27
   downlight.shadow.needsUpdate=!compact
  }else if(stage&&room.velvet){
   activeLight.color.set(0xffdeb5);activeLight.intensity=6
   signs.forEach((light,j)=>{
    light.position.set(j<2?24.5+j*3:30.37,basementY+2.75,room.z+[-1.8,1.4,-1.22,1.22][j])
    light.color.set([0xffab49,0xffedce,0xff4267,0x818cff][j])
    light.intensity=j<2?13:9+2*Math.sin(elapsed*1.82+j)
   })
   downlight.position.set(29,.19,room.z)
   downlight.target.position.set(31,basementY+.65,room.z+.82*Math.sin(elapsed))
   downlight.color.set(0xffdfbf);downlight.intensity=28
   downlight.shadow.needsUpdate=!compact
  }else if(stage){
   if(boothCam)activeLight.position.set(27,basementY+2.93,room.z)
   signs.forEach((light,j)=>{
    light.position.set(j<2?25.3:28.8,basementY+2.63,room.z+(j%2?1.67:-1.67))
    light.color.set([0xff0041,0xff1749,0xff0632,0x654aff][j])
    light.intensity=18+4*Math.sin(elapsed*6.7+j)
   })
   downlight.position.set(29.9,.22,room.z)
   downlight.target.position.set(27.6+1.6*Math.sin(elapsed),basementY,room.z+2.2*Math.sin(elapsed*1.3))
   downlight.color.set(0xff145a)
   downlight.shadow.needsUpdate=!compact
  }
 }
 for(const {tile,venue} of pulses){
  const pulse=1.65+.27*Math.sin(elapsed*2.2+venue.z)
  tile.material.color.setRGB(pulse,pulse,pulse)
 }
}

const clock=new T.Clock(),v=new T.Vector3()
readyNPC.then(async()=>{
 progress(96,'Preparing lights and reflections')
 await new Promise(resolve=>requestAnimationFrame(()=>resolve()))
 if(!compact)await renderer.compileAsync?.(scene,camera)
 renderer.render(scene,camera)
 progress(100,'Ready')
 requestAnimationFrame(()=>{
  loading.remove()
  release()
  playing=true
  renderer.setAnimationLoop(frame)
  requestAnimationFrame(()=>streamCrowd().catch(console.error))
 })
}).catch(error=>{
 console.error(error)
 label.textContent='Could not load the street. Check your connection and retry.'
 document.querySelector('#retry').hidden=false
})
function frame(){
 const dt=Math.min(clock.getDelta(),.06)
 if(match){renderTable(dt);return}
 if(game>=0){elapsed+=dt;animateB1(venues[7],elapsed,playerEye);renderer.render(scene,camera);return}
 v.set(stick.x+Number(keys.has('KeyD'))-Number(keys.has('KeyA')),0,stick.y+Number(keys.has('KeyS'))-Number(keys.has('KeyW')))
 v.clampLength(0,1).applyAxisAngle(camera.up,camera.rotation.y)
 const oldX=playerEye.x,oldZ=playerEye.z
 movePlayer(dt)
 updatePlayer(dt,playerEye.x-oldX,playerEye.z-oldZ)
 drinkPose(dt)
 seatHint()
 updateCrowd(dt,elapsed)
 updateBooth(v.lengthSq()>.001)
 if(!session)spaHint()
 spaTick()
 night.position.copy(camera.position);starlight.uniforms.seconds.value=elapsed
 renderer.render(scene,camera)
}
