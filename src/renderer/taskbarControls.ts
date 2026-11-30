/**
 * Links the Windows taskbar thumbnail buttons to the Player.
 * Commands come in from the main process; the play state goes back out so
 * the middle button shows the right glyph however playback was changed.
 */
import type { Player } from './player/Player'

export function installTaskbarControls(player: Player): void {
  const api = window.skinwalker
  if (!api?.onMediaCommand) return

  api.onMediaCommand((command) => {
    if (command === 'prev') player.prev()
    else if (command === 'next') player.next()
    else player.togglePlayPause()
  })

  // The engine has no play-state event, so check on a short interval.
  let reported: boolean | null = null
  const sync = (): void => {
    const playing = player.audio.isPlaying
    if (playing === reported) return
    reported = playing
    api.reportPlaying(playing)
  }
  sync()
  window.setInterval(sync, 250)
}
