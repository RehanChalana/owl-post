import type { MusicId, OwlId } from '../../shared/constants'

type EngineState = {
  ctx: AudioContext
  master: GainNode
  delayL: DelayNode
  delayR: DelayNode
  timer: number | null
  ambientNodes: AudioNode[]
  track: MusicId
  step: number
}

let engine: EngineState | null = null
const listeners = new Set<() => void>()

function notify() {
  for (const listener of listeners) listener()
}

export function subscribeAudio(listener: () => void): () => void {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function getPlayingTrack(): MusicId | null {
  return engine ? engine.track : null
}

function createNoiseBuffer(ctx: AudioContext, seconds = 3, brown = true): AudioBuffer {
  const length = Math.floor(ctx.sampleRate * seconds)
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate)
  const data = buffer.getChannelData(0)
  let last = 0
  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1
    if (brown) {
      last = (last + 0.03 * white) / 1.03
      data[i] = last * 2.8
    } else {
      data[i] = white * 0.4
    }
  }
  return buffer
}

function getOrCreateContext(track: MusicId): EngineState {
  const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
  const ctx = new Ctx()

  const master = ctx.createGain()
  master.gain.setValueAtTime(0.0001, ctx.currentTime)
  master.gain.exponentialRampToValueAtTime(0.32, ctx.currentTime + 0.65)
  master.connect(ctx.destination)

  // Warm hall echo bus
  const delayL = ctx.createDelay(1.0)
  const delayR = ctx.createDelay(1.0)
  delayL.delayTime.value = 0.28
  delayR.delayTime.value = 0.41

  const fbL = ctx.createGain()
  const fbR = ctx.createGain()
  fbL.gain.value = 0.34
  fbR.gain.value = 0.3

  const wetFilter = ctx.createBiquadFilter()
  wetFilter.type = 'lowpass'
  wetFilter.frequency.value = 2600

  delayL.connect(fbL)
  fbL.connect(delayR)
  delayR.connect(fbR)
  fbR.connect(delayL)

  delayL.connect(wetFilter)
  delayR.connect(wetFilter)
  wetFilter.connect(master)

  return {
    ctx,
    master,
    delayL,
    delayR,
    timer: null,
    ambientNodes: [],
    track,
    step: 0,
  }
}

function playBell(
  state: EngineState,
  freq: number,
  duration = 1.9,
  volume = 0.14,
  timbre: 'celesta' | 'harp' | 'chime' = 'celesta',
) {
  const { ctx, master, delayL, delayR } = state
  const now = ctx.currentTime

  const noteGain = ctx.createGain()
  noteGain.gain.setValueAtTime(0.0001, now)
  noteGain.gain.linearRampToValueAtTime(volume, now + (timbre === 'harp' ? 0.015 : 0.008))
  noteGain.gain.exponentialRampToValueAtTime(0.0001, now + duration)

  const osc1 = ctx.createOscillator()
  osc1.type = timbre === 'harp' ? 'triangle' : 'sine'
  osc1.frequency.setValueAtTime(freq, now)

  const osc2 = ctx.createOscillator()
  osc2.type = 'sine'
  osc2.frequency.setValueAtTime(freq * (timbre === 'chime' ? 2.75 : 2.0), now)

  const overtoneGain = ctx.createGain()
  overtoneGain.gain.setValueAtTime(timbre === 'harp' ? 0.16 : 0.22, now)
  overtoneGain.gain.exponentialRampToValueAtTime(0.001, now + duration * 0.45)

  const filter = ctx.createBiquadFilter()
  filter.type = 'lowpass'
  filter.frequency.setValueAtTime(timbre === 'harp' ? 2200 : 3800, now)
  filter.frequency.exponentialRampToValueAtTime(900, now + duration)

  osc1.connect(filter)
  osc2.connect(overtoneGain)
  overtoneGain.connect(filter)
  filter.connect(noteGain)

  noteGain.connect(master)
  noteGain.connect(delayL)
  noteGain.connect(delayR)

  osc1.start(now)
  osc2.start(now)
  osc1.stop(now + duration + 0.05)
  osc2.stop(now + duration + 0.05)
}

// Operatic soprano-like voice: saw/triangle through vowel formants with a slow cry-bend and vibrato
function playVoice(state: EngineState, freq: number, duration = 2.7, volume = 0.11) {
  const { ctx, master, delayL, delayR } = state
  const now = ctx.currentTime
  const peak = volume * 2.8

  const osc = ctx.createOscillator()
  osc.type = 'sawtooth'
  osc.frequency.setValueAtTime(freq * 0.985, now)
  osc.frequency.exponentialRampToValueAtTime(freq, now + 0.2)

  const osc2 = ctx.createOscillator()
  osc2.type = 'triangle'
  osc2.frequency.setValueAtTime(freq * 0.985, now)
  osc2.frequency.exponentialRampToValueAtTime(freq, now + 0.2)

  const lfo = ctx.createOscillator()
  lfo.frequency.setValueAtTime(5.3, now)
  const lfoGain = ctx.createGain()
  lfoGain.gain.setValueAtTime(0, now)
  lfoGain.gain.linearRampToValueAtTime(freq * 0.014, now + 0.35)
  lfo.connect(lfoGain)
  lfoGain.connect(osc.frequency)
  lfoGain.connect(osc2.frequency)

  const formant1 = ctx.createBiquadFilter()
  formant1.type = 'bandpass'
  formant1.frequency.setValueAtTime(760, now)
  formant1.Q.setValueAtTime(1.4, now)
  const formant2 = ctx.createBiquadFilter()
  formant2.type = 'bandpass'
  formant2.frequency.setValueAtTime(1450, now)
  formant2.Q.setValueAtTime(2.2, now)
  const formant3 = ctx.createBiquadFilter()
  formant3.type = 'bandpass'
  formant3.frequency.setValueAtTime(2850, now)
  formant3.Q.setValueAtTime(2.6, now)

  const env = ctx.createGain()
  env.gain.setValueAtTime(0.0001, now)
  env.gain.linearRampToValueAtTime(peak * 0.55, now + duration * 0.16)
  env.gain.linearRampToValueAtTime(peak, now + duration * 0.42)
  env.gain.setValueAtTime(peak * 0.82, now + duration * 0.72)
  env.gain.exponentialRampToValueAtTime(0.0001, now + duration)

  osc.connect(formant1)
  osc.connect(formant2)
  osc2.connect(formant1)
  osc2.connect(formant2)
  osc2.connect(formant3)
  formant1.connect(env)
  formant2.connect(env)
  formant3.connect(env)
  env.connect(master)
  env.connect(delayL)
  env.connect(delayR)

  osc.start(now)
  osc2.start(now)
  lfo.start(now)
  osc.stop(now + duration + 0.08)
  osc2.stop(now + duration + 0.08)
  lfo.stop(now + duration + 0.08)
}

function playSleighBells(state: EngineState, volume = 0.03) {
  const { ctx, master } = state
  const now = ctx.currentTime
  const buf = createNoiseBuffer(ctx, 0.07, false)
  const src = ctx.createBufferSource()
  src.buffer = buf
  const hp = ctx.createBiquadFilter()
  hp.type = 'highpass'
  hp.frequency.setValueAtTime(4200, now)
  const bp = ctx.createBiquadFilter()
  bp.type = 'bandpass'
  bp.frequency.setValueAtTime(6200, now)
  bp.Q.setValueAtTime(1.2, now)
  const g = ctx.createGain()
  g.gain.setValueAtTime(volume, now)
  g.gain.exponentialRampToValueAtTime(0.0001, now + 0.065)
  src.connect(hp)
  hp.connect(bp)
  bp.connect(g)
  g.connect(master)
  src.start(now)
}

function playOwlHoot(state: EngineState) {
  const { ctx, master, delayL, delayR } = state
  const now = ctx.currentTime

  const pulse = (startOffset: number, len: number, fStart: number, fEnd: number) => {
    const t = now + startOffset
    const osc = ctx.createOscillator()
    const g = ctx.createGain()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(fStart, t)
    osc.frequency.exponentialRampToValueAtTime(fEnd, t + len)

    g.gain.setValueAtTime(0.0001, t)
    g.gain.linearRampToValueAtTime(0.075, t + 0.08)
    g.gain.exponentialRampToValueAtTime(0.0001, t + len)

    osc.connect(g)
    g.connect(master)
    g.connect(delayL)
    g.connect(delayR)
    osc.start(t)
    osc.stop(t + len + 0.05)
  }

  pulse(0, 0.36, 460, 415)
  pulse(0.55, 0.22, 440, 430)
  pulse(0.84, 0.58, 455, 390)
}

// Original magical 3/4 waltz phrases in E harmonic/melodic minor
const CELESTA_MELODY = [
  493.88, 659.25, 783.99, 739.99, 659.25, 987.77,
  880.0, 739.99, 659.25, 783.99, 739.99, 587.33,
  622.25, 493.88, 659.25, 783.99, 739.99, 659.25,
  987.77, 1174.66, 1108.73, 1046.5, 880.0, 987.77,
]
const CELESTA_BASS = [
  164.81, 0, 246.94, 164.81, 0, 246.94,
  146.83, 0, 220.0, 164.81, 0, 246.94,
  123.47, 0, 246.94, 164.81, 0, 246.94,
  196.0, 0, 293.66, 220.0, 0, 246.94,
]

// Great Hall warm harp chords (Cmaj7 - Am9 - Fmaj7 - G6)
const FEAST_ARP = [
  261.63, 329.63, 392.0, 493.88, 523.25, 493.88,
  220.0, 261.63, 329.63, 493.88, 523.25, 329.63,
  174.61, 261.63, 329.63, 440.0, 523.25, 440.0,
  196.0, 293.66, 329.63, 392.0, 493.88, 392.0,
]

// Cozy Hearth harp (Dm7 - Bbmaj7 - Gm7 - A7sus4)
const HEARTH_ARP = [
  293.66, 349.23, 440.0, 523.25,
  233.08, 349.23, 440.0, 587.33,
  196.0, 293.66, 349.23, 466.16,
  220.0, 329.63, 440.0, 523.25,
]

const OWLERY_CHIMES = [587.33, 659.25, 880.0, 987.77, 1174.66, 1318.51]

// Owlery Christmas: original cheerful C-major carol with sleigh bells
const CHRISTMAS_MELODY = [
  523.25, 659.25, 783.99, 659.25, 783.99, 880.0,
  987.77, 880.0, 783.99, 698.46, 659.25, 783.99,
  880.0, 783.99, 698.46, 659.25, 587.33, 523.25,
  587.33, 659.25, 587.33, 523.25, 493.88, 523.25,
]
const CHRISTMAS_ROOTS = [130.81, 174.61, 196.0, 174.61, 130.81, 196.0, 196.0, 130.81]

// Mother's Lament: original slow F-minor operatic lament for a mourning mother
const LAMENT_MELODY = [
  523.25, 0, 0, 466.16, 0, 0,
  415.3, 0, 0, 392.0, 0, 0,
  349.23, 0, 0, 311.13, 0, 0,
  277.18, 0, 0, 349.23, 0, 0,
]
const LAMENT_BASS = [174.61, 138.59, 116.54, 103.83]

function setupAmbientBed(state: EngineState) {
  const { ctx, master, track } = state
  if (track === 'hearth' || track === 'owlery') {
    const src = ctx.createBufferSource()
    src.buffer = createNoiseBuffer(ctx, 4, track === 'hearth')
    src.loop = true

    const filter = ctx.createBiquadFilter()
    filter.type = track === 'hearth' ? 'lowpass' : 'bandpass'
    filter.frequency.value = track === 'hearth' ? 420 : 520
    filter.Q.value = track === 'hearth' ? 0.7 : 1.4

    const g = ctx.createGain()
    g.gain.value = track === 'hearth' ? 0.22 : 0.08

    src.connect(filter)
    filter.connect(g)
    g.connect(master)
    src.start()
    state.ambientNodes.push(src, filter, g)
  }

  if (track === 'celesta' || track === 'feast' || track === 'overture' || track === 'lullaby') {
    const freqs =
      track === 'celesta'
        ? [164.81, 246.94]
        : track === 'feast'
          ? [130.81, 196.0]
          : track === 'overture'
            ? [130.81, 196.0]
            : [87.31, 130.81]
    for (const f of freqs) {
      const osc = ctx.createOscillator()
      osc.type = 'sine'
      osc.frequency.value = f
      const g = ctx.createGain()
      g.gain.value = track === 'lullaby' ? 0.026 : 0.032
      osc.connect(g)
      g.connect(master)
      osc.start()
      state.ambientNodes.push(osc, g)
    }
  }
}

function tick(state: EngineState) {
  if (!engine || engine !== state) return

  if (state.track === 'celesta') {
    const idx = state.step % CELESTA_MELODY.length
    playBell(state, CELESTA_MELODY[idx], 2.1, 0.14, 'celesta')
    const bass = CELESTA_BASS[idx]
    if (bass) playBell(state, bass, 2.4, 0.075, 'harp')
    state.step++
  } else if (state.track === 'feast') {
    const idx = state.step % FEAST_ARP.length
    playBell(state, FEAST_ARP[idx], 2.3, 0.125, 'harp')
    state.step++
  } else if (state.track === 'hearth') {
    const idx = state.step % HEARTH_ARP.length
    if (state.step % 2 === 0) {
      playBell(state, HEARTH_ARP[idx], 2.4, 0.105, 'harp')
    }
    // Occasional soft fireplace ember crackle
    if (Math.random() < 0.48) {
      const { ctx, master } = state
      const buf = createNoiseBuffer(ctx, 0.04, false)
      const s = ctx.createBufferSource()
      s.buffer = buf
      const bp = ctx.createBiquadFilter()
      bp.type = 'bandpass'
      bp.frequency.value = 1800 + Math.random() * 2400
      const g = ctx.createGain()
      g.gain.setValueAtTime(0.045, ctx.currentTime)
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.035)
      s.connect(bp)
      bp.connect(g)
      g.connect(master)
      s.start()
    }
    state.step++
  } else if (state.track === 'owlery') {
    if (state.step % 10 === 2) {
      playOwlHoot(state)
    } else if (Math.random() < 0.55) {
      const f = OWLERY_CHIMES[Math.floor(Math.random() * OWLERY_CHIMES.length)]
      playBell(state, f, 2.5, 0.07, 'chime')
    }
    state.step++
  } else if (state.track === 'overture') {
    const idx = state.step % CHRISTMAS_MELODY.length
    playBell(state, CHRISTMAS_MELODY[idx], 1.35, 0.115, 'celesta')
    const beat = state.step % 3
    const root = CHRISTMAS_ROOTS[Math.floor(state.step / 3) % CHRISTMAS_ROOTS.length]
    if (beat === 0) playBell(state, root, 1.9, 0.075, 'harp')
    playSleighBells(state, beat === 0 ? 0.05 : beat === 1 ? 0.03 : 0.04)
    state.step++
  } else if (state.track === 'lullaby') {
    const idx = state.step % LAMENT_MELODY.length
    const freq = LAMENT_MELODY[idx]
    if (freq) playVoice(state, freq, 2.9, 0.115)
    if (state.step % 6 === 0) {
      const root = LAMENT_BASS[Math.floor(state.step / 6) % LAMENT_BASS.length]
      playBell(state, root, 4.6, 0.075, 'harp')
    }
    state.step++
  }
}

export function stopMusic() {
  if (!engine) return
  const current = engine
  engine = null
  if (current.timer !== null) {
    window.clearInterval(current.timer)
  }
  try {
    const now = current.ctx.currentTime
    current.master.gain.cancelScheduledValues(now)
    current.master.gain.setValueAtTime(Math.max(current.master.gain.value, 0.001), now)
    current.master.gain.exponentialRampToValueAtTime(0.0001, now + 0.25)
    window.setTimeout(() => {
      for (const n of current.ambientNodes) {
        if ('stop' in n && typeof (n as AudioScheduledSourceNode).stop === 'function') {
          try {
            ;(n as AudioScheduledSourceNode).stop()
          } catch {
            // Already stopped
          }
        }
      }
      void current.ctx.close().catch(() => {})
    }, 280)
  } catch {
    void current.ctx.close().catch(() => {})
  }
  notify()
}

export function startMusic(track: MusicId) {
  if (track === 'none') {
    stopMusic()
    return
  }
  if (engine?.track === track) return
  stopMusic()

  try {
    const state = getOrCreateContext(track)
    engine = state
    setupAmbientBed(state)

    const INTERVALS: Partial<Record<MusicId, number>> = {
      celesta: 420,
      feast: 380,
      hearth: 360,
      owlery: 620,
      overture: 360,
      lullaby: 540,
    }
    const intervalMs = INTERVALS[track] ?? 500

    tick(state)
    state.timer = window.setInterval(() => tick(state), intervalMs)
    notify()
  } catch {
    // Web Audio unavailable or blocked
    engine = null
    notify()
  }
}

export function toggleMusic(track: MusicId) {
  if (track === 'none') {
    stopMusic()
    return
  }
  if (engine?.track === track) {
    stopMusic()
  } else {
    startMusic(track)
  }
}

export function playSealBreakSound() {
  try {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    const ctx = new Ctx()
    const now = ctx.currentTime

    const master = ctx.createGain()
    master.gain.setValueAtTime(0.22, now)
    master.connect(ctx.destination)

    // Soft enchanted chime flourish on seal break
    const notes = [523.25, 659.25, 783.99, 1046.5]
    notes.forEach((freq, idx) => {
      const t = now + idx * 0.085
      const osc = ctx.createOscillator()
      const g = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(freq, t)
      g.gain.setValueAtTime(0.0001, t)
      g.gain.linearRampToValueAtTime(0.16, t + 0.015)
      g.gain.exponentialRampToValueAtTime(0.0001, t + 1.1)
      osc.connect(g)
      g.connect(master)
      osc.start(t)
      osc.stop(t + 1.15)
    })

    window.setTimeout(() => {
      void ctx.close().catch(() => {})
    }, 1500)
  } catch {
    // Audio unavailable
  }
}

export function playOwlHootVoice(pose: OwlId) {
  try {
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    const ctx = new Ctx()
    const now = ctx.currentTime

    const master = ctx.createGain()
    master.gain.setValueAtTime(0.38, now)

    // Soft wooden lowpass + short echo for organic ocarina/owl timbre
    const lp = ctx.createBiquadFilter()
    lp.type = 'lowpass'
    lp.frequency.setValueAtTime(1400, now)

    const delay = ctx.createDelay(0.5)
    delay.delayTime.value = 0.16
    const delayGain = ctx.createGain()
    delayGain.gain.value = 0.22

    lp.connect(master)
    lp.connect(delay)
    delay.connect(delayGain)
    delayGain.connect(master)
    master.connect(ctx.destination)

    const hootNote = (
      offset: number,
      dur: number,
      fStart: number,
      fEnd: number,
      vol = 0.34,
      vibratoHz = 5.5,
      vibratoDepth = 6,
    ) => {
      const t = now + offset
      const osc = ctx.createOscillator()
      const sub = ctx.createOscillator()
      const lfo = ctx.createOscillator()
      const lfoGain = ctx.createGain()
      const subGain = ctx.createGain()
      const env = ctx.createGain()

      osc.type = 'sine'
      osc.frequency.setValueAtTime(fStart, t)
      osc.frequency.exponentialRampToValueAtTime(Math.max(fEnd, 60), t + dur)

      sub.type = 'triangle'
      sub.frequency.setValueAtTime(fStart * 0.5, t)
      sub.frequency.exponentialRampToValueAtTime(Math.max(fEnd * 0.5, 40), t + dur)
      subGain.gain.value = 0.14

      lfo.type = 'sine'
      lfo.frequency.value = vibratoHz
      lfoGain.gain.value = vibratoDepth
      lfo.connect(lfoGain)
      lfoGain.connect(osc.frequency)

      env.gain.setValueAtTime(0.0001, t)
      env.gain.linearRampToValueAtTime(vol, t + Math.min(0.045, dur * 0.25))
      env.gain.setValueAtTime(vol * 0.88, t + dur * 0.65)
      env.gain.exponentialRampToValueAtTime(0.0001, t + dur)

      osc.connect(env)
      sub.connect(subGain)
      subGain.connect(env)
      env.connect(lp)

      osc.start(t)
      sub.start(t)
      lfo.start(t)
      osc.stop(t + dur + 0.04)
      sub.stop(t + dur + 0.04)
      lfo.stop(t + dur + 0.04)
    }

    if (pose === 'perched') {
      // Barnaby: warm fatherly baritone "Hoo-oo... hoo!"
      hootNote(0.0, 0.28, 355, 310, 0.36, 4.8, 5)
      hootNote(0.32, 0.16, 330, 300, 0.28, 4.5, 4)
      hootNote(0.54, 0.44, 370, 295, 0.38, 5.2, 7)
    } else if (pose === 'flying') {
      // Pip: light, airy snowy-owl triple call "Hoo-hoo-hooo!"
      hootNote(0.0, 0.14, 560, 620, 0.3, 7, 8)
      hootNote(0.18, 0.14, 610, 665, 0.32, 7, 8)
      hootNote(0.36, 0.32, 665, 580, 0.34, 6.5, 10)
    } else if (pose === 'sleepy') {
      // Bramble: soft drowsy descending sigh "Huu... mmm-huu..."
      hootNote(0.0, 0.42, 310, 250, 0.26, 3.6, 4)
      hootNote(0.52, 0.56, 285, 220, 0.28, 3.2, 5)
    } else {
      // Pippin: cheerful bubbly chirp-hoot "Tu-whit! Tu-whoo!"
      hootNote(0.0, 0.11, 660, 840, 0.28, 8, 9)
      hootNote(0.14, 0.13, 790, 910, 0.3, 8, 9)
      hootNote(0.34, 0.15, 720, 950, 0.32, 8.5, 10)
      hootNote(0.52, 0.24, 920, 770, 0.3, 7, 8)
    }

    window.setTimeout(() => {
      void ctx.close().catch(() => {})
    }, 1800)
  } catch {
    // Audio unavailable
  }
}
