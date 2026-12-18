import { create } from 'zustand'
import { RENDER } from './tod'

// reel playback: gated behind a play button -> runs once -> holds the final frame (letter + replay).
// The MP4 exporter (?render) drives frames itself, so it starts "playing" with no buttons.
export const usePlayer = create((set) => ({
  phase: RENDER ? 'playing' : 'idle',   // idle -> playing -> done
  startedAt: 0,
  play: () => set({ phase: 'playing', startedAt: performance.now() }),
}))
