// Original acoustic holiday pop loop, synthesized locally with Web Audio.
const beat = 60 / 96
const bars = [
  [[55, 59, 62, 67], 43, [74, 0, 76, 79, 76, 74, 71, 0]],
  [[52, 55, 59, 64], 40, [71, 0, 74, 76, 74, 71, 67, 0]],
  [[48, 52, 55, 60], 36, [72, 0, 74, 76, 79, 76, 74, 0]],
  [[50, 54, 57, 62], 38, [69, 0, 71, 74, 76, 74, 71, 0]],
  [[55, 59, 62, 67], 43, [74, 76, 79, 0, 81, 79, 76, 0]],
  [[52, 55, 59, 64], 40, [76, 74, 71, 0, 74, 76, 79, 0]],
  [[45, 48, 52, 57], 33, [72, 74, 76, 0, 79, 76, 72, 0]],
  [[50, 54, 57, 62], 38, [74, 72, 71, 0, 69, 71, 74, 0]],
]
const hz = (midi) => 440 * 2 ** ((midi - 69) / 12)

export async function startChristmasMusic() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext
  if (!AudioContextClass) throw new Error('This browser does not support audio playback')
  const context = new AudioContextClass()
  const master = context.createGain()
  master.gain.value = 0.22
  master.connect(context.destination)

  function note(midi, start, duration, level, kind = 'pluck') {
    const oscillator = context.createOscillator()
    const envelope = context.createGain()
    const filter = context.createBiquadFilter()
    oscillator.type = kind === 'bass' ? 'sine' : 'triangle'
    oscillator.frequency.setValueAtTime(hz(midi), start)
    filter.type = 'lowpass'
    filter.frequency.value = kind === 'pluck' ? 1900 : kind === 'lead' ? 2400 : 500
    envelope.gain.setValueAtTime(0.0001, start)
    envelope.gain.linearRampToValueAtTime(level, start + (kind === 'lead' ? .035 : .006))
    envelope.gain.exponentialRampToValueAtTime(0.0001, start + duration)
    oscillator.connect(filter).connect(envelope).connect(master)
    oscillator.start(start)
    oscillator.stop(start + duration + .02)
  }

  const noiseBuffer = context.createBuffer(1, Math.floor(context.sampleRate * .18), context.sampleRate)
  const noise = noiseBuffer.getChannelData(0)
  for (let i = 0; i < noise.length; i++) noise[i] = Math.random() * 2 - 1

  function percussion(start, kind) {
    const source = context.createBufferSource()
    const filter = context.createBiquadFilter()
    const envelope = context.createGain()
    source.buffer = noiseBuffer
    filter.type = kind === 'bell' ? 'highpass' : 'bandpass'
    filter.frequency.value = kind === 'bell' ? 6500 : 1450
    envelope.gain.setValueAtTime(kind === 'bell' ? .037 : .065, start)
    envelope.gain.exponentialRampToValueAtTime(.0001, start + (kind === 'bell' ? .11 : .095))
    source.connect(filter).connect(envelope).connect(master)
    source.start(start)
    source.stop(start + .14)
  }

  function strum(chord, start, soft = false) {
    chord.forEach((pitch, index) => note(pitch, start + index * .018, .48, soft ? .032 : .052))
  }

  function playPhrase() {
    const start = context.currentTime + .08
    bars.forEach(([chord, bass, lead], barIndex) => {
      const at = start + barIndex * 4 * beat
      note(bass, at, 1.2, .13, 'bass')
      note(bass + 7, at + 2 * beat, .85, .085, 'bass')
      strum(chord, at)
      strum(chord, at + 1.5 * beat, true)
      strum(chord, at + 2.5 * beat)
      strum(chord, at + 3.5 * beat, true)
      lead.forEach((pitch, step) => {
        if (pitch) note(pitch, at + step * beat / 2, step % 2 ? .24 : .34, .085, 'lead')
      })
      for (let step = 0; step < 8; step++) {
        percussion(at + step * beat / 2, 'bell')
        if (step === 2 || step === 6) percussion(at + step * beat / 2, 'tap')
      }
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

  const interval = window.setInterval(playPhrase, bars.length * 4 * beat * 1000)
  return () => {
    window.clearInterval(interval)
    master.gain.setTargetAtTime(0.0001, context.currentTime, 0.08)
    window.setTimeout(() => context.close(), 300)
  }
}
