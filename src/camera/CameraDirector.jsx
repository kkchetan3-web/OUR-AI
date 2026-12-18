import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import gsap from 'gsap'
import { PATH, heightAt } from '../world/terrain'
import { useValley, live } from '../store'
import { windUniforms } from '../shaders/wind'
import { SPECIES } from '../flowers/species'
import { FLOWER_DB } from '../data/flowers'
import { slide } from '../character/walk'

const damp = THREE.MathUtils.damp

/**
 * Cinematic camera:
 *  - intro: a wide view over the garden glides down to flower-head height
 *  - scroll / arrow keys / touch: wander deeper into the garden
 *  - the view leans gently toward the cursor
 *  - drag: look around   - mouse move: flowers bend away from the cursor
 *  - click a flower: fly in to explore it; click empty space, scroll, Esc or the button to return
 *  - idle: a very slow drift
 */
export default function CameraDirector() {
  const { camera, gl, size } = useThree()
  const focus = useValley((s) => s.focus)
  const mode = useValley((s) => s.mode)
  const s = useMemo(() => ({
    p: 0, pT: 0, intro: 0, yaw: 0, pitch: 0, yawT: 0, pitchT: 0, f: 0,
    lastInput: 0, drag: null, moved: 0, pointerT: 0, cx: 0, cy: 0, cxS: 0, cyS: 0,
    pos: new THREE.Vector3(), look: new THREE.Vector3(), focusPos: new THREE.Vector3(), focusLook: new THREE.Vector3(),
    walked: false, walkIn: null, exit: null,
  }), [])
  const tmp = useMemo(() => ({ a: new THREE.Vector3(), b: new THREE.Vector3(), ray: new THREE.Raycaster(), ndc: new THREE.Vector2(), q: new THREE.Vector3(), d: new THREE.Vector3() }), [])
  const fTween = useRef()

  // switching between the cinematic journey and free walking
  useEffect(() => {
    const st = useValley.getState()
    st.set({ focus: null })
    fTween.current?.kill()
    s.f = 0
    if (mode === 'walk') {
      // begin right where the camera stands, facing the way it looks
      camera.getWorldDirection(tmp.d)
      const w = live.walk
      w.x = THREE.MathUtils.clamp(camera.position.x, -40, 40)
      w.z = THREE.MathUtils.clamp(camera.position.z, -100, 44)
      w.yaw = s.yawT = Math.atan2(tmp.d.x, tmp.d.z)
      w.speed = 0
      s.exit = null
      s.walkIn = { pos: camera.position.clone(), look: camera.position.clone().addScaledVector(tmp.d, 6), t: 0 }
      s.walked = true
    } else if (s.walked) {
      // ease back onto the nearest stretch of the path
      let bt = 0, bd = 1e9
      const pts = PATH.getSpacedPoints(120)
      for (let i = 0; i < pts.length; i++) {
        const d = (pts[i].x - live.walk.x) ** 2 + (pts[i].z - live.walk.z) ** 2
        if (d < bd) { bd = d; bt = i / (pts.length - 1) }
      }
      s.p = s.pT = bt
      s.yawT = 0
      s.pitchT = -0.04
      camera.getWorldDirection(tmp.d)
      s.walkIn = null
      s.exit = { pos: camera.position.clone(), look: camera.position.clone().addScaledVector(tmp.d, 6), t: 0 }
      s.walked = false
    }
  }, [mode])

  // intro flight
  useEffect(() => {
    const q = new URLSearchParams(window.location.search)
    if (q.has('p')) { s.intro = 1; s.p = s.pT = Number(q.get('p')); useValley.getState().set({ started: true }); return }
    const tw = gsap.to(s, { intro: 1, duration: 8, ease: 'power2.inOut', delay: 0.5, onComplete: () => useValley.getState().set({ started: true }) })
    return () => tw.kill()
  }, [])

  // focus in / out on a flower
  useEffect(() => {
    fTween.current?.kill()
    if (focus) {
      const h = focus.position
      const dir = tmp.a.set(camera.position.x - h.x, 0, camera.position.z - h.z).normalize()
      s.focusLook.set(h.x, h.y + 0.02, h.z)
      s.focusPos.set(h.x + dir.x * 0.75, h.y + 0.3, h.z + dir.z * 0.75)
      fTween.current = gsap.to(s, { f: 1, duration: 1.8, ease: 'power3.inOut' })
    } else {
      fTween.current = gsap.to(s, { f: 0, duration: 1.6, ease: 'power3.inOut' })
    }
  }, [focus])

  // input
  useEffect(() => {
    const el = gl.domElement
    const leaveFocus = () => useValley.getState().focus && useValley.getState().set({ focus: null })
    const onWheel = (e) => {
      e.preventDefault()
      if (s.intro < 0.98) return
      if (useValley.getState().mode === 'walk') { leaveFocus(); return }
      leaveFocus()
      s.pT = THREE.MathUtils.clamp(s.pT + e.deltaY * 0.00014, 0, 1)
      s.lastInput = live.time
    }
    const pointerToRay = (e) => {
      const r = el.getBoundingClientRect()
      tmp.ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1)
      tmp.ray.setFromCamera(tmp.ndc, camera)
      return tmp.ray.ray
    }
    const groundHit = (ray) => {
      // march the height field
      let prev = 0
      for (let t = 0.5; t < 90; t += t < 10 ? 0.15 : 0.6) {
        ray.at(t, tmp.q)
        if (tmp.q.y < heightAt(tmp.q.x, tmp.q.z) + 0.35) {
          ray.at((t + prev) / 2, tmp.q)
          return tmp.q
        }
        prev = t
      }
      return null
    }
    const onDown = (e) => {
      s.drag = { x: e.clientX, y: e.clientY, yaw: s.yawT, pitch: s.pitchT }
      s.moved = 0
      el.setPointerCapture?.(e.pointerId)
    }
    const onMove = (e) => {
      if (s.drag) {
        const dx = e.clientX - s.drag.x, dy = e.clientY - s.drag.y
        s.moved = Math.max(s.moved, Math.hypot(dx, dy))
        s.yawT = s.drag.yaw - dx * 0.004
        s.pitchT = THREE.MathUtils.clamp(s.drag.pitch - dy * 0.003, -0.5, 0.45)
        s.lastInput = live.time
        el.style.cursor = 'grabbing'
        return
      }
      const rr = el.getBoundingClientRect()
      s.cx = ((e.clientX - rr.left) / rr.width) * 2 - 1
      s.cy = -(((e.clientY - rr.top) / rr.height) * 2 - 1)
      const hit = groundHit(pointerToRay(e))
      if (hit) {
        windUniforms.uPointer.value.copy(hit)
        s.pointerT = live.time
      }
      el.style.cursor = nearestFlower(pointerToRay(e)) ? 'pointer' : 'grab'
    }
    const onUp = (e) => {
      const wasClick = s.drag && s.moved < 6
      s.drag = null
      el.style.cursor = 'grab'
      if (!wasClick || s.intro < 0.98) return
      const h = nearestFlower(pointerToRay(e))
      if (h) {
        const db = FLOWER_DB[h.type] || {}
        const sp = SPECIES[h.type]
        useValley.getState().set({
          focus: {
            name: db.name || sp?.name || 'Flower',
            kn: db.kn || '', knLat: db.knLat || '',
            latin: db.latin || sp?.latin || '',
            regions: db.regions || '', note: db.note || '',
            position: { x: h.x, y: h.y, z: h.z }, size: h.s, id: Math.random(),
          },
        })
      } else leaveFocus()
    }
    // walking reads WASD / arrows as a virtual joystick; the journey keeps its arrows
    const KEY = { w: 'f', arrowup: 'f', s: 'b', arrowdown: 'b', a: 'l', arrowleft: 'l', d: 'r', arrowright: 'r' }
    const onKey = (e) => {
      if (e.key === 'Escape') leaveFocus()
      const k = KEY[e.key.toLowerCase()]
      if (useValley.getState().mode === 'walk') {
        if (s.intro < 0.98) return
        if (k) { live.walk.keys[k] = 1; e.preventDefault() }
        s.lastInput = live.time
        return
      }
      if (s.intro < 0.98) return
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === 'PageDown') { s.pT = Math.min(1, s.pT + 0.04); leaveFocus() }
      if (e.key === 'ArrowUp' || e.key === 'ArrowLeft' || e.key === 'PageUp') { s.pT = Math.max(0, s.pT - 0.04); leaveFocus() }
      s.lastInput = live.time
    }
    const onKeyUp = (e) => {
      const k = KEY[e.key.toLowerCase()]
      if (k) live.walk.keys[k] = 0
    }
    const onBlur = () => { live.walk.keys = { f: 0, b: 0, l: 0, r: 0 } }
    let touchY = null
    const onTouchStart = (e) => { touchY = e.touches[0].clientY }
    const onTouchMove = (e) => {
      if (useValley.getState().mode === 'walk') return
      if (touchY === null || e.touches.length !== 2) return
      s.pT = THREE.MathUtils.clamp(s.pT + (touchY - e.touches[0].clientY) * 0.0009, 0, 1)
      touchY = e.touches[0].clientY
    }
    const nearestFlower = (ray) => {
      let best = null, bd = 1e9
      for (const h of live.flowerHeads) {
        tmp.b.set(h.x - camera.position.x, h.y - camera.position.y, h.z - camera.position.z)
        const along = tmp.b.dot(ray.direction)
        if (along < 0.3 || along > 22) continue
        const perp = Math.sqrt(Math.max(0, tmp.b.lengthSq() - along * along))
        const tol = 0.06 + 0.1 * h.s + along * 0.004
        if (perp < tol && along < bd) { bd = along; best = h }
      }
      return best
    }
    el.style.cursor = 'grab'
    el.addEventListener('wheel', onWheel, { passive: false })
    el.addEventListener('pointerdown', onDown)
    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerup', onUp)
    el.addEventListener('touchstart', onTouchStart, { passive: true })
    el.addEventListener('touchmove', onTouchMove, { passive: true })
    window.addEventListener('keydown', onKey)
    window.addEventListener('keyup', onKeyUp)
    window.addEventListener('blur', onBlur)
    return () => {
      el.removeEventListener('wheel', onWheel)
      el.removeEventListener('pointerdown', onDown)
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerup', onUp)
      el.removeEventListener('touchstart', onTouchStart)
      el.removeEventListener('touchmove', onTouchMove)
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('keyup', onKeyUp)
      window.removeEventListener('blur', onBlur)
    }
  }, [camera, gl])

  /** one free-roam step: joystick/WASD move the body, drag looks, the POV picks the camera */
  const walkTick = (dt, t) => {
    const st = useValley.getState()
    const w = live.walk
    let ix = w.input.x + (w.keys.r ? 1 : 0) - (w.keys.l ? 1 : 0)
    let iy = w.input.y + (w.keys.f ? 1 : 0) - (w.keys.b ? 1 : 0)
    const mag = Math.hypot(ix, iy)
    if (mag > 1) { ix /= mag; iy /= mag }
    const yaw = s.yawT
    const fx = Math.sin(yaw), fz = Math.cos(yaw)
    const rx = -Math.cos(yaw), rz = Math.sin(yaw)
    const pace = 3.2
    const moving = mag > 0.06 && !st.focus && s.intro >= 0.98
    if (moving) {
      const dx = (fx * iy + rx * ix) * pace * dt
      const dz = (fz * iy + rz * ix) * pace * dt
      const [nx, nz] = slide(w.x, w.z, dx, dz)
      w.x = nx; w.z = nz
      const want = Math.atan2(dx, dz)
      let d = want - w.yaw
      d = Math.atan2(Math.sin(d), Math.cos(d))
      w.yaw += d * Math.min(1, dt * 8)
      w.speed = THREE.MathUtils.damp(w.speed, pace * Math.min(1, mag), 6, dt)
      s.lastInput = t
    } else {
      w.speed = THREE.MathUtils.damp(w.speed, 0, 8, dt)
      let d = yaw - w.yaw
      d = Math.atan2(Math.sin(d), Math.cos(d))
      w.yaw += d * Math.min(1, dt * 1.6)
    }
    // the camera: eye-height first person, or a trailing third-person over the shoulder
    const gy = heightAt(w.x, w.z)
    if (st.pov === 'first') {
      s.pos.set(w.x, gy + 1.52, w.z)
      const cp = Math.cos(s.pitchT)
      s.look.set(w.x + fx * cp * 6, gy + 1.52 + Math.sin(s.pitchT) * 6, w.z + fz * cp * 6)
    } else {
      const cx = w.x - fx * 4.1, cz = w.z - fz * 4.1
      s.pos.set(cx, Math.max(gy + 1.95, heightAt(cx, cz) + 0.55), cz)
      s.look.set(w.x + fx * 1.6, gy + 1.2, w.z + fz * 1.6)
    }
    // a clicked flower still borrows the camera for its close-up
    if (s.f > 0) {
      s.pos.lerp(s.focusPos, s.f)
      s.look.lerp(s.focusLook, s.f)
    }
    // glide in from wherever the camera stood when walk mode began
    if (s.walkIn) {
      s.walkIn.t = Math.min(1, s.walkIn.t + dt / 0.9)
      const k = s.walkIn.t * s.walkIn.t * (3 - 2 * s.walkIn.t)
      tmp.a.copy(s.walkIn.pos).lerp(s.pos, k); s.pos.copy(tmp.a)
      tmp.b.copy(s.walkIn.look).lerp(s.look, k); s.look.copy(tmp.b)
      if (s.walkIn.t >= 1) s.walkIn = null
    }
    camera.position.copy(s.pos)
    camera.lookAt(s.look)
  }

  useFrame((_, dtRaw) => {
    const dt = Math.min(dtRaw, 0.05), t = live.time
    if (useValley.getState().mode === 'walk') { walkTick(dt, t); return }
    // idle: let the look relax back and drift very slowly forward and around
    const idle = t - s.lastInput
    if (!s.drag && idle > 5) {
      s.yawT = damp(s.yawT, Math.sin(t * 0.05) * 0.35, 0.4, dt)
      s.pitchT = damp(s.pitchT, -0.04 + Math.sin(t * 0.07) * 0.03, 0.4, dt)
      if (s.intro >= 1 && !useValley.getState().focus) s.pT = Math.min(1, s.pT + dt * 0.0016)
    }
    s.p = damp(s.p, s.pT, 1.6, dt)
    // the view follows the cursor slightly, on top of any drag-look
    s.cxS = damp(s.cxS, s.cx, 2, dt)
    s.cyS = damp(s.cyS, s.cy, 2, dt)
    s.yaw = damp(s.yaw, s.yawT - s.cxS * 0.22, 5, dt)
    s.pitch = damp(s.pitch, s.pitchT + s.cyS * 0.1, 5, dt)
    windUniforms.uPointerOn.value = damp(windUniforms.uPointerOn.value, t - s.pointerT < 1.5 ? 1 : 0, 3, dt)

    // path pose
    const p = Math.min(s.p, 0.995)
    const a = PATH.getPointAt(p, tmp.a)
    a.y = heightAt(a.x, a.z) + 0.88 + Math.sin(t * 0.6) * 0.025 // flower-head height
    const ahead = PATH.getPointAt(Math.min(p + 0.035, 1), tmp.b)
    const dir = ahead.sub(a).setY(0).normalize()
    // drag-look: turn the forward direction
    const cy = Math.cos(s.yaw), sy = Math.sin(s.yaw)
    const fx = dir.x * cy - dir.z * sy, fz = dir.x * sy + dir.z * cy
    const lookPath = tmp.q.set(a.x + fx * 6, a.y - 0.24 + Math.tan(s.pitch) * 6, a.z + fz * 6)

    // intro: a wide view across the garden, gliding forward and down into the flowers
    const e = s.intro
    s.pos.set(THREE.MathUtils.lerp(a.x + 3, a.x, e), THREE.MathUtils.lerp(a.y + 4.2, a.y, e), THREE.MathUtils.lerp(a.z + 16, a.z, e))
    s.look.set(THREE.MathUtils.lerp(a.x - 1, lookPath.x, e), THREE.MathUtils.lerp(a.y - 1.2, lookPath.y, e), THREE.MathUtils.lerp(a.z - 14, lookPath.z, e))
    // gliding back onto the path after a stroll
    if (s.exit) {
      s.exit.t = Math.min(1, s.exit.t + dt / 1.3)
      const k = s.exit.t * s.exit.t * (3 - 2 * s.exit.t)
      tmp.a.copy(s.exit.pos).lerp(s.pos, k); s.pos.copy(tmp.a)
      tmp.b.copy(s.exit.look).lerp(s.look, k); s.look.copy(tmp.b)
      if (s.exit.t >= 1) s.exit = null
    }
    // exploring a flower
    if (s.f > 0) {
      s.pos.lerp(s.focusPos, s.f)
      s.look.lerp(s.focusLook, s.f)
    }
    camera.position.copy(s.pos)
    camera.lookAt(s.look)
    if (Math.abs(useValley.getState().scrolled - s.p) > 0.01) useValley.getState().set({ scrolled: s.p })
  })
  return null
}
