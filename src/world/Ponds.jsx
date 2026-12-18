// The ponds: a rippling water disc, lily pads notched like real ones, and instanced
// lotuses / water lilies whose blooms register as click targets (setHeads 'pond').
// Their names come from the shared flower database like every other bloom.
import { useMemo, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { PONDS, waterY } from './pond'
import { heightAt, rng } from './terrain'
import { SPECIES } from '../flowers/species'
import { setHeads } from '../store'
import { windUniforms } from '../shaders/wind'

/** living water: standard material + a small vertex ripple driven by the shared clock */
function makeWater() {
  const m = new THREE.MeshStandardMaterial({
    color: '#1f6f78', roughness: 0.14, metalness: 0.4, transparent: true, opacity: 0.9,
    side: THREE.DoubleSide,
  })
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uTime = windUniforms.uTime
    sh.vertexShader = `uniform float uTime;\n${sh.vertexShader}`.replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
      // two crossing wave trains plus a slow ring breathing out from the centre
      float w = sin(position.x * 1.6 + uTime * 1.05) * cos(position.y * 1.3 - uTime * 0.85) * 0.04
              + sin(length(position.xy) * 2.1 - uTime * 1.5) * 0.022;
      transformed.z += w;`
    )
  }
  return m
}

/** a floating pad: circle with a wedge bitten out of it */
function makePads() {
  const g = new THREE.CircleGeometry(1, 22, 0.35, Math.PI * 2 - 0.7)
  g.rotateX(-Math.PI / 2)
  return g
}

export default function Ponds() {
  const stuff = useMemo(() => {
    const water = makeWater()
    const padGeo = makePads()
    const padMat = new THREE.MeshStandardMaterial({ color: '#2f6b34', roughness: 0.7, side: THREE.DoubleSide })
    const heads = []
    const pads = []        // {x,z,r,y,rot,tint}
    const lotus = []       // {x,z,y,scale,rot}
    const lily = []
    const geoLotus = SPECIES.lotus.build()
    const geoLily = SPECIES.waterlily.build()

    PONDS.forEach((p, pi) => {
      const R = rng(500 + pi)
      const y = waterY(p, heightAt)
      // pads spread over the inner half of the bowl
      const nPads = pi === 0 ? 14 : 11
      for (let i = 0; i < nPads; i++) {
        const a = R() * Math.PI * 2, rr = Math.sqrt(R()) * p.r * 0.72
        const x = p.x + Math.cos(a) * rr, z = p.z + Math.sin(a) * rr
        pads.push({ x, z, r: 0.3 + R() * 0.28, y: y + 0.02, rot: R() * Math.PI * 2, tint: 0.85 + R() * 0.3 })
      }
      // lotuses: stems from the mud, blooms riding just above the water
      const nLotus = pi === 0 ? 10 : 6
      for (let i = 0; i < nLotus; i++) {
        const a = R() * Math.PI * 2, rr = Math.sqrt(R()) * p.r * 0.62
        const x = p.x + Math.cos(a) * rr, z = p.z + Math.sin(a) * rr
        const s = 0.85 + R() * 0.45, rot = R() * Math.PI * 2
        lotus.push({ x, z, y: y - 0.1, s, rot })
        heads.push({ x, y: y - 0.1 + 0.44 * s, z, type: 'lotus', s })
      }
      // water lilies sit straight on their pads
      const nLily = pi === 0 ? 5 : 8
      for (let i = 0; i < nLily; i++) {
        const a = R() * Math.PI * 2, rr = Math.sqrt(R()) * p.r * 0.68
        const x = p.x + Math.cos(a) * rr, z = p.z + Math.sin(a) * rr
        const s = 0.9 + R() * 0.4, rot = R() * Math.PI * 2
        lily.push({ x, z, y: y - 0.05, s, rot })
        heads.push({ x, y: y - 0.05 + 0.14 * s, z, type: 'waterlily', s })
      }
    })
    return { water, padGeo, padMat, geoLotus, geoLily, pads, lotus, lily, heads }
  }, [])

  // instance the plants once
  const inst = useMemo(() => {
    const dummy = new THREE.Object3D()
    const build = (geo, list, yOff) => {
      const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, side: THREE.DoubleSide })
      const mesh = new THREE.InstancedMesh(geo, mat, Math.max(1, list.length))
      list.forEach((f, i) => {
        dummy.position.set(f.x, f.y + yOff, f.z)
        dummy.rotation.set(0, f.rot, 0)
        dummy.scale.setScalar(f.s)
        dummy.updateMatrix()
        mesh.setMatrixAt(i, dummy.matrix)
      })
      mesh.count = list.length
      mesh.frustumCulled = false
      mesh.castShadow = true
      mesh.receiveShadow = true
      return mesh
    }
    const padMesh = new THREE.InstancedMesh(stuff.padGeo, stuff.padMat, Math.max(1, stuff.pads.length))
    const col = new THREE.Color()
    stuff.pads.forEach((f, i) => {
      dummy.position.set(f.x, f.y, f.z)
      dummy.rotation.set(0, f.rot, 0)
      dummy.scale.set(f.r, 1, f.r)
      dummy.updateMatrix()
      padMesh.setMatrixAt(i, dummy.matrix)
      col.setRGB(0.18 * f.tint, 0.42 * f.tint, 0.2 * f.tint, THREE.SRGBColorSpace)
      padMesh.setColorAt(i, col)
    })
    padMesh.count = stuff.pads.length
    padMesh.frustumCulled = false
    padMesh.receiveShadow = true
    return {
      pads: padMesh,
      lotus: build(stuff.geoLotus, stuff.lotus, 0),
      lily: build(stuff.geoLily, stuff.lily, 0),
    }
  }, [stuff])

  useEffect(() => {
    setHeads('pond', stuff.heads)
    return () => setHeads('pond', [])
  }, [stuff])

  // gentle bob so the blooms breathe with the water
  const lotusRef = useMemo(() => ({ current: null }), [])
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (lotusRef.current) lotusRef.current.position.y = Math.sin(t * 0.7) * 0.015
  })

  return (
    <group ref={lotusRef}>
      {PONDS.map((p, i) => {
        const y = waterY(p, heightAt)
        return (
          <group key={i}>
            <mesh rotation-x={-Math.PI / 2} position={[p.x, y, p.z]} material={stuff.water}>
              <circleGeometry args={[p.r * 0.99, 56]} />
            </mesh>
            {/* a dark wet lip where the water meets the mud */}
            <mesh rotation-x={-Math.PI / 2} position={[p.x, y - 0.06, p.z]}>
              <ringGeometry args={[p.r * 0.93, p.r * 1.06, 56]} />
              <meshStandardMaterial color="#241c12" roughness={1} side={THREE.DoubleSide} />
            </mesh>
          </group>
        )
      })}
      <primitive object={inst.pads} />
      <primitive object={inst.lotus} />
      <primitive object={inst.lily} />
    </group>
  )
}
