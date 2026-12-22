'use strict'
const Fresnel = (() => {
  function flutedBand(y,w,h,metal=false) {
    const p=new Path2D()
    p.moveTo(-w,y);p.quadraticCurveTo(0,y+15,w,y)
    p.lineTo(w,y+h);p.quadraticCurveTo(0,y+h+21,-w,y+h);p.closePath()
    paint(p,metal?iron(-w,w*2):pole(-w,w*2),INK,3)
    const l=new Path2D()
    l.moveTo(-w+2,y+1.4);l.quadraticCurveTo(0,y+17,w-2,y+1.4)
    paint(l,null,metal?'#9dc1ba':'#ffdc83',1.6)
    if(h>12){
      for(let j=-5;j<=5;j++){
        const u=sin(j*.254),x=u*w
        screw(x,y+9-8*u*u+h*.48,3)
      }
    }
  }
  function housing(){
    shade(0,519,239,49,.96)
    for(let d of [-1,1])at(0,0,()=>{
      path('M91 370 H111 V437 Q112 464 149 478 L154 508 H78Z',iron(76,78),INK,4)
      path('M99 399 L105 453 Q116 480 145 488',null,'#c87e35',4)
      rect(99,470,31,39,pole(99,31),INK,2,7)
      for(let i of [384,435,472,490])screw(107,i,4.3)
      path('M88 448 C185 412 121 390 159 378 Q177 372 176 351',null,INK,15)
      path('M88 448 C185 412 121 390 159 378 Q177 372 176 351',null,'#854327',10)
      path('M88 445 C185 409 121 387 159 375 Q177 369 175 351',null,'#f4b956',2)
      rect(161,344,27,12,brass(343,13),INK,2,3)
    },0,d,1)
    el(0,501,159,30,iron(-150,300),INK,4)
    for(let j=0;j<3;j++){
      let w=156-j*11,y=501-j*9
      el(0,y,w,23,iron(-w,w*2),j%2?'#975636':'#090e18',3)
      el(0,y-4,w-2,22,'#112230','#d89346',1.7)
    }
    rect(-104,359,208,124,hor(-104,208,'#0f1827','#305663','#091527','#253c51','#101d2a'),INK,4)
    for(let i=-6;i<=6;i++){
      let x=99*sin(i*.228)
      rect(x-4,366,8,117,pole(x-4,8),INK,1,3)
    }
    flutedBand(476,109,16,true)
    flutedBand(373,116,14,true)
    el(0,343,127,22,'#0e1e28',INK,4)
    flutedBand(339,129,13)
    flutedBand(366,128,9)
    for(let i of [-1,1]){
      dot(i*88,434,19,'#0d1423',INK,2.5)
      dot(i*88,434,14,brass(419,29),INK,2.5)
      screw(i*88,434,8)
    }
  }
  function prismGlass() {
    const lens=path('M-84 139 Q-153 238 -83 340 Q0 364 83 340 Q153 238 84 139Z',
      hor(-126,252,'#152a47','#1ea8a7','#fab240','#fff583','#ffb72e','#228a94','#123042'),INK,5)
    clip(lens,()=>{
      for(let j=-7;j<=7;j++) {
        const y=237+j*14.6
        const p=new Path2D()
        p.moveTo(-140,y);p.quadraticCurveTo(0,y+12,140,y)
        p.lineTo(140,y+14);p.quadraticCurveTo(0,y+31,-140,y+14);p.closePath()
        const f=vert(y+1,20,'#125274f5','#77f9e398','#f3ffad58','#9f671e6e','#143545c9')
        paint(p,f,'#0b314f',1.7)
        at(0,y,()=>path('M-114 3 Q0 13 114 3',null,'#e8fdbe',1.8))
        at(0,y,()=>path('M-114 10 Q0 21 114 10',null,'#3b2c24a9',1))
      }
      glow(0,236,121,'#ff891b',153)
      glow(0,237,99,'#fff32b',142)
      for(let side of [-1,1])at(0,0,()=>{
        path('M67 122 Q117 210 84 314 Q98 216 54 128Z','#fffec983')
        path('M96 142 Q131 205 111 293 Q121 212 87 141Z','#d1fff2e5')
      },0,side,1)
      dot(0,236,86,radial(0,236,86,'#fffef2','#ffffb6','#fff569','#f28720','#eb550e88'),'#c053160f')
      for(let j=0;j<8;j++) {
        let r=84-j*7.8
        dot(0,236,r,null,'#7b300d83',3.1)
        dot(0,235,r-1.7,null,'#fffa74',2.6)
        dot(0,233,r-3.1,null,'#fffcdcbd',1.6)
      }
      for(let i=0;i<72;i++)at(0,236,()=>line(0,-76,0,-86,'#ffe98f',i%3?1:2.6),i*TAU/72)
      dot(0,236,34,'#fff292')
      dot(0,236,25,'#fffed6')
      for(let side of [-1,1])at(0,0,()=>{
        path('M-55 208 Q-24 158 31 183 Q-22 168 -55 208','#fffddd')
        path('M-109 176 L-91 160 L-106 221 L-120 241Z','#ffffff79')
      },0,side,1)
    })
    // Petal-like bronze uprights cradle the glass.
    for(let k of [-1,1])at(0,0,()=>{
      for(let [n,c] of [[17,INK],[12,'#995222'],[6,'#381f21']]){
        path('M89 131 Q150 241 89 337',null,c,n)
      }
      path('M84 139 Q143 242 81 337',null,'#ffc968',2.6)
      path('M92 142 Q140 241 98 330',null,'#d68e3e',1.7)
      rect(111,207,18,57,pole(111,18),INK,2,5)
      for(let j of [213,256])screw(120,j,3)
      path('M71 152 Q101 231 72 319',null,'#de6f0f99',3.7)
    },0,k,1)
    // Vented cap and a ribbed gallery supporting the revolving optic.
    path('M-115 134 Q-79 79 0 79 Q79 79 115 134Z',iron(-98,204),INK,4)
    for(let j=-4;j<=4;j++){
      let x=24*j
      poly([x*.34,85,x*.91,120,x*1.05,133],null,'#060e1b',6,false)
      line(x*.34+1,87,x*.94+1,119,'#b68649',2.5)
    }
    flutedBand(82,56,9)
    flutedBand(111,109,16,true)
    flutedBand(127,116,8)
    flutedBand(135,111,12,true)
    flutedBand(147,107,5)
    flutedBand(314,110,8)
    flutedBand(323,120,17,true)
    for(let k of [-1,1]){
      for(let y of [140,313])rect(95*k-11,y,22,24,pole(95*k-11,22),INK,2,3)
    }
  }
  function colourDial(s){
    at(0,442,()=>{
      dot(0,3,76,'#060d17',INK,4)
      dot(0,0,75,brass(-73,148),INK,3)
      dot(0,0,69,'#0b1621',IVORY,1.3)
      for(let i=0;i<44;i++)at(0,0,()=>line(0,-71,0,-66,'#381d16',1.5),TAU*i/44)
      for(let i=0;i<3;i++){
        const r=58-i*16
        dot(0,0,r,null,RING[i],13)
        dot(0,0,r-1,null,'#2a051f59',8)
        dot(0,0,r+5,null,'#ffeb974a',1.6)
        for(let j=0;j<6;j++){
          const a=j*PI/3-PI/2
          dot(cos(a)*r,sin(a)*r,7.4,'#111c2a',RING[i],1.3)
          emblem(Shift.mod(s.rings[i]+j),cos(a)*r,sin(a)*r,5.3,IVORY)
        }
      }
      dot(0,0,16,pole(-14,27),INK,2)
      dot(0,0,12,INK,'#ffdb7a',1)
      compass(0,0,11)
      poly([-9,-76,9,-76,0,-63],IVORY,'#211822',1.6)
      if(s.stage>=2)glow(0,0,56,'#74f9c95e')
    })
  }
  function shine(t,power) {
    const dir=cos(t*.48), reach=700*abs(dir)+100
    scope(()=>{
      g.globalCompositeOperation='screen'
      glow(0,236,276,'#fb872b56',220)
      glow(0,236,161,'#ffb72c96')
      const r=random(74)
      for(let side of [-1,1])at(0,236,()=>{
        const len=side*dir>0?reach:500
        const h=side*dir>0?112:46
        const beam=hor(0,len,'#ffffa88a','#ffd95536','#ffce5712')
        poly([0,-4,len,-h-22,len,h-22,0,4],beam)
        for(let j=0;j<23;j++){
          const y=(r()-.5)*2*h-22
          poly([0,-r()*9,len,y,len,y+r()*16,0,6],j%3?'#ffc23505':'#fff9b10a')
        }
      },.042*sin(t*.5),side,1)
      glow(0,236,244,'#fff37fc4',7)
      glow(0,236,67,'#ffffc5')
      glow(0,236,38,'#fff9eb',111)
      if(power>.4)sparkle(0,236,46,'#fffef6')
    })
  }
  function draw(s,c,t){
    layer('glass',()=>at(598,0,()=>{housing();prismGlass()}))
    at(598,0,()=>{
      const k=s.fuel?(s.trimmed?1:.75)*min(1,.33+s.fuel*.04):.08
      for(let j=-13;j<=12;j++){
        const u=sin((j+(s.fuel?t*.88%1:0))*.121)
        const x=u*124,w=3.5+4.5*sqrt(1-u*u)
        rect(x-w/2,353+(1-u*u)*8,w,12,pole(x-w/2,w),INK,1.2,1)
      }
      if(k<.44)glow(0,236,176,'#071228dd',138)
      if(s.fuel)tint(k*(.97+.03*sin(t*8)),()=>shine(t,k))
      else {
        dot(0,236,86,'#0a2337d9','#529a9f',2)
        for(let r=23;r<85;r+=8)dot(0,236,r,null,'#90d6db41',1.5)
        edge(-67,217,134,39,'#d39851',2,6,INK)
        cap('FLAME OUT',0,237,15,'#ff9f6a')
      }
      colourDial(s)
      const r=random(188)
      for(let j=0;j<92;j++){
        let x=r()*826-408,y=(r()*445-t*5%445+445)%445+85
        const v=sin(t*1.36+j*.17)
        dot(x+7*v,y,.47+1.35*r(),'rgba(255,226,135,'+(.42+v*.34)+')')
      }
    })
  }
  return {draw}
})()
