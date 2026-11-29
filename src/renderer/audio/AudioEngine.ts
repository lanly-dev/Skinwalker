/** Tuning for the seek whisper. Every number that shapes the sound lives
 *  here, so the graph code below reads as wiring rather than as a mix. */
const WHISPER = {
  /** Minimum gap between whispers: a seek fires ~60 input events a second. */
  spacing: 0.18,
  /** One breath's length, plus its randomness. */
  duration: 0.42,
  durationJitter: 0.14,
  /** The second breath starts this far after the first. */
  voiceDelay: 0.02,
  /** Where each of the two breaths sits across the stereo field. */
  pans: [-0.22, 0.22],
  /** Envelope peak per voice, before drag speed and the player's volume. */
  peak: 0.5,
  /** Fraction of the breath spent swelling; the rest is the hard cut. */
  swell: 0.86,
  /** Fraction of the breath over which the formants climb. */
  sweep: 0.9,
  /** Syllable wobble: the breath's idle gain, the depth of the wobble and the
   *  rate range that chops it into whispered words. */
  flutter: { gain: 0.7, depth: 0.3, minHz: 3.2, maxHz: 5.8 },
  /** One short slap of echo behind each word: a stone room, not a reverb tail. */
  echo: { maxDelay: 0.5, delay: 0.11, jitter: 0.06, wet: 0.26 },
  /** Random start point in the cached noise. */
  noiseOffset: 0.3,
  /** A moment past the envelope, so the stop never clips a ramp. */
  tail: 0.02,
} as const

/** A man's vocal tract, an octave under a female ghost's: a chest band under
 *  three formants that climb while the breath is heard, the top one only for
 *  air. `from`/`spread` randomise the start so no two whispers match. */
const WHISPER_BANDS = [
  { from: 160, spread: 30, to: 230, q: 0.9, gain: 1 },
  { from: 280, spread: 60, to: 450, q: 1.3, gain: 1.1 },
  { from: 700, spread: 100, to: 1000, q: 2.1, gain: 0.45 },
  { from: 1500, spread: 200, to: 1900, q: 2.9, gain: 0.16 },
] as const

/**
 * AudioEngine — wraps Web Audio API.
 * Single AudioContext shared across the app lifetime.
 * Provides an AnalyserNode that skins subscribe to for visualizer data.
 */
export class AudioEngine {
  private ctx: AudioContext
  private source: AudioBufferSourceNode | null = null
  private gainNode: GainNode
  readonly analyser: AnalyserNode

  /** Seconds into the current track when playback started */
  private startOffset = 0
  /** AudioContext time when play() was last called */
  private startTime = 0

  private buffer: AudioBuffer | null = null
  private _isPlaying = false
  /** Latched for the session so skins can keep post-playback states (the
   *  skeleton's eye light) when the app remounts them. */
  private _hasPlayed = false
  /** Cached white noise the seek whisper is cut from, built on first use. */
  private noiseBuffer: AudioBuffer | null = null
  /** Context time of the last whisper, so a drag does not stack them. */
  private lastWhisperAt = -1

  onEnded: (() => void) | null = null

  constructor() {
    this.ctx = new AudioContext()

    this.gainNode = this.ctx.createGain()
    this.analyser = this.ctx.createAnalyser()
    this.analyser.fftSize = 256

    this.gainNode.connect(this.analyser)
    this.analyser.connect(this.ctx.destination)
  }

  get isPlaying() {
    return this._isPlaying
  }

  get hasPlayed() {
    return this._hasPlayed
  }

  /** Current playback position in seconds */
  get currentTime(): number {
    if (!this._isPlaying) return this.startOffset
    return this.startOffset + (this.ctx.currentTime - this.startTime)
  }

  get duration(): number {
    return this.buffer?.duration ?? 0
  }

  get volume(): number {
    return this.gainNode.gain.value
  }

  set volume(v: number) {
    this.gainNode.gain.value = Math.max(0, Math.min(1, v))
  }

  async loadUrl(url: string): Promise<void> {
    const data = await this.readBytes(url)
    this.buffer = await this.ctx.decodeAudioData(data)
    this.startOffset = 0
  }

  /** Chromium refuses fetch() on file:// URLs, so local tracks (bundled demo
   *  files in a packaged build, and everything the native picker returns) are
   *  read through the preload bridge instead. */
  private async readBytes(url: string): Promise<ArrayBuffer> {
    const absolute = new URL(url, window.location.href)
    if (absolute.protocol === 'file:') {
      const bytes = await window.skinwalker?.readAudioFile(absolute.href)
      if (bytes) return bytes
    }
    const res = await fetch(absolute.href)
    if (!res.ok) throw new Error(`Cannot load audio: ${absolute.href}`)
    return res.arrayBuffer()
  }

  play(offset?: number): void {
    if (!this.buffer) return
    this.stop()

    if (offset !== undefined) this.startOffset = offset

    this.source = this.ctx.createBufferSource()
    this.source.buffer = this.buffer
    this.source.connect(this.gainNode)
    this.source.onended = () => {
      if (this._isPlaying) {
        this._isPlaying = false
        this.startOffset = 0
        this.onEnded?.()
      }
    }

    this.startTime = this.ctx.currentTime
    this.source.start(0, this.startOffset)
    this._isPlaying = true
    this._hasPlayed = true
  }

  pause(): void {
    if (!this._isPlaying) return
    this.startOffset = this.currentTime
    this.source?.stop()
    this._isPlaying = false
  }

  /** Stop and drop the decoded track, so the next play loads a fresh one
   *  (used when the playlist is replaced). */
  unload(): void {
    this.stop()
    this.buffer = null
    this.startOffset = 0
  }

  stop(): void {
    if (this.source) {
      this.source.onended = null
      try { this.source.stop() } catch { /* already stopped */ }
      this.source = null
    }
    this._isPlaying = false
  }

  seek(seconds: number): void {
    const wasPlaying = this._isPlaying
    this.stop()
    this.startOffset = Math.max(0, Math.min(seconds, this.duration))
    if (wasPlaying) this.play()
  }

  /** The blood line's ghost: a man's whisper played backwards, the way horror
   *  trailers use one. A real breath swells and fades; this one starts as a
   *  hush, grows, and is cut off at its loudest — and its formants climb
   *  instead of falling, so it reads as sound running in reverse. Two breaths
   *  a beat apart, low male formants (160-450 Hz under a quiet 1.5-1.9 kHz air
   *  band), a slow syllable wobble and one short echo make the pair read as
   *  whispers in a stone room rather than one filtered hiss. Dragging the seek
   *  rubs one out per step: a slow crawl murmurs, a fast scrub rises into a
   *  hiss. Synthesised from noise, so no audio asset ships, and `intensity`
   *  (0..1) is drag speed; the player's volume still applies. */
  seekWhisper(intensity = 0.6): void {
    const ctx = this.ctx
    if (ctx.state !== 'running') return
    const now = ctx.currentTime
    if (now - this.lastWhisperAt < WHISPER.spacing) return
    this.lastWhisperAt = now

    const level = Math.max(0.1, Math.min(1, intensity)) * this.volume
    if (level < 0.002) return

    // Two breaths a beat apart, one to each side. A single filtered hiss reads
    // as air; the pair reads as whispers sharing a room.
    const length = WHISPER.duration + Math.random() * WHISPER.durationJitter
    WHISPER.pans.forEach((pan, voice) => {
      this.whisperVoice(now + voice * WHISPER.voiceDelay, length, level, pan)
    })
  }

  /** One breath of the seek whisper: the shared noise chopped into syllables,
   *  shaped by the formant bands, closed by the reversed envelope, panned and
   *  given its short echo. */
  private whisperVoice(start: number, length: number, level: number, pan: number): void {
    const ctx = this.ctx
    const src = ctx.createBufferSource()
    src.buffer = this.whisperNoise()

    // Syllables, not a hiss: a slow wobble chops the breath into words.
    const flutter = ctx.createGain()
    flutter.gain.value = WHISPER.flutter.gain
    const lfo = ctx.createOscillator()
    lfo.frequency.value = WHISPER.flutter.minHz +
      Math.random() * (WHISPER.flutter.maxHz - WHISPER.flutter.minHz)
    const depth = ctx.createGain()
    depth.gain.value = WHISPER.flutter.depth
    lfo.connect(depth)
    depth.connect(flutter.gain)

    // Reversed envelope: a long swell to full breath, then the hard cut that
    // makes it read as backwards.
    const env = ctx.createGain()
    env.gain.setValueAtTime(0.0001, start)
    env.gain.exponentialRampToValueAtTime(WHISPER.peak * level, start + length * WHISPER.swell)
    env.gain.exponentialRampToValueAtTime(0.0001, start + length)

    // Every band taps the same fluttered noise and sums into one envelope.
    src.connect(flutter)
    for (const band of WHISPER_BANDS) {
      const filter = ctx.createBiquadFilter()
      filter.type = 'bandpass'
      filter.Q.value = band.q
      filter.frequency.setValueAtTime(band.from + Math.random() * band.spread, start)
      filter.frequency.exponentialRampToValueAtTime(band.to, start + length * WHISPER.sweep)
      const trim = ctx.createGain()
      trim.gain.value = band.gain
      flutter.connect(filter)
      filter.connect(trim)
      trim.connect(env)
    }

    const echo = ctx.createDelay(WHISPER.echo.maxDelay)
    echo.delayTime.value = WHISPER.echo.delay + Math.random() * WHISPER.echo.jitter
    const wet = ctx.createGain()
    wet.gain.value = WHISPER.echo.wet

    const panner = ctx.createStereoPanner()
    panner.pan.value = pan
    env.connect(panner)
    panner.connect(ctx.destination)
    panner.connect(echo)
    echo.connect(wet)
    wet.connect(ctx.destination)

    lfo.start(start)
    lfo.stop(start + length + WHISPER.tail)
    src.start(start, Math.random() * WHISPER.noiseOffset, length + WHISPER.tail)
    src.stop(start + length + WHISPER.tail)
    src.onended = () => {
      panner.disconnect()
      env.disconnect()
    }
  }

  /** The white noise every whisper is cut from: built once, then reused. */
  private whisperNoise(): AudioBuffer {
    if (!this.noiseBuffer) {
      const ctx = this.ctx
      const frames = ctx.sampleRate
      const buffer = ctx.createBuffer(1, frames, ctx.sampleRate)
      const data = buffer.getChannelData(0)
      for (let i = 0; i < frames; i++) data[i] = Math.random() * 2 - 1
      this.noiseBuffer = buffer
    }
    return this.noiseBuffer
  }

  /** Resume a suspended AudioContext (browser autoplay policy) */
  async resume(): Promise<void> {
    if (this.ctx.state === 'suspended') await this.ctx.resume()
  }

  /** Fill a Uint8Array with frequency data for the visualizer */
  getFrequencyData(out: Uint8Array<ArrayBuffer>): void {
    this.analyser.getByteFrequencyData(out)
  }

  /** Fill a Uint8Array with time-domain data for RMS energy readouts */
  getWaveformData(out: Uint8Array<ArrayBuffer>): void {
    this.analyser.getByteTimeDomainData(out)
  }
}
