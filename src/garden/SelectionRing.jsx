// The white outline around whatever flower you clicked: two camera-facing rings that
// hug the bloom and breathe gently, drawn on top of everything (depthTest off) so the
// picked flower is unmistakable — the visual half of the "which one was that?" answer.
import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useValley } from '../store'

const RING_IN = { inner: 0.84, outer: 1.0 }
const RING_OUT = { inner: 1.0, outer: 1.32 }

export default function SelectionRing() {
  const focus = useValley((s) => s.focus)
  const g = useRef()
  useFrame(({ camera, clock }) => {
    const o = g.current
    if (!o || !focus) return
    const t = clock.elapsedTime
    const base = 0.13 + 0.12 * (focus.size || 1)
    const pulse = base * (1 + 0.05 * Math.sin(t * 3.4))
    o.position.set(focus.position.x, focus.position.y, focus.position.z)
    o.quaternion.copy(camera.quaternion)
    o.scale.setScalar(pulse)
  })
  if (!focus) return null
  return (
    <group ref={g} name="selection">
      <mesh renderOrder={998}>
        <ringGeometry args={[RING_IN.outer, RING_OUT.outer, 56]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.28} depthTest={false} depthWrite={false} side={2} toneMapped={false} />
      </mesh>
      <mesh renderOrder={999}>
        <ringGeometry args={[RING_IN.inner, RING_IN.outer, 56]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.95} depthTest={false} depthWrite={false} side={2} toneMapped={false} />
      </mesh>
    </group>
  )
}
