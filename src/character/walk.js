// Free-roam walking: bounds, pond collision and the shared live.walk helpers.
import { pondMask } from '../world/pond'

/** the walkable garden — the flower band and its ponds, inside a soft fence */
export const BOUNDS = { x0: -40, x1: 40, z0: -100, z1: 44 }

const clamp = (v, a, b) => Math.min(b, Math.max(a, v))

/**
 * One movement step with wall sliding: try the full step; if it lands in a pond or
 * outside the fence, try each axis alone, otherwise stay put.
 */
export function slide(x, z, dx, dz) {
  let nx = clamp(x + dx, BOUNDS.x0, BOUNDS.x1)
  let nz = clamp(z + dz, BOUNDS.z0, BOUNDS.z1)
  if (pondMask(nx, nz) < 0.3) return [nx, nz]
  if (pondMask(nx, z) < 0.3) return [nx, z]
  if (pondMask(x, nz) < 0.3) return [x, nz]
  return [x, z]
}
