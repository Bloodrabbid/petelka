// Follow the local tangent of a thread. Three twisting plies and their
// flyaway fibers share the same centre line and a fixed light source.
const woolCache=new Map()
const reduce=()=>matchMedia('(prefers-reduced-motion: reduce)').matches
function woolPath(d,c,w,from=''){
return `<g data-wool="${d}" data-color="${c}" data-width="${w}" data-from="${from}"><path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/></g>`
}
function curvePoints(path){
const len=path.getTotalLength(),count=Math.max(2,Math.ceil(len/1.28))
return Array.from({length:count+1},(_,i)=>path.getPointAtLength(i*len/count))
}
function blend(pts,old,t){
if(!old)return pts
return pts.map(({x,y},i)=>{
let q=old[Math.round(i*(old.length-1)/(pts.length-1))]
return {x:q.x+(x-q.x)*t,y:q.y+(y-q.y)*t}
})
}
function cable(ctx,points,color,width,detail=true){
let seed=2956
const rand=()=>((seed=seed*16807%2147483647)/2147483647)
let pixels=parseInt(color.slice(1),16),rgb=[pixels>>16,(pixels>>8)&255,pixels&255]
function shade(factor){return 'rgb('+rgb.map(v=>Math.round(v*Math.min(1,factor)+Math.max(factor-1,0)*(255-v)*.78)).join(',')+')'}
let length=0
let pts=points.map(({x,y},i)=>{
let a=points[Math.max(i-1,0)],b=points[Math.min(i+1,points.length-1)],dx=b.x-a.x,dy=b.y-a.y,h=Math.hypot(dx,dy)||1
if(i)length+=Math.hypot(points[i-1].x-x,points[i-1].y-y)
return {x,y,nx:-dy/h,ny:dx/h,t:length*2.7/width}
})
function draw(path,size,paint,alpha=1){
ctx.globalAlpha=alpha;ctx.strokeStyle=paint;ctx.lineWidth=size;ctx.beginPath()
for(let p of path)ctx.lineTo(p.x,p.y)
ctx.stroke()
}
ctx.lineCap='round';ctx.lineJoin='round'
ctx.save();ctx.translate(0,width*.2)
draw(pts,width*1.21,'#412309',.09);draw(pts,width*1.06,'#412309',.21);ctx.restore()
draw(pts,width*.79,shade(.48))
function point(p,d){return {x:p.x+p.nx*d,y:p.y+p.ny*d}}
// Lay the three plies in short overlapping segments. The exposed side
// of each ply receives a highlight towards the top left.
for(let phase=0;phase<3;phase++){
let section=[],light=0
function twist(){
if(section.length<2)return
const tone=light/section.length
draw(section,width*.54,shade(.62+tone))
draw(section,width*.46,shade(.86+tone))
draw(section,width*.37,shade(1.01+tone))
draw(section,width*.25,shade(1.14+tone))
draw(section,width*.12,shade(1.26+tone),.64)
}
for(let a of pts){
let angle=a.t+phase*2.0944,k=Math.sin(angle)
if(Math.cos(angle)<-.09){twist();section=[];light=0;continue}
section.push(point(a,k*width*.25))
light+=-(a.nx*.18+a.ny*.28)*k
}
twist()
}
for(let i=0;i<pts.length;i++){
let a=pts[i]
for(let f=0;f<(detail?6:3);f++){
let start=rand()*3.5-1.75,path=[],hair=rand()>.92,span=Math.floor(3+rand()*width*.7)
for(let k=0;k<=span&&i+k<pts.length;k++){
let b=pts[i+k],d=Math.sin(start+(b.t-a.t)*.55)*(.28+f*.037)
if(hair)d+=(d<0?-1:1)*.26*Math.sin(Math.PI*k/span)
path.push(point(b,width*(d+.027*rand())))
}
draw(path,.17+rand()*.25,rand()>.42?'#fffbed':shade(.68),hair?.34:.135)
}
}
ctx.globalAlpha=1
}
function hydrateWool(root){
let start=performance.now()+35
let ns='http://www.w3.org/2000/svg'
for(let g of root.querySelectorAll('[data-wool]')){
let {wool,color,width,from}=g.dataset,w=Number(width),key=[wool,color,width].join('|')
let moving=from&&!reduce(),cached=woolCache.get(key)
let canvas=document.createElement('canvas'),ctx=canvas.getContext('2d')
let group=document.createElementNS(ns,'foreignObject')
let setBox=(x,y,bw,bh)=>{
for(let [k,v] of Object.entries({x,y,width:bw,height:bh}))group.setAttribute(k,v)
canvas.width=bw*3;canvas.height=bh*3
canvas.style.cssText='display:block;width:100%;height:100%;pointer-events:none'
ctx.setTransform(3,0,0,3,-x*3,-y*3)
}
if(!moving&&cached){
setBox(...cached.box);ctx.resetTransform();ctx.drawImage(cached.canvas,0,0)
}else{
let path=g.firstElementChild,points=curvePoints(path),old=null
if(moving){path.setAttribute('d',from);old=curvePoints(path)}
let all=points.concat(old||[]),xs=all.map(p=>p.x),ys=all.map(p=>p.y)
let x=Math.floor(Math.min(...xs)-w),y=Math.floor(Math.min(...ys)-w)
let box=[x,y,Math.ceil(Math.max(...xs)+w-x),Math.ceil(Math.max(...ys)+w-y)]
setBox(...box)
if(moving){
let duration=920/speed
function frame(now){
if(!group.isConnected)return
let f=Math.min(1,Math.max(0,(now-start)/duration))
ctx.clearRect(...box)
cable(ctx,blend(points,old,f*f*(3-2*f)),color,w,f===1)
if(f<1)requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
}else{
cable(ctx,points,color,w)
if(woolCache.size>100)woolCache.delete(woolCache.keys().next().value)
woolCache.set(key,{box,canvas})
}
}
group.append(canvas)
g.replaceWith(group)
}
}
