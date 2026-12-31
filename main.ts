import * as T from 'three'
import {gold,led,stone} from './details'
const scene=new T.Scene(), camera=new T.PerspectiveCamera(70,1,.045,155)
const renderer=new T.WebGLRenderer({antialias:true})
document.body.append(renderer.domElement)
function resize(){
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.6))
 renderer.setSize(innerWidth,innerHeight)
 camera.aspect=innerWidth/innerHeight
 camera.updateProjectionMatrix()
}
resize()
window.onresize=resize
scene.background=new T.Color(0x202044)
scene.fog=new T.FogExp2(0x61548b,.024)
scene.add(new T.HemisphereLight(0xffe7ff,0x8d7296,1.55))
const moon=new T.DirectionalLight(0xbad4ff,1.2)
moon.position.set(2,7,3)
scene.add(moon)
function paint(w,h,draw){
 const c=document.createElement('canvas')
 c.width=w;c.height=h
 draw(c.getContext('2d'))
 const t=new T.CanvasTexture(c)
 t.colorSpace=T.SRGBColorSpace
 return t
}
function photo(url,x=1,y=1){
 const t=new T.TextureLoader().load(url)
 t.colorSpace=T.SRGBColorSpace
 t.wrapS=t.wrapT=T.MirroredRepeatWrapping
 t.repeat.set(x,y);t.anisotropy=4
 return t
}
const cube=new T.BoxGeometry(), quad=new T.PlaneGeometry()
const batches=new Map(), temp=new T.Object3D()
let origin=new T.Object3D()
function box(x,y,z,w,h,d,color,lit=false){
 temp.position.set(x,y,z);temp.scale.set(w,h,d);temp.updateMatrix()
 if(!batches.has(lit))batches.set(lit,[])
 batches.get(lit).push([temp.matrix.clone().premultiply(origin.matrix),color])
}
function panel(x,y,z,w,h,map,angle=0){
 const m=new T.Mesh(quad,new T.MeshBasicMaterial({map,side:T.DoubleSide}))
 m.position.set(x,y,z);m.scale.set(w,h,1);m.rotation.x=angle
 origin.add(m)
 return m
}
scene.add(origin)
const floor=panel(0,0,-36,10,96,photo(stone,4,54),-Math.PI/2)
floor.material.color.set(0xb2a9bd)
const glow=paint(256,256,c=>{
 const g=c.createRadialGradient(128,128,0,128,128,128)
 g.addColorStop(0,'white');g.addColorStop(.44,'#777');g.addColorStop(1,'black')
 c.fillStyle=g;c.fillRect(0,0,256,256)
})
function spill(x,y,z,w,h,color,flat=false){
 const m=panel(x,y,z,w,h,glow,flat?-Math.PI/2:0)
 Object.assign(m.material,{transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:flat?.54:.32})
 m.material.color.set(color)
}
const colors=['#ff265e','#00edff','#ffac39','#aa53ff','#13ffba','#ff48ca']
const names=['XS','WOOD BALL','VOLT','PALM','MOON','VELVET','TIDE','NOVA','LUX','808','HALO','KISS','SALT','DUSK','MANGO','WAVE','ONYX','MINT','ECHO','GLOW']
function sign(label,color){
 return paint(768,256,c=>{
 c.fillStyle='#110d21';c.fillRect(0,0,768,256)
 c.shadowColor=c.strokeStyle=color;c.lineWidth=6;c.shadowBlur=20
 c.strokeRect(13,13,742,230)
 c.font='italic 900 142px sans-serif';c.textAlign='center'
 c.fillStyle='white'
 for(let i=0;i<3;i++)c.fillText(label,384,177,686)
 })
}
const canopy=photo(led,3,1), facade=photo(gold,2,1)
// Each shop faces local +Z. The walking lane runs along world -Z.
for(let i=0;i<20;i++){
 const side=i%2?1:-1, z=4-8*Math.floor(i/2)
 origin=new T.Object3D()
 origin.position.set(side*5,0,z)
 origin.rotation.y=-side*Math.PI/2
 origin.updateMatrix();scene.add(origin)
 const k=i<2?i+2:i===2?0:i===3?1:i
 const color=colors[k%6],height=8+(i*7%5)
 box(0,height/2+1,-5.6,8,height,3.2,0x352338)
 box(0,0,-2,8,.38,4.8,0x54495b)
 box(0,.09,.54,8,.18,.3,0x706478)
 box(0,.18,.406,8,.035,.04,color,true)
 box(0,3.3,-1.5,8,.26,6,0x252031)
 box(0,3.3,1.53,8,.08,.06,color,true)
 box(0,(height+3.43)/2,-2,7.98,height-3.43,4,[0x635373,0x655466,0x47455c][i%3])
 for(let x=-3;x<4;x+=2){
  box(x,7.32,.02,1.53,1.66,.09,0x211931)
  box(x,7.32,.08,1.34,1.49,.04,(i+x)%4?0x243046:0xffb864,true)
  box(x,7.32,.12,.055,1.5,.06,0x171321)
  box(x,6.45,.18,1.75,.1,.48,0x847584)
 }
 for(const x of [-3.84,3.84])box(x,1.7,.01,.24,3.3,.32,0x22192b)
 if(k%3===0)panel(0,4.91,.06,7.54,2.84,facade)
 if(k%3===1)panel(0,3.158,-.46,7.6,3.81,canopy,Math.PI/2)
 const logo=sign(names[k],color)
 panel(0,4.87,.15,k%3===0?3.3:7.36,k%3===0?1.42:2.52,logo)
 const blade=panel(3.53,4.37,1.36,2.65,1.12,logo)
 blade.rotation.y=-side*Math.PI/2
 box(3.53,5,1.34,.08,.08,2.84,0x100e18)
 spill(0,4.8,.26,11,6,color)
 spill(0,.014,1.26,10,7,color,true)
 spill(0,1.55,-3.5,9,5,color)
 // Bottle shelves, counter, metal rails and upholstered seats
 for(let row=0;row<3;row++){
  box(0,1.42+row*.48,-3.76,7.5,.048,.44,0xffbb77,true)
  for(let j=0;j<30;j++){
   const x=-3.5+j*.24,y=1.6+row*.48
   box(x,y,-3.74,.136,.3,.13,colors[(i+j*7+row)%6])
   box(x,y+.18,-3.74,.065,.13,.065,0xd1b477)
  }
 }
 box(0,.77,-2.12,6.5,1.16,.78,0x36172a)
 box(0,1.38,-2.12,6.72,.1,.98,0xb49783)
 box(0,1.27,-1.72,6.5,.042,.04,color,true)
 for(let j=-3;j<=3;j++){
  box(j,.59,-1,.075,.8,.075,0x98919d)
  box(j,.225,-1,.43,.07,.43,0x241e30)
  box(j,1,-1,.52,.14,.48,0xb72442)
  box(j,1.22,-.78,.5,.37,.07,0x681830)
  box(j,3.15,.86,.31,.03,.22,0xffdda8,true)
 }
}
for(const [lit,list] of batches){
 const mesh=new T.InstancedMesh(cube,lit?new T.MeshBasicMaterial():new T.MeshLambertMaterial(),list.length)
 list.forEach(([matrix,color],i)=>{mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,new T.Color(color))})
 scene.add(mesh)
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
const pad=document.querySelector('#pad') as HTMLElement
const knob=document.querySelector('i')!
const stick=new T.Vector2(),keys=new Set<string>()
let look=-1,move=-1,lastX=0,lastY=0
camera.rotation.order='YXZ'
function release(){
 keys.clear();move=look=-1;stick.set(0,0);knob.style.transform=''
}
function reset(){
 release();camera.position.set(0,1.65,5.6);camera.rotation.set(.115,.12,0,'YXZ')
}
reset()
document.querySelector('button')!.onclick=reset
window.onblur=release
window.onkeydown=e=>keys.add(e.code)
window.onkeyup=e=>keys.delete(e.code)
window.onpointerdown=e=>{
 if((e.target as Element).closest('button'))return
 if(pad.contains(e.target as Node))move=e.pointerId
 else {look=e.pointerId;lastX=e.clientX;lastY=e.clientY}
 ;(e.target as Element).setPointerCapture(e.pointerId)
}
window.onpointermove=e=>{
 if(e.pointerId===look){
  camera.rotation.y-=(e.clientX-lastX)*.005
  camera.rotation.x=T.MathUtils.clamp(camera.rotation.x-(e.clientY-lastY)*.005,-1.3,1.3)
  lastX=e.clientX;lastY=e.clientY
 }
 if(e.pointerId===move){
  const r=pad.getBoundingClientRect()
  stick.set(e.clientX-r.x-54,e.clientY-r.y-54).divideScalar(42).clampLength(0,1)
  knob.style.transform='translate('+stick.x*42+'px,'+stick.y*42+'px)'
 }
}
window.onpointercancel=window.onpointerup=e=>{
 if(e.pointerId===look)look=-1
 if(e.pointerId===move){move=-1;stick.set(0,0);knob.style.transform=''}
}
const clock=new T.Clock(),v=new T.Vector3()
renderer.setAnimationLoop(()=>{
 const dt=Math.min(clock.getDelta(),.06)
 v.set(stick.x+Number(keys.has('KeyD'))-Number(keys.has('KeyA')),0,stick.y+Number(keys.has('KeyS'))-Number(keys.has('KeyW')))
 v.clampLength(0,1).applyAxisAngle(camera.up,camera.rotation.y)
 camera.position.addScaledVector(v,dt*(keys.has('ShiftLeft')?5:2.4))
 camera.position.x=T.MathUtils.clamp(camera.position.x,-4,4)
 camera.position.z=T.MathUtils.clamp(camera.position.z,-71,7)
 renderer.render(scene,camera)
})
