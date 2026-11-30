/// <reference types="vite/client" />

/** Shape of the API exposed by src/preload/index.ts */
interface SkinwalkerAPI {
  dragWindow: (delta: { mouseX: number; mouseY: number }) => void
  beginWindowDrag: () => void
  endWindowDrag: () => void
  setWindowSize: (size: { width: number; height: number; minWidth?: number; minHeight?: number }) => void
  setWindowShape: (
    rects: Array<{ x: number; y: number; width: number; height: number }>,
    from?: { width: number; height: number },
  ) => void
  onMediaCommand: (cb: (command: 'prev' | 'toggle' | 'next') => void) => void
  reportPlaying: (playing: boolean) => void
  minimize: () => void
  close: () => void
  openAudioFolder: () => Promise<string[]>
  readAudioFile: (url: string) => Promise<ArrayBuffer | null>
}

declare interface Window {
  skinwalker: SkinwalkerAPI
}
