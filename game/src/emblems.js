'use strict'
// The same die cuts the marks in the flags, the watch clock and both locks.
function emblem(i,x,y,size,f=IVORY) {
  at(x,y,()=>{
    if(i===0){
      dot(0,-8,3.1,null,f,2.5)
      line(0,-5,0,10,f,3);line(-5,-3,5,-3,f,2.5)
      path('M-11 0 Q-10 10 0 12 Q10 10 11 0 L5 4 L8 4 Q0 15 -8 4 L-5 4Z',f)
    }
    if(i===1)path('M4 -11 A11.5 11.5 0 1 0 11 5 Q-5 7 4 -11',f)
    if(i===2)path('M0 -12 L3 -4 L12 -3 L5 2 L7 11 L0 6 L-7 11 L-5 2 L-12 -3 L-3 -4Z',f)
    if(i===3)for(let y of [-6,0,6]) at(0,y,()=>path('M-11 1 Q-6 -4 0 0 T11 -1',null,f,3))
    if(i===4){
      dot(0,0,5.7,f)
      for(let k=0;k<8;k++)at(0,0,()=>line(0,-8.5,0,-11.5,f,2.3),k*PI/4)
    }
    if(i===5)path('M0 -12 L10 0 0 12 -10 0 Z M0 -6 L-5 0 0 6 5 0 Z',f)
  },0,size/12)
}
function compass(x,y,r,light=GOLD,dark='#9d572c') {
  at(x,y,()=>{
    dot(0,0,34,null,light,2)
    dot(0,0,28,null,dark,1)
    for(let i=0;i<32;i++)at(0,0,()=>line(0,-31,0,i%2?-33:-36,light,1.3),TAU*i/32)
    for(let i of [1,3,5,7,0,2,4,6])at(0,0,()=>{
      const h=i%2?32:48
      poly([0,-h,9,-8,0,0,-9,-8],dark,light,1)
      poly([0,-h,0,0,-9,-8],light)
    },i*PI/4)
    dot(0,0,7,dark,light,2)
    dot(0,0,3,light)
  },0,r/48)
}
function padlock(x,y,size,open=false,c=GOLD) {
  at(x,y,()=>{
    path(open?'M-7 -1 V-8 A7 7 0 1 0 -21 -8 V-5':'M-7 -1 V-8 A7 7 0 1 1 7 -8 V-1',null,INK,6)
    path(open?'M-7 -1 V-8 A7 7 0 1 0 -21 -8 V-5':'M-7 -1 V-8 A7 7 0 1 1 7 -8 V-1',null,c,3.4)
    rect(-12,-3,24,18,c,INK,1.6,3)
    dot(0,4,3,INK);poly([0,4,2.2,10,-2.2,10],INK)
  },0,size/16)
}
function watchClock(x,y,size,c,t) {
  at(x,y,()=>{
    dot(0,2,52,INK,INK,2)
    dot(0,0,50,brass(-49,98),INK,2)
    dot(0,0,46,'#37201d','#ffc777')
    dot(0,0,43,radial(-4,-10,55,'#fff6ce','#f5db97','#a66532'),'#211921',2)
    for(let i=0;i<60;i++)at(0,0,()=>line(0,-41,0,i%5?-39:-37,'#532b1f',i%5?.5:1.3),i*TAU/60)
    for(let i=0;i<6;i++){
      const a=(i*2-3)*TAU/12
      emblem(c.clock[i],cos(a)*28,sin(a)*28,6.7,'#382026')
      words(Shift.hours[i],cos(a)*16,sin(a)*16,7.3,'#6f3620')
      const b=a+PI/6
      diamond(cos(b)*28,sin(b)*28,1.7,'#ad6935')
    }
    dot(0,0,10,null,'#aa7b42',.5)
    for(const [a,h,f,w] of [[-1.1+t/43200*TAU,19,'#271d24',2.6],[.97+t/3600*TAU,32,'#271d24',1.9],[t/60*TAU,36,'#ae3426',.8]]){
      at(0,0,()=>{line(0,4,0,-h,f,w);diamond(0,-h*.7,w*1.3,f)},a)
    }
    screw(0,0,3.6)
    path('M-39 -7 Q-32 -43 8 -39 Q-22 -29 -39 -7','#fffcec59')
  },0,size/50)
}
function flag(i,mark,x,y,w,angle=0) {
  at(x,y,()=>{
    const outline = 'M-25 0 H25 L24 56 L0 44 L-24 56Z'
    path(outline,['#b9232e','#00787b','#e38c14'][i],INK,3.5)
    clip(path(outline,hor(-25,50,'#3a0f284d',RING[i],'#ffffff22','#48172659')),()=>{
      path('M-21 2 L-20 49 L0 39 L20 49 L21 1',null,'#fff3b9',1.2)
      for(let j=0;j<10;j++)line(-25,5+j*5,25,4+j*5,'#33131224',.6)
      emblem(mark,0,22,14.2,i===2?INK:'#fff9d4')
    })
    line(-25,2,25,2,'#f9cf81',2)
    for(let j of [-19,19])screw(j,2,2)
  },angle,w/50)
}
function key(x,y,size,angle=0){
  at(x,y,()=>{
    for(const [c,w] of [[INK,10],['#a4551c',7],['#ffcb59',4.7],['#fff6b0',1.3]]){
      dot(-18,0,10,null,c,w)
      line(-8,0,26,0,c,w)
      line(23,0,23,8,c,w)
      line(15,0,15,6,c,w*.85)
      line(-3,-3,-3,3,c,w*.67)
    }
    dot(-18,-10,2.6,'#fffaac')
  },angle,size/60)
}
function crank(x,y,size,angle=0){
  at(x,y,()=>{
    for(const [c,w] of [[INK,11],['#89522a',8],['#eda756',5],['#ffe899',1.7]]){
      path('M-23 12 H-10 V-11 H20',null,c,w)
    }
    rect(-30,5,12,14,brass(4,15),INK,2,2)
    rect(7,-17,25,13,vert(-17,13,'#d8783f','#822b21','#341a19'),INK,2,4)
    for(let i of [6,27])rect(i,-18,4,15,brass(-18,16),INK,1,1)
    for(let i=0;i<3;i++)line(13+i*4,-16,13+i*4,-7,'#451b19',1.1)
  },angle,size/62)
}
function oilCan(x,y,size,angle=0) {
  at(x,y,()=>{
    path('M10 -12 Q35 -28 30 2 Q28 13 16 12',null,INK,8)
    path('M10 -12 Q35 -28 30 2 Q28 13 16 12',null,'#e29844',4)
    path('M-9 10 L-31 -17 L-31 -21 L-26 -20 L-2 -4Z',brass(-20,29),INK,2)
    rect(-5,-24,15,12,pole(-5,15),INK,2,2)
    rect(-7,-26,19,6,brass(-26,6),INK,1.5,1)
    path('M-15 -8 L-5 -17 H10 L21 -7 V19 Q5 24 -15 19Z',hor(-15,36,'#6b2523','#fd8641','#c33e24','#621f1b'),INK,2.5)
    for(let j of [-8,16])rect(-17,j,40,5,brass(j,6),INK,1,2)
    path('M3 -1 Q-10 14 3 14 Q16 14 3 -1','#ffe790','#672c1c')
    line(-11,-2,-11,12,'#ffb44c',1.6)
    path('M-4 -14 L-10 -10',null,'#ffcd78',2)
  },angle,size/66)
}
function journal(x,y,size,a=0) {
  at(x,y,()=>{
    rect(-21,-25,43,54,hor(-21,43,'#3a1819','#983d25','#551d19'),INK,2,3)
    rect(-17,20,37,6,'#f2cc82','#49241a',1,2)
    rect(-21,-27,43,49,hor(-21,43,'#6d2c1e','#c0542b','#7a291d'),INK,2,3)
    rect(-16,-23,34,41,null,GOLD,1.3,2)
    line(-13,-26,-13,21,'#3e1d1b',2)
    emblem(0,2,-3,11,'#ffd477')
    for(let i of [-18,-13,8,13])line(-21,i,-13,i,'#f8b766',2)
    poly([-9,20,-4,20,-4,34,-7,31,-10,34],'#cf4430',INK)
  },a,size/53)
}
function itemIcon(id,x,y,size,c) {
  if(id==='log')journal(x,y,size,-.22)
  if(id==='oil')oilCan(x,y,size*1.28,-.1)
  if(id==='crank')crank(x,y,size*1.32,-.32)
  if(id==='key')key(x,y,size*1.35,-.57)
  if(id==='flags')at(x,y,()=>{for(let i=0;i<3;i++)flag(i,c.flags[i],(i-1)*19,-12-abs(i-1)*4,18,(i-1)*-.13)},0,size/45)
  if(id==='chart')at(x,y,()=>{
    path('M-17 -23 H19 V21 H-22 Q-16 18 -17 -23',hor(-20,40,'#bc773c','#ffe8ad','#dba456'),INK,2)
    for(let k of [-23,20])rect(-22,k-3,43,7,vert(k-3,7,'#fff6b3','#eaac64','#9b5533'),INK,1.6,3)
    for(let i=-3;i<4;i++)line(-13,i*4,15,i*4,'#966b3c',.65)
    path('M-13 3 Q-8 -14 -3 1 T7 0 T16 1',null,'#224450',1.9)
    dot(3,7,4,null,'#a82321',2)
  },.24,size/50)
}
