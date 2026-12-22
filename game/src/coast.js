'use strict'
const Coast = (() => {
  function stormSky(horizon, dawn = false) {
    const r = random(479)
    const sky = dawn ? ['#45395d','#b25560','#fc9561','#ffe096','#fff4b4'] :
      ['#081027','#162741','#14426e','#16789a','#65dadf']
    rect(0,0,1280,horizon+2,vert(0,horizon,...sky))
    const sun = dawn ? '#fff8c9' : '#b4faff'
    glow(dawn?785:420,horizon-50,290,sun+'61',155)
    if(dawn) {
      glow(790,horizon-68,245,'#fffada')
      dot(790,horizon-68,62,'#fffee1')
    }
    for(let i=0;i<23;i++) {
      let x0=r()*1600-150, y=horizon*(.05+.87*r()), h=(horizon-y)*(.09+r()*.25)
      const z=55+r()*225, clr=dawn?'#ab4251':'#071a38'
      let p = new Path2D()
      p.moveTo(x0-z,y)
      let x=x0-z
      while(x<x0+z) {
        const k=5+r()*48, f=1-abs(x-x0)/z
        p.bezierCurveTo(x+k*.16,y-h*f,x+k,y-h*f*(.6+r()*1.8),x+k,y-h*f*.73)
        x+=k
      }
      p.lineTo(x+28,y+7);p.lineTo(x0-z-32,y+2)
      p.closePath()
      paint(p,vert(y-h,h*1.2,clr+'ad',clr+'54',clr+'09'),null)
      for(let j=0;j<9;j++){
        const a=x0+(r()-.5)*z*2,b=y+r()*10
        line(a,b,a+20+r()*86,b-2.5,r()>.55?clr+'42':sun+'46',r()*1.4+.2)
      }
    }
    for(let i=0;i<250;i++){
      const x=r()*1280,y=r()*horizon
      line(x,y,x+r()*42,y-2,r()>.5?sun+'25':'#0a253923',.3+r())
    }
    if(!dawn)glow(880,horizon-92,160,'#92eaf978')
  }
  function lightning(x,y,h,brightness=1) {
    const r=random(45)
    function fork(x,y,h,k,depth) {
      let d=[x,y]
      for(let i=1;i<=14;i++){
        x+=(k+(r()-.5)*1.85)*h/14
        y+=h/14*(.41+r()*1.23)
        d.push(x,y)
        if(depth && (i===4 || i===8 || i===11)) fork(x,y,h*(.2+r()*.25),k+(i===4?.96:-.78),depth-1)
      }
      for(const [w,c] of [[19,'#99e8ff14'],[8,'#a8eaff44'],[3,'#c7f8ffbd'],[1.7,'#f4ffff']]){
        poly(d,null,c,w*[.21,.54,1][depth],false)
      }
    }
    tint(brightness,()=>{
      glow(x,y+h*.7,h*.86,'#76dfff55')
      fork(x,y,h,-.28,2)
    })
  }
  function sea(horizon,depth,dawn=false) {
    const r=random(65),foam=dawn?'#ffdea1':'#b7f8ed'
    rect(0,horizon,1280,depth,vert(horizon,depth,...(dawn?
      ['#ef895a','#8c5562','#553b56','#26223c']:['#418eab','#175675','#10354e','#0e213b'])))
    for(let i=0;i<9;i++){
      const x0=r()*1280, h=4+r()*39, k=r()*195
      let p=[x0-k,horizon+3]
      for(let i=-15;i<=15;i++) p.push(x0+i*k/15,horizon-(1-abs(i)/15)*(.6+r()*.41)*h)
      p.push(x0+k,horizon+3)
      poly(p,dawn?'#92455880':'#193e5d99')
    }
    for(let i=0;i<1800;i++) {
      const z=r(),x=r()*1280,y=horizon+depth*z
      const c=dawn&&abs(x-790)<30+z*r()*227?'#fffaca':r()>.46?foam+'8c':'#080c2d7a'
      line(x,y,x+r()*(8+z*36),y-r()*z*3,c,.3+z*1.4*r())
    }
    for(let k=0;k<13;k++) {
      const z=k/12, height=(4+z*z*depth*.19),dy=horizon+5+z*depth, seed=r()*PI
      let x=-100, first=true, last
      const p = new Path2D()
      while(x<1350) {
        let w=19+r()*(54+z*96)
        let y=dy+height*(sin(x*.05+seed)*.62+r()*.72)
        let top=y-(.2+r())*height
        if(first){p.moveTo(x,y);first=false;last=y}
        const b=[x+w*.45,last+height*.3,x+w*.62,top+height*.4,x+w,top]
        p.bezierCurveTo(...b)
        const crest = new Path2D()
        crest.moveTo(x,last);crest.bezierCurveTo(...b)
        last=top
        if(r()<.7){
          paint(crest,null,foam+'ba',.6+z*2.2)
          for(let n=0;n<24;n++){
            let j=r()*.6,a=x+w*(1-j),b=top+height*(j-.52*r()*r())
            el(a,b,(.8+r()*7)*(.2+z),.4+r()*z*1.8,foam+'a1')
          }
        }
        x+=w
      }
      p.lineTo(1550,dy+height*2);p.lineTo(-100,dy+height*2);p.closePath()
      paint(p,vert(dy-height,height*2.9,...(dawn?['#934258','#3022438a','#29193300']:['#13617a','#052539aa','#03203100'])))
    }
  }
  function sailingShip(x,y,s,a=0) {
    at(x,y,()=>{
      const c='#091c32'
      path('M-49 -16 Q12 -8 55 -21 L35 0 H-25Z',c)
      for(let [u,h] of [[-22,52],[2,77],[29,60]]){
        line(u,-h,u,-10,c,2)
        line(u,-h,u-23,-13,c,.7);line(u,-h+2,u+21,-16,c,.85)
        for(let i=0;i<2;i++){
          const t=-h+9+i*19
          if(t>-27)continue
          poly([u-12,t,u+11,t-2,u+16,t+13,u+3,t+11,u-10,t+14],c)
        }
        poly([u,-h,u-17,-h+2,u,-h+5],'#9c3523')
      }
      line(32,-20,68,-29,c,1.6)
      for(let j=0;j<8;j++)dot(-27+j*8,-9,1.2,'#ffc570')
    },a,s)
  }
  function rain(t,strong=1) {
    const r=random(13)
    for(let i=0;i<560*strong;i++){
      const z=.25+r()*.75,a=(r()*1280+5000-t*z*166%1280)%1280,b=(r()*790+t*z*520)%790-34
      line(a,b,a-z*10,b+z*32,i%4?'#c4efff4d':'#e6ffff99',.3+r()*.85)
    }
  }
  function birds(x,y,size,c='#0f2134'){
    const r=random(x)
    for(let i=0;i<7;i++) at(x+r()*size,y+r()*size*.43,()=>{
      path('M-13 -3 Q-6 -5 0 1 Q4 -6 13 -6 Q4 -2 1 5 Q-5 -1 -13 -3',c)
    },r()-.5,.4+r()*.72)
  }
  return {stormSky, lightning, sea, sailingShip, rain, birds}
})()
