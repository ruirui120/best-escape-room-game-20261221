'use strict'
const Room = (() => {
  function panorama(dawn=false) {
    Coast.stormSky(273,dawn)
    Coast.sea(273,138,dawn)
    Coast.sailingShip(392,302,.87,-.11)
    Coast.birds(714,207,93)
    // Outside gallery rail, wet sill and slanting reflections.
    for(let x=0;x<1320;x+=79){
      rect(x,312,6,80,'#102435')
      dot(x+3,309,5,'#152838')
    }
    for(let y of [311,332]){rect(0,y,1280,4,'#082031');rect(0,y,1280,1,'#74cad6')}
    const r=random(77)
    for(let i=0;i<55;i++){
      const x=r()*1300
      poly([x,88,x+3+r()*28,88,x-96,360,x-101,360],'#cdf9ff0d')
    }
    for(let i=0;i<420;i++){
      let x=240+r()*800,y=r()*315+66,z=r()**5
      line(x+z*2,y-z*22,x,y,'#affbff44',r()+.2)
      dot(x,y,1.1+z,'#102b4f59')
      dot(x+.2,y+.6,.65+z*.6,'#e5ffff98')
    }
  }
  function floorBoards(){
    const r=random(374)
    rect(0,395,1280,255,vert(405,215,'#0a1720','#523329','#b86736','#351f23'))
    const proj=(x,y)=>[603+(x-603)*(y-260)/350,y]
    for(let i=-17;i<=17;i++){
      const k=600+81*i
      const points=[...proj(k,405),...proj(k+81,405),...proj(k+81,630),...proj(k,630)]
      const p=poly(points,vert(410,226,'#160e1a',['#76462d','#80442e','#82492a','#95572e','#844633'][floor(r()*5)],'#351d1f'),INK,3)
      clip(p,()=>{
        for(let j=0;j<53;j++){
          const x=k+r()*81,y=r()*200+402
          const x1=x+sin(y)*2
          poly([...proj(x,y),...proj(x1,y+12),...proj(x-.6,y+r()*75)],null,r()>.4?'#200e1f79':'#ffd47e44',.3+r()*1.2,false)
        }
        let y=425+150*r()
        line(...proj(k,y),...proj(k+81,y),INK,2.4)
        for(let b of [8,72])for(let j of [-6,6])el(...proj(k+b,y+j),2,1.15,'#1f1118')
      })
      line(...proj(k+2,405),...proj(k+2,630),'#ed9c55a3',1.2)
    }
    // Foreshortened brass inlays that follow the curve of the room.
    for(let m of [0,1]) {
      const p=new Path2D()
      p.ellipse(600,439,405+m*24,133+m*9,0,0,PI)
      paint(p,null,'#130f1a',9)
      paint(p,null,'#764028',5)
      paint(p,null,'#c48246',1.5)
    }
    for(let i=0;i<48;i++)screw(600+418*cos(i*PI/48),440+137*sin(i*PI/48),2.1)
    rect(0,400,1280,220,hor(0,1280,'#021326c4','#0730486b','#93412342','#06304b72','#041323cf'))
    glow(578,552,284,'#fa983948',77)
    for(let i=0;i<135;i++){
      const x=590+(r()-.5)*r()*388, y=460+r()*160
      el(x,y,r()*39,r()*1.6,'#ffc16226')
    }
  }
  function walls(){
    const r=random(299)
    floorBoards()
    for(let i=-4;i<=4;i++){
      const x=595+i*169,y=349+i*i*2.4,b=422+i*i*6.7
      const dy=i*4.8,db=i*13.4
      const p=poly([x-85,y-dy/2,x+85,y+dy/2,x+85,b+db/2,x-85,b-db/2],vert(y,b-y,'#061423','#254658','#0c2736'),INK,3)
      clip(p,()=>wear(x-83,y,166,b-y,230,i))
      for(let off of [0,7,15,20]){
        line(x-84,y-dy/2+off,x+84,y+dy/2+off,off===0?'#73aeb0':off===7?'#183143':off===15?'#060f1a':'#c08643',off===7?11:off===0?5:2)
      }
      for(let off of [-5,-1,3,8]){
        line(x-84,b-db/2+off,x+84,b+db/2+off,off===-1?'#78502d':off===8?'#02091690':'#07111c',off===8?13:6)
      }
      for(let j=-1;j<=1;j++)for(let l of [28,51])screw(x+71*j,y+l+j*dy*.42,2.3)
    }
    for(let x of [98,264,449,600,755,948,1115]){
      const y=350+(x-580)**2*.000083
      rect(x-13,50,26,y-48,iron(x-13,26),INK,3)
      line(x+6,74,x+6,y,'#0a101c',2)
      line(x+9,89,x+9,y,'#77b1b499',1)
      for(let j of [134,186,238,290,341]){
        screw(x-3,j,2.7)
        line(x-11,j-24,x+9,j-24,'#060e1a',1)
      }
      for(let h of [104,y-14]){
        rect(x-18,h,36,18,iron(x-18,36),INK,2,3)
        rect(x-19,h+4,38,6,pole(x-19,38),INK,1.4,1)
      }
    }
    for(let side of [0,1])at(side?1280:0,0,()=>{
      const w=side?265:249
      let p=poly([0,0,w,0,w,452,0,525],hor(0,w,'#061223','#122f43','#254858','#08202f'),INK,4)
      clip(p,()=>{
        for(let x of [12,26,152,161,235]) {
          rect(x,50,6,466,iron(x,6),INK,1)
          for(let y=75;y<490;y+=29)screw(x+2,y,2.5)
        }
        for(let y=120;y<510;y+=85)line(0,y,w,y-14,'#020917',2)
        wear(0,80,w,423,1009,99)
        glow(w*.6,342,156,'#ff852555',203)
      })
      line(w,90,w,454,'#08111c',13)
      line(w+1,110,w+1,447,'#368399',2)
      line(0,525,w,452,'#060c14',10)
      line(0,520,w,447,'#b97237',2)
      for(let [x,k] of [[40,14],[12,9],[w-24,10]]){
        rect(x-k,50,k*2,441,pole(x-k,k*2),INK,3)
        for(let y of [119,215,237,380,468]){
          rect(x-k-4,y-9,2*k+8,19,iron(x-k-4,2*k+8),INK,2,2)
          screw(x,y,3.3)
        }
      }
      path('M-10 173 H44 Q67 173 69 147 L72 6',null,INK,21)
      path('M-10 173 H44 Q67 173 69 147 L72 6',null,'#914327',15)
      path('M-10 169 H41 Q63 169 65 147 L68 6',null,'#e48b44',3)
    },0,side?-1:1,1)
    path('M-4 0 H1284 V187 Q1070 131 938 122 Q590 82 285 127 Q122 151 -4 173Z',vert(63,104,'#081020','#264454','#07111e'),INK,5)
    for(let y of [-34,-23,-6,0]){
      at(0,y,()=>path('M-4 174 Q618 33 1284 185',null,y===0?'#b77134':y===-6?'#090e18':y===-23?'#59727c':'#0a1520',y===-6?8:2.4))
    }
    for(let x=8;x<1280;x+=32)screw(x,93+(x-605)**2*.00017,2.8)
    // Loops of cable gathered up under the roof.
    for(let [x,y,d,h] of [[724,93,330,100],[758,77,269,77],[807,80,322,59],[19,100,203,87],[35,73,226,121]]){
      const p=new Path2D();p.moveTo(x,y);p.quadraticCurveTo(x+d*.44,y+h*1.4,x+d,y)
      paint(p,null,INK,7);paint(p,null,'#77533d',3.4);paint(p,null,'#24181a',1.7)
    }
    for(let i=0;i<4;i++){
      const x=[265,460,740,977][i]
      at(x,111,()=>{
        path('M-49 -13 H53 Q16 -6 12 49 L-11 49 Q-17 -8 -49 -13Z',iron(-29,58),INK,2.5)
        screw(0,9,4);screw(0,32,3)
      })
    }
    for(let i=0;i<100;i++){
      const x=260+r()*710,y=110+r()*8
      line(x,y,x,y+r()*6,'#67889282',.6+r())
    }
  }
  function signals(c) {
    path('M198 85 Q353 187 522 98',null,'#07131a',6)
    path('M198 83 Q353 185 522 96',null,'#d19252',2)
    for(let i=0;i<3;i++)flag(i,c.flags[i],302+66*i,[131,137,132][i],54,[.17,0,-.15][i])
  }
  function oilStore(open) {
    at(62,237,()=>{
      g.transform(1,-.07,0,1,0,0)
      shade(119,268,199,39)
      // Recessed metal cupboard and raised sides.
      poly([207,2,232,13,232,260,206,278],'#351d20',INK,4)
      for(let k=218;k<231;k+=6)line(k,18,k,259,'#975038',1.6)
      rect(-3,0,216,277,hor(0,215,'#562923','#bb5332','#803721','#b45930'),INK,5,9)
      rect(-7,-4,222,12,brass(-4,13),INK,3,2)
      rect(-7,262,222,15,brass(262,15),INK,3,2)
      rect(8,12,190,243,'#582420',INK,2,5)
      rect(14,16,177,234,hor(14,177,'#84301e','#bc4b2b','#a74022','#ce6032'),'#e98248',1.5,4)
      wear(15,19,177,230,960,1)
      edge(30,24,144,40,GOLD,1.7,6,'#271e20')
      edge(33,27,138,34,'#9c5e31',1,4)
      words('OIL STORE',102,45,19,IVORY,SERIF,'bold','center',1.1)
      for(let j of [38,167])screw(j,44,2.5)
      for(let j of [30,210]){
        rect(-9,j,33,21,brass(j,23),INK,2,2)
        rect(1,j-4,8,29,pole(1,8),INK,1.3)
        screw(18,j+10,3)
      }
      for(let j of [18,186])for(let y of [21,79,180,243])screw(j,y,3)
      // Green glass latches over the keypad, and a glimpse of the empty recess.
      if(open){
        rect(140,73,43,151,'#151421',INK,2,3)
        for(let y of [120,179]){
          oilCan(164,y-13,34)
          rect(141,y,43,5,brass(y,6),INK)
        }
        rect(142,74,5,150,pole(142,7),INK)
      } else {
        path('M165 103 Q193 103 184 132 L184 159 Q189 178 165 176',null,INK,13)
        path('M165 103 Q193 103 184 132 L184 159 Q189 178 165 176',null,'#df974e',7)
      }
      at(open?82:98,149,()=>{
        shade(3,11,89,115,.9)
        edge(-57,-76,114,151,INK,4,10,brass(-76,155))
        edge(-51,-70,102,139,'#ffda81',1.3,7,'#1c2530')
        rect(-42,-61,84,28,open?'#083f39':'#322126','#9b682e',1.7,3)
        if(open)glow(0,-46,52,'#34ffb65c',21)
        for(let j=-1.5;j<2;j++) {
          if(open)path('M'+(19*j-5)+' -47 l4 4 7 -9',null,MINT,2)
          else line(j*19-5,-44,j*19+5,-44,'#ffbf63',2.4)
        }
        for(let i=0;i<12;i++){
          const x=29*(i%3-1), y=-16+23*floor(i/3)
          rect(x-12,y-9,24,21,'#341f1b',INK,2,4)
          rect(x-12,y-10,24,19,vert(y-10,19,'#ffdc87','#a55d26'),INK,1,3)
          words(i===9?'×':i===11?'↵':(i+1)%11,x,y,15,'#301e1d')
        }
        for(let x of [-47,47])for(let y of [-65,65])screw(x,y,2.7)
      })
      for(let x=46;x<150;x+=14)rect(x,234,8,9,'#39181b','#c5713e',.8,2)
      line(211,14,211,259,'#ffac5d',2.3)
    })
  }
  function exitDoor(free,opening) {
    at(1028,133,()=>{
      g.transform(1,.071,0,1,0,0)
      const frame='M-4 371 V59 Q-4 -7 56 -7 H143 Q206 -7 206 61 V371Z'
      path(frame,'#213447',INK,22)
      path(frame,iron(0,197),'#9d6840',6)
      const p=path('M9 367 V61 Q9 8 57 8 H142 Q192 8 192 60 V367Z',free===3?'#fbd986':'#080f19',INK,6)
      if(opening)clip(p,()=>{
        rect(0,0,204,380,vert(0,370,'#ee9253','#ffedac','#fff6ba','#ed8f52','#844154'))
        dot(60,135,35,'#fffde1')
        rect(0,173,202,2,'#fffde1')
        const r=random(72)
        for(let j=0;j<92;j++){
          const x=190*r(),y=176+r()*135
          el(x,y,r()*21,.5+r(),abs(x-60)<32?'#fff9b8':'#f3c9767a')
        }
        for(let x=25;x<200;x+=55)rect(x,232,6,78,'#422135')
        for(let y of [229,266,306])rect(0,y,204,7,'#372533')
        Coast.birds(46,67,71,'#593142')
      })
      if(free===3)glow(98,165,163,'#ffe5a689',277)
      clip(p,()=>at(190*opening,0,()=>{
        const metal=hor(9,185,'#132736','#28626b','#32626b','#0b2534')
        rect(10,6,185,366,metal,INK,4,39)
        rect(13,192,175,174,metal)
        for(let i=0;i<9;i++)line(17+i*20,25,17+i*20,366,'#11273984',1)
        edge(28,201,142,139,'#081a24',3,11,'#193e4a')
        edge(34,207,130,126,'#536559',2,9)
        wear(16,38,162,299,920,9)
        for(let j of [1,175]){
          for(let y=68;y<349;y+=27)screw(j+8,y,3)
        }
        for(let j of [62,175,291]){
          rect(161,j,34,23,brass(j,23),INK,2,3)
          rect(175,j-5,10,34,pole(175,10),INK,1.4)
          screw(167,j+11,3.5)
        }
        edge(45,22,110,39,'#100e18',3,7,brass(21,40))
        edge(50,26,100,30,'#774123',1,4,'#142332')
        words('EXIT',100,42,21,IVORY,SERIF,'bold','center',3)
        // Bull's-eye and storm glass.
        dot(100,133,64,brass(69,128),INK,4)
        dot(100,133,53,'#432323','#ffdd7f',2)
        dot(100,133,48,radial(96,120,53,'#87dfe1','#32618d','#060c22'),INK,4)
        for(let i=0;i<14;i++)screw(100+58*cos(i*TAU/14),133+58*sin(i*TAU/14),3.4)
        const hole=dot(100,133,46,null,'#a26336',2)
        clip(hole,()=>{
          path('M46 127 L80 132 110 118 146 130 174 121 V190 H41Z','#183f5b')
          path('M46 137 Q82 144 98 135 T152 143 V188 H46','#246f82','#a1dfdb',1.6)
          path('M48 164 Q80 163 98 149 T154 160 V190 H47','#112a43')
          for(let j of [-30,0,31])line(132+j,80,65+j,191,'#e0ffff30',j===0?18:5)
          path('M71 110 Q83 93 106 93',null,'#f3ffffa1',2)
        })
        // Three telltales and the dogging wheel.
        rect(61,210,78,23,'#101626','#bd8140',2,7)
        for(let i=-1;i<2;i++){
          const lit=i+1<free
          const x=100+i*23
          dot(x,221,7,lit?'#48eca8':'#842c20','#c98234',1.4)
          glow(x,221,16,lit?'#6cffabac':'#ff351d71')
          dot(x-2,219,1.8,'#fff8c5')
        }
        dot(97,284,40,'#04101b90')
        at(95,281,()=>{
          for(let i=0;i<6;i++)at(0,0,()=>{
            rect(-4,-47,8,53,pole(-4,8),INK,1.6,3)
            rect(-6,-57,12,18,iron(-6,12),INK,2,5)
          },TAU*i/6)
          for(let [c,w] of [[INK,12],[brass(-40,80),8],['#f9b25e',1]]) dot(0,0,38,null,c,w)
          dot(0,0,14,pole(-16,32),INK,3)
          screw(0,0,7)
        },opening*3)
      },0,1-opening,1))
      rect(-9,365,219,15,brass(365,15),INK,3,3)
    })
  }
  function tideChart(c,x,y,size,a) {
    at(x,y,()=>{
      const paper = grad(-180,-160,177,159,'#d69c50','#f8e6b9','#ffe4a2','#d39452')
      const brown='#43211c',red='#ad301d'
      shade(7,17,303,247,.91)
      path('M-188 -158 L-62 -155 L-49 -161 L147 -156 L192 -161 L187 -106 L193 -88 L187 34 L190 83 L184 115 L192 160 L-99 158 L-131 151 L-156 159 L-190 156 L-188 104 L-194 72 L-186 -35Z',paper,brown,4)
      wear(-182,-148,350,290,430)
      edge(-178,-144,356,288,'#834024',1.7,8)
      edge(-173,-139,346,278,'#b17036',1.2,6)
      for(let y of [-24,71])line(-185,y,186,y,'#86492626',2)
      line(18,-153,24,149,'#fff7da66',2)
      line(16,-153,22,149,'#733d2d35',1)
      words('TIDE CHART',0,-105,36,brown,SERIF,'bold','center',1.8)
      for(let i of [-1,1])emblem(3,142*i,-105,14,'#175061')
      cap('BRINEWATCH   /   HEIGHT IN FEET',0,-75,12,'#754326',1.9)
      for(let k=-2;k<4;k++)line(-159,k*18-18,159,k*18-18,'#79422c6e',1)
      for(let k=-3;k<=3;k++)line(k*53,-54,k*53,44,'#79422c79')
      let curve='M-159 -4'
      for(let i=0;i<6;i++){
        const x=-132.5+i*53,y=46-c.heights[i]*10.6
        curve+=' Q'+(x-5)+' '+y+' '+x+' '+y+' Q'+(x+11)+' '+y+' '+(x+26.5)+' 0'
      }
      path(curve+' L159 42 H-159Z',vert(-50,100,'#5ca39c60','#2471779e'))
      path(curve,null,'#10536b',4.5)
      for(let i=0;i<6;i++){
        const x=-132.5+i*53,y=46-c.heights[i]*10.6
        el(x,y,15,16,'#fbe4af')
        words(c.heights[i],x,y+2,28,brown)
        if(c.marks.includes(i)){
          el(x,y,19,20,null,red,3.4)
          at(x,y,()=>el(1,-1,21,18,null,red,1.3),i*.33)
        }
        cap(String(2+4*i).padStart(2,'0')+'h',x,57,15,brown,0)
      }
      line(-155,73,155,73,'#a25d34',1.3)
      words('Oil code · circled heights',0,96,23,red,SERIF,'bold italic')
      words('Last tide first',0,120,22,red,SERIF,'bold italic')
      for(let i of [-1,1]){line(i*92,120,i*145,120,red,2);diamond(i*145,120,4,red)}
      for(let x of [-168,168]){el(x+4,-144,9,7,'#692c2454');screw(x,-147,7)}
    },a,size/380)
  }
  function lantern(x,y,size) {
    at(x,y,()=>{
      glow(0,-25,103,'#ffa02451')
      path('M-14 -54 V-77 A14 14 0 1 1 14 -77 V-54',null,INK,4)
      rect(-18,-59,36,48,radial(0,-34,27,'#fffdef','#ffe75e','#df5025'),INK,3,8)
      for(let d of [-1,1]) {
        line(d*18,-57,-d*18,-13,'#8d3c28',1.3)
        line(d*21,-65,d*21,-8,INK,5)
      }
      path('M-27 -55 L-12 -69 H12 L27 -55Z',pole(-27,54),INK,3)
      rect(-13,-76,26,8,brass(-76,8),INK,2,2)
      path('M-25 0 L-18 -15 H18 L25 0Z',pole(-25,50),INK,3)
      rect(-27,-3,54,6,brass(-3,6),INK,2,1)
      glow(0,-34,61,'#ffad2766')
      glow(0,-34,27,'#fff47cde')
      path('M0 -51 Q-13 -20 0 -21 Q13 -20 0 -51','#ffffe1')
    },0,size/90)
  }
  function desk(c) {
    at(761,373,()=>{
      shade(140,119,200,43,.97)
      const wood=hor(0,247,'#532620','#af5732','#733220','#b46a37','#572720')
      for(let x of [4,231]) {
        rect(x,40,22,101,wood,INK,3)
        rect(x-3,115,27,19,pole(x-3,26),INK,2,2)
      }
      rect(7,34,244,73,wood,INK,3,4)
      for(let i of [19,136]){
        edge(i,53,106,44,'#3a1c1c',4,5,vert(52,49,'#ab5a30','#66271e'))
        edge(i+5,58,96,34,'#ce7240',1,3)
        rect(i+35,65,36,16,brass(66,13),INK,2,4)
        path('M'+(i+40)+' 73 q3 21 26 0',null,INK,6)
        path('M'+(i+40)+' 73 q3 21 26 0',null,'#e8a844',3)
      }
      wear(13,55,229,40,120)
      poly([-16,29,14,-13,237,-13,272,29],vert(-13,44,'#754025','#e69b52'),INK,3)
      rect(-16,29,288,16,vert(29,16,'#f4b75a','#78331f','#491e17'),INK,3,3)
      wear(-11,28,268,12,60)
      // Cut quill and an inkpot.
      at(221,10,()=>{
        path('M-2 -17 Q3 -69 38 -90 L32 -59 L22 -54 L28 -54 Q21 -35 -2 -17',vert(-83,58,'#fff6d6','#c4803e'),INK,1.9)
        path('M-7 -6 Q11 -55 32 -80',null,'#69351e',1.7)
        path('M-17 0 L-18 -14 L-11 -20 V-26 H3 V-20 L11 -14 L10 0Z',iron(-18,30),INK,2)
        rect(-13,-28,18,6,brass(-28,6),INK)
      })
      el(134,15,78,18,'#28151f98')
      // The open log is still here after its notes have been copied.
      for(let d of [-1,1])at(134,0,()=>{
        path('M0 26 Q10 20 64 24 L45 -8 Q19 -15 0 -5Z','#8d311c',INK,4)
        path('M0 23 Q12 14 61 18 L42 -14 Q11 -18 0 -9Z',hor(0,59,'#99613c','#fce8af','#efb65f'),'#682619',1)
        for(let j=0;j<6;j++){
          const y=j*4-6
          path('M5 '+y+' q6 -4 '+(23+sin(j)*8+j*2)+' -2',null,'#703625',1.2)
        }
      },0,d,1)
      path('M144 18 L154 16 171 34 163 32 161 37Z','#d83225','#671c1b',1)
      lantern(39,8,82)
      glow(34,-7,103,'#ffad3a48',36)
    })
    tideChart(c,895,275,159,.055)
    glow(804,351,144,'#ffb53344',125)
    lantern(800,381,82)
  }
  function chain(x1,y1,x2,y2,sag=0) {
    const a=Math.atan2(y2-y1,x2-x1), n=round(Math.hypot(x2-x1,y2-y1)/14)
    for(let i=0;i<=n;i++){
      const k=i/n
      at(x1+(x2-x1)*k,y1+(y2-y1)*k+sin(k*PI)*sag,()=>{
        const h=i%2?2.4:6
        for(let [c,w] of [['#090e18',7.6],['#395360',4.3],['#92a6a2',1.4]]) {
          rect(-11,-h,22,2*h,null,c,w,7)
        }
        line(-5,-h-1,3,-h-1,'#ebc28c',1.4)
      },a)
    }
  }
  function hatch(open) {
    at(879,552,()=>{
      shade(0,9,229,77,.95)
      el(0,6,177,59,'#112632',INK,4)
      el(0,0,179,58,iron(-179,358),INK,4)
      el(0,0,165,50,null,'#b97736',2.6)
      for(let j=0;j<28;j++)screw(166*cos(j*TAU/28),52*sin(j*TAU/28),3.7)
      const p=el(0,0,151,45,open?'#040916':vert(-46,90,'#101d29','#285363','#0e2630'),INK,4)
      if(open){
        clip(p,()=>{
          for(let j of [-1,1])rect(j*67,-22,14,80,pole(j*67,14),INK,3)
          for(let j of [-10,12,34])rect(-62,j,131,9,brass(j,9),INK,3)
          glow(0,49,125,'#ffbb4c8c',70)
        })
        chain(-160,-17,-188,45,8)
        chain(160,-17,195,35,10)
        return
      }
      clip(p,()=>{
        for(let x=-145;x<155;x+=31) {
          line(x,-45,x,45,'#0b1424',3.6)
          line(x+3,-45,x+3,45,'#486172',1)
        }
        for(let y of [-26,19])rect(-143,y,286,7,brass(y,9),INK,1)
        wear(-141,-41,280,80,194)
      })
      for(let x of [-128,128])for(let y of [-32,32])el(x,y,12,8,'#262339',INK,3)
      chain(-128,-32,128,32,3);chain(128,-32,-128,32,3)
      path('M-21 -7 V-20 A21 21 0 1 1 21 -20 V-7',null,INK,13)
      path('M-21 -7 V-20 A21 21 0 1 1 21 -20 V-7',null,'#b6aea0',7)
      path('M-23 -7 V-20 Q-21 -42 1 -42',null,'#fff2c6',2)
      edge(-39,-15,78,54,INK,4,7,brass(-15,56))
      edge(-35,-11,70,45,'#fff3a4',1.5,5)
      rect(-29,-5,58,21,'#231922',INK,2,2)
      for(let i=0;i<3;i++)emblem(i,(i-1)*18,5,6.6,GOLD)
      dot(0,24,4.5,INK);line(0,24,0,29,INK,4)
      for(let i of [-25,25])screw(i,24,3.5)
    })
  }
  function supplies() {
    for(let [x,y,s] of [[319,473,.8],[366,509,1],[310,539,.66],[1213,542,.77]])at(x,y,()=>{
      shade(0,1,91,25)
      path('M-18 -106 V-125 H20 V-101',null,INK,13)
      path('M-18 -106 V-125 H20 V-101',null,'#88472e',6)
      path('M-38 -5 V-89 L-29 -104 H29 L38 -89 V-5 Q0 9 -38 -5Z',hor(-37,72,'#1c2225','#39505a','#162c33','#091420'),INK,3)
      for(let j of [-93,-79,-23,-8])rect(-41,j,82,6,pole(-41,82),INK,2,2)
      rect(-36,-110,18,11,pole(-37,18),INK,2,2)
      emblem(0,0,-49,14,'#b58552')
      wear(-35,-90,68,80,130)
    },0,s)
    lantern(251,555,94)
    // Rope coils catch glints from the pilot lantern.
    for(let side of [0,1])at(side?1179:76,side?585:587,()=>{
      shade(0,6,159,44)
      for(let i=0;i<6;i++){
        const x=sin(i*1.6)*6,y=1-i*10,w=78+cos(i*1.7)*7
        el(x,y,w,16,null,INK,16)
        el(x,y,w,16,null,'#784128',12)
        el(x,y-2,w,16,null,'#c17d41',5)
        for(let j=0;j<48;j++){
          const a=PI*j/48
          line(x+w*cos(a)-4,y+16*sin(a)+5,x+w*cos(a)+3,y+16*sin(a)-5,'#47231c',2)
        }
      }
      path('M-43 -34 C-115 -41 -81 20 -12 19 Q92 23 143 -8 T302 15',null,INK,15)
      path('M-43 -34 C-115 -41 -81 20 -12 19 Q92 23 143 -8 T302 15',null,'#955129',10)
      scope(()=>{g.setLineDash([3,5]);path('M-43 -37 C-115 -44 -81 17 -12 16 Q92 20 143 -11 T302 12',null,'#da974c',4)})
    },0,side?-1:1,1)
  }
  function draw(s,c,t,flash,opening) {
    layer('windows',()=>panorama())
    if(flash>0){
      Coast.lightning(396,88,173,flash)
      rect(0,0,1280,416,'rgba(180,234,255,'+flash*.075+')')
    }
    Coast.rain(t,s.storm?1.5:1)
    layer('walls',walls)
    layer('furnishings'+s.seed+s.storm+!!s.stage,()=>{
      signals(c);oilStore(s.stage>0);desk(c);supplies()
    })
    watchClock(157,168,52,c,s.elapsed)
    if(opening)exitDoor(s.stage,min(.998,opening))
    else layer('door'+s.stage,()=>exitDoor(s.stage,0))
    Fresnel.draw(s,c,t)
    layer('chains'+(s.stage===3),()=>hatch(s.stage===3))
    if(s.stage===3)glow(1129,320,147,'#ffd67845',237)
    if(opening)glow(1101,310,420*opening+40,'#fff4bf94',486)
    rect(0,0,1280,720,radial(610,347,735,'#05071c00','#04103505','#01051f69'))
    grain()
  }
  return {draw,tideChart,chain,lantern}
})()
