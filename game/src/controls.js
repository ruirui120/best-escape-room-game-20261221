'use strict'
function connectControls(v,actions) {
  const {activate,render,turn,inform}=actions
  let mouse=null,drag=null
  const clear=()=>{v.focus=null;v.hover=null;v.pressed=null}
  function focus(id){
    v.focus=id
    v.hover=null
    const item=UI.controls.find(c=>c.id===id)
    if(item)inform(item.name)
  }
  function locate(e) {
    const b=canvas.getBoundingClientRect()
    return [(e.clientX-b.left)*1280/b.width,(e.clientY-b.top)*720/b.height]
  }
  const angle=([x,y])=>Math.atan2(y-353,x-432)
  function beginInput(){
    if(v.still)v.still=false
    Sound.unlock(v.muted)
  }
  function move(e) {
    const xy=locate(e)
    const last=v.focus||v.hover
    v.focus=null
    const hotspot=UI.target(...xy)
    v.hover=hotspot?.id
    if(drag){
      const a=angle(xy)
      const delta=a-drag.last
      drag.last=a
      drag.total+=Math.atan2(sin(delta),cos(delta))
      const stops=round(drag.total/(PI/3))
      if(drag.stops!==stops){
        turn(drag.ring,drag.stops-stops,true)
        drag.stops=stops
      }
      if(abs(drag.total)>.09)drag.moved=true
      v.spin={ring:drag.ring,delta:drag.total-stops*PI/3,drag:true}
    }
    canvas.style.cursor=drag?'grabbing':hotspot?.ring!=null?'grab':hotspot?'pointer':'default'
    if(!v.still&&!drag&&v.hover!==last)render()
  }
  canvas.addEventListener('pointermove',move)
  canvas.addEventListener('pointerleave',()=>{
    if(!drag)v.hover=null
  })
  canvas.addEventListener('pointerdown',e=>{
    if(e.button!==0)return
    beginInput()
    canvas.focus({preventScroll:true})
    canvas.setPointerCapture(e.pointerId)
    const xy=locate(e),hit=UI.target(...xy)
    v.focus=null;v.pressed=v.hover=hit?.id
    mouse=xy
    if(hit?.ring!=null){
      v.ring=hit.ring
      drag={ring:hit.ring,last:angle(xy),total:0,stops:0,moved:false}
      v.spin=null
    }
    render()
  })
  canvas.addEventListener('pointerup',e=>{
    if(e.button!==0||!mouse)return
    const xy=locate(e),hit=UI.target(...xy),was=v.pressed
    v.pressed=null
    if(drag){
      if(!drag.moved){
        const jump=round((angle(mouse)+PI/2)/(PI/3))
        v.spin=null
        turn(drag.ring,jump>3?jump-6:jump)
      }else if(v.spin){
        v.spin.drag=false
      }
      drag=null
    }else if(was&&was===hit?.id){
      activate(was)
    }else if(!hit&&!was&&!v.panel&&!v.overlay){
      v.selected=null;v.message=null
    }
    mouse=null
    render()
  })
  canvas.addEventListener('pointercancel',()=>{
    drag=null;mouse=null;v.spin=null;clear()
  })
  function step(list,d) {
    if(!list.length)return
    let i=list.findIndex(o=>o.id===v.focus)
    if(i===-1)i=d>0?-d:-d-1
    focus(list[(i+d+list.length)%list.length].id)
  }
  function enter(){
    if(v.focus&&UI.controls.some(o=>o.id===v.focus))return activate(v.focus)
    if(v.overlay)return activate(v.overlay==='hint'&&UI.controls.some(o=>o.id==='reveal')?'reveal':'dismiss')
    if(v.scene==='title')return activate(v.saved?'resume':'begin')
    if(v.scene==='escape')return activate('again')
    if(v.scene!=='play')return
    if(!v.panel)return activate(v.s.stage===3?'door':'log')
    const first=['submit','refill','return','go-keypad','go-hatch','go-dial','close']
    activate(first.find(id=>UI.controls.some(o=>o.id===id)))
  }
  function arrow(key) {
    const horizontal=key==='ArrowRight'||key==='ArrowLeft'
    const inc=key==='ArrowLeft'||key==='ArrowUp'?-1:1
    if(!v.overlay&&v.scene==='title'&&!v.saved&&horizontal)return activate(inc>0?'storm':'classic')
    if(!v.overlay&&v.scene==='play'){
      if(!v.panel)return step(UI.controls.filter(c=>UI.spots.some(s=>s[0]===c.id)),inc)
      if(v.panel==='dial'&&UI.controls.some(o=>o.ring!=null)){
        clear()
        if(horizontal)turn(v.ring,-inc)
        else v.ring=(v.ring+inc+3)%3
        return
      }
      if(v.panel==='hatch'&&v.s.stage===2){
        clear()
        if(horizontal)v.wheel=(v.wheel+inc+3)%3
        else activate((inc===1?'next-':'prev-')+v.wheel)
        return
      }
      if(v.panel==='keypad'&&!v.s.stage){
        const list=UI.controls.filter(c=>c.id.startsWith('digit-')||['delete','submit'].includes(c.id))
        return step(list,inc*(horizontal?1:3))
      }
    }
    step(UI.controls,inc)
  }
  window.addEventListener('keydown',e=>{
    if(e.ctrlKey||e.metaKey||e.altKey||drag)return
    const k=e.key.toLowerCase(),arrowKey=e.key.startsWith('Arrow')
    if(!arrowKey&&!['tab',' ','enter','escape','m','h','i','?','f1','p','backspace','delete'].includes(k)&&!/^\d$/.test(k))return
    e.preventDefault()
    if(e.repeat&&!arrowKey&&k!=='backspace')return
    beginInput()
    if(k==='tab')step(UI.controls,e.shiftKey?-1:1)
    else if(k==='enter'||k===' ')enter()
    else if(k==='escape')activate('escape')
    else if(k==='m')activate('audio')
    else if(k==='f1'||k==='?')activate('help')
    else if(k==='p')activate('pause')
    else if(k==='h')activate('hint')
    else if(arrowKey)arrow(e.key)
    else if(v.scene==='play'&&!v.overlay){
      if(k==='i'){
        const inv=UI.controls.filter(c=>c.id.startsWith('item-'))
        if(inv.length)step(inv,e.shiftKey?-1:1)
        else actions.say('Inventory empty. Inspect the desk and chart.')
      }else if(v.panel==='keypad'&&!v.s.stage){
        clear()
        if(/^\d$/.test(k))activate('digit-'+k)
        if(k==='backspace'||k==='delete')activate('delete')
      }
    }
    render()
  })
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden&&v.scene==='play'&&!v.overlay&&!v.still)activate('pause')
    actions.save()
    render()
  })
  window.addEventListener('pagehide',actions.save)
}
