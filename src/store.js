import { create } from 'zustand'

// tiny shared state for UI <-> 3D. Per-frame values live in refs/uniforms, never here.
export const useValley = create((set) => ({
  started: false,      // intro flight finished
  scrolled: 0,         // 0..1 journey progress (coarse, for the UI)
  focus: null,         // { name, kn, latin, regions, position, size } while exploring a flower
  sound: false,
  mode: 'journey',     // 'journey' = cinematic path · 'walk' = free roam with the joystick
  pov: 'third',        // walking POV: 'first' or 'third' (the body on screen)
  gender: 'female',    // which character strolls the garden
  set: (p) => set(p),
}))

// per-frame shared values (no React re-renders)
export const live = {
  time: 0,
  pointer: { x: 0, y: -100, z: 0, active: 0 },
  flowerHeads: [],     // [{ x, y, z, type, s }] — butterflies land on these, clicks pick them
  headSets: {},        // flowerHeads is the union of these (3D flowers + photo flowers + pond blooms)
  // free-roam walker (driven by CameraDirector, read by Character + joystick)
  walk: {
    x: 0, z: -4,       // metres, starts near the path
    yaw: Math.PI,      // which way the body faces
    speed: 0,          // smoothed m/s, drives the walk cycle
    phase: 0,          // walk-cycle clock
    input: { x: 0, y: 0 }, // joystick -1..1 (y up = forward)
    keys: { f: 0, b: 0, l: 0, r: 0 },
  },
}
export function setHeads(key, list) {
  live.headSets[key] = list
  live.flowerHeads = Object.values(live.headSets).flat()
}
