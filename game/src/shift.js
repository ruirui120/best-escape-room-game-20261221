'use strict'
const Shift = (() => {
  const symbols = ['Anchor', 'Moon', 'Star', 'Wave', 'Sun', 'Diamond']
  const colours = ['Crimson', 'Jade', 'Amber']
  const items = {
    chart: 'Tide chart', log: 'Logbook', flags: 'Signals',
    oil: 'Lamp oil', crank: 'Crank', key: 'Brass key'
  }
  const locks = ['Oil store', 'Lens dial', 'Floor hatch']
  const hours = [12, 2, 4, 6, 8, 10]
  const mod = n => (n % 6 + 6) % 6
  function random(seed) {
    let s = 17
    for (const c of String(seed)) s = Math.imul(s ^ c.charCodeAt(0), 16777619)
    return () => {
      s = (s + 0x6D2B79F5) | 0
      let z = Math.imul(s ^ s >>> 15, 1 | s)
      z ^= z + Math.imul(z ^ z >>> 7, 61 | z)
      return ((z ^ z >>> 14) >>> 0) / 4294967296
    }
  }
  function makeClues(seed, storm) {
    const rand = random(seed + (storm ? '/gale' : '/watch'))
    function mix(values) {
      const pool = values.slice()
      for (let i = pool.length - 1; i; i--) {
        const j = Math.floor(rand() * (i + 1))
        ;[pool[i], pool[j]] = [pool[j], pool[i]]
      }
      return pool
    }
    const six = [0, 1, 2, 3, 4, 5]
    const high = mix([6, 7, 8, 9]), low = mix([1, 2, 3, 4])
    const heights = six.map(i => (i % 2 ? low : high).pop())
    const marks = mix(six).slice(0, 4).sort((a,b) => b - a)
    const code = marks.map(i => heights[i]).join('')
    const flags = mix(six).slice(0, 3)
    const clock = mix(six)
    const stamps = mix(six).slice(0, 3)
    const tumblers = stamps.map(i => clock[i])
    const scramble = values => values.map(v => mod(v + 1 + Math.floor(rand() * 5)))
    return { heights, marks, code, flags, clock, stamps, tumblers,
      rings: scramble(flags), wheels: scramble(tumblers) }
  }
  function start(seed, storm = false) {
    const clues = makeClues(seed, storm)
    return {
      seed, storm, elapsed: 0, fuel: 100, hints: [0, 0, 0], inventory: [],
      stage: 0, trimmed: false, inserted: false, armed: false, clockSeen: false,
      rings: clues.rings, wheels: clues.wheels, digits: '', dry: 0
    }
  }
  function collect(s, ...found) {
    for (const item of found) if (!s.inventory.includes(item)) s.inventory.push(item)
  }
  function openOilStore(s, clues) {
    if (s.stage !== 0 || s.digits !== clues.code) return false
    s.stage++
    collect(s, 'oil', 'crank')
    return true
  }
  function trimWick(s) {
    if (!s.inventory.includes('oil')) return false
    s.fuel = 100
    s.trimmed = true
    return true
  }
  function alignLens(s, clues) {
    if (s.stage !== 1 || !s.trimmed || !s.fuel || !s.rings.every((v,i) => v === clues.flags[i])) return false
    s.stage++
    collect(s, 'key')
    return true
  }
  function releaseHatch(s, clues) {
    if (s.stage !== 2 || !s.inserted || !s.armed || !s.fuel) return false
    if (!s.wheels.every((v,i) => v === clues.tumblers[i])) return false
    s.stage++
    return true
  }
  function tick(s, dt) {
    const capacity = s.storm ? 150 : 420
    const litFor = capacity * s.fuel / 100
    s.elapsed += dt
    s.fuel = Math.max(0, (litFor - dt) * 100 / capacity)
    s.dry += Math.max(0, dt - litFor)
  }
  function duration(seconds) {
    const two = n => String(Math.floor(n)).padStart(2, '0')
    return two(seconds / 60) + ':' + two(seconds % 60)
  }
  function results(s) {
    const hints = s.hints.reduce((a,b) => a+b, 0)
    const score = Math.max(0, 1000 - Math.floor(s.elapsed) - hints * 60 - Math.floor(s.dry))
    const grade = score >= 820 ? 'S' : score >= 680 ? 'A' : score >= 520 ? 'B' : score >= 360 ? 'C' : 'D'
    return { hints, score, grade }
  }
  function hintsFor(s, c) {
    return [
      ['The paper pinned above the desk has six tide readings.',
       'Use only the four red circles. Read heights from right to left.',
       'Enter ' + c.code.split('').join('  ') + ' on the oil store keypad.'],
      ['Select lamp oil and touch the glass. Then look up at the flags.',
       'At the top of each ring, match the symbol on the flag of its colour.',
       'Outside in, set ' + c.flags.map(i => symbols[i]).join(' · ') + '.'],
      ['Fit both tools from your inventory. Read the hours on the key.',
       'Find each hour on the wall clock. Copy its symbol in key order.',
       'From the left, set ' + c.tumblers.map(i => symbols[i]).join(' · ') + '.'],
      ['The chains are off. Open the iron door on the right.']
    ][s.stage]
  }
  const prefix = 'brinewatch.2.'
  function read(key, fallback = null) {
    try { return JSON.parse(localStorage.getItem(prefix + key)) ?? fallback }
    catch { return fallback }
  }
  function write(key, value) {
    try { localStorage.setItem(prefix + key, JSON.stringify(value)); return true }
    catch { return false }
  }
  function resume() {
    const s = read('watch')
    if (!s || !Array.isArray(s.inventory) || !s.rings || !s.wheels || !s.hints || !Number.isFinite(s.elapsed)) return null
    return s
  }
  function best(s, record = false) {
    const key = s.storm ? 'gale' : 'normal'
    const last = read(key)
    if (record && (last === null || s.elapsed < last)) {
      write(key, s.elapsed)
      return s.elapsed
    }
    return last
  }
  return { makeClues, random, start, collect, openOilStore, trimWick, alignLens,
    releaseHatch, tick, duration, results, hintsFor, symbols, hours, items, locks,
    colours, mod, read, write, resume, best }
})()
