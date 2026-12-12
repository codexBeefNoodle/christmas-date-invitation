// Original holiday orchestral miniature, synthesized locally with Web Audio.
const stepSeconds = 0.25
const melody = [
  659, 784, 880, 784, 659, 587, 523, 0,
  587, 659, 784, 659, 587, 523, 493.88, 0,
  523, 659, 698.46, 784, 698.46, 659, 587, 0,
  587, 784, 880, 784, 698.46, 587, 523, 0,
  659, 784, 988, 880, 784, 659, 587, 0,
  523, 659, 784, 880, 784, 659, 523, 0,
  587, 698.46, 880, 784, 698.46, 587, 523, 0,
  587, 784, 880, 988, 880, 784, 659, 523,
]

const chords = [
  [261.63, 329.63, 392],
  [220, 261.63, 329.63],
  [174.61, 220, 261.63],
  [196, 246.94, 293.66],
  [164.81, 196, 246.94],
  [220, 261.63, 329.63],
  [146.83, 174.61, 220],
  [196, 246.94, 293.66],
]

export async function startChristmasMusic() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext
  if (!AudioContextClass) throw new Error('This browser does not support audio playback')

  const context = new AudioContextClass()
  const master = context.createGain()
  master.gain.value = 0.22
  master.connect(context.destination)

  function tone(frequency, start, duration, level, instrument) {
    const oscillator = context.createOscillator()
    const envelope = context.createGain()
    oscillator.type = instrument === 'strings' ? 'sawtooth' : instrument === 'flute' ? 'triangle' : 'sine'
    oscillator.frequency.value = frequency

    const attack = instrument === 'strings' ? 0.32 : instrument === 'flute' ? 0.08 : 0.012
    const release = instrument === 'strings' ? 0.42 : instrument === 'flute' ? 0.18 : 0.32
    envelope.gain.setValueAtTime(0.0001, start)
    envelope.gain.linearRampToValueAtTime(level, start + attack)
    envelope.gain.setValueAtTime(level, start + duration - release)
    envelope.gain.exponentialRampToValueAtTime(0.0001, start + duration)

    if (instrument === 'strings') {
      const filter = context.createBiquadFilter()
      filter.type = 'lowpass'
      filter.frequency.value = 980
      oscillator.connect(filter).connect(envelope)
    } else {
      oscillator.connect(envelope)
    }
    envelope.connect(master)
    oscillator.start(start)
    oscillator.stop(start + duration + 0.02)
  }

  function chime(frequency, start, level = 0.11) {
    tone(frequency, start, 0.72, level, 'chime')
    tone(frequency * 2, start, 0.36, level * 0.12, 'chime')
  }

  function playPhrase() {
    const start = context.currentTime + 0.08
    melody.forEach((note, index) => {
      const time = start + index * stepSeconds
      const chord = chords[Math.floor(index / 8)]

      if (index % 8 === 0) {
        chord.forEach((frequency) => tone(frequency, time, 2.12, 0.055, 'strings'))
        tone(chord[0] / 2, time, 1.7, 0.1, 'flute')
      }
      if (index % 2 === 0) chime(chord[(index / 2) % 3] * 2, time, 0.055)
      if (note) {
        tone(note, time, index % 8 === 7 ? 0.62 : 0.42, 0.16, 'flute')
        if (index % 4 === 0) chime(note * 2, time, 0.075)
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

  const interval = window.setInterval(playPhrase, melody.length * stepSeconds * 1000)
  return () => {
    window.clearInterval(interval)
    master.gain.setTargetAtTime(0.0001, context.currentTime, 0.08)
    window.setTimeout(() => context.close(), 300)
  }
}
