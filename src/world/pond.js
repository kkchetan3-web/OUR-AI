// Two still ponds carved into the valley floor, and the maths that keeps everything
// else out of them: heightAt() dips by pondDip(), and every planter rejects pondMask().
// Pure data + functions — no three.js, safe to import from anywhere (no cycles).
export const PONDS = [
  { x: 15, z: -26, r: 8.5, depth: 1.1 },   // the lotus pond, right of the path
  { x: -14, z: -62, r: 6.5, depth: 0.9 },  // a smaller lily pond further down
]

const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t) }

/** 0 outside the pond … 1 at the bottom of the bowl */
export function pondMask(x, z) {
  let m = 0
  for (const p of PONDS) {
    const u = Math.hypot(x - p.x, z - p.z) / p.r
    if (u < 1) m = Math.max(m, 1 - smooth(0.55, 1, u))
  }
  return m
}

/** metres the ground is carved down at (x, z) */
export function pondDip(x, z) {
  let d = 0
  for (const p of PONDS) {
    const u = Math.hypot(x - p.x, z - p.z) / p.r
    if (u < 1) d += p.depth * (1 - smooth(0.55, 1, u))
  }
  return d
}

/** water surface height of a pond (undisturbed ground level minus half the depth) */
export function waterY(p, heightAt) {
  return heightAt(p.x, p.z) + p.depth * 0.5
}
