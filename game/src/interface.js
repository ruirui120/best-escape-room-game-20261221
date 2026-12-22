'use strict'
const UI = (() => {
  const spots = [
    ['chart',810,201,170,139,'Tide chart',977,210],
    ['keypad',55,213,233,307,'Oil store',215,425],
    ['log',824,340,171,71,'Keeper’s log',905,368],
    ['flags',268,118,202,86,'Signal flags',468,152],
    ['lamp',474,92,250,268,'Lamp & wick',694,288],
    ['dial',507,361,182,160,'Lens dial',679,474],
    ['clock',99,108,116,113,'Wall clock',111,162],
    ['hatch',699,489,354,129,'Floor hatch',955,565],
    ['door',1022,122,219,392,'Exit door',1129,354],
    ['cans',291,370,112,169,'Reserve tins',334,489]
  ]
  const lockIds=['keypad','dial','hatch']
  const controls=[]
  let over,pressed
  function begin(hover,down) {
    over=hover;pressed=down
    controls.length=0
    g.lineCap=g.lineJoin='round'
  }
  function zone(id,x,y,w,h,name,extra) {
    if(id)controls.push({id,x,y,w,h,name,...extra})
    return id && over===id
  }
  function target(x,y) {
    return controls.findLast(o=>o.hit?o.hit(x,y):x>=o.x&&y>=o.y&&x<=o.x+o.w&&y<=o.y+o.h)
  }
  function frame(x,y,w,h,k=8) {
    edge(x,y,w,h,'#080f18',5,k,vert(y,h,'#254051','#0c202e','#0a1a29'))
    edge(x+1,y+1,w-2,h-2,brass(y,h),2,k)
    edge(x+6,y+6,w-12,h-12,'#b48a51',1,k-2)
    for(let [a,b] of [[13,13],[w-13,13],[13,h-13],[w-13,h-13]])screw(x+a,y+b,3.5)
  }
  function icon(id,x,y,r,c=GOLD) {
    at(x,y,()=>{
      switch(id){
        case 'help':words('?',0,1,31,c);break
        case 'close':line(-8,-8,8,8,c,2.6);line(-8,8,8,-8,c,2.6);break
        case 'pause':for(let x of [-6,6])rect(x-2.7,-10,5.4,20,c,null,1,1);break
        case 'play':poly([-6,-10,11,0,-6,10],c);break
        case 'audio':
        case 'silent':
          path('M-14 -5 H-8 L0 -12 V12 L-8 5 H-14Z',c)
          path(id==='audio'?'M4 -6 Q10 0 4 6 M9 -10 Q19 0 9 10':'M5 -5 L14 5 M14 -5 L5 5',null,c,2.1);break
        case 'time':
          dot(0,1,12,null,c,2.5);line(0,1,0,-7,c,2);line(0,1,6,4,c,2)
          rect(-3,-16,6,3,c);line(9,-9,12,-12,c,2);break
        case 'flame':
          path('M0 -17 Q14 1 10 8 Q6 19 -5 14 Q-16 9 -9 -5 L-6 1 Q-1 -5 0 -17',vert(-12,29,'#fffabb','#ffc04c','#f36932'),c,1)
          path('M0 -3 Q11 11 0 14 Q-8 12 0 -3','#fff8af');break
        case 'hint':
          path('M-5 6 C-5 2 -11 2 -11 -6 A11 11 0 1 1 11 -6 C11 1 5 1 5 6Z',null,c,2.2)
          path('M-4 -5 L0 0 4 -5 M0 0 V6 M-5 10 H5 M-3 14 H3',null,c,2.2);break
        case 'bag':
          path('M-6 -10 V-13 Q0 -16 6 -13 L6 -10',null,c,2.5)
          rect(-16,-10,32,23,null,c,2.1,3)
          path('M-16 -7 Q0 3 16 -7 M-10 -10 V13 M10 -10 V13',null,c,1.5)
          rect(-3,-4,6,6,c,INK,1,1);break
        case 'check':
          path('M-9 0 L-3 6 L10 -7',null,c,3.6);break
        case 'back':case 'next':
          at(0,0,()=>path('M4 -8 L-5 0 L4 8',null,c,3),id==='next'?PI:0);break
      }
    },0,r/16)
  }
  function roundButton(id,x,y,glyph,r,name) {
    const hot=zone(id,x-r-2,y-r-2,r*2+4,r*2+4,name)
    if(hot)glow(x,y,40,'#ffaf3d56')
    dot(x,y+2,r,INK,INK,2)
    dot(x,y,r,hot?'#5c4430':vert(y-r,2*r,'#253849','#0d1e2e'),hot?IVORY:'#bd8b4e',1.6)
    dot(x,y,r-3,null,'#6d604d',.8)
    icon(glyph,x,y,14,hot?'#ffffff':IVORY)
  }
  function button(id,x,y,w,h,t,theme='ink',size=19) {
    const hot=zone(id,x,y,w,h,t),gold=theme==='gold',mint=theme==='mint'
    const active=hot&&pressed===id
    if(hot)glow(x+w/2,y+h/2,w*.77,'#ffb84d40',h*1.5)
    y+=active?2:0
    edge(x,y+3,w,h,INK,2,7,'#040d18')
    const colours=gold?(hot?['#fff7b7','#ffdc88','#f4ae4d']:['#ffe594','#edb255','#c17a34']):
      mint?['#19514f','#103b3b','#082529']:hot?['#426076','#24435a','#192f46']:['#284253','#162b3c','#0a1b29']
    edge(x,y,w,h,hot?IVORY:mint?MINT:'#e4af63',hot?2.3:1.4,7,vert(y,h,...colours))
    edge(x+4,y+4,w-8,h-8,gold?'#a66333':'#f7ba604f',1,5)
    if(w>180){
      for(let a of [x+15,x+w-15])diamond(a,y+h*.5,3.1,gold?'#85512e':'#dba75f')
    }
    words(t,x+w*.5,y+h*.5+1,size,gold?'#251921':mint?MINT:IVORY,SERIF,'bold','center',.35,w-24)
    return hot
  }
  function toolTip(x,y,t,fill=IVORY) {
    const w=min(560,t.length*9.1+34)
    x=min(1266-w/2,max(w*.5+14,x))
    y=min(590,max(101,y))
    edge(x-w/2,y-18,w,36,'#eeb96c',1.5,6,'#081322f7')
    words(t,x,y+1,17,fill,SANS,'bold','center',0,w-16)
  }
  function marker(x,y,done,hot) {
    const c=done?MINT:hot?IVORY:'#ffcb69'
    glow(x,y,42,done?'#5febaa60':'#ffad3560')
    diamond(x,y,28,INK,INK,3)
    diamond(x,y,26,done?'#0b3434':'#121e2c',c,1.8)
    diamond(x,y,22,null,done?'#459485':'#9c683f')
    if(done)icon('check',x,y,16,c)
    else padlock(x,y,12,false,c)
  }
  function explore(v,t) {
    const s=v.s
    let tip
    for(const [id,x,y,w,h,name,cx,cy] of spots) {
      let i=lockIds.indexOf(id)
      const hot=zone(id,x,y,w,h,name)
      if(hot){
        edge(x,y,w,h,'#ffdb88',2.2,15,'#ffd67517')
        for(let a of [0,w])for(let b of [0,h])diamond(x+a,y+b,4,GOLD,INK)
        let verb=''
        if(v.selected)verb=Shift.items[v.selected]+' → '
        tip=[x+w/2,y>125?y-24:y+h+22,verb+name]
      }
      if(i>=0)marker(cx,cy,s.stage>i,hot)
      else if(id!=='cans'&&(id!=='door'||s.stage===3)){
        sparkle(cx,cy,9+sin(t*2.1+cx)*2)
        if(hot)dot(cx,cy,13,null,GOLD,1.2)
      }
    }
    if(tip)toolTip(...tip)
  }
  function divider(x,y,h) {
    line(x,y,x,y+h,'#be925677',1)
    diamond(x,y+h/2,3.6,'#eab160',INK)
  }
  function rails() {
    for(let [y,h] of [[0,78],[619,101]]){
      rect(0,y,1280,h,vert(y,h,'#193345','#091b2b','#071624'))
      for(let x=0;x<=1300;x+=11)line(x,y,x-h,y+h,'#6099a107')
      for(let i of [2,h-4]) {
        rect(0,y+i,1280,2,brass(y+i,2))
        rect(0,y+i+(i===2?4:-3),1280,1,'#b7884f83')
      }
      for(let x of [12,1268])for(let j of [12,h-12])screw(x,y+j,3.1)
    }
  }
  function hud(v) {
    const s=v.s
    layer('hud',rails)
    compass(49,39,31,'#ffcf74','#965b34')
    words(s.stage===3?'Leave the tower':'Escape the tower',93,29,26,IVORY,SERIF,'bold','left')
    cap(s.stage+' OF 3 LOCKS OPEN',94,55,12,GOLD,2,'left')
    divider(302,16,47)
    for(let i=0;i<3;i++){
      const x=[333,459,587][i], done=i<s.stage
      const hot=zone('jump-'+lockIds[i],x-16,12,123,54,Shift.locks[i])
      const c=hot?'#ffffff':done?MINT:IVORY
      if(done){dot(x,39,11,'#14433c',MINT,1.3);icon('check',x,39,11,MINT)}
      else padlock(x,39,13,false,GOLD)
      words(Shift.locks[i],x+20,41,18,c,SANS,'bold','left',0,103)
      if(hot)line(x+18,54,x+105,54,c)
    }
    divider(727,16,47)
    icon('time',760,39,17,GOLD)
    words(Shift.duration(s.elapsed),820,41,25,IVORY,SANS,'bold','center',.5,85)
    divider(884,16,47)
    icon('flame',916,38,19,GOLD)
    const fuel=s.fuel<20?'#ff7857':GOLD
    cap('LAMP FUEL',940,28,13,IVORY,1.3,'left')
    cap(Math.ceil(s.fuel)+'%',1070,28,13,fuel,.3,'right')
    rect(938,43,134,12,INK,'#997545',1.3,3)
    rect(940,45,130*s.fuel/100,8,vert(45,8,'#ffe78a',fuel,'#e87a31'),null,1,1)
    for(let x=953;x<1070;x+=13)line(x,45,x,52,'#4d201e')
    roundButton('audio',1121,39,v.muted?'silent':'audio',21,'Sound')
    roundButton('help',1176,39,'help',21,'Help')
    roundButton('pause',1231,39,'pause',21,'Pause')
    icon('bag',49,668,21,GOLD)
    words('Inventory',85,657,25,IVORY,SERIF,'bold','left')
    cap(s.inventory.length+' '+(s.inventory.length===1?'ITEM':'ITEMS')+' FOUND',86,684,12,GOLD,1.5,'left')
    divider(213,638,61)
    let tip
    for(let j=0;j<6;j++){
      const x=234+j*134,item=s.inventory[j],chosen=v.selected===item&&!!item
      const hot=item&&zone('item-'+item,x,631,124,77,Shift.items[item])
      const f=chosen?'#593e28':hot?'#1e3d51':item?'#11293a':'#071625'
      edge(x,632,124,76,hot||chosen?'#ffe491':item?'#b78b55':'#45535a',hot||chosen?2:1.2,7,f)
      if(item){
        if(chosen)edge(x+4,636,116,68,GOLD,1,5)
        glow(x+62,660,59,'#ffc0651b',31)
        itemIcon(item,x+62,658,40,v.c)
        words(Shift.items[item],x+62,694,16,chosen?GOLD:IVORY,SANS,'bold','center',0,110)
        if(hot)tip=[x+62,587,['chart','flags','log'].includes(item)?'Read '+Shift.items[item]:chosen?'Put away':(item==='key'?'Use brass key':'Use '+Shift.items[item])]
      }else {
        diamond(x+62,670,10,null,'#334454',1.3)
        diamond(x+62,670,4,'#334454')
        for(let i of [17,107])line(x+i,670,x+62+(i<40?-10:10),670,'#334454')
      }
    }
    divider(1053,638,61)
    const hot=zone('hint',1074,635,176,69,'Hint')
    edge(1074,636,176,66,hot?IVORY:'#dca658',1.6,8,vert(636,66,hot?'#4e5150':'#293846','#121e2b'))
    edge(1078,640,168,58,'#927043',1,6)
    icon('hint',1104,669,18,GOLD)
    words('Hint',1157,660,23,IVORY)
    rect(1201,649,23,22,'#0b1621','#c59b63',1,3)
    cap('H',1212,661,14,GOLD,0)
    cap(Shift.results(s).hints+' USED',1160,683,11,'#e2b876',1.7)
    if(tip&&!v.overlay)toolTip(...tip)
  }
  return {zone,target,controls,begin,frame,explore,spots,hud,button,roundButton,icon,toolTip,
    divider,lockIds, get hot(){return over},get pressed(){return pressed}}
})()
