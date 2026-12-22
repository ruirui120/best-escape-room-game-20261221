'use strict'
const Locks = (() => {
  const {zone,button,roundButton,icon,frame}=UI
  function heading(text,x,y,w) {
    const l=w/2
    for(let s of [-1,1]) {
      line(x+s*(l-37),y,x+s*l,y,'#c69154',1.6)
      diamond(x+s*(l-34),y,4,GOLD)
    }
    words(text,x,y,31,IVORY,SERIF,'bold','center',.8,w-86)
  }
  function lineText(t,x,y,w=420,f=IVORY,size=19) {
    words(t,x,y,size,f,SANS,'normal','center',.1,w)
  }
  function zoomBackdrop(){
    rect(0,78,1280,541,'#020914b7')
    rect(0,78,1280,541,radial(640,340,630,'#11223d00','#02091864'))
    roundButton('close',1225,127,'close',23,'Back to room')
  }
  function cabinetKeypad(v) {
    const {s,c}=v,x=436
    shade(x,388,334,276,.97)
    edge(x-195,104,390,493,INK,6,28,hor(x-195,390,'#5f2e1d','#c67632','#ffe096','#b37232','#66321d'))
    edge(x-188,110,376,480,'#ffe38e',1.8,22,vert(110,480,'#723821','#e6ab4d','#7e4022'))
    edge(x-181,117,362,466,'#331822',4,20,vert(117,466,'#375958','#1c3742','#0a1c2b'))
    edge(x-176,122,352,455,GOLD,1.25,17)
    wear(x-165,138,329,425,940)
    for(let d of [-1,1])for(let y of [146,290,416,552])screw(x+160*d,y,5)
    edge(x-140,129,280,54,'#0e1720',3,10,brass(128,56))
    edge(x-134,134,268,43,'#ffda73',1.5,7,'#371f1b')
    words('OIL STORE',x,157,29,IVORY,SERIF,'bold','center',2)
    for(let j of [-1,1])diamond(x+115*j,155,6,GOLD)
    edge(x-141,195,282,86,'#95613a',2,8,'#060d17')
    for(let j=0;j<4;j++){
      const u=x+(j-1.5)*65
      const focus=j===s.digits.length
      rect(u-29,201,58,73,vert(201,73,'#211d23','#321e14','#08111a'),focus?IVORY:'#bd7741',focus?2:1.3,6)
      if(s.digits[j]){
        glow(u,238,42,'#f98d2c80')
        words(s.digits[j],u,241,56,'#ffdf7d',SERIF)
      }else{
        line(u-12,257,u+12,257,focus?'#ffda82':'#855933',3)
      }
      rect(u-26,204,52,18,vert(204,18,'#f7d68e24','#f7d68e00'),null,1,5)
      for(let y=209;y<267;y+=4)line(u-24,y,u+24,y,'#ffebb20f')
    }
    for(let j=0;j<12;j++){
      const id=j===9?'delete':j===11?'submit':'digit-'+((j+1)%11)
      const u=x+(j%3-1)*94,y=325+65*floor(j/3)
      const hot=zone(id,u-43,y-29,86,60,j===9?'Erase':j===11?'Unlock':id.slice(-1))
      const down=UI.pressed===id||v.tap===id
      rect(u-43,y-29,86,60,'#050e17',hot?IVORY:'#bb8949',hot?2:1,10)
      const b=down?y+4:y
      rect(u-39,y-23,78,50,brass(y-20,50),'#542117',1.6,8)
      const fill=j===9?['#f19659','#b33c23','#682619']:j===11?['#8edac0','#288d77','#11605f']:hot?['#fffbd2','#ffdb85','#eca553']:['#ffdf91','#dfa658','#aa6932']
      rect(u-39,b-26,78,47,vert(b-26,47,...fill),INK,1.6,8)
      rect(u-35,b-22,70,39,null,j===9||j===11?'#ffebae':'#8d552c',1.3,6)
      if(j===9){
        at(u,b-2,()=>path('M-18 0 L-7 -10 H15 V10 H-7Z M-2 -5 L8 5 M8 -5 L-2 5',null,IVORY,2.5))
      }else if(j===11)icon('check',u,b-1,21,IVORY)
      else words(id.slice(-1),u,b,34,'#2c1c1c')
    }
    if(s.inventory.includes('chart')){
      Room.tideChart(c,866,323,401,-.048)
      button('read-log',721,525,290,49,'Read keeper’s log')
    } else {
      frame(680,164,366,353)
      itemIcon('chart',862,259,100,c)
      heading('Four digits',863,348,296)
      lineText('The tide chart hangs over the desk.',863,393,313)
      button('read-chart',728,435,270,54,'Inspect chart','gold')
    }
  }
  function bigDial(v,t) {
    const x=432,y=353,{s}=v
    shade(x,y+30,313,277,.97)
    dot(x,y+5,234,hor(214,422,'#a86431','#46251d','#f6ab52','#52281b'),INK,5)
    dot(x,y,229,brass(y-228,456),INK,3)
    dot(x,y,220,iron(x-209,427),INK,2)
    for(let i=0;i<96;i++)at(x,y,()=>{
      line(0,-209,0,i%4?-214:-219,'#ffdf85',i%4?1:2.3)
      if(i%8===4)screw(0,-215,5)
    },i*TAU/96)
    for(let i=0;i<3;i++){
      const radius=174-55*i, selected=v.ring===i
      const colour=RING[i],chosen=UI.hot==='ring-'+i
      const id='ring-'+i
      dot(x,y,radius+28,'#0c1826','#cc8f48',2)
      dot(x,y,radius,null,colour,50)
      dot(x,y,radius,null,['#812232','#086363','#ab5e1f'][i],42)
      dot(x,y,radius,null,'#120c2245',35)
      for(let j=0;j<60;j++)at(x,y,()=>{
        line(0,-radius-17,0,-radius-22,IVORY,j%5?.8:2)
      },j*TAU/60)
      if(selected||chosen)dot(x,y,radius+26,null,IVORY,chosen?3:2)
      const offset=v.spin?.ring===i?v.spin.delta:0
      for(let j=0;j<6;j++){
        const a=j*PI/3-PI/2+offset
        let u=x+cos(a)*radius,b=y+sin(a)*radius
        dot(u,b,22,'#081322','#281524',2)
        dot(u,b,19,null,colour,2)
        emblem(Shift.mod(s.rings[i]+j),u,b,13.8,IVORY)
        diamond(x+cos(a+PI/6)*radius,y+sin(a+PI/6)*radius,5,colour,INK)
      }
      zone(id,x-radius,y-radius,radius*2,radius*2,Shift.colours[i]+' ring',{
        hit:(u,b)=>abs(Math.hypot(u-x,b-y)-radius)<27,ring:i})
    }
    dot(x,y,35,'#101724',GOLD,2)
    compass(x,y,31)
    edge(x-27,149,54,171,IVORY,2.5,13,'#ffffb01a')
    poly([x-20,108,x+20,108,x,145],'#fff2a0',INK,3)
    diamond(x,120,5,'#ae422b')
    sparkle(x,143,9+2*sin(t*4))
  }
  function lensDial(v,t) {
    const {s,c}=v
    bigDial(v,t)
    frame(702,112,396,477)
    heading('Lens dial',900,157,322)
    lineText('Match the flags at the top mark.',900,201,352)
    if(s.inventory.includes('flags')){
      line(752,231,1048,231,INK,6)
      line(752,230,1048,230,GOLD,1.5)
      for(let j=0;j<3;j++)flag(j,c.flags[j],810+j*90,230,60)
    }else button('read-flags',761,236,278,52,'Look at the flags')
    for(let i=0;i<3;i++){
      const y=338+i*55
      const hot=zone('pick-'+i,800,y-23,199,46,Shift.colours[i])
      if(v.ring===i||hot)edge(796,y-21,208,42,RING[i],1.5,6,'#03111d')
      roundButton('left-'+i,766,y,'back',19,'Turn left')
      roundButton('right-'+i,1034,y,'next',19,'Turn right')
      dot(819,y,7,RING[i],'#fff8ca',1)
      words(Shift.colours[i],841,y+1,20,IVORY,SERIF,'bold','left')
      emblem(s.rings[i],976,y,12,RING[i])
    }
    button('submit',759,488,282,53,'Align lenses','gold',22)
    cap('DRAG RINGS  /  ARROW KEYS',900,564,12,GOLD,1.3)
  }
  function hatchLock(v) {
    const {s,c}=v,x=429
    Room.chain(130,213,738,337,24)
    Room.chain(130,346,738,206,11)
    for(let [w,f] of [[57,INK],[50,iron(x-130,260)],[35,'#748b8b'],[23,'#373e47'],[10,'#adc1b6']]){
      path('M310 269 V232 A119 96 0 1 1 548 232 V269',null,f,w)
    }
    edge(197,230,464,344,INK,5,27,brass(230,357))
    edge(205,238,448,327,'#ffe292',2,20,'#392623')
    edge(211,244,436,315,'#ab6b37',2,16,vert(244,315,'#263746','#102135','#0c1625'))
    for(let a of [227,631])for(let i of [261,540])screw(a,i,6)
    heading('Floor hatch',x,281,353)
    for(let i=0;i<3;i++){
      const a=x+(i-1)*122
      roundButton('prev-'+i,a,334,'back',17,'Previous symbol')
      roundButton('next-'+i,a,448,'next',17,'Next symbol')
      const hot=zone('wheel-'+i,a-49,357,98,68,'Change '+Shift.symbols[s.wheels[i]])
      edge(a-50,357,100,68,hot||v.wheel===i?IVORY:'#9b6543',hot||v.wheel===i?3:2,6,vert(357,68,'#91582d','#e8b966','#ffe8a1','#b37738','#62321e'))
      emblem(s.wheels[i],a,391,22,'#241725')
      for(let z of [-1,1])line(a+41*z,361,a+41*z,421,'#70361f')
    }
    for(let [a,id,label,done] of [[331,'key','Key',s.inserted],[525,'crank','Crank',s.armed]]){
      const hot=zone('fit-'+id,a-89,482,178,56,label)
      edge(a-88,482,176,56,done?MINT:hot?IVORY:'#b08650',hot?2:1.5,8,done?'#10433f':'#0a1522')
      if(id==='key')key(a-48,508,45,-.56)
      else crank(a-48,510,46,-.23)
      words(done?label+' fitted':'Fit '+label.toLowerCase(),a+25,511,18,done?MINT:IVORY)
    }
    frame(712,112,392,476)
    heading('Bell cipher',908,155,316)
    if(s.inserted){
      cap('STAMPED ON THE KEY',908,195,13,GOLD)
      words(c.stamps.map(i=>Shift.hours[i]).join('   ·   '),908,234,36)
      if(s.clockSeen) {
        watchClock(908,372,109,c,0)
        zone('read-clock',798,262,220,220,'Enlarge clock')
      }else{
        lineText('The clock has a mark',908,310)
        lineText('for each of these hours.',908,338)
        button('read-clock',775,389,266,54,'Check the clock')
      }
    }else{
      key(908,293,148,-.49)
      lineText('The key bears three hours.',908,395)
      lineText('Fit it to read them.',908,425)
    }
    button('submit',775,502,266,56,'Turn crank','gold',22)
  }
  function logbook(v) {
    const ink='#45251e',red='#932e23'
    shade(640,392,580,298,.9)
    rect(170,133,940,438,hor(170,940,'#52271e','#85311a','#401d19','#72231d'),INK,4,14)
    rect(180,143,920,416,null,'#e9b55c',2,10)
    path('M924 496 H972 V592 L949 576 L924 594Z','#b62c27','#641d1c',2)
    for(let side of [-1,1]){
      at(640,0,()=>{
        for(let i=3;i>=0;i--)at(0,i*5,()=>{
          path('M0 145 Q69 106 438 134 V526 Q121 500 0 536Z',hor(0,444,'#a57042','#edca8b','#fae6b3','#e4b979'),'#744427',1.8)
        })
        wear(26,152,392,340,284)
        for(let i=0;i<12;i++)line(26,180+27*i,410,180+27*i,'#96583446')
        line(409,145,409,516,'#aa42245c',1.1)
      },0,side,1)
    }
    const pen=(t,x,y,col=ink,size=22)=>words(t,x,y,size,col,SERIF,'italic','center',.1,366)
    words('Keeper’s log',418,173,35,ink)
    cap('BRINEWATCH  ·  LAST ENTRY',418,209,12,red,2)
    pen('To my relief,',418,255)
    pen('The storm has tripped the sea locks.',418,284)
    pen('I left the way out in these pages.',418,313)
    pen('I.  The oil store',418,366,red,25)
    pen('Four heights, ringed in red.',418,397)
    pen('Start at the last tide and go back.',418,426)
    pen('Oil the lamp before you turn the glass.',418,455)
    emblem(3,418,489,13,red)
    pen('II.  The lens dial',857,174,red,25)
    pen('Each ring flies its own colour.',857,207)
    pen('Bring its flag’s mark to the top.',857,236)
    pen('The lens will give up the hatch key.',857,265)
    pen('III.  The floor hatch',857,318,red,25)
    pen('The key remembers three hours.',857,352)
    pen('Read their signs on the wall clock,',857,381)
    pen('then wind the crank to free the door.',857,410)
    pen('Keep the light alive.',857,467,red,23)
    pen('— Mara Venn',880,498)
    button('return',526,545,228,50,v.back?'Return to lock':'Back to room','gold')
  }
  function inspect(v) {
    const {c,s,panel:id}=v
    if(id==='log')return logbook(v)
    if(id==='chart'){
      Room.tideChart(c,640,322,484,-.025)
      button('go-keypad',505,551,270,50,'Oil store','gold')
    }
    if(id==='flags'){
      frame(330,132,620,421)
      heading('Signal flags',640,191,475)
      path('M371 239 Q640 264 909 239',null,'#0a101a',8)
      path('M371 237 Q640 262 909 237',null,'#be924f',3)
      for(let i=0;i<3;i++){
        const x=474+166*i
        flag(i,c.flags[i],x,246-abs(1-i)*5,100,(1-i)*.065)
        words(Shift.symbols[c.flags[i]],x,391,23,IVORY)
      }
      lineText('Match each coloured ring to the flag above.',640,441,535)
      button('go-dial',516,474,248,52,'Lens dial','gold')
    }
    if(id==='clock'){
      frame(297,113,700,466)
      watchClock(506,348,175,c,s.elapsed)
      heading('Wall clock',830,198,272)
      for(let i=0;i<6;i++){
        let y=251+i*39
        words(Shift.hours[i],743,y,21,GOLD)
        emblem(c.clock[i],795,y,12)
        words(Shift.symbols[c.clock[i]],827,y,19,IVORY,SANS,'normal','left')
      }
      button('go-hatch',717,494,228,51,'Floor hatch','gold')
    }
  }
  function note(title,lines,art,action,label) {
    frame(355,137,570,420)
    heading(title,640,190,490)
    art()
    for(let i=0;i<lines.length;i++)lineText(lines[i],640,375+i*29,493,i===1?GOLD:IVORY,19)
    button(action,490,472,300,54,label,'gold',21)
  }
  function notice(v){
    const {s,c,panel}=v
    const done=UI.lockIds.indexOf(panel)
    if(panel==='award'||(done!==-1&&done<s.stage)){
      const k=panel==='award'?s.stage:done+1
      let title=['','Oil store open','Lenses aligned','Hatch unchained'][k]
      let lines=[[],['You found lamp oil and a crank.','Use the oil on the lamp to trim its wick.'],
        ['A hidden drawer reveals the brass key.','Three hours are stamped on its bow.'],
        ['The last link falls away.','The iron door is free.']][k]
      if(k===1&&s.trimmed)lines[1]='The oil tin can refill the lamp at any time.'
      return note(title,lines,()=>{
        glow(640,291,139,'#ffb8384a',90)
        if(k===1){oilCan(558,290,118,-.18);crank(718,292,113,-.36)}
        const progress=panel==='award'?min(1,(v.t-v.unlockedAt)*1.75):1
        if(k===2){
          edge(458,234,364,113,INK,3,11,brass(230,124))
          const tray=edge(467,242,346,96,GOLD,2,6,'#391b20')
          clip(tray,()=>{
            glow(640,284,179,'#f081355e',68)
            key(557,287,117,-.38)
            words(c.stamps.map(i=>Shift.hours[i]).join(' · '),718,292,29,GOLD)
            at(0,-100*(1-(1-progress)**3),()=>{
              rect(467,239,346,99,iron(467,346),INK,3,4)
              compass(640,289,41)
              for(let x of [489,791])screw(x,288,5)
            })
          })
          sparkle(592,261,13*progress+.01)
        }
        if(k===3){
          const d=progress*63
          Room.chain(409,279+d/2,591-d,286+d*.3,9)
          Room.chain(694+d,286+d*.3,873,279+d/2,9)
          padlock(650,288,46,true,MINT);sparkle(688,250,12)
        }
        sparkle(550,242,9)
      },'return','Back to room')
    }
    if(panel==='door'){
      return note('Iron exit',['Three locks hold the storm door shut.','Next lock  ·  '+Shift.locks[s.stage]],()=>{
        for(let i=0;i<3;i++)padlock(528+i*112,292,35,i<s.stage,i<s.stage?MINT:GOLD)
      },'go-'+UI.lockIds[s.stage],'Inspect '+Shift.locks[s.stage].toLowerCase())
    }
    if(panel==='cans')return note('Reserve tins',['Empty. The keeper stored the last full tin','behind the brass keypad.'],()=>{
      oilCan(640,292,116,.25)
    },'go-keypad','Check oil store')
    if(!s.stage)return note('Lamp running low',['The lens drive needs a freshly trimmed wick.','Find oil and a crank in the oil store.'],()=>{
      Room.lantern(640,343,109)
    },'go-keypad','Inspect oil store')
    return note(s.trimmed&&s.fuel?'The lamp':'Trim the lamp',
      s.trimmed&&s.fuel?['The lens drive is engaged.','Fuel remaining  ·  '+Math.ceil(s.fuel)+'%']:
      ['Pour oil into the reservoir and trim the wick.','The lens drive needs a steady flame.'],()=>{
        oilCan(581,293,101,.33);Room.lantern(703,343,110)
      },'refill',s.trimmed?'Refill lamp':'Oil & trim wick')
  }
  function draw(v,t) {
    zoomBackdrop()
    if(['chart','log','clock','flags'].includes(v.panel))return inspect(v)
    if(v.panel==='keypad'&&!v.s.stage)return cabinetKeypad(v)
    if(v.panel==='dial'&&v.s.stage===1&&v.s.trimmed&&v.s.fuel)return lensDial(v,t)
    if(v.panel==='hatch'&&v.s.stage===2)return hatchLock(v)
    if(v.panel==='hatch'&&v.s.stage<2)return note('The chained hatch',
      v.s.stage?['A brass key is missing.','A tiny lens is etched beside the keyhole.']:
        ['The hatch takes a key and a crank.','The keeper kept tools with the lamp oil.'],
      ()=>padlock(640,290,47),v.s.stage?'go-dial':'go-keypad',v.s.stage?'Inspect lens dial':'Inspect oil store')
    notice(v)
  }
  return {draw,lineText,heading}
})()
