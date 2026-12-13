// A short, original sleigh-bell jingle played only after the gift is opened.
export function playGiftBellSound() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext
  if (!AudioContextClass) return () => {}

  let context
  try { context = new AudioContextClass() } catch { return () => {} }

  const master = context.createGain()
  master.gain.value = 0.16
  master.connect(context.destination)
  const start = context.currentTime + 0.015

  function ring(offset, pitch, strength) {
    const partials = [
      [1, 0.65, 0.42],
      [1.48, 0.22, 0.33],
      [2.16, 0.11, 0.24],
      [3.37, 0.045, 0.16],
    ]
    for (const [ratio, level, decay] of partials) {
      const oscillator = context.createOscillator()
      const envelope = context.createGain()
      const at = start + offset
      oscillator.type = 'sine'
      oscillator.frequency.setValueAtTime(pitch * ratio, at)
      envelope.gain.setValueAtTime(0.0001, at)
      envelope.gain.exponentialRampToValueAtTime(strength * level, at + 0.003)
      envelope.gain.exponentialRampToValueAtTime(0.0001, at + decay)
      oscillator.connect(envelope).connect(master)
      oscillator.start(at)
      oscillator.stop(at + decay + 0.01)
    }
  }

  ring(0, 1047, 0.8)
  ring(0.18, 1175, 0.7)
  ring(0.37, 1319, 0.9)
  ring(0.53, 1568, 0.5)

  let stopped = false
  let endTimer
  function stop() {
    if (stopped) return
    stopped = true
    window.clearTimeout(endTimer)
    void context.close().catch(() => {})
  }
  endTimer = window.setTimeout(stop, 1450)
  void context.resume().catch(stop)
  return stop
}
