'use strict'
;(() => {
  const query=new URLSearchParams(location.search)
  const shot=query.get('shot')
  const preview=['cover','keypad','title','escape'].includes(shot)
  const seedParam=query.get('seed')
  const v={
    scene:'title', t:0, panel:null, overlay:null, back:null, selected:null,
    ring:0, wheel:0, spin:null, focus:null, hover:null, pressed:null,
    saved:Shift.resume(), stored:true, muted:Shift.read('muted',false),
    storm:Shift.read('storm',false), still:false
  }
  v.best=Shift.best(v)
  if(preview)previewShift(v,shot,seedParam||'1879')
  const live=document.querySelector('#live')
  const inform=text=>{live.textContent=text}
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
  let previous=performance.now(),persisted=0,shutAt=0
  function say(text,seconds=3){
    v.message=text
    v.until=v.t+seconds
    inform(text)
  }
  function fail(text){
    Sound.play('error')
    v.shake=.32
    say(text)
  }
  function save() {
    if(preview||v.scene!=='play')return
    v.stored=Shift.write('watch',v.s)
    persisted=v.s.elapsed
  }
  function resetInput(){
    v.hover=v.focus=v.pressed=v.tap=null
    v.message=null;v.shake=0
    canvas.style.cursor='default'
  }
  function screen(scene){
    resetInput()
    v.scene=scene
    v.panel=v.overlay=v.back=v.previousOverlay=v.selected=null
    v.ring=v.wheel=0;v.spin=null
    Sound.volume(v.muted,false)
  }
  function start(saved=null) {
    const seed=seedParam??(v.storm?String(Math.floor(Math.random()*1e8)):'1879')
    v.s=saved||Shift.start(seed,v.storm)
    v.storm=v.s.storm
    v.c=Shift.makeClues(v.s.seed,v.s.storm)
    v.best=preview?null:Shift.best(v.s)
    screen('play')
    previous=performance.now()
    if(saved)say('Watch resumed. Your tools and lock settings are intact.')
    else say('Relief watch · Read the keeper’s log on the desk.',5.4)
    Sound.play('clunk')
    save()
  }
  function enterDoor() {
    save()
    screen('leaving')
    shutAt=v.t
    Sound.play('creak')
    Sound.play('escape')
    v.best=preview?v.s.elapsed:Shift.best(v.s,true)
    if(!preview)Shift.write('watch',null)
    v.saved=null
  }
  function showOverlay(id){
    resetInput()
    if(!id&&v.previousOverlay){id=v.previousOverlay;v.previousOverlay=null}
    else if(id&&v.overlay==='pause')v.previousOverlay='pause'
    v.overlay=id
    Sound.volume(v.muted,!!id)
    previous=performance.now()
    save()
  }
  function open(id,back=null) {
    resetInput()
    v.panel=id;v.back=back;v.spin=null
    const s=v.s
    if(['chart','log','flags'].includes(id)) {
      Shift.collect(s,id)
      Sound.play('paper')
    }else if(id==='clock')s.clockSeen=true
    if(!back)v.selected=null
    save()
  }
  function close() {
    const id=v.back
    v.back=null
    open(id)
  }
  function won(id) {
    Sound.play('unlock')
    v.unlockedAt=reduced?v.t-2:v.t
    open('award')
    inform(Shift.locks[id]+' open')
  }
  function submit() {
    const {s,c,panel}=v
    if(panel==='keypad'&&!s.stage){
      if(s.digits.length!==4)return fail('Enter four digits, then press the check mark.')
      if(Shift.openOilStore(s,c))won(0)
      else {s.digits='';fail('Wrong code. Read the red circles from the right.')}
    }else if(panel==='dial'&&s.stage===1){
      if(Shift.alignLens(s,c))won(1)
      else fail('The lens catches. Match all three flags at the top.')
    }else if(panel==='hatch'&&s.stage===2){
      if(!s.inserted||!s.armed)return fail('Fit the '+(!s.inserted?'brass key':'crank')+' first.')
      if(!s.fuel)return fail('The flame has died. Use lamp oil to relight it.')
      if(Shift.releaseHatch(s,c))won(2)
      else fail('The shackle holds. Check the hours on the brass key.')
    }
    save()
  }
  function turn(i,steps,drag=false) {
    if(!steps)return
    v.s.rings[i]=Shift.mod(v.s.rings[i]+steps)
    if(!drag)v.spin={ring:i,delta:steps*PI/3}
    v.ring=i
    v.message=null
    Sound.play('turn')
    save()
  }
  function refill(next=null){
    if(!Shift.trimWick(v.s))return fail('Find lamp oil in the oil store.')
    Sound.play('oil')
    open(next)
    say('Wick trimmed · Lamp fuel restored',2.3)
  }
  function fit(id){
    if(v.s.stage!==2||!v.s.inventory.includes(id)){
      return fail('The lens compartment holds the missing key.')
    }
    const prop=id==='key'?'inserted':'armed'
    v.s[prop]=true
    v.selected=null
    Sound.play('clunk')
    save()
    say(Shift.items[id]+' fitted.',1.35)
  }
  function inventory(id){
    if(['log','chart','flags'].includes(id)){
      if(v.panel===id)return close()
      return open(id,UI.lockIds.includes(v.panel)?v.panel:v.back)
    }
    if(id==='oil'&&['lamp','dial','cans','hatch'].includes(v.panel)){
      return refill(v.panel==='lamp'||v.panel==='cans'?null:v.panel)
    }
    if(v.panel==='hatch'&&v.s.stage===2)return fit(id)
    const on=v.selected!==id
    open(null)
    if(on){
      v.selected=id
      say(id==='oil'?'Lamp oil selected · Use on the lamp':Shift.items[id]+' selected · Use on the hatch',3.4)
    }
  }
  function explore(id){
    const {s,selected}=v
    if(selected==='oil'&&(id==='lamp'||id==='dial'))return refill(id==='dial'?id:null)
    if(selected&&id==='hatch'&&selected!=='oil'){
      if(s.stage!==2)return fail(s.stage<2?'The hatch needs the lens key first.':'The hatch is already free.')
      open('hatch')
      return fit(selected)
    }
    if(selected){
      v.selected=null
      say('That tool doesn’t fit here.')
      return
    }
    if(id==='door'&&s.stage===3)return enterDoor()
    open(id)
  }
  function keypad(id) {
    const s=v.s
    if(id==='delete')s.digits=s.digits.slice(0,-1)
    else if(s.digits.length<4)s.digits+=id.slice(-1)
    else return fail('Press Enter to test or erase a digit.')
    v.tap=id;v.tapUntil=v.t+.11
    Sound.play('key')
    save()
  }
  function activate(id) {
    if(!id||v.scene==='leaving')return
    const {s,scene,overlay}=v
    resetInput()
    if(id==='audio'){
      v.muted=!v.muted
      if(!preview)Shift.write('muted',v.muted)
      Sound.unlock(v.muted)
      Sound.volume(v.muted,!!overlay)
      Sound.play('click')
      return
    }
    if(id==='help'){
      if(!overlay||overlay==='pause'||overlay==='help')showOverlay(overlay==='help'?null:'help')
      return
    }
    if(id==='pause'&&scene==='play'){
      if(!overlay||overlay==='pause')showOverlay(overlay?null:'pause')
      return
    }
    if(id==='hint'&&scene==='play'){
      if(!overlay||overlay==='hint')showOverlay(overlay?null:'hint')
      return
    }
    if(id==='escape'||id==='dismiss'){
      if(overlay)return showOverlay(null)
      if(scene==='play'){
        if(v.panel)close()
        else if(v.selected)v.selected=null
        else showOverlay('pause')
      }
      return
    }
    if(id==='menu'){
      if(scene==='play'){save();v.saved=v.s}
      screen('title')
      return
    }
    if(id==='fresh'||id==='restart')return showOverlay(id)
    if(id==='confirm'){
      if(overlay==='fresh') {
        v.saved=null
        if(!preview)Shift.write('watch',null)
        screen('title')
      }else if(overlay==='restart')start()
      return
    }
    if(id==='reveal'){
      if(s.stage<3&&s.hints[s.stage]<3){
        s.hints[s.stage]++
        inform(Shift.hintsFor(s,v.c)[s.hints[s.stage]-1])
        Sound.play('paper');save()
      }
      return
    }
    if(overlay)return
    if(id==='begin'||id==='again')return start()
    if(id==='resume')return start(v.saved)
    if(id==='storm'||id==='classic'){
      v.storm=id==='storm'
      v.best=preview?null:Shift.best(v)
      Sound.play('turn')
      if(!preview)Shift.write('storm',v.storm)
      return
    }
    if(scene!=='play')return
    if(id.startsWith('digit-')||id==='delete')return keypad(id)
    if(id.startsWith('item-'))return inventory(id.slice(5))
    if(id==='submit')return submit()
    if(id==='refill')return refill(v.panel==='dial'?'dial':null)
    if(id.startsWith('fit-'))return fit(id.slice(4))
    if(id.startsWith('read-'))return open(id.slice(5),v.panel)
    const n=Number(id.slice(-1))
    if(id.startsWith('left-')||id.startsWith('right-'))return turn(n,id.startsWith('left-')?1:-1)
    if(id.startsWith('pick-')||id.startsWith('ring-')){
      v.ring=n
      return
    }
    if(/^(prev|next|wheel)-/.test(id)){
      v.wheel=n;s.wheels[n]=Shift.mod(s.wheels[n]+(id.startsWith('prev-')?-1:1))
      Sound.play('turn')
      save()
      return
    }
    Sound.play('click')
    if(id==='close'||id==='return')return close()
    if(id.startsWith('jump-'))return explore(id.slice(5))
    if(id.startsWith('go-'))return explore(id.slice(3))
    if(UI.spots.some(o=>o[0]===id))explore(id)
  }
  function render() {
    const {scene,s,c,t}=v
    UI.begin(v.focus||v.hover,v.pressed)
    if(scene==='title')Screens.title(v,t)
    else if(scene==='escape')Screens.escape(v,t)
    else {
      const opening=scene==='leaving'?min(1,(t-shutAt)*.72):0
      const phase=t%(s.storm?7.2:11.7)
      const flash=v.still?.97:reduced?.28:max(0,1-abs(phase-2.7)*4,.72-abs(phase-3.07)*7)
      const sway=reduced||v.panel||v.still?0:sin(t*.52)*1.45
      at(0,sway,()=>Room.draw(s,c,t,flash,opening))
      if(scene==='play'){
        if(v.panel){
          const shake=v.shake&&!reduced?sin(t*88)*v.shake*20:0
          rect(0,78,8,541,'#040c17')
          rect(1272,78,8,541,'#040c17')
          at(shake,0,()=>Locks.draw(v,t))
        }else UI.explore(v,t)
        UI.hud(v)
        if(v.message)UI.toolTip(640,590,v.message,v.shake?'#ff9e7b':IVORY)
        if(v.focus){
          const q=UI.controls.find(o=>o.id===v.focus)
          if(q&&v.panel&&q.id==='read-clock')edge(q.x,q.y,q.w,q.h,GOLD,2,16)
        }
      }else{
        UI.hud(v)
        UI.controls.length=0
        if(opening>.65)rect(0,0,1280,720,'rgba(255,230,178,'+min(1,(opening-.65)*3)+')')
      }
    }
    if(v.overlay)Screens.overlay(v)
  }
  function animate(now){
    requestAnimationFrame(animate)
    if(v.still||v.overlay||document.hidden){previous=now;return}
    const dt=(now-previous)/1000
    if(dt<1/40)return
    previous=now
    const last=v.t
    v.t+=dt
    if(v.scene==='play'){
      const s=v.s
      const fuel=s.fuel
      Shift.tick(s,dt)
      if(fuel>0&&!s.fuel)say(s.stage?'Flame out · Use your lamp oil to relight it.':'Flame out · Find the oil store code on the chart.',5)
      else if(fuel>20&&s.fuel<=20)say('Fuel running low.',4)
      const period=s.storm?7.2:11.7
      if(floor((last-3.4)/period)!==floor((v.t-3.4)/period))Sound.play('thunder')
      if(floor(last/21)!==floor(v.t/21))Sound.play('creak')
      if(s.elapsed-persisted>=2)save()
      if(v.spin&&!v.spin.drag){
        v.spin.delta*=Math.exp(-17*dt)
        if(abs(v.spin.delta)<.002)v.spin=null
      }
      if(v.shake>0)v.shake=max(0,v.shake-dt)
      if(v.t>v.until)v.message=null
      if(v.t>v.tapUntil)v.tap=null
    }
    if(v.scene==='leaving'&&v.t-shutAt>1.53)screen('escape')
    render()
  }
  connectControls(v,{activate,render,turn,inform,say,save})
  render()
  requestAnimationFrame(animate)
})()
