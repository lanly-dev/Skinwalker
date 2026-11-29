/**
 * Seek-bar scrub shared by the skins whose seek is a range input.
 *
 * Paint while dragging, commit on release: restarting the buffer on every
 * input event would stutter. A pointer scrub silences the track, so only the
 * skin's seek sound and the spot being dragged to are heard, and playback
 * resumes where the thumb is let go. Keyboard steps never pause; they commit
 * on `change` and let the buffer roll on.
 */
import type { Player } from './player/Player'

export interface SeekScrub {
  /** True while the slider value is ahead of playback (drag or key step). */
  readonly seeking: boolean
  /** True while a pointer drag is in progress. */
  readonly scrubbing: boolean
}

/**
 * `onInput(value, delta, audible)` runs on every input event: `value` is the
 * slider value (0 to 1000), `delta` the step since the last event, and
 * `audible` is true only over a track that was playing, so a paused player
 * or the empty startup state stays silent.
 */
export function installSeekScrub(
  seek: HTMLInputElement,
  player: Player,
  onInput: (value: number, delta: number, audible: boolean) => void,
): SeekScrub {
  let seeking = false
  let scrubbing = false
  let scrubMoved = false
  let scrubWasPlaying = false
  let lastValue = Number(seek.value)

  const endScrub = (): void => {
    scrubbing = false
    seeking = false
    if (!scrubWasPlaying) return
    scrubWasPlaying = false
    player.audio.play()
  }
  const commitScrub = (): void => {
    player.seek(Number(seek.value) / 1000)
    endScrub()
  }

  seek.addEventListener('pointerdown', () => {
    scrubbing = true
    scrubMoved = false
    scrubWasPlaying = player.audio.isPlaying
    // Measure the first movement from where the thumb was, so a click-jump
    // does not read as a full-speed drag from zero.
    lastValue = Number(seek.value)
    if (scrubWasPlaying) player.audio.pause()
  })
  seek.addEventListener('pointerup', () => {
    if (!scrubbing) return
    if (!scrubMoved) {
      // A press that changed nothing fires no `change`; bring the sound back.
      endScrub()
      return
    }
    // `change` normally lands in the same gesture; if it does not, commit.
    window.setTimeout(() => { if (scrubbing) commitScrub() }, 0)
  })
  seek.addEventListener('pointercancel', () => {
    if (scrubbing) commitScrub()
  })
  seek.addEventListener('input', () => {
    seeking = true
    if (scrubbing) scrubMoved = true
    const value = Number(seek.value)
    const delta = value - lastValue
    lastValue = value
    // A pointer scrub paused the track at pointerdown, so it is
    // `scrubWasPlaying`, not the live flag, that tells a sounding drag.
    const audible = scrubbing ? scrubWasPlaying : player.audio.isPlaying
    onInput(value, delta, audible)
  })
  seek.addEventListener('change', () => {
    if (scrubbing) {
      commitScrub()
    } else {
      seeking = false
      player.seek(Number(seek.value) / 1000)
    }
  })

  return {
    get seeking() { return seeking },
    get scrubbing() { return scrubbing },
  }
}
