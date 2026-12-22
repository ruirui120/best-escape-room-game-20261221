'use strict'
const Sound = (() => {
  let ctx, master, wind, surf, noise, muted, quiet
  function unlock(off) {
    muted=off
    if(off)return
    if(ctx){if(ctx.state==='suspended')ctx.resume().catch(()=>{});return}
    if(!window.AudioContext)return
    try {
      ctx=new AudioContext()
      master=ctx.createGain()
      master.gain.value=.46
      master.connect(ctx.destination)
      noise=ctx.createBuffer(1,ctx.sampleRate*4,ctx.sampleRate)
      const data=noise.getChannelData(0),r=Shift.random(230)
      for(let i=0;i<data.length;i++)data[i]=2*r()-1
      wind=windLayer(359, .17, .27,1.25)
      surf=windLayer(1460, .054, .082,.47)
    }catch {ctx=null}
  }
  function windLayer(freq,peak,rate,q) {
    const source=ctx.createBufferSource(),filter=ctx.createBiquadFilter()
    source.buffer=noise;source.loop=true
    filter.type='bandpass'
    filter.frequency.value=freq
    filter.Q.value=q
    const gain=ctx.createGain()
    gain.gain.value=peak
    source.connect(filter).connect(gain).connect(master)
    const wave=ctx.createOscillator(),depth=ctx.createGain()
    wave.frequency.value=rate;depth.gain.value=freq*.49
    wave.connect(depth).connect(filter.frequency)
    source.start();wave.start()
    return gain
  }
  function volume(off,paused) {
    muted=off;quiet=paused
    if(ctx)master.gain.setTargetAtTime(off?0:paused?.095:.46,ctx.currentTime,.04)
  }
  function strike(hz,end,duration,level,delay=0,type='sine'){
    const t=ctx.currentTime+delay, env=ctx.createGain(),o=ctx.createOscillator()
    o.type=type
    o.frequency.setValueAtTime(hz,t)
    o.frequency.exponentialRampToValueAtTime(end,t+duration)
    env.gain.setValueAtTime(.001,t)
    env.gain.exponentialRampToValueAtTime(level,t+.007)
    env.gain.exponentialRampToValueAtTime(.0001,t+duration)
    o.connect(env).connect(master)
    o.start(t);o.stop(t+duration+.02)
  }
  function rumble(freq,length,level,delay=0) {
    const t=ctx.currentTime+delay,source=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),env=ctx.createGain()
    filter.type='lowpass';filter.frequency.value=freq
    source.buffer=noise
    env.gain.setValueAtTime(.0001,t)
    env.gain.exponentialRampToValueAtTime(level,t+length*.12)
    env.gain.exponentialRampToValueAtTime(.001,t+length)
    source.connect(filter).connect(env).connect(master)
    source.start(t);source.stop(t+length+.02)
  }
  function play(name) {
    if(!ctx||muted)return
    switch(name){
      case 'thunder':
        if(!quiet){rumble(118,3.2,3);rumble(225,1.6,1.45,.42);strike(54,28,2.2,.19,.33)}
        break
      case 'creak':
        if(!quiet)for(let i=0;i<9;i++)strike(155+i*9,152,.23,.045,i*.058,'triangle')
        break
      case 'error':strike(155,99,.23,.3);strike(117,70,.45,.29,.14,'triangle');break
      case 'turn':
        rumble(2600,.12,.27)
        strike(430,227,.17,.16,0,'triangle')
        strike(905,732,.09,.12,.035);break
      case 'paper':rumble(4200,.26,.18);rumble(2200,.17,.22,.065);break
      case 'key':strike(1015,1100,.16,.07);strike(299,97,.16,.24,0,'triangle');break
      case 'oil':for(let i=0;i<6;i++)strike(232+i*64,399+i*66,.165,.095,i*.07);rumble(1900,.68,.4);break
      case 'clunk':rumble(670,.36,.9);strike(132,59,.31,.41);strike(284,80,.26,.3,.12);break
      case 'escape':
      case 'unlock':
        play('clunk')
        ;(name==='escape'?[261.63,392,523.25,659.25,784,1046.5]:[493.88,659.25,987.76]).forEach((n,i)=>{
          strike(n,n,1.63,.19,.17*i+.24);strike(n*2.01,n*2,.7,.04,.17*i+.24)
        })
        break
      default:strike(603,312,.11,.1);rumble(2000,.08,.11)
    }
  }
  return {unlock,volume,play}
})()
