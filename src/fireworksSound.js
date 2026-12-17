// Short, original firework pops. One AudioContext is shared by the whole show.
export function playFireworksSound() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext
  if (!AudioContextClass) return { burst() {}, stop() {} }

  let context
  try { context = new AudioContextClass() } catch { return { burst() {}, stop() {} } }

  const master = context.createGain()
  master.gain.value = 0.22
  master.connect(context.destination)

  const noiseBuffer = context.createBuffer(1, Math.round(context.sampleRate * 0.42), context.sampleRate)
  const samples = noiseBuffer.getChannelData(0)
  for (let index = 0; index < samples.length; index += 1) samples[index] = Math.random() * 2 - 1

  let stopped = false
  function burst(strength = 1) {
    if (stopped || context.state === 'closed') return
    const at = context.currentTime + 0.005

    const thump = context.createOscillator()
    const thumpGain = context.createGain()
    thump.type = 'sine'
    thump.frequency.setValueAtTime(180, at)
    thump.frequency.exponentialRampToValueAtTime(72, at + 0.3)
    thumpGain.gain.setValueAtTime(0.0001, at)
    thumpGain.gain.exponentialRampToValueAtTime(0.38 * strength, at + 0.009)
    thumpGain.gain.exponentialRampToValueAtTime(0.0001, at + 0.34)
    thump.connect(thumpGain).connect(master)
    thump.start(at)
    thump.stop(at + 0.35)

    // This short midrange tap stays audible on small phone speakers.
    const tap = context.createOscillator()
    const tapGain = context.createGain()
    tap.type = 'triangle'
    tap.frequency.setValueAtTime(390, at)
    tap.frequency.exponentialRampToValueAtTime(175, at + 0.17)
    tapGain.gain.setValueAtTime(0.0001, at)
    tapGain.gain.exponentialRampToValueAtTime(0.15 * strength, at + 0.004)
    tapGain.gain.exponentialRampToValueAtTime(0.0001, at + 0.19)
    tap.connect(tapGain).connect(master)
    tap.start(at)
    tap.stop(at + 0.2)

    const crackle = context.createBufferSource()
    const filter = context.createBiquadFilter()
    const crackleGain = context.createGain()
    crackle.buffer = noiseBuffer
    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(1500, at)
    filter.frequency.exponentialRampToValueAtTime(230, at + 0.27)
    crackleGain.gain.setValueAtTime(0.0001, at)
    crackleGain.gain.exponentialRampToValueAtTime(0.24 * strength, at + 0.005)
    crackleGain.gain.exponentialRampToValueAtTime(0.0001, at + 0.3)
    crackle.connect(filter).connect(crackleGain).connect(master)
    crackle.start(at)
    crackle.stop(at + 0.31)
  }

  function stop() {
    if (stopped) return
    stopped = true
    void context.close().catch(() => {})
  }

  void context.resume().catch(stop)
  return { burst, stop }
}
