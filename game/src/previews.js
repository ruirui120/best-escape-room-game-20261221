'use strict'
// Reproduce particular instants without replacing the player's watch or records.
function previewShift(v,shot,seed) {
  const s=Shift.start(seed), c=Shift.makeClues(seed,false)
  Object.assign(v,{s,c,scene:'play',saved:null,best:null,storm:false,muted:false,still:true,t:7.68})
  if(shot==='title'){
    v.t=7.4;v.scene='title'
    return
  }
  Shift.collect(s,'log','chart')
  Shift.tick(s,52)
  s.digits=c.code.slice(0,2)
  if(shot==='keypad'){v.panel='keypad';return}
  s.digits=c.code
  Shift.openOilStore(s,c)
  Shift.tick(s,12)
  Shift.trimWick(s)
  Shift.collect(s,'flags')
  Shift.tick(s,93)
  if(shot==='cover')return
  s.rings=c.flags.slice()
  Shift.alignLens(s,c)
  s.inserted=s.armed=s.clockSeen=true
  s.wheels=c.tumblers.slice()
  Shift.tick(s,81)
  Shift.releaseHatch(s,c)
  v.best=s.elapsed
  v.scene='escape';v.t=4.8
}
