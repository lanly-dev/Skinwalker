/** Tuning for the seek whisper: slices of the shipped ghost whisper sample
 *  (dracula-seek-whisper.mp3), played as they are. Every number that shapes
 *  the seek sound lives here, so the playback code below reads as wiring. */
const WHISPER = {
  /** Minimum gap between slices: a seek fires ~60 input events a second. */
  spacing: 0.18,
  /** Length of one slice of the sample, plus its randomness. */
  slice: 0.62,
  sliceJitter: 0.3,
  /** Output gain at full drag speed, before the player's volume. The clip is
   *  mastered quietly, so this lifts it to an audible whisper. */
  gain: 1.6,
  /** Fade in and out, so a slice never clicks. */
  attack: 0.03,
  release: 0.12,
  /** Slices land up to this far either side of centre. */
  pan: 0.2,
  /** Keep slices clear of the sample's first and last moments. */
  edge: 0.4,
  /** A moment past the envelope, so the stop never clips a ramp. */
  tail: 0.02,
} as const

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
  /** The seek whisper sample, decoded once on load. */
  private seekSample: AudioBuffer | null = null
  /** In-flight (or finished) sample load, so repeated mounts decode once. */
  private seekSampleLoad: Promise<void> | null = null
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

  /** Decode the shipped whisper sample once. Safe to call on every mount; a
   *  failed load only leaves the seek silent. */
  loadSeekWhisper(url: string): Promise<void> {
    this.seekSampleLoad ??= (async () => {
      this.seekSample = await this.ctx.decodeAudioData(await this.readBytes(url))
    })().catch((err) => {
      console.warn('Seek whisper failed to load:', err)
    })
    return this.seekSampleLoad
  }

  /** The blood line's ghost: a whisper sliced straight out of the shipped
   *  clip (Pixabay Content License, see dracula-seek-whisper.mp3). Each seek
   *  step plays a random slice of it at its own speed, panned and faded, so a
   *  slow crawl murmurs and a fast scrub rises into a hiss. `intensity` (0..1)
   *  is drag speed, and the player's volume still applies. */
  seekWhisper(intensity = 0.6): void {
    const ctx = this.ctx
    const sample = this.seekSample
    if (!sample || ctx.state !== 'running') return
    const now = ctx.currentTime
    if (now - this.lastWhisperAt < WHISPER.spacing) return
    this.lastWhisperAt = now

    const level = Math.max(0.1, Math.min(1, intensity)) * this.volume
    if (level < 0.002) return

    const slice = WHISPER.slice + Math.random() * WHISPER.sliceJitter
    const room = Math.max(0, sample.duration - slice - WHISPER.edge * 2)
    const offset = WHISPER.edge + Math.random() * room

    const src = ctx.createBufferSource()
    src.buffer = sample

    // The slice is cut from a longer whisper, so it has no natural attack or
    // release; fade both ends and it never clicks.
    const env = ctx.createGain()
    const peak = WHISPER.gain * level
    env.gain.setValueAtTime(0.0001, now)
    env.gain.exponentialRampToValueAtTime(peak, now + WHISPER.attack)
    env.gain.setValueAtTime(peak, now + Math.max(WHISPER.attack, slice - WHISPER.release))
    env.gain.exponentialRampToValueAtTime(0.0001, now + slice)

    const pan = ctx.createStereoPanner()
    pan.pan.value = (Math.random() * 2 - 1) * WHISPER.pan

    src.connect(env)
    env.connect(pan)
    pan.connect(ctx.destination)

    src.start(now, offset, slice)
    src.stop(now + slice + WHISPER.tail)
    src.onended = () => {
      pan.disconnect()
      env.disconnect()
    }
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
