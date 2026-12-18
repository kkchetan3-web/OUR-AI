// A decently clothed strolling human — procedurally built from primitives (no external
// model to load, so it works offline and inside the single-file build). Two variants:
// a woman in a kurta with a long braid, a man in shirt and trousers. The walk cycle is
// driven by live.walk (position, facing, speed) so CameraDirector owns the motion and
// this component only animates the limbs.
//
// Proportions: limb capsules hang from their joint (mesh centred at -len/2 so the capsule
// spans -(len+r) … 0), and each figure's hip height + leg length puts the shoes on y = 0.
import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { live, useValley } from '../store'
import { heightAt } from '../world/terrain'

/* ------------------------------------------------------------------ shared parts */
const SKIN = new THREE.MeshStandardMaterial({ color: '#c98a62', roughness: 0.75 })
const HAIR = new THREE.MeshStandardMaterial({ color: '#241a14', roughness: 0.9 })
const SHOE = new THREE.MeshStandardMaterial({ color: '#33281e', roughness: 0.85 })
const KURTA = new THREE.MeshStandardMaterial({ color: '#d96f5f', roughness: 0.8 })   // her coral kurta
const LEGGING = new THREE.MeshStandardMaterial({ color: '#323a52', roughness: 0.85 })
const SHIRT = new THREE.MeshStandardMaterial({ color: '#4f7fb5', roughness: 0.8 })   // his sea-blue shirt
const TROUSER = new THREE.MeshStandardMaterial({ color: '#4a4f5a', roughness: 0.85 })

const GEO = {
  head: new THREE.SphereGeometry(0.104, 18, 14),
  hairCap: new THREE.SphereGeometry(0.113, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.58),
  braid: new THREE.CapsuleGeometry(0.05, 0.34, 4, 8),
  neck: new THREE.CylinderGeometry(0.04, 0.045, 0.09, 10),
  arm: new THREE.CapsuleGeometry(0.042, 0.42, 4, 8),
  hand: new THREE.SphereGeometry(0.045, 10, 8),
  legF: new THREE.CapsuleGeometry(0.055, 0.705, 4, 8), // hip 0.80 → ankle 0.04
  legM: new THREE.CapsuleGeometry(0.058, 0.765, 4, 8), // hip 0.86 → ankle 0.04
  shoe: new THREE.BoxGeometry(0.09, 0.05, 0.17),
  torsoF: new THREE.CylinderGeometry(0.155, 0.245, 0.8, 16),  // kurta: shoulders to below the knee
  torsoM: new THREE.CylinderGeometry(0.175, 0.155, 0.54, 16), // shirt
  shoulder: new THREE.SphereGeometry(0.06, 10, 8),
}

/** a limb hanging from its joint group: geometry centred so the capsule spans -(len+r) … 0 */
function Limb({ geo, mat, len, cast = true }) {
  return <mesh geometry={geo} material={mat} position={[0, -len / 2, 0]} castShadow={cast} />
}

export default function Character() {
  const mode = useValley((s) => s.mode)
  const pov = useValley((s) => s.pov)
  const gender = useValley((s) => s.gender)
  const root = useRef(), legL = useRef(), legR = useRef(), armL = useRef(), armR = useRef()
  const visible = mode === 'walk' && pov === 'third'

  useFrame((_, dtRaw) => {
    const dt = Math.min(dtRaw, 0.05)
    const w = live.walk, o = root.current
    if (!o || !visible) return
    o.position.set(w.x, heightAt(w.x, w.z), w.z)
    o.rotation.y = w.yaw
    const gait = Math.min(1, w.speed / 2.4)
    if (gait > 0.03) w.phase += dt * (3.2 + w.speed * 1.9)
    const swing = Math.sin(w.phase) * gait
    const breathe = Math.sin(live.time * 1.6) * 0.012
    o.position.y += Math.abs(Math.sin(w.phase * 2)) * 0.035 * gait + breathe * (1 - gait)
    if (legL.current) legL.current.rotation.x = swing * 0.62
    if (legR.current) legR.current.rotation.x = -swing * 0.62
    if (armL.current) armL.current.rotation.x = -swing * 0.5
    if (armR.current) armR.current.rotation.x = swing * 0.5
    if (armL.current) armL.current.rotation.z = 0.08 + gait * 0.05
    if (armR.current) armR.current.rotation.z = -0.08 - gait * 0.05
  })

  if (!visible) return null

  return (
    <group ref={root} name="stroller">
      {gender === 'female' ? (
        /* ------------------------------------------- her: kurta, leggings, long braid */
        <group>
          <group ref={legL} position={[-0.085, 0.8, 0]}>
            <Limb geo={GEO.legF} mat={LEGGING} len={0.705} />
            <mesh geometry={GEO.shoe} material={SHOE} position={[0, -0.775, 0.035]} castShadow />
          </group>
          <group ref={legR} position={[0.085, 0.8, 0]}>
            <Limb geo={GEO.legF} mat={LEGGING} len={0.705} />
            <mesh geometry={GEO.shoe} material={SHOE} position={[0, -0.775, 0.035]} castShadow />
          </group>
          <mesh geometry={GEO.torsoF} material={KURTA} position={[0, 0.92, 0]} castShadow />
          <group ref={armL} position={[-0.175, 1.27, 0]}>
            <mesh geometry={GEO.shoulder} material={KURTA} castShadow />
            <Limb geo={GEO.arm} mat={SKIN} len={0.42} />
            <mesh geometry={GEO.hand} material={SKIN} position={[0, -0.46, 0]} castShadow />
            <mesh geometry={GEO.arm} material={KURTA} position={[0, -0.1, 0]} scale={[1.14, 0.34, 1.14]} castShadow />
          </group>
          <group ref={armR} position={[0.175, 1.27, 0]}>
            <mesh geometry={GEO.shoulder} material={KURTA} castShadow />
            <Limb geo={GEO.arm} mat={SKIN} len={0.42} />
            <mesh geometry={GEO.hand} material={SKIN} position={[0, -0.46, 0]} castShadow />
            <mesh geometry={GEO.arm} material={KURTA} position={[0, -0.1, 0]} scale={[1.14, 0.34, 1.14]} castShadow />
          </group>
          <mesh geometry={GEO.neck} material={SKIN} position={[0, 1.35, 0]} castShadow />
          <mesh geometry={GEO.head} material={SKIN} position={[0, 1.47, 0]} scale={[1, 1.06, 0.96]} castShadow />
          {/* hair: crown cap + a long braid down the back */}
          <mesh geometry={GEO.hairCap} material={HAIR} position={[0, 1.475, -0.004]} castShadow />
          <mesh geometry={GEO.hairCap} material={HAIR} position={[0, 1.5, -0.035]} scale={[0.9, 0.72, 1.12]} castShadow />
          <mesh geometry={GEO.braid} material={HAIR} position={[0, 1.24, -0.085]} rotation={[0.14, 0, 0]} castShadow />
        </group>
      ) : (
        /* ------------------------------------------- him: shirt and trousers */
        <group>
          <group ref={legL} position={[-0.09, 0.86, 0]}>
            <Limb geo={GEO.legM} mat={TROUSER} len={0.765} />
            <mesh geometry={GEO.shoe} material={SHOE} position={[0, -0.835, 0.035]} castShadow />
          </group>
          <group ref={legR} position={[0.09, 0.86, 0]}>
            <Limb geo={GEO.legM} mat={TROUSER} len={0.765} />
            <mesh geometry={GEO.shoe} material={SHOE} position={[0, -0.835, 0.035]} castShadow />
          </group>
          <mesh geometry={GEO.torsoM} material={SHIRT} position={[0, 1.14, 0]} castShadow />
          <group ref={armL} position={[-0.19, 1.36, 0]}>
            <mesh geometry={GEO.shoulder} material={SHIRT} castShadow />
            <Limb geo={GEO.arm} mat={SKIN} len={0.42} />
            <mesh geometry={GEO.hand} material={SKIN} position={[0, -0.46, 0]} castShadow />
            <mesh geometry={GEO.arm} material={SHIRT} position={[0, -0.1, 0]} scale={[1.16, 0.4, 1.16]} castShadow />
          </group>
          <group ref={armR} position={[0.19, 1.36, 0]}>
            <mesh geometry={GEO.shoulder} material={SHIRT} castShadow />
            <Limb geo={GEO.arm} mat={SKIN} len={0.42} />
            <mesh geometry={GEO.hand} material={SKIN} position={[0, -0.46, 0]} castShadow />
            <mesh geometry={GEO.arm} material={SHIRT} position={[0, -0.1, 0]} scale={[1.16, 0.4, 1.16]} castShadow />
          </group>
          <mesh geometry={GEO.neck} material={SKIN} position={[0, 1.43, 0]} castShadow />
          <mesh geometry={GEO.head} material={SKIN} position={[0, 1.555, 0]} scale={[1, 1.05, 0.98]} castShadow />
          <mesh geometry={GEO.hairCap} material={HAIR} position={[0, 1.56, -0.004]} scale={[1, 0.92, 1]} castShadow />
        </group>
      )}
    </group>
  )
}
