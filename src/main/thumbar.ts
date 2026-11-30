/**
 * Windows taskbar thumbnail toolbar: previous, play/pause, next.
 * Icons are drawn into bitmaps here, so the app ships no extra image files.
 */
import { nativeImage, type BrowserWindow, type NativeImage } from 'electron'

export type MediaCommand = 'prev' | 'toggle' | 'next'

const SIZE = 32

type Shape = (x: number, y: number) => boolean

const rect = (x0: number, y0: number, x1: number, y1: number): Shape =>
  (x, y) => x >= x0 && x <= x1 && y >= y0 && y <= y1

/** Triangle by edge signs; works for either winding. */
const tri = (ax: number, ay: number, bx: number, by: number, cx: number, cy: number): Shape =>
  (x, y) => {
    const d1 = (x - bx) * (ay - by) - (ax - bx) * (y - by)
    const d2 = (x - cx) * (by - cy) - (bx - cx) * (y - cy)
    const d3 = (x - ax) * (cy - ay) - (cx - ax) * (y - ay)
    const neg = d1 < 0 || d2 < 0 || d3 < 0
    const pos = d1 > 0 || d2 > 0 || d3 > 0
    return !(neg && pos)
  }

/** White glyph on transparent, 4x4 supersampled for smooth edges. */
function draw(shapes: Shape[]): NativeImage {
  const buf = Buffer.alloc(SIZE * SIZE * 4)
  const n = 4
  for (let py = 0; py < SIZE; py++) {
    for (let px = 0; px < SIZE; px++) {
      let hit = 0
      for (let sy = 0; sy < n; sy++) {
        for (let sx = 0; sx < n; sx++) {
          const x = px + (sx + 0.5) / n
          const y = py + (sy + 0.5) / n
          if (shapes.some((s) => s(x, y))) hit++
        }
      }
      const a = Math.round((hit / (n * n)) * 255)
      const i = (py * SIZE + px) * 4
      buf[i] = 255     // B
      buf[i + 1] = 255 // G
      buf[i + 2] = 255 // R
      buf[i + 3] = a
    }
  }
  return nativeImage.createFromBitmap(buf, { width: SIZE, height: SIZE })
}

let icons: { prev: NativeImage; play: NativeImage; pause: NativeImage; next: NativeImage } | null = null

function getIcons(): NonNullable<typeof icons> {
  icons ??= {
    prev: draw([rect(7, 7, 10, 25), tri(25, 7, 25, 25, 11, 16)]),
    next: draw([rect(22, 7, 25, 25), tri(7, 7, 7, 25, 21, 16)]),
    play: draw([tri(9, 6, 9, 26, 26, 16)]),
    pause: draw([rect(8, 7, 13, 25), rect(19, 7, 24, 25)]),
  }
  return icons
}

/** (Re)apply the three buttons. Windows only; a no-op elsewhere. */
export function setThumbar(win: BrowserWindow, playing: boolean): void {
  if (process.platform !== 'win32' || win.isDestroyed()) return
  const send = (command: MediaCommand) => () => {
    if (!win.isDestroyed()) win.webContents.send('media:command', command)
  }
  const i = getIcons()
  try {
    const ok = win.setThumbarButtons([
      { tooltip: 'Previous', icon: i.prev, click: send('prev') },
      { tooltip: playing ? 'Pause' : 'Play', icon: playing ? i.pause : i.play, click: send('toggle') },
      { tooltip: 'Next', icon: i.next, click: send('next') },
    ])
    if (!ok) console.error('skinwalker: setThumbarButtons was rejected by Windows')
  } catch (err) {
    console.error('skinwalker: setThumbarButtons failed', err)
  }
}
