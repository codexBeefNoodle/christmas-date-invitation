// An original, softly picked Christmas pop theme. No downloaded audio is used.
const beat = 60 / 84
const hz = (midi) => 440 * 2 ** ((midi - 69) / 12)
const progression = [
  { bass: 43, pick: [55, 62, 59, 62], melody: [74, 0, 76, 0, 79, 76, 74, 0] },
  { bass: 42, pick: [54, 62, 57, 62], melody: [71, 0, 74, 0, 76, 74, 71, 0] },
  { bass: 40, pick: [52, 59, 55, 59], melody: [72, 0, 74, 76, 74, 0, 71, 0] },
  { bass: 36, pick: [48, 55, 52, 55], melody: [67, 0, 71, 0, 72, 74, 72, 0] },
  { bass: 45, pick: [57, 64, 60, 64], melody: [76, 0, 79, 0, 81, 79, 76, 0] },
  { bass: 38, pick: [50, 57, 54, 57], melody: [74, 0, 76, 0, 79, 76, 74, 0] },
  { bass: 43, pick: [55, 62, 59, 62], melody: [71, 0, 74, 76, 74, 0, 71, 0] },
  { bass: 38, pick: [50, 57, 54, 57], melody: [69, 0, 71, 0, 74, 0, 0, 0] },
]

export async function startChristmasMusic() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext
  if (!AudioContextClass) throw new Error('This browser does not support audio playback')
  const context = new AudioContextClass()
  const master = context.createGain()
  master.gain.value = .22
  master.connect(context.destination)

  const room = context.createDelay(.4)
  const feedback = context.createGain()
  const roomLevel = context.createGain()
  room.delayTime.value = .22
  feedback.gain.value = .15
  roomLevel.gain.value = .12
  room.connect(feedback).connect(room)
  room.connect(roomLevel).connect(master)

  const plucks = new Map()
  function pluckBuffer(midi) {
    if (plucks.has(midi)) return plucks.get(midi)
    const rate = context.sampleRate
    const length = Math.floor(rate * 1.4)
    const buffer = context.createBuffer(1, length, rate)
    const data = buffer.getChannelData(0)
    const frequency = hz(midi)
    let body = 0
    for (let i = 0; i < length; i++) {
      const time = i / rate
      const phase = 2 * Math.PI * frequency * time
      const harmonics = Math.sin(phase) * .72 + Math.sin(phase * 2) * .3 + Math.sin(phase * 3) * .12
      body = body * .9 + (Math.random() * 2 - 1) * .1
      data[i] = (harmonics + body * .1) * (1 - Math.exp(-time * 600)) * Math.exp(-time * 5.5)
    }
    plucks.set(midi, buffer)
    return buffer
  }

  function pluck(midi, at, level = .12) {
    const source = context.createBufferSource()
    const gain = context.createGain()
    source.buffer = pluckBuffer(midi)
    gain.gain.value = level
    source.connect(gain).connect(master)
    gain.connect(room)
    source.start(at)
  }

  function tone(midi, at, duration, level, type = 'sine') {
    const oscillator = context.createOscillator()
    const gain = context.createGain()
    oscillator.type = type
    oscillator.frequency.setValueAtTime(hz(midi), at)
    gain.gain.setValueAtTime(.0001, at)
    gain.gain.linearRampToValueAtTime(level, at + .025)
    gain.gain.exponentialRampToValueAtTime(.0001, at + duration)
    oscillator.connect(gain).connect(master)
    gain.connect(room)
    oscillator.start(at)
    oscillator.stop(at + duration + .02)
  }

  function bell(midi, at) {
    tone(midi, at, 1.25, .035)
    tone(midi + 12, at, .7, .01)
  }

  function playPhrase() {
    progression.forEach(({ pick }) => pick.forEach(pluckBuffer))
    const start = context.currentTime + .08
    progression.forEach(({ bass, pick, melody }, bar) => {
      const barStart = start + bar * 4 * beat
      tone(bass, barStart, 1.3, .11)
      tone(bass + 7, barStart + 2 * beat, 1.05, .07)
      for (let step = 0; step < 8; step++) {
        const at = barStart + step * beat / 2
        const pitch = pick[[0, 1, 2, 1, 0, 3, 2, 1][step]]
        pluck(pitch, at, step === 0 || step === 4 ? .14 : .085)
        if (melody[step]) tone(melody[step], at, step === 6 ? .48 : .36, .054, 'triangle')
      }
      if (bar === 0 || bar === 4) bell(pick[3] + 24, barStart)
      if (bar === 3 || bar === 7) bell(pick[3] + 24, barStart + 3.5 * beat)
    })
  }

  try {
    const resumed = await Promise.race([
      context.resume().then(() => context.state === 'running').catch(() => false),
      new Promise((resolve) => window.setTimeout(() => resolve(false), 600)),
    ])
    if (!resumed) throw new Error('Audio playback needs a user gesture')
    playPhrase()
  } catch (error) {
    void context.close().catch(() => {})
    throw error
  }

  const interval = window.setInterval(playPhrase, progression.length * 4 * beat * 1000)
  return () => {
    window.clearInterval(interval)
    master.gain.setTargetAtTime(.0001, context.currentTime, .08)
    window.setTimeout(() => context.close(), 300)
  }
}
