'use strict'
const canvas = document.querySelector('#game')
let g = canvas.getContext('2d', {alpha:false})
const TAU = 2*Math.PI, PI = Math.PI, {sin,cos,abs,min,max,sqrt,floor,round} = Math
const INK = '#080f19', IVORY = '#fff0ca', GOLD = '#f5c46d', MINT = '#80f5cd'
const SERIF = '"Times New Roman",serif', SANS = 'Arial,sans-serif'
const RING = ['#ec5544','#36d3c4','#f5b833']
const {random} = Shift
function scope(fn) {g.save(); fn(); g.restore()}
function at(x,y,fn,a=0,s=1,h=s) {
  g.save();g.translate(x,y);if(a)g.rotate(a);if(s!==1||h!==1)g.scale(s,h);fn();g.restore()
}
function tint(a,fn) {scope(()=>{g.globalAlpha *= max(0,min(1,a));fn()})}
function stops(p,colors) {
  colors.forEach((c,i)=>p.addColorStop(i/(colors.length-1),c))
  return p
}
const grad = (x,y,u,v,...colors) => stops(g.createLinearGradient(x,y,u,v),colors)
const vert = (y,h,...colors) => grad(0,y,0,y+h,...colors)
const hor = (x,w,...colors) => grad(x,0,x+w,0,...colors)
const radial = (x,y,r,...colors) => stops(g.createRadialGradient(x,y,0,x,y,r),colors)
const brass = (y,h) => vert(y,h,'#fff0a8','#ce8537','#985325','#f6bf5d','#713b22')
const pole = (x,w) => hor(x,w,'#45211d','#bd742e','#ffdf82','#b26a2d','#481e1c','#ad692a')
const iron = (x,w) => hor(x,w,'#081221','#2c4c59','#54818a','#183442','#071423','#263e4b')
function paint(p,f,s,l) {
  if(f){g.fillStyle=f; g.fill(p)}
  if(s){g.strokeStyle=s;g.lineWidth=l;g.stroke(p)}
}
function rect(x,y,w,h,f,s,l=1,r=0) {
  if(!s&&!r){g.fillStyle=f;g.fillRect(x,y,w,h);return}
  const p=new Path2D()
  if(r)p.roundRect(x,y,w,h,r)
  else p.rect(x,y,w,h)
  paint(p,f,s,l)
  return p
}
function el(x,y,w,h,f,s,l=1) {
  const p = new Path2D(); p.ellipse(x,y,w,h,0,0,TAU);paint(p,f,s,l);return p
}
function dot(x,y,r,f,s,l=1){return el(x,y,r,r,f,s,l)}
function path(d,f,s,l=1) {
  const p=typeof d==='string'?new Path2D(d):d
  paint(p,f,s,l);return p
}
function poly(points,f,s,l=1,close=true) {
  const p = new Path2D()
  p.moveTo(points[0],points[1])
  for(let i=2;i<points.length;i+=2)p.lineTo(points[i],points[i+1])
  if(close)p.closePath()
  paint(p,f,s,l);return p
}
function line(x,y,u,v,c,w=1) {
  g.beginPath(); g.moveTo(x,y); g.lineTo(u,v); g.strokeStyle=c;g.lineWidth=w;g.stroke()
}
function clip(p,fn){scope(()=>{g.clip(p);fn()})}
function glow(x,y,r,c,h=r) {
  at(x,y,()=>rect(-r,-r,2*r,2*r,radial(0,0,r,c,c.slice(0,7)+'00')),0,1,h/r)
}
function words(str,x,y,size,f=IVORY,font=SERIF,weight='bold',align='center',tracking=0,width=1800) {
  g.fillStyle=f
  g.textAlign=align
  g.textBaseline='middle'
  g.font=weight+' '+size+'px '+font
  g.letterSpacing=tracking+'px'
  g.fillText(str,x+(align==='center'?tracking*.5:0),y,width)
  g.letterSpacing='0px'
}
function cap(t,x,y,size,f=IVORY,k=1.6,align='center',width) {
  words(t,x,y,size,f,SANS,'bold',align,k,width)
}
function screw(x,y,r=3) {
  dot(x,y+0.6,r+0.7,'#060e19')
  dot(x,y,r,vert(y-r,2*r,'#ffe395','#ae6a33','#492721'))
  if(r>=3)line(x-r*.54,y+r*.44,x+r*.54,y-r*.44,'#311d1b',1)
}
function sparkle(x,y,r,c='#fff5b6') {
  glow(x,y,r*2.8,'#ffbc4155')
  at(x,y,()=>path('M0 -10 Q1 -1 7 0 Q1 1 0 10 Q-1 1 -7 0 Q-1 -1 0 -10',c),0,r/10)
}
function diamond(x,y,r,f,s,l=1){return poly([x,y-r,x+r,y,x,y+r,x-r,y],f,s,l)}
function edge(x,y,w,h,s,l=1,k=9,f=null) {
  return poly([x+k,y,x+w-k,y,x+w,y+k,x+w,y+h-k,x+w-k,y+h,x+k,y+h,x,y+h-k,x,y+k],f,s,l)
}
function shade(x,y,w,h,a=.7) {
  glow(x,y,w,'#020811'+round(a*255).toString(16).padStart(2,'0'),h)
}
const sheets = new Map()
function layer(key,fn) {
  if(sheets.has(key)){
    const sheet=sheets.get(key)
    sheets.delete(key)
    sheets.set(key,sheet)
  }else{
    const old=g,b=document.createElement('canvas')
    b.width=1280;b.height=720;g=b.getContext('2d')
    g.lineCap=g.lineJoin='round';fn();g=old;sheets.set(key,b)
    if(sheets.size>10)sheets.delete(sheets.keys().next().value)
  }
  g.drawImage(sheets.get(key),0,0)
}
function grain() {
  layer('paper',()=>{
    const r=random(703),pix=g.createImageData(1280,720)
    for(let i=0;i<pix.data.length;i+=4){
      const v = r()
      pix.data[i]=pix.data[i+1]=pix.data[i+2]=v<.54?0:245
      pix.data[i+3]=r()*(v<.54?16:9)
    }
    g.putImageData(pix,0,0)
  })
}
function wear(x,y,w,h,n,seed=0) {
  const r=random(seed)
  for(let i=0;i<n;i++){
    const a=x+w*r(),b=y+h*r(),k=r()
    line(a,b,a+k*k*5,b-r()*1.8,r()<.6?'#130f1e50':'#fee8ad45',.3+r()*.95)
  }
}
