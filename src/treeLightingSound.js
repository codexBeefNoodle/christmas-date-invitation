// A brief ascending chime that ends with the tree-lighting animation.
export function playTreeLightingSound() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext
  if (!AudioContextClass) return () => {}

  const context = new AudioContextClass()
  const master = context.createGain()
  const duration = 2.8
  const start = context.currentTime + 0.02
  master.gain.setValueAtTime(0.16, start)
  master.gain.setValueAtTime(0.16, start + duration - 0.32)
  master.gain.exponentialRampToValueAtTime(0.0001, start + duration)
  master.connect(context.destination)

  function chime(frequency, offset, length, strength) {
    for (const [harmonic, level] of [[1, 1], [2, 0.22]]) {
      const oscillator = context.createOscillator()
      const envelope = context.createGain()
      const noteStart = start + offset
      oscillator.type = 'sine'
      oscillator.frequency.value = frequency * harmonic
      envelope.gain.setValueAtTime(0.0001, noteStart)
      envelope.gain.exponentialRampToValueAtTime(strength * level, noteStart + 0.012)
      envelope.gain.exponentialRampToValueAtTime(0.0001, noteStart + length)
      oscillator.connect(envelope).connect(master)
      oscillator.start(noteStart)
      oscillator.stop(noteStart + length + 0.02)
    }
  }

  const risingNotes = [784, 880, 988, 1175, 1319, 1568, 1760, 2093]
  risingNotes.forEach((note, index) => {
    chime(note, index * 0.29, 0.56, 0.27)
  })
  chime(523.25, 0, 1.4, 0.1)
  chime(659.25, 0.6, 1.3, 0.08)
  chime(1046.5, 2.15, 0.62, 0.15)

  let finished = false
  let endTimer
  const stop = () => {
    if (finished) return
    finished = true
    window.clearTimeout(endTimer)
    void context.close().catch(() => {})
  }
  endTimer = window.setTimeout(stop, duration * 1000)
  void context.resume().catch(stop)
  return stop
}
