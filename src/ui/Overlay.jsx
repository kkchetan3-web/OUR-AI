import { useEffect, useRef } from 'react'
import { useValley, live } from '../store'
import { setAmbience } from '../audio/ambience'

const Icon = {
  soundOn: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" /><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" /></svg>,
  soundOff: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" /><path d="M17 9.5l5 5M22 9.5l-5 5" fill="none" /></svg>,
  full: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" /></svg>,
  walk: <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="13.2" cy="4.6" r="2.1" /><path d="M12.4 8.2l-2.8 4.6 2.8 1.9 1.4 5.6M12 14.6L9.2 20.6M12.6 9.6l3.9 2.4 2.6-1.2M10.4 12.2L7 13.8" fill="none" /></svg>,
  eye: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 12S6 6.2 12 6.2 21.5 12 21.5 12 18 17.8 12 17.8 2.5 12 2.5 12z" fill="none" /><circle cx="12" cy="12" r="2.6" fill="none" /></svg>,
}

const JOY_R = 44 // px, knob travel radius

export default function Overlay() {
  const { started, scrolled, focus, sound, mode, pov, gender, set } = useValley()
  const joy = useRef(null), knob = useRef(null), joyOn = useRef(false)

  const toggleSound = () => { setAmbience(!sound); set({ sound: !sound }) }
  const toggleFull = () => {
    // requestFullscreen returns a promise that can reject (e.g. embedded frames) — swallow it
    const p = document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.()
    p?.catch?.(() => {})
  }
  const toggleWalk = () => set({ mode: mode === 'walk' ? 'journey' : 'walk', focus: null })

  /* ---------------------------------------------------------- the joystick */
  const setKnob = (dx, dy) => { if (knob.current) knob.current.style.transform = `translate(${dx}px, ${dy}px)` }
  const joyPos = (e) => {
    const el = joy.current
    if (!el) return
    const r = el.getBoundingClientRect()
    let dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2)
    const m = Math.hypot(dx, dy)
    if (m > JOY_R) { dx = (dx / m) * JOY_R; dy = (dy / m) * JOY_R }
    live.walk.input.x = dx / JOY_R
    live.walk.input.y = -dy / JOY_R // up on screen = forward
    setKnob(dx, dy)
  }
  const joyDown = (e) => { joyOn.current = true; e.currentTarget.setPointerCapture?.(e.pointerId); joyPos(e) }
  const joyMove = (e) => { if (joyOn.current) joyPos(e) }
  const joyUp = () => {
    joyOn.current = false
    live.walk.input.x = 0; live.walk.input.y = 0
    setKnob(0, 0)
  }
  // leaving walk mode must release the stick
  useEffect(() => {
    if (mode !== 'walk') joyUp()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode])
  // releasing the window mid-drive shouldn't leave a key stuck
  useEffect(() => {
    const blur = () => { live.walk.keys = { f: 0, b: 0, l: 0, r: 0 }; joyUp() }
    window.addEventListener('blur', blur)
    return () => window.removeEventListener('blur', blur)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const walking = mode === 'walk' && started

  return (
    <div className="ui">
      <header className="bar">
        <span className="brand">Her Garden<small>Where flowers dream</small></span>
        <nav aria-label="Garden controls">
          <button className="pill" onClick={toggleSound} aria-pressed={sound} title="Nature sounds">
            {sound ? Icon.soundOn : Icon.soundOff}<span>{sound ? 'Sound on' : 'Sound off'}</span>
          </button>
          <button
            className={`pill ${mode === 'walk' ? 'on' : ''}`}
            onClick={toggleWalk}
            disabled={!started}
            aria-pressed={mode === 'walk'}
            title={mode === 'walk' ? 'Back to the path' : 'Stroll the garden'}
          >
            {Icon.walk}<span>{mode === 'walk' ? 'Back to the path' : 'Stroll the garden'}</span>
          </button>
          {mode === 'walk' && (
            <>
              <button className="pill" onClick={() => set({ pov: pov === 'third' ? 'first' : 'third' })} title="Switch point of view">
                {Icon.eye}<span>{pov === 'third' ? '3rd person' : '1st person'}</span>
              </button>
              <button
                className="pill"
                onClick={() => set({ gender: gender === 'female' ? 'male' : 'female' })}
                aria-label={gender === 'female' ? 'Switch to him' : 'Switch to her'}
                title="Switch character"
              >
                <b className="sym" aria-hidden="true">{gender === 'female' ? '♀' : '♂'}</b>
                <span>{gender === 'female' ? 'Her' : 'Him'}</span>
              </button>
            </>
          )}
          <button className="pill icon" onClick={toggleFull} aria-label="Fullscreen" title="Fullscreen">{Icon.full}</button>
        </nav>
      </header>

      <p className="sr-only">
        Use the scroll wheel, arrow keys, or a two-finger drag to move through the garden. Click or tap a flower to inspect it.
        Or press “Stroll the garden” and steer with the joystick or the W, A, S and D keys; switch between first-person and third-person views from the top bar.
      </p>

      <div className={`scroll-hint ${started && scrolled < 0.02 && !focus && mode !== 'walk' ? 'on' : ''}`}>
        <span className="track"><span className="dot" /></span>
        <span>Scroll to wander · tap a flower</span>
      </div>

      <div className={`journey ${mode === 'walk' ? 'hide' : ''}`} aria-hidden="true"><span style={{ transform: `scaleY(${scrolled})` }} /></div>

      {/* movement stick — only while strolling, and it steps aside for the flower card */}
      <div
        ref={joy}
        className={`joy ${walking && !focus ? 'on' : ''}`}
        onPointerDown={joyDown}
        onPointerMove={joyMove}
        onPointerUp={joyUp}
        onPointerCancel={joyUp}
        aria-hidden="true"
      >
        <span className="joy-k" ref={knob} />
      </div>

      <div className={`focus-card ${focus ? 'on' : ''}`} role="status" aria-live="polite">
        {focus && (
          <>
            <strong>{focus.name}</strong>
            {focus.kn && <span className="kn">{focus.kn}{focus.knLat && <small>{focus.knLat}</small>}</span>}
            {focus.latin && <em>{focus.latin}</em>}
            {focus.regions && <p className="where"><b>Found in</b> {focus.regions}</p>}
            {focus.note && <p className="note">{focus.note}</p>}
            <button className="pill" onClick={() => set({ focus: null })}>Return to the path</button>
          </>
        )}
      </div>
    </div>
  )
}
