'use strict'
const Screens = (() => {
  const {button,roundButton,zone,frame}=UI
  const {lineText,heading}=Locks
  function basalt(x,y,w,h,dawn,r) {
    const p=[]
    for(let i=0;i<10;i++){
      p.push(x+i*w*.1,y+r()*h*.12-h*.23*sin(i*PI/9))
    }
    p.push(x+w*1.15,y+h,x-w*.17,y+h)
    const rock=poly(p,vert(y,h,...(dawn?['#6c3944','#301e34','#17192d']:['#193e52','#0c182b','#040f22'])),INK,2)
    clip(rock,()=>{
      for(let j=0;j<20;j++){
        const a=x+r()*w,b=y-h*.25
        poly([a,b,a+w*.12,b,a-h*.11,y+h*r(),a-h*.3,y+h],r()>.5?'#01091b81':'#0c091f71')
        line(a,b,a-h*.11,y+h*.64,dawn?'#ff9a664a':'#a6e7e945',1.6)
      }
      for(let j=0;j<44;j++){
        const a=x+r()*w,b=y+r()*h*.21
        line(a,b,a+w*r()*.18,b-8,dawn?'#d567436f':'#6e849d8e',1.6)
      }
    })
    poly(p.slice(0,20),null,dawn?'#ffbd75':'#93c5c6',1.9,false)
  }
  function keeperHouse(x,y,scale,dawn) {
    at(x,y,()=>{
      poly([-82,0,-77,-90,24,-99,89,-65,89,-3],dawn?'#c47a59':'#516679',INK,4)
      rect(-42,-139,19,65,'#492936',INK,3)
      rect(-45,-142,25,8,'#733c35',INK,3)
      poly([-92,-76,-55,-130,50,-130,95,-74],dawn?'#782d31':'#572531',INK,4)
      for(let i=0;i<6;i++)line(-85+i*6,-82-i*8,85-i*6,-82-i*8,'#e775455e',2)
      poly([2,0,2,-74,49,-129,89,-73,89,0],dawn?'#96514c':'#27334b',INK,3)
      path('M-7 -73 L49 -135 98 -72',null,INK,9)
      path('M-7 -74 L49 -136 98 -73',null,dawn?'#ffb765':'#91adb8',2)
      for(let u of [-64,-23,20,55]) {
        rect(u,-58,17,29,'#ffba43',INK,3,1)
        glow(u+7,-44,37,'#ffad3c73')
        line(u+8,-56,u+8,-30,INK,2);line(u,-46,u+15,-46,INK,2)
      }
    },0,scale)
  }
  function tower(dawn){
    const r=random(83)
    at(984,0,()=>{
      // Tapered whitewashed masonry with wrapping bands of vermilion paint.
      const wall=poly([-93,486,-46,229,46,229,93,486],hor(-89,175,...(dawn?
        ['#ffe19d','#ffc877','#e19467','#b76853','#8b4241','#49273a']:
        ['#bcf9ed','#89c9d0','#f9e5b8','#ccc5ad','#617187','#28344a','#13192b'])),INK,4)
      clip(wall,()=>{
        for(let y of [276,395]){
          at(0,y,()=>path('M-101 -15 Q0 16 101 -14 V43 Q0 75 -101 45Z',
            hor(-79,160,'#ff7842','#d63826','#a02323','#631c2a','#291426'),INK,1.6))
        }
        for(let i=0;i<29;i++){
          const y=225+i*9
          at(0,y,()=>path('M-91 0 Q0 27 91 0',null,'#38243666',.8))
          for(let j=0;j<9;j++) {
            let a=-89+j*23+(i%2)*12
            line(a,y+13-a*a*.0016,a-1,y+22-a*a*.0016,'#30101e42',.9)
          }
        }
        for(let i=0;i<260;i++){
          const x=r()*160-80, y=r()*250+225
          line(x,y,x+x*.035,y+r()*33,r()>.5?'#0810253a':'#fffcc133',.7+r()*1.8)
        }
        path('M-59 224 H59 L73 360 Q46 271 -59 253Z','#14122775')
        line(-42,238,-91,483,dawn?'#ffe9b9':'#e5fbe5',4)
        wear(-68,227,136,250,900,26)
        for(let [x,y] of [[-18,320],[12,397],[-34,465]]){
          path('M'+(x-8)+' '+y+' v-22 a8 8 0 1 1 16 0 v22Z','#ffc85d',INK,4)
          glow(x,y-10,31,'#ffb31b66')
          line(x,y-28,x,y,INK,2);line(x-6,y-15,x+6,y-15,INK,2)
        }
      })
      for(let i=-3;i<=3;i++){
        const k=i*15
        poly([k-4,221,k+6,218,k+5,256,k,270,k-2,252],metal(k-4,12),INK,2)
      }
      el(0,222,73,15,'#091326',INK,4)
      rect(-73,210,146,15,metal(-73,146),INK,3,3)
      line(-70,213,70,213,GOLD,2)
      el(0,208,73,10,'#1f2837',INK,2)
      rect(-41,130,82,79,'#372438',INK,4)
      rect(-39,138,78,65,radial(0,166,48,'#fffedc','#fff580','#ed7a22'),INK,2)
      for(let j=-4;j<=4;j++)line(-33,168+j*6,34,168+j*6,'#ff71088f',2)
      dot(0,167,24,'#ffe987','#cb561f',3)
      dot(0,167,16,'#fffeb2','#fffea3',5)
      for(let k of [-39,-22,22,39]){
        rect(k-3,130,6,79,metal(k-3,6),INK,1.5)
        line(k,142,k,191,'#c78e46')
      }
      for(let w of [54,49])el(0,132,w,w/6,metal(-w,2*w),INK,3)
      path('M-50 130 Q-41 106 -10 92 L0 77 L9 92 Q39 104 50 130 Q0 139 -50 130Z',
        hor(-50,100,'#d45935','#de4a28','#841f21','#451325','#170e1e'),INK,3)
      for(let i=-2;i<=2;i++)path('M0 90 Q'+(14*i)+' 105 '+(19*i)+' 132',null,'#16111ebd',2.6)
      rect(-8,77,16,14,pole(-8,16),INK,2)
      line(0,81,0,42,INK,3)
      dot(0,42,4,GOLD,INK,2)
      path('M1 48 Q25 41 49 56 L31 57 L49 65 Q14 54 1 64Z','#c53824',INK,2)
      for(let j=-5;j<=5;j++){
        let x=j*13.8
        line(x,186,x,213,INK,3)
        line(x+1,186,x+1,212,'#c77a41',1)
      }
      for(let y of [186,198]){
        at(0,y,()=>path('M-71 0 Q0 12 71 0',null,INK,3.5))
        at(0,y-1,()=>path('M-71 0 Q0 12 71 0',null,'#f7a653'))
      }
      glow(0,167,108,'#ff9f137f')
    })
    function metal(x,w){return hor(x,w,'#242233','#b56f45','#542529','#121326')}
  }
  function scene(dawn){
    const r=random(63)
    Coast.stormSky(470,dawn)
    if(!dawn){
      Coast.lightning(819,38,395,.94)
      Coast.lightning(1262,-31,312,.64)
    }
    Coast.birds(621,278,156)
    Coast.birds(1082,291,112)
    Coast.sea(470,260,dawn)
    Coast.sailingShip(dawn?725:678,520,.91,dawn?.05:-.074)
    for(let j=0;j<6;j++)basalt(745+42*j,560-j*24,240,205,dawn,r)
    keeperHouse(1172,467,.78,dawn)
    tower(dawn)
    keeperHouse(1064,482,.78,dawn)
    for(let j=0;j<11;j++)basalt(723+59*j,569-min(5,j)*20+r()*18,135+r()*136,181,dawn,r)
    for(let j=0;j<7;j++)basalt(750+j*83,608+r()*27,200,120,dawn,r)
    for(let j=0;j<5;j++) {
      let x=837+r()*319,y=583+r()*84
      basalt(x,y,175,170,dawn,r)
    }
    breaker(818,609,.86,dawn)
    breaker(1189,656,1.51,dawn)
    breaker(934,734,1.26,dawn)
    rect(0,0,1280,720,hor(0,dawn?808:898,'#020a17f8','#091524ef','#0b182ae5','#07182bab','#07112300'))
    rect(0,0,1280,720,vert(0,720,'#02091a5e','#02091a00','#01041800','#050b2088'))
    if(dawn) {
      glow(795,398,196,'#ffaf4a7e')
      glow(795,398,101,'#ffef96dd')
      dot(795,398,59,'#fff5c7')
      for(let i=0;i<44;i++) {
        const y=472+r()*64
        el(790+(r()-.5)*83,y,5+r()*24,r()*1.2,'#ffd695b3')
      }
    }
  }
  function breaker(x,y,s,dawn){
    at(x,y,()=>{
      const foam=dawn?'#ffd897':'#9bebe8',r=random(x)
      path('M-355 37 C-175 -8 -149 66 -37 -46 Q-8 -88 25 -57 C-34 -30 21 21 141 28 L154 92 H-358Z',
        vert(-80,145,foam,dawn?'#a5525f':'#0f6883','#0b1b32','#081229'))
      for(let j=0;j<35;j++) {
        const k=r(),d=r()*24
        at(d,k*48,()=>path('M-244 23 C-110 26 -107 6 -70 -17 Q-30 -50 -19 -54',null,
          r()>.5?foam+'48':'#09234277',.47+r()*1.5))
      }
      const surf=dawn?'#fff0a2':'#d3fbed'
      for(let j=0;j<96;j++){
        let k=r(),a=k*182-177,b=-74*k**2+13+sin(k*23)*3
        const z=4+7*r()
        el(a,b,z,z*.65,foam)
        el(a-1,b-3,z*.72,z*.51,surf+'aa')
        line(a,b,a-19,b+5+11*r(),foam+'a6',1.4)
      }
      path('M-44 -29 C-21 -72 19 -91 40 -52 Q23 -64 26 -40 Q14 -69 -8 -36 Q-2 -54 -27 -34Z',foam)
      path('M-38 -43 C-19 -74 19 -80 32 -60 Q14 -73 5 -61 L1 -55 Q-8 -61 -21 -43 Q-17 -53 -38 -43',surf)
      for(let i=0;i<149;i++){
        let a=r()*173-72,b=-30-(r()**1.7)*99
        el(a+b*.29,b,.25+r()*1.65,r()*2.1,surf+'d6')
      }
    },0,s)
  }
  function border(){
    edge(14,14,1252,692,'#eec173',1.8,21)
    edge(20,20,1240,680,'#eec17399',1,19)
    for(let x of [15,1265])for(let y of [15,705])at(x,y,()=>{
      path('M0 67 L0 36 Q3 6 36 0 H95 M14 58 V29 L29 14 H58 M7 100 V55 L18 45',null,'#f3c471',1.6)
      diamond(12,12,8,'#102231',GOLD,2)
      diamond(12,12,3,GOLD)
      diamond(7,100,3.5,GOLD);diamond(95,0,3.5,GOLD)
      sparkle(28,26,9)
    },0,x===15?1:-1,y===15?1:-1)
  }
  function seascape(t,dawn) {
    layer('outside'+dawn,()=>scene(dawn))
    if(!dawn)tint(.72,()=>Coast.rain(t))
    scope(()=>{
      g.globalCompositeOperation='screen'
      const a=sin(t*.47)*.2
      const r=random(1784)
      for(let d of [-1,1])at(984,166,()=>{
        const len=d===-1?830:432
        const beam=hor(0,len,'#ffffb5d9','#ffc9614c','#ffc94100')
        poly([0,-9,len,-118,len,118,0,9],beam)
        for(let i=0;i<26;i++){
          const y=(r()-.5)*225
          poly([0,-2,len,y,len,y+4+r()*10,0,3],hor(0,len,'#fff6a132','#ffbb2700'))
        }
      },a,d,1)
      glow(984,166,125,'#ffac1bbf')
      glow(984,166,50,'#fffba2')
      sparkle(984,166,41,'#fffef4')
    })
    grain()
    border()
  }
  function gilded(t,x,y,size,gap=1,w=650){
    for(let [dy,fill] of [[6,'#020812'],[3,'#8d4426'],[1,'#40211f'],[0,vert(y-size*.37,size*.77,'#fffedd','#ffeab0','#efb556')]]){
      words(t,x,y+dy,size,fill,SERIF,'bold','center',gap,w)
    }
  }
  function flourish(x,y,l){
    for(let d of [-1,1])at(x,y,()=>{
      line(63,0,l,0,'#eeba61',1.7)
      line(96,5,l-13,5,'#ebba6e99')
      for(let a of [73,l])diamond(a,0,4,GOLD)
      sparkle(98,0,10)
    },0,d,1)
  }
  function title(v,t) {
    seascape(t,false)
    roundButton('audio',1166,72,v.muted?'silent':'audio',22,'Sound')
    roundButton('help',1220,72,'help',22,'How to play')
    const x=371
    flourish(x,106,226)
    words('THE',x,107,29,IVORY,SERIF,'bold','center',6)
    gilded('LANTERN',x,188,111,3,596)
    gilded('ROOM',x,295,118,5,488)
    for(let d of [-1,1]){
      compass(x+259*d,287,32,GOLD,'#804525')
      line(x+d*231,327,x+d*275,327,'#d9ac6b')
    }
    sparkle(x-170,153,13)
    sparkle(x+152,313,10)
    words('The Keeper’s Last Shift',x,386,34,'#f6ce83',SERIF,'italic', 'center',.55)
    lineText('Three locks. One fading lamp. Find your way out.',x,437,555,'#dee6e5',19)
    if(v.saved) {
      button('resume',183,478,376,66,'Resume shift   ·   '+Shift.duration(v.saved.elapsed),'gold',25)
      button('fresh',228,565,286,51,'Start a new shift')
    }else{
      button('begin',186,474,370,68,'Begin shift','gold',29)
      for(let i=0;i<2;i++){
        const a=209+i*168,on=!!i===v.storm
        const hot=zone(i?'storm':'classic',a,565,155,44,i?'Storm mode':'Classic mode')
        const c=hot?IVORY:on?GOLD:'#baCAD5'
        if(on||hot)edge(a,565,155,44,on?GOLD:'#c99e5b',1.2,7,'#193040a6')
        diamond(a+21,587,6,on?GOLD:null,c,1.5)
        cap(i?'STORM':'CLASSIC',a+88,588,15,c,1.7)
      }
      lineText(v.storm?'Shorter fuel supply  ·  Shuffled clues':'A seven-minute tank  ·  Refillable',x,636,460,'#b2c8d0',16)
    }
    const best=v.best
    if(best!=null)cap('BEST TIME    '+Shift.duration(best),x,667,13,GOLD,2)
  }
  function escape(v,t) {
    seascape(t,true)
    const {score,grade,hints}=Shift.results(v.s), x=368
    flourish(x,107,231)
    compass(x,107,44)
    gilded('ESCAPED',x,211,91,2,578)
    words('The beacon burns on.',x,281,33,IVORY,SERIF,'italic')
    cap('ALL THREE LOCKS OPEN',x,330,14,MINT,3)
    frame(90,366,556,178)
    // A stamped brass watch medal and the keeper's final tally.
    at(187,455,()=>{
      dot(0,0,65,brass(-66,131),INK,3)
      dot(0,0,57,'#101b27','#fff6bf',1.8)
      for(let j=0;j<54;j++)at(0,0,()=>line(0,52,0,55,GOLD,1),j*TAU/54)
      cap('GRADE',0,-27,11,GOLD,1.8)
      gilded(grade,0,13,64)
    })
    for(let [j,k,value] of [[0,'TIME',Shift.duration(v.s.elapsed)],[1,'HINTS',hints],[2,'SCORE',score]]){
      const y=406+49*j
      cap(k,301,y,16,'#dfb677',2,'left')
      words(value,596,y,29,IVORY,SERIF,'bold','right',1)
      if(j<2)line(301,y+24,593,y+24,'#b688505f')
    }
    cap((v.s.storm?'STORM':'CLASSIC')+'     /     BEST TIME   '+Shift.duration(v.best??v.s.elapsed),x,570,14,GOLD,1.6)
    button('again',114,601,259,60,'Play again','gold',23)
    button('menu',390,601,210,60,'Title screen','ink',21)
    roundButton('audio',1206,73,v.muted?'silent':'audio',22,'Sound')
  }
  function help() {
    frame(258,88,764,516)
    heading('The keeper’s watch',640,139,539)
    lineText('You’re the relief keeper. The storm has sealed the tower.',640,191,673)
    lineText('Release all three locks, then leave through the iron door.',640,221,673,GOLD)
    line(310,251,970,251,'#b68c55')
    const pairs=[
      ['Explore','Click objects or use Tab, arrows and Enter.'],
      ['Inventory','Select an item, then its target. I cycles items.'],
      ['Locks','Type digits, drag rings or use arrows. Enter tests.'],
      ['Lamp','Refill with oil. Darkness costs points and stalls locks.'],
      ['Hints','H opens the next hint. Each reveal costs 60 points.'],
      ['Shortcuts','Esc backs out. P pauses. M toggles sound.']
    ]
    for(let [i,[label,t]] of pairs.entries()){
      const y=281+i*41
      words(label,316,y,20,GOLD,SERIF,'bold','left')
      words(t,453,y,18,IVORY,SANS,'normal','left',0,524)
    }
    button('dismiss',523,531,234,48,'Got it','gold')
  }
  function pause(v) {
    frame(371,114,538,468)
    heading('Watch paused',640,175,414)
    cap((v.s.storm?'STORM':'CLASSIC')+'   ·   '+Shift.duration(v.s.elapsed)+'   ·   '+v.s.stage+' / 3 LOCKS',640,220,14,GOLD)
    button('dismiss',497,259,286,54,'Resume','gold',22)
    button('help',497,329,286,49,'How to play')
    button('restart',497,393,286,49,'Restart shift')
    button('menu',497,457,286,49,v.stored?'Save & quit':'Return to title')
    lineText(v.stored?'Progress saved on this device.':'Storage unavailable. Progress stays in this tab.',640,546,467,'#b7ccce',16)
  }
  function hint(v) {
    const s=v.s,i=s.stage,list=Shift.hintsFor(s,v.c)
    const n=i===3?1:s.hints[i]
    frame(291,162,698,383)
    heading(i===3?'Iron exit':Shift.locks[i]+' hints',640,212,424)
    cap(i===3?'ALL LOCKS OPEN':n+' OF 3 REVEALED',640,258,13,GOLD)
    if(n===0){
      UI.icon('hint',640,316,24,GOLD)
      lineText('Each new hint costs 60 points.',640,378,561)
    }else for(let j=0;j<n;j++){
      lineText(list[j],640,309+44*j,642,j===n-1?IVORY:'#96c5cb',19)
    }
    if(n<list.length){
      button('dismiss',377,448,196,51,'Back')
      button('reveal',597,448,304,51,n?'Next hint   (−60)':'Reveal hint   (−60)','gold')
    }else button('dismiss',520,448,240,51,'Return','gold')
  }
  function overlay(v) {
    UI.controls.length=0
    rect(0,0,1280,720,'#020816cf')
    switch(v.overlay) {
      case 'pause': pause(v);break
      case 'help': help();break
      case 'hint': hint(v);break
      case 'restart': case 'fresh':
        frame(350,204,580,301)
        heading('Replace this shift?',640,270,450)
        lineText('Your current progress will be lost.',640,335,506)
        button('dismiss',413,397,205,54,'Keep playing')
        button('confirm',641,397,225,54,'Start over','gold')
        break
    }
  }
  return {title,escape,overlay}
})()
