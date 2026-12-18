// Goa's flowers — 49 more species built from the same Builder as the storybook flowers.
// Each entry is geometry-only: names, Konkani and regions live in src/data/flowers.js.
// Forms: single blooms on a stem, layered pompoms, floret spikes, head-clusters, shrubs
// and vines — enough silhouette variety that the garden reads as fifty different plants.
import * as THREE from 'three'
import { Builder } from './geometry'

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z)
const C = (h) => new THREE.Color(h)
const STEM = C('#4c8a2f'), LEAF = C('#3f8a2c'), LEAF2 = C('#5a9a3a'), LEAF_D = C('#2f6e26')
const stemCurve = (h, bx = 0.04, bz = 0.02) =>
  new THREE.CatmullRomCurve3([V(0, 0, 0), V(bx * 0.4, h * 0.35, bz * 0.3), V(bx, h * 0.7, bz), V(bx * 0.6, h, bz * 0.5)])
const top = (h, bx = 0.04, bz = 0.02) => V(bx * 0.6, h, bz * 0.5)

/* ------------------------------------------------------------------ helpers */
// a ring of petals with a centre, stamped at c
function bloom(b, c, o = {}) {
  const { n = 5, len = 0.1, wid = 0.04, tilt = 0.45, curl = 0.1, color = '#ffffff', center = '#f2c21b',
    centerR = 0.02, dark = 0.55, notch = 0, cup = 0.3, shape, roll = 0, lift = 0, petalSeg = 3 } = o
  const col = C(color)
  for (let i = 0; i < n; i++) b.petal(c, (i / n) * Math.PI * 2 + roll, tilt, len, wid, col, { cup, curl, dark, notch, shape, lift, segU: petalSeg, segV: 3 })
  if (centerR > 0) b.dome(c.clone().add(V(0, 0.004, 0)), centerR, centerR * 0.7, C(center), 6, true)
}
// concentric rings of petals — dahlia / chrysanthemum pompoms
function pompom(b, c, o = {}) {
  const { layers = 4, color = '#e0447c', center = null, baseN = 12, len = 0.1, wid = 0.05,
    dark = 0.5, rise = 0.012, tiltIn = 1.25, shape } = o
  const col = C(color)
  for (let L = 0; L < layers; L++) {
    const k = layers === 1 ? 0 : L / (layers - 1)
    const n = Math.max(5, Math.round(baseN - k * (baseN - 6)))
    const tilt = 0.22 + (tiltIn - 0.22) * k
    for (let i = 0; i < n; i++) {
      b.petal(c.clone().add(V(0, rise * L, 0)), (i / n) * Math.PI * 2 + L * 0.55, tilt,
        len * (1 - 0.35 * k), wid * (1 - 0.3 * k), col,
        { cup: 0.55 - 0.25 * k, curl: 0.12 + 0.3 * k, dark: dark + 0.06 * k, segU: 3, segV: 3, shape })
    }
  }
  if (center) b.dome(c.clone().add(V(0, rise * layers + 0.004, 0)), len * 0.3, len * 0.22, C(center), 6, true)
}
// florets climbing a curve — tuberose, tulsi, tassels
function spike(b, curve, o = {}) {
  const { n = 12, color = '#ffffff', size = 0.03, from = 0.5, to = 1, side = 0.015, petals = 5,
    tilt = 0.9, center = null, droop = 0 } = o
  const col = C(color)
  for (let i = 0; i < n; i++) {
    const u = from + (to - from) * (n === 1 ? 0 : i / (n - 1))
    const p = curve.getPointAt(Math.min(u, 0.999))
    const a = i * 2.4
    const c = p.add(V(Math.cos(a) * side, -droop * (i / n) ** 2, Math.sin(a) * side))
    for (let j = 0; j < petals; j++) b.petal(c, (j / petals) * Math.PI * 2 + i, tilt, size, size * 0.55, col, { cup: 0.4, curl: 0.25, dark: 0.5, segU: 2, segV: 2 })
    if (center) b.dome(c.clone().add(V(0, 0.003, 0)), size * 0.3, size * 0.24, C(center), 5, true)
  }
}
// a rounded head of many tiny florets — ixora, lantana, kadamba
function headCluster(b, c, o = {}) {
  const { r = 0.05, n = 12, color = '#e8451f', tiny = 0.024, center = null, spread = 1 } = o
  const col = C(color)
  for (let i = 0; i < n; i++) {
    // fibonacci-ish dome placement
    const y = 1 - (i / Math.max(1, n - 1)) * 1.4
    const rr = Math.sqrt(Math.max(0.02, 1 - y * y)) * r * spread
    const a = i * 2.4
    const p = c.clone().add(V(Math.cos(a) * rr, y * r * 0.7, Math.sin(a) * rr))
    const tilt = 0.35 + (1 - Math.max(0, y)) * 0.5
    bloom(b, p, { n: 4, len: tiny, wid: tiny * 0.55, tilt, color, center: center || '#f2d024', centerR: tiny * 0.3, dark: 0.6, roll: a, cup: 0.5 })
    if (i % 3 === 0) b.dome(p.clone().add(V(0, tiny * 0.2, 0)), tiny * 0.35, tiny * 0.3, col, 4, true)
  }
}
// strap / blade leaves rising from the base (lilies, iris-like)
function blades(b, n, o = {}) {
  const { len = 0.3, wid = 0.03, color = LEAF2, tilt = 1.15, spread = 0.5, fold = 0.5, droop = 0.25 } = o
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2
    b.leaf(V(Math.cos(a) * 0.01, 0.01, Math.sin(a) * 0.01), V(Math.cos(a) * spread, tilt, Math.sin(a) * spread), len, wid, color, fold, droop)
  }
}
// opposite lance leaves up a stem
function stemLeaves(b, h, n, o = {}) {
  const { len = 0.14, wid = 0.03, color = LEAF, from = 0.15, to = 0.75 } = o
  for (let i = 0; i < n; i++) {
    const y = from + (to - from) * (i / Math.max(1, n - 1))
    const a = i * 2.1 + 0.4
    b.leaf(V(0.005, y * h, 0), V(Math.cos(a), 0.5, Math.sin(a)), len, wid, color, 0.3, 0.35)
    b.leaf(V(-0.005, y * h + 0.02, 0), V(Math.cos(a + Math.PI), 0.5, Math.sin(a + Math.PI)), len * 0.9, wid, color, 0.3, 0.35)
  }
}
// broad paddle leaves (canna, poinsettia bases)
function paddles(b, n, o = {}) {
  const { len = 0.24, wid = 0.09, color = LEAF, y0 = 0.06, up = 0.8, fold = 0.55, droop = 0.3 } = o
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + 0.3
    b.leaf(V(Math.cos(a) * 0.02, y0 + i * 0.05, Math.sin(a) * 0.02), V(Math.cos(a) * 0.7, up, Math.sin(a) * 0.7), len, wid, color, fold, droop)
  }
}
// a forked shrub skeleton: main stems that end in blooms (oleander, gulmohar …)
function stalks(b, h, n, o = {}) {
  const { thick = 0.012, color = C('#5a7a3a'), lean = 0.12 } = o
  const tips = []
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + 0.5
    const bx = Math.cos(a) * lean, bz = Math.sin(a) * lean
    const curve = new THREE.CatmullRomCurve3([V(0, 0, 0), V(bx * 0.4, h * 0.4, bz * 0.4), V(bx * 0.8, h * 0.75, bz * 0.8), V(bx, h, bz)])
    b.tube(curve, thick, thick * 0.55, color, 4, 5)
    tips.push(curve.getPointAt(0.995))
  }
  return tips
}

/* ------------------------------------------------------------------ the species */
export const GOA = {
  /* ---------------------------------------------------------- requested favourites */
  jasmine: {
    weight: 1.0, scale: [0.85, 1.2], tints: ['#ffffff', '#fff6f8'], headH: 0.72,
    build() {
      const h = 0.72, b = new Builder(h)
      b.tube(stemCurve(h, 0.05, 0.03), 0.009, 0.006, C('#4f8a35'))
      stemLeaves(b, h, 5, { len: 0.13, wid: 0.028, color: LEAF })
      const c = top(h, 0.05, 0.03)
      // sprays of starry white blooms with a pink bud or two
      for (let s = 0; s < 3; s++) {
        const a = s * 2.1
        const p = c.clone().add(V(Math.cos(a) * 0.05, -0.02 + s * 0.015, Math.sin(a) * 0.05))
        for (let i = 0; i < 3; i++) {
          const q = p.clone().add(V(Math.cos(a + i * 2) * 0.035, i * 0.02, Math.sin(a + i * 2) * 0.035))
          bloom(b, q, { n: 7, len: 0.05, wid: 0.016, tilt: 0.5, curl: 0.35, color: '#fdfdf8', center: '#f7e9a0', centerR: 0.009, dark: 0.8, cup: 0.2, roll: i })
        }
        b.dome(p.clone().add(V(0.02, 0.04, 0)), 0.012, 0.016, C('#f3dfe4'), 5, true)
      }
      return b.build()
    },
  },
  mogra: {
    weight: 1.0, scale: [0.8, 1.15], tints: ['#ffffff', '#fffdf4'], headH: 0.58,
    build() {
      const h = 0.58, b = new Builder(h)
      const tips = stalks(b, h, 4, { thick: 0.01, lean: 0.16 })
      stemLeaves(b, h * 0.7, 4, { len: 0.12, wid: 0.035, color: LEAF_D })
      tips.forEach((t, k) => {
        for (let i = 0; i < 3; i++) {
          const q = t.clone().add(V(Math.cos(i * 2.1 + k) * 0.03, i * 0.025, Math.sin(i * 2.1 + k) * 0.03))
          if (i === 2) { b.dome(q, 0.014, 0.02, C('#f6f3e6'), 5, true); continue } // a bud
          bloom(b, q, { n: 5, len: 0.045, wid: 0.03, tilt: 0.28, curl: 0.5, color: '#fffef8', center: '#f3e2a8', centerR: 0.008, dark: 0.85, cup: 0.45, roll: i * 0.7 })
        }
      })
      return b.build()
    },
  },
  hibiscus: {
    weight: 1.1, scale: [0.9, 1.25], tints: ['#ffffff', '#ffd9d9', '#fff0e8'], headH: 0.86,
    build() {
      const h = 0.86, b = new Builder(h)
      b.tube(stemCurve(h, 0.06, 0.04), 0.013, 0.009, C('#3f7a2a'))
      stemLeaves(b, h, 5, { len: 0.15, wid: 0.05, color: LEAF_D })
      const c = top(h, 0.06, 0.04)
      // five broad petals with a dark throat
      for (let i = 0; i < 5; i++) b.petal(c, (i / 5) * Math.PI * 2 + 0.2, 0.4, 0.16, 0.135, C('#d81f26'), { cup: 0.35, curl: -0.2, dark: 0.35, segU: 5, segV: 4, shape: (u) => Math.sin(Math.PI * Math.pow(u, 0.65)) })
      b.dome(c.clone().add(V(0, 0.005, 0)), 0.035, 0.02, C('#7a0d14'), 7)
      // the long staminal column
      const col = new THREE.CatmullRomCurve3([c.clone(), c.clone().add(V(0.02, 0.05, 0.015)), c.clone().add(V(0.045, 0.1, 0.03))])
      b.tube(col, 0.006, 0.004, C('#e88a8a'), 4, 5)
      for (let i = 0; i < 7; i++) {
        const p = col.getPointAt(0.55 + (i / 7) * 0.45)
        b.dome(p.clone().add(V((i % 2 ? 1 : -1) * 0.012, 0.004, (i % 3) * 0.004)), 0.007, 0.006, C('#f2c21b'), 4, true)
      }
      b.dome(col.getPointAt(1), 0.01, 0.009, C('#c4161f'), 5, true)
      return b.build()
    },
  },
  dahlia: {
    weight: 1.05, scale: [0.85, 1.2], tints: ['#ffffff', '#ffe0ea', '#ffe8d0'], headH: 0.76,
    build() {
      const h = 0.76, b = new Builder(h)
      b.tube(stemCurve(h, 0.04, 0.03), 0.012, 0.009, C('#45812e'))
      stemLeaves(b, h * 0.7, 4, { len: 0.14, wid: 0.05, color: LEAF })
      pompom(b, top(h, 0.04, 0.03), { layers: 5, color: '#e0447c', baseN: 13, len: 0.1, wid: 0.05, rise: 0.011, dark: 0.45 })
      return b.build()
    },
  },
  lotus: {
    weight: 0.0, scale: [1, 1], tints: ['#ffffff'], headH: 0.44, water: true,
    build() {
      const h = 0.44, b = new Builder(h)
      b.tube(new THREE.CatmullRomCurve3([V(0, 0, 0), V(0.02, h * 0.5, 0.01), V(0, h, 0)]), 0.014, 0.011, C('#3f7a4a'))
      const c = V(0, h, 0)
      // outer petals open wide, inner ones stand up around the gold receptacle
      for (let i = 0; i < 8; i++) b.petal(c, (i / 8) * Math.PI * 2, 0.3, 0.16, 0.07, C('#f6a5c0'), { cup: 0.3, curl: -0.25, dark: 0.5, segU: 4, segV: 3, shape: (u) => Math.sin(Math.PI * Math.pow(u, 0.7)) })
      for (let i = 0; i < 7; i++) b.petal(c.clone().add(V(0, 0.01, 0)), (i / 7) * Math.PI * 2 + 0.4, 0.75, 0.14, 0.055, C('#f8b8cd'), { cup: 0.5, curl: -0.1, dark: 0.55, segU: 4, segV: 3 })
      for (let i = 0; i < 6; i++) b.petal(c.clone().add(V(0, 0.015, 0)), (i / 6) * Math.PI * 2 + 0.9, 1.2, 0.11, 0.04, C('#fdd7e2'), { cup: 0.7, dark: 0.6, segU: 3, segV: 3 })
      b.dome(c.clone().add(V(0, 0.012, 0)), 0.045, 0.03, C('#e8b93a'), 8, true)
      for (let i = 0; i < 14; i++) {
        const a = (i / 14) * Math.PI * 2
        b.dome(c.clone().add(V(Math.cos(a) * 0.05, 0.02, Math.sin(a) * 0.05)), 0.007, 0.008, C('#f2d024'), 4, true)
      }
      return b.build()
    },
  },
  waterlily: {
    weight: 0.0, scale: [1, 1], tints: ['#ffffff', '#e8e4ff'], headH: 0.14, water: true,
    build() {
      const h = 0.14, b = new Builder(h)
      b.tube(new THREE.CatmullRomCurve3([V(0, 0, 0), V(0.01, h * 0.6, 0), V(0, h, 0)]), 0.01, 0.008, C('#3f7a4a'))
      const c = V(0, h, 0)
      for (let i = 0; i < 7; i++) b.petal(c, (i / 7) * Math.PI * 2, 0.16, 0.13, 0.03, C('#7d6fd4'), { cup: 0.2, curl: -0.15, dark: 0.55, segU: 4, segV: 3, shape: (u) => Math.sin(Math.PI * Math.pow(u, 0.6)) })
      for (let i = 0; i < 7; i++) b.petal(c.clone().add(V(0, 0.006, 0)), (i / 7) * Math.PI * 2 + 0.45, 0.5, 0.1, 0.024, C('#9488e8'), { cup: 0.4, dark: 0.6, segU: 3, segV: 3 })
      bloom(b, c.clone().add(V(0, 0.012, 0)), { n: 9, len: 0.03, wid: 0.012, tilt: 1.1, color: '#f2d024', centerR: 0.016, dark: 0.7 })
      return b.build()
    },
  },

  /* ------------------------------------------------------------- fragrant favourites */
  tuberose: {
    weight: 0.85, scale: [0.9, 1.2], tints: ['#ffffff', '#fff8e8'], headH: 0.88,
    build() {
      const h = 0.88, b = new Builder(h)
      const curve = new THREE.CatmullRomCurve3([V(0, 0, 0), V(0.02, h * 0.4, 0.01), V(0.01, h, 0.02)])
      b.tube(curve, 0.011, 0.007, C('#5a9a44'))
      blades(b, 3, { len: 0.34, wid: 0.028, color: LEAF2, tilt: 0.9 })
      spike(b, curve, { n: 11, color: '#fdf9ee', size: 0.045, from: 0.5, to: 0.99, side: 0.02, petals: 6, tilt: 0.55, center: '#f2d878' })
      return b.build()
    },
  },
  frangipani: {
    weight: 0.85, scale: [0.9, 1.2], tints: ['#ffffff', '#fff4e0'], headH: 1.0,
    build() {
      const h = 1.0, b = new Builder(h)
      const trunk = new THREE.CatmullRomCurve3([V(0, 0, 0), V(0.03, h * 0.45, 0.02), V(0.02, h * 0.8, 0.04), V(0.04, h, 0.02)])
      b.tube(trunk, 0.02, 0.012, C('#7a8a6a'), 5, 6)
      // leaf whorl at the crown
      for (let i = 0; i < 7; i++) {
        const a = (i / 7) * Math.PI * 2
        b.leaf(V(0.03, h * 0.92, 0.03), V(Math.cos(a) * 0.9, 0.75, Math.sin(a) * 0.9), 0.24, 0.06, LEAF_D, 0.4, 0.45)
      }
      for (let s = 0; s < 3; s++) {
        const a = s * 2.1 + 0.4
        const c = V(0.04 + Math.cos(a) * 0.07, h + 0.02 + (s % 2) * 0.04, 0.02 + Math.sin(a) * 0.07)
        for (let i = 0; i < 5; i++) b.petal(c, (i / 5) * Math.PI * 2 + s, 0.35, 0.1, 0.05, C('#fffdf2'), { cup: 0.4, curl: 0.5, dark: 0.85, segU: 4, segV: 3, shape: (u) => Math.sin(Math.PI * Math.pow(u, 0.8)) })
        b.dome(c.clone().add(V(0, 0.004, 0)), 0.022, 0.016, C('#f5d34e'), 6, true)
      }
      return b.build()
    },
  },
  crapeJasmine: {
    weight: 0.8, scale: [0.85, 1.15], tints: ['#ffffff', '#fffdf8'], headH: 0.8,
    build() {
      const h = 0.8, b = new Builder(h)
      const tips = stalks(b, h, 4, { thick: 0.011, lean: 0.14 })
      stemLeaves(b, h * 0.65, 4, { len: 0.15, wid: 0.045, color: LEAF_D })
      tips.forEach((t, k) => {
        for (let i = 0; i < 2; i++) {
          const c = t.clone().add(V(Math.cos(k + i * 2.6) * 0.03, i * 0.03, Math.sin(k + i * 2.6) * 0.03))
          // pinwheel of five white petals with a green throat
          for (let j = 0; j < 5; j++) b.petal(c, (j / 5) * Math.PI * 2 + i, 0.3, 0.075, 0.04, C('#fdfdfa'), { cup: 0.5, curl: 0.6, dark: 0.8, segU: 4, segV: 3, notch: 0.15 })
          b.dome(c.clone().add(V(0, 0.003, 0)), 0.014, 0.01, C('#dfe8b0'), 5, true)
        }
      })
      return b.build()
    },
  },
  parijat: {
    weight: 0.8, scale: [0.9, 1.2], tints: ['#ffffff', '#fff6e8'], headH: 0.95,
    build() {
      const h = 0.95, b = new Builder(h)
      const trunk = new THREE.CatmullRomCurve3([V(0, 0, 0), V(0.02, h * 0.5, 0.01), V(0.03, h, 0.03)])
      b.tube(trunk, 0.016, 0.01, C('#6a5a44'), 5, 5)
      for (let i = 0; i < 6; i++) {
        const a = i * 1.1
        b.leaf(V(0.02, h * (0.55 + (i % 3) * 0.14), 0.02), V(Math.cos(a), 0.6, Math.sin(a)), 0.17, 0.05, LEAF, 0.35, 0.4)
      }
      // clusters of four-petalled white flowers with orange tubes
      for (let s = 0; s < 4; s++) {
        const a = s * 1.7
        const c = V(0.03 + Math.cos(a) * 0.06, h - 0.02 + (s % 2) * 0.03, 0.03 + Math.sin(a) * 0.06)
        for (let i = 0; i < 3; i++) {
          const q = c.clone().add(V(Math.cos(a + i * 2) * 0.028, -i * 0.012, Math.sin(a + i * 2) * 0.028))
          b.tube(new THREE.CatmullRomCurve3([q.clone().add(V(0, -0.03, 0)), q]), 0.005, 0.004, C('#e8842a'), 4, 3)
          bloom(b, q, { n: 4, len: 0.05, wid: 0.035, tilt: 0.2, color: '#fffdf6', center: '#e8842a', centerR: 0.008, dark: 0.9, cup: 0.3, roll: i })
        }
      }
      return b.build()
    },
  },
  starJasmine: {
    weight: 0.75, scale: [0.8, 1.1], tints: ['#ffffff', '#fff8f0'], headH: 0.7,
    build() {
      const h = 0.7, b = new Builder(h)
      // a twining stem with paired leaves and pinwheel stars
      const curve = new THREE.CatmullRomCurve3([V(0, 0, 0), V(0.07, h * 0.3, 0.05), V(-0.05, h * 0.6, -0.04), V(0.04, h, 0.03)])
      b.tube(curve, 0.008, 0.005, C('#5a8a3a'), 4, 8)
      for (let i = 0; i < 6; i++) {
        const p = curve.getPointAt(0.15 + i * 0.14)
        const a = i * 2.2
        b.leaf(p, V(Math.cos(a), 0.5, Math.sin(a)), 0.1, 0.03, LEAF, 0.3, 0.3)
        b.leaf(p, V(Math.cos(a + Math.PI), 0.5, Math.sin(a + Math.PI)), 0.1, 0.03, LEAF, 0.3, 0.3)
      }
      for (let s = 0; s < 4; s++) {
        const c = curve.getPointAt(0.5 + s * 0.16).add(V(0, 0.03, 0))
        for (let j = 0; j < 5; j++) b.petal(c, (j / 5) * Math.PI * 2 + s, 0.25, 0.05, 0.022, C('#fffdf8'), { cup: 0.5, curl: 0.7, dark: 0.85, segU: 3, segV: 3 })
        b.dome(c.clone().add(V(0, 0.003, 0)), 0.009, 0.008, C('#f2d878'), 4, true)
      }
      return b.build()
    },
  },
  gingerLily: {
    weight: 0.8, scale: [0.9, 1.2], tints: ['#ffffff', '#fffdf6'], headH: 0.95,
    build() {
      const h = 0.95, b = new Builder(h)
      const curve = new THREE.CatmullRomCurve3([V(0, 0, 0), V(0.03, h * 0.5, 0.02), V(0.02, h, 0.03)])
      b.tube(curve, 0.014, 0.009, C('#4f9a3c'))
      blades(b, 4, { len: 0.4, wid: 0.05, color: LEAF2, tilt: 0.85, fold: 0.6 })
      // snowy white florets with a green lip, packed into a head
      spike(b, curve, { n: 9, color: '#fdfdf8', size: 0.055, from: 0.72, to: 0.99, side: 0.024, petals: 3, tilt: 0.7, center: '#cfe8a0' })
      return b.build()
    },
  },
  ketaki: {
    weight: 0.7, scale: [0.9, 1.2], tints: ['#ffffff', '#fff6d8'], headH: 0.9,
    build() {
      const h = 0.9, b = new Builder(h)
      const curve = new THREE.CatmullRomCurve3([V(0, 0, 0), V(0.04, h * 0.5, 0.02), V(0.03, h, 0.04)])
      b.tube(curve, 0.018, 0.012, C('#6a8a4a'), 5, 5)
      blades(b, 5, { len: 0.42, wid: 0.035, color: LEAF_D, tilt: 0.75, fold: 0.7, spread: 0.65 })
      // the fragrant cream spadix
      const head = curve.getPointAt(0.98)
      b.tube(new THREE.CatmullRomCurve3([head.clone().add(V(0, -0.1, 0)), head.clone().add(V(0.01, 0.02, 0))]), 0.02, 0.016, C('#f2e8c0'), 5, 4)
      spike(b, new THREE.CatmullRomCurve3([head.clone().add(V(0, -0.08, 0)), head.clone().add(V(0.01, 0.05, 0))]),
        { n: 10, color: '#f7efd0', size: 0.028, from: 0, to: 1, side: 0.02, petals: 3, tilt: 1.0, center: '#e8d890' })
      return b.build()
    },
  },
  bakul: {
    weight: 0.7, scale: [0.9, 1.15], tints: ['#ffffff', '#fdf6e0'], headH: 0.85,
    build() {
      const h = 0.85, b = new Builder(h)
      const tips = stalks(b, h, 4, { thick: 0.012, lean: 0.13, color: C('#6a5a44') })
      stemLeaves(b, h * 0.7, 5, { len: 0.13, wid: 0.04, color: LEAF_D })
      tips.forEach((t, k) => {
        for (let i = 0; i < 3; i++) {
          const c = t.clone().add(V(Math.cos(i * 2 + k) * 0.03, i * 0.02, Math.sin(i * 2 + k) * 0.03))
          bloom(b, c, { n: 8, len: 0.03, wid: 0.014, tilt: 0.9, curl: -0.4, color: '#f7ecd0', center: '#e8c860', centerR: 0.008, dark: 0.75, cup: 0.2 })
        }
      })
      return b.build()
    },
  },
  sweetViolet: {
    weight: 0.7, scale: [0.8, 1.05], tints: ['#ffffff', '#e8dcff'], headH: 0.26,
    build() {
      const h = 0.26, b = new Builder(h)
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2
        b.leaf(V(Math.cos(a) * 0.02, 0.01, Math.sin(a) * 0.02), V(Math.cos(a), 0.35, Math.sin(a)), 0.1, 0.05, LEAF, 0.5, 0.5)
      }
      const c = top(h, 0.02, 0.02)
      b.tube(new THREE.CatmullRomCurve3([V(0, 0, 0), V(0.01, h * 0.6, 0.01), c]), 0.005, 0.004, C('#5a9a44'), 4, 4)
      for (let i = 0; i < 5; i++) b.petal(c, (i / 5) * Math.PI * 2 + 0.3, 0.35, 0.045, 0.03, C('#7a4fd8'), { cup: 0.5, curl: -0.1, dark: 0.55, segU: 3, segV: 3 })
      bloom(b, c.clone().add(V(0, 0.006, 0)), { n: 5, len: 0.018, wid: 0.01, tilt: 1.2, color: '#f2e27a', centerR: 0.006, dark: 0.8 })
      return b.build()
    },
  },

  /* --------------------------------------------------------------- colour in the hedge */
  oleander: {
    weight: 0.75, scale: [0.9, 1.2], tints: ['#ffffff', '#ffe4ee', '#fff0f4'], headH: 1.15,
    build() {
      const h = 1.15, b = new Builder(h)
      const tips = stalks(b, h, 5, { thick: 0.014, lean: 0.16, color: C('#5a7a4a') })
      for (let i = 0; i < 8; i++) {
        const y = 0.15 + (i / 8) * 0.8, a = i * 1.9
        b.leaf(V(Math.cos(a) * 0.03, y, Math.sin(a) * 0.03), V(Math.cos(a), 0.75, Math.sin(a)), 0.2, 0.028, LEAF_D, 0.25, 0.3)
      }
      tips.forEach((t, k) => {
        for (let i = 0; i < 3; i++) {
          const c = t.clone().add(V(Math.cos(k + i * 2.2) * 0.035, i * 0.025, Math.sin(k + i * 2.2) * 0.035))
          for (let j = 0; j < 5; j++) b.petal(c, (j / 5) * Math.PI * 2 + i * 0.5, 0.45, 0.07, 0.045, C('#f2789f'), { cup: 0.55, curl: 0.35, dark: 0.5, segU: 4, segV: 3, shape: (u) => Math.sin(Math.PI * Math.pow(u, 0.7)) })
          b.dome(c.clone().add(V(0, 0.004, 0)), 0.016, 0.012, C('#f7c8d8'), 5, true)
        }
      })
      return b.build()
    },
  },
  ixora: {
    weight: 0.9, scale: [0.85, 1.15], tints: ['#ffffff', '#ffd9cc'], headH: 0.8,
    build() {
      const h = 0.8, b = new Builder(h)
      b.tube(stemCurve(h, 0.05, 0.03), 0.013, 0.01, C('#4a7a34'))
      stemLeaves(b, h * 0.75, 6, { len: 0.14, wid: 0.05, color: LEAF_D })
      headCluster(b, top(h, 0.05, 0.03), { r: 0.055, n: 13, color: '#e8451f', tiny: 0.03 })
      return b.build()
    },
  },
  crossandra: {
    weight: 0.85, scale: [0.85, 1.1], tints: ['#ffffff', '#ffe0c0'], headH: 0.52,
    build() {
      const h = 0.52, b = new Builder(h)
      b.tube(stemCurve(h, 0.04, 0.02), 0.011, 0.008, C('#4f8a35'))
      stemLeaves(b, h * 0.7, 4, { len: 0.13, wid: 0.045, color: LEAF })
      const c = top(h, 0.04, 0.02)
      // two fans of apricot petals stacked like a shuttlecock
      for (let L = 0; L < 2; L++) {
        const cc = c.clone().add(V(0, L * 0.035, 0))
        for (let i = 0; i < 5; i++) b.petal(cc, (i / 5) * Math.PI * 2 + L * 0.6, 0.35 + L * 0.3, 0.065 - L * 0.01, 0.045, C('#f49b3f'), { cup: 0.3, curl: -0.15, dark: 0.6, notch: 0.2, segU: 3, segV: 3 })
      }
      b.dome(c.clone().add(V(0, 0.005, 0)), 0.014, 0.01, C('#e07a10'), 5, true)
      return b.build()
    },
  },
  periwinkle: {
    weight: 0.85, scale: [0.8, 1.05], tints: ['#ffffff', '#ffe9f0', '#f0e8ff'], headH: 0.36,
    build() {
      const h = 0.36, b = new Builder(h)
      b.tube(stemCurve(h, 0.03, 0.02), 0.01, 0.008, C('#4f8a35'))
      for (let i = 0; i < 4; i++) {
        const a = i * 1.7
        b.leaf(V(0.01, 0.06 + i * 0.05, 0), V(Math.cos(a), 0.5, Math.sin(a)), 0.11, 0.05, LEAF_D, 0.4, 0.35)
      }
      const c = top(h, 0.03, 0.02)
      for (let i = 0; i < 5; i++) b.petal(c, (i / 5) * Math.PI * 2 + 0.3, 0.18, 0.06, 0.045, C('#fbfbff'), { cup: 0.3, curl: -0.2, dark: 0.75, segU: 4, segV: 3, notch: 0.1 })
      b.dome(c.clone().add(V(0, 0.005, 0)), 0.016, 0.012, C('#d8334a'), 5, true)
      return b.build()
    },
  },
  chrysanthemum: {
    weight: 0.9, scale: [0.85, 1.15], tints: ['#ffffff', '#ffe0b0', '#ffd0d0'], headH: 0.64,
    build() {
      const h = 0.64, b = new Builder(h)
      b.tube(stemCurve(h, 0.04, 0.03), 0.012, 0.009, C('#45812e'))
      stemLeaves(b, h * 0.7, 4, { len: 0.13, wid: 0.06, color: LEAF })
      pompom(b, top(h, 0.04, 0.03), { layers: 5, color: '#f2a93b', baseN: 14, len: 0.085, wid: 0.04, rise: 0.01, dark: 0.5, tiltIn: 1.35 })
      return b.build()
    },
  },
  globeAmaranth: {
    weight: 0.8, scale: [0.8, 1.1], tints: ['#ffffff', '#ffe4f0'], headH: 0.44,
    build() {
      const h = 0.44, b = new Builder(h)
      for (let i = 0; i < 4; i++) {
        const a = i * 1.6
        const curve = new THREE.CatmullRomCurve3([V(0, 0, 0), V(Math.cos(a) * 0.03, h * 0.5, Math.sin(a) * 0.03), V(Math.cos(a) * 0.06, h * (0.85 + (i % 2) * 0.15), Math.sin(a) * 0.06)])
        b.tube(curve, 0.007, 0.005, C('#5a9a44'), 4, 4)
        for (let j = 0; j < 3; j++) {
          const p = curve.getPointAt(0.3 + j * 0.2)
          b.leaf(p, V(Math.cos(a + j), 0.6, Math.sin(a + j)), 0.07, 0.03, LEAF, 0.35, 0.3)
        }
        const head = curve.getPointAt(0.98)
        b.blob(head, 0.03, 0.034, 0.03, C('#c94f8f'), true, 5)
        for (let t = 0; t < 7; t++) {
          const aa = t * 0.9
          b.dome(head.clone().add(V(Math.cos(aa) * 0.026, (t % 3) * 0.014 - 0.01, Math.sin(aa) * 0.026)), 0.006, 0.005, C('#e87ab0'), 3, true)
        }
      }
      return b.build()
    },
  },
  balsam: {
    weight: 0.8, scale: [0.8, 1.1], tints: ['#ffffff', '#ffd9e8'], headH: 0.48,
    build() {
      const h = 0.48, b = new Builder(h)
      b.tube(stemCurve(h, 0.03, 0.02), 0.012, 0.009, C('#4f8a35'))
      for (let i = 0; i < 6; i++) {
        const y = 0.08 + i * 0.06, a = i * 2.3
        b.leaf(V(0.008, y, 0), V(Math.cos(a), 0.55, Math.sin(a)), 0.11, 0.035, LEAF, 0.3, 0.4)
      }
      // flowers tucked into the leaf axils up the stem
      for (let i = 0; i < 5; i++) {
        const y = 0.16 + i * 0.065, a = i * 2.3 + 1.2
        const c = V(Math.cos(a) * 0.03, y, Math.sin(a) * 0.03)
        bloom(b, c, { n: 5, len: 0.05, wid: 0.04, tilt: 0.7, curl: 0.3, color: '#ef6f9a', center: '#f7c8d8', centerR: 0.01, dark: 0.5, cup: 0.6, roll: a })
        b.dome(c.clone().add(V(-Math.cos(a) * 0.02, -0.01, -Math.sin(a) * 0.02)), 0.01, 0.014, C('#e85a8a'), 4, true) // the spur
      }
      return b.build()
    },
  },
  hollyhock: {
    weight: 0.7, scale: [0.9, 1.2], tints: ['#ffffff', '#ffd0dc', '#ffe8d0'], headH: 1.25,
    build() {
      const h = 1.25, b = new Builder(h)
      const curve = new THREE.CatmullRomCurve3([V(0, 0, 0), V(0.02, h * 0.5, 0.01), V(0.01, h, 0.02)])
      b.tube(curve, 0.016, 0.01, C('#4a7a34'), 5, 6)
      for (let i = 0; i < 5; i++) {
        const a = i * 1.4
        b.leaf(V(0.01, 0.1 + i * 0.12, 0), V(Math.cos(a), 0.4, Math.sin(a)), 0.18, 0.1, LEAF, 0.6, 0.5)
      }
      // saucer flowers opening up the stalk
      for (let i = 0; i < 5; i++) {
        const p = curve.getPointAt(0.35 + i * 0.14)
        const a = i * 2.4
        const c = p.add(V(Math.cos(a) * 0.03, 0, Math.sin(a) * 0.03))
        for (let j = 0; j < 5; j++) b.petal(c, (j / 5) * Math.PI * 2 + a, 0.5, 0.08, 0.07, C('#e8557f'), { cup: 0.55, curl: -0.3, dark: 0.5, notch: 0.12, segU: 4, segV: 3 })
        b.tube(new THREE.CatmullRomCurve3([c.clone(), c.clone().add(V(Math.cos(a) * 0.03, 0.04, Math.sin(a) * 0.03))]), 0.006, 0.005, C('#f2d0d8'), 4, 3)
        b.dome(c.clone().add(V(Math.cos(a) * 0.032, 0.042, Math.sin(a) * 0.032)), 0.01, 0.008, C('#f7e07a'), 5, true)
      }
      return b.build()
    },
  },
  poinsettia: {
    weight: 0.7, scale: [0.85, 1.15], tints: ['#ffffff', '#ffd0c8'], headH: 0.72,
    build() {
      const h = 0.72, b = new Builder(h)
      b.tube(stemCurve(h, 0.04, 0.03), 0.014, 0.01, C('#4a7a34'))
      for (let i = 0; i < 5; i++) {
        const a = i * 1.3, y = 0.15 + i * 0.09
        b.leaf(V(0.01, y, 0), V(Math.cos(a), 0.45, Math.sin(a)), 0.17, 0.07, LEAF_D, 0.4, 0.45)
      }
      const c = top(h, 0.04, 0.03)
      // the scarlet "petals" are pointed bracts around tiny yellow cyathia
      for (let i = 0; i < 7; i++) b.petal(c, (i / 7) * Math.PI * 2, 0.3, 0.13, 0.05, C('#d5232e'), { cup: 0.3, curl: -0.15, dark: 0.5, notch: 0.25, segU: 4, segV: 3, shape: (u) => Math.sin(Math.PI * Math.pow(u, 0.8)) })
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2
        b.dome(c.clone().add(V(Math.cos(a) * 0.018, 0.012, Math.sin(a) * 0.018)), 0.009, 0.008, C('#f2d024'), 4, true)
      }
      return b.build()
    },
  },
  crownFlower: {
    weight: 0.7, scale: [0.9, 1.2], tints: ['#ffffff', '#f0e4f8'], headH: 0.92,
    build() {
      const h = 0.92, b = new Builder(h)
      b.tube(stemCurve(h, 0.05, 0.03), 0.016, 0.011, C('#5a8a4a'))
      for (let i = 0; i < 5; i++) {
        const a = i * 1.4, y = 0.15 + i * 0.13
        b.leaf(V(0.015, y, 0), V(Math.cos(a), 0.6, Math.sin(a)), 0.2, 0.09, LEAF2, 0.55, 0.4)
      }
      const c = top(h, 0.05, 0.03)
      for (let s = 0; s < 2; s++) {
        const cc = c.clone().add(V(s ? 0.05 : -0.03, -s * 0.05, s ? -0.03 : 0.02))
        for (let i = 0; i < 5; i++) b.petal(cc, (i / 5) * Math.PI * 2 + s, 0.55, 0.08, 0.05, C('#efe6f5'), { cup: 0.7, curl: 0.4, dark: 0.6, segU: 4, segV: 3, shape: (u) => Math.sin(Math.PI * Math.pow(u, 0.7)) })
        for (let i = 0; i < 5; i++) {
          const a = (i / 5) * Math.PI * 2 + 0.3
          b.dome(cc.clone().add(V(Math.cos(a) * 0.02, 0.03, Math.sin(a) * 0.02)), 0.011, 0.014, C('#c9b8e0'), 4, true)
        }
      }
      return b.build()
    },
  },

  /* ------------------------------------------------------------------- shrubs & trees */
  gulmohar: {
    weight: 0.6, scale: [0.9, 1.15], tints: ['#ffffff', '#ffd9d0'], headH: 1.4,
    build() {
      const h = 1.4, b = new Builder(h)
      const tips = stalks(b, h, 5, { thick: 0.018, lean: 0.2, color: C('#6a5a44') })
      // ferny foliage: paired leaflets along short rachises
      for (let i = 0; i < 10; i++) {
        const a = i * 1.1, y = h * (0.45 + (i % 4) * 0.14)
        const base = V(Math.cos(a) * 0.1, y, Math.sin(a) * 0.1)
        b.leaf(base, V(Math.cos(a), 0.7, Math.sin(a)), 0.2, 0.07, LEAF, 0.2, 0.5)
      }
      // flame-red blooms: one large standard petal among smaller ones
      tips.forEach((t, k) => {
        const c = t.clone().add(V(0, 0.03, 0))
        for (let i = 0; i < 4; i++) b.petal(c, (i / 4) * Math.PI * 2 + k, 0.5, 0.07, 0.05, C('#e63b2e'), { cup: 0.5, curl: 0.4, dark: 0.5, segU: 3, segV: 3 })
        b.petal(c, k * 1.3 + 0.8, 0.75, 0.1, 0.075, C('#f2543a'), { cup: 0.6, curl: -0.2, dark: 0.6, notch: 0.2, segU: 4, segV: 3 })
        for (let i = 0; i < 5; i++) {
          const a = (i / 5) * Math.PI * 2
          b.tube(new THREE.CatmullRomCurve3([c.clone(), c.clone().add(V(Math.cos(a) * 0.04, 0.045, Math.sin(a) * 0.04))]), 0.004, 0.003, C('#f2c21b'), 3, 3)
        }
      })
      return b.build()
    },
  },
  canna: {
    weight: 0.8, scale: [0.9, 1.2], tints: ['#ffffff', '#ffe0c0'], headH: 1.0,
    build() {
      const h = 1.0, b = new Builder(h)
      const curve = new THREE.CatmullRomCurve3([V(0, 0, 0), V(0.02, h * 0.5, 0.01), V(0.01, h, 0.02)])
      b.tube(curve, 0.016, 0.01, C('#4a8a3a'), 5, 5)
      paddles(b, 4, { len: 0.3, wid: 0.1, color: LEAF2, y0: 0.08, up: 0.9 })
      for (let i = 0; i < 5; i++) {
        const p = curve.getPointAt(0.62 + i * 0.09)
        const a = i * 2.2
        const c = p.add(V(Math.cos(a) * 0.03, 0, Math.sin(a) * 0.03))
        // ruffled, asymmetrical staminodes
        for (let j = 0; j < 4; j++) b.petal(c, (j / 4) * Math.PI * 2 + a, 0.7, 0.08, 0.035, C('#e0242e'), { cup: 0.7, curl: 0.5 - j * 0.2, dark: 0.45, notch: 0.2, segU: 3, segV: 3 })
        b.dome(c.clone().add(V(0, 0.01, 0)), 0.01, 0.008, C('#f2d024'), 4, true)
      }
      return b.build()
    },
  },
  coralTree: {
    weight: 0.6, scale: [0.9, 1.15], tints: ['#ffffff', '#ffd0c0'], headH: 1.3,
    build() {
      const h = 1.3, b = new Builder(h)
      const tips = stalks(b, h, 4, { thick: 0.02, lean: 0.22, color: C('#6a5a44') })
      for (let i = 0; i < 7; i++) {
        const a = i * 1.3, y = h * (0.4 + (i % 3) * 0.18)
        // trifoliate leaves
        for (let t = 0; t < 3; t++) {
          const aa = a + (t - 1) * 0.7
          b.leaf(V(Math.cos(a) * 0.05, y, Math.sin(a) * 0.05), V(Math.cos(aa), 0.55, Math.sin(aa)), 0.14, 0.07, LEAF_D, 0.45, 0.4)
        }
      }
      // drooping spikes of coral pea-flowers
      tips.forEach((t, k) => {
        for (let i = 0; i < 6; i++) {
          const c = t.clone().add(V(Math.cos(k * 2 + i) * 0.02, 0.06 - i * 0.028, Math.sin(k * 2 + i) * 0.02))
          for (let j = 0; j < 3; j++) b.petal(c, (j / 3) * Math.PI * 2 + i, 0.8, 0.05, 0.028, C('#f2542d'), { cup: 0.8, curl: 0.6, dark: 0.5, segU: 3, segV: 3 })
        }
      })
      return b.build()
    },
  },
  pangara: {
    weight: 0.6, scale: [0.9, 1.15], tints: ['#ffffff', '#ffe0c0'], headH: 1.2,
    build() {
      const h = 1.2, b = new Builder(h)
      const tips = stalks(b, h, 4, { thick: 0.018, lean: 0.18, color: C('#6a5a44') })
      for (let i = 0; i < 6; i++) {
        const a = i * 1.4, y = h * (0.45 + (i % 3) * 0.16)
        for (let t = 0; t < 3; t++) b.leaf(V(Math.cos(a) * 0.05, y, Math.sin(a) * 0.05), V(Math.cos(a + (t - 1) * 0.7), 0.6, Math.sin(a + (t - 1) * 0.7)), 0.15, 0.08, LEAF, 0.5, 0.35)
      }
      // upright fire-red spikes
      tips.forEach((t, k) => {
        const curve = new THREE.CatmullRomCurve3([t.clone().add(V(0, -0.05, 0)), t.clone().add(V(0.01, 0.06, 0.01)), t.clone().add(V(0, 0.14, 0))])
        spike(b, curve, { n: 7, color: '#ff5a36', size: 0.05, from: 0, to: 1, side: 0.012, petals: 3, tilt: 1.1 })
      })
      return b.build()
    },
  },
  kadamba: {
    weight: 0.6, scale: [0.9, 1.15], tints: ['#ffffff', '#fff0c0'], headH: 1.3,
    build() {
      const h = 1.3, b = new Builder(h)
      const tips = stalks(b, h, 4, { thick: 0.018, lean: 0.16, color: C('#5a6a44') })
      for (let i = 0; i < 8; i++) {
        const a = i * 1.2, y = h * (0.5 + (i % 4) * 0.12)
        b.leaf(V(Math.cos(a) * 0.06, y, Math.sin(a) * 0.06), V(Math.cos(a), 0.6, Math.sin(a)), 0.18, 0.08, LEAF_D, 0.5, 0.35)
      }
      tips.forEach((t, k) => {
        const c = t.clone().add(V(0, 0.04, 0))
        // the round kadamba ball: a sphere of tiny golden florets with soft spikes
        b.blob(c, 0.05, 0.05, 0.05, C('#f0d060'), true, 6)
        for (let i = 0; i < 16; i++) {
          const a = i * 2.4, e = (i % 5) / 5 - 0.4
          const dir = V(Math.cos(a) * Math.cos(e), Math.sin(e) + 0.35, Math.sin(a) * Math.cos(e)).normalize()
          const p = c.clone().addScaledVector(dir, 0.05)
          b.tube(new THREE.CatmullRomCurve3([c.clone().addScaledVector(dir, 0.03), p]), 0.004, 0.003, C('#e8c860'), 3, 2)
          b.dome(p, 0.006, 0.006, C('#f7e07a'), 3, true)
        }
      })
      return b.build()
    },
  },
  ashoka: {
    weight: 0.6, scale: [0.9, 1.15], tints: ['#ffffff', '#ffe0b0'], headH: 1.35,
    build() {
      const h = 1.35, b = new Builder(h)
      const tips = stalks(b, h, 4, { thick: 0.018, lean: 0.18, color: C('#5a5a44') })
      for (let i = 0; i < 8; i++) {
        const a = i * 1.25, y = h * (0.45 + (i % 4) * 0.14)
        b.leaf(V(Math.cos(a) * 0.05, y, Math.sin(a) * 0.05), V(Math.cos(a), 0.65, Math.sin(a)), 0.2, 0.06, LEAF_D, 0.3, 0.45)
      }
      // drooping bunches that age from tangerine to red
      tips.forEach((t, k) => {
        for (let i = 0; i < 7; i++) {
          const c = t.clone().add(V(Math.cos(k + i * 0.9) * 0.025, 0.05 - i * 0.026, Math.sin(k + i * 0.9) * 0.025))
          const col = i < 4 ? '#f5a623' : '#e05a2b'
          for (let j = 0; j < 4; j++) b.petal(c, (j / 4) * Math.PI * 2 + i, 0.75, 0.04, 0.026, C(col), { cup: 0.7, curl: 0.4, dark: 0.5, segU: 3, segV: 3 })
        }
      })
      return b.build()
    },
  },
  bauhinia: {
    weight: 0.6, scale: [0.9, 1.15], tints: ['#ffffff', '#fff8e0'], headH: 1.3,
    build() {
      const h = 1.3, b = new Builder(h)
      const tips = stalks(b, h, 4, { thick: 0.016, lean: 0.2, color: C('#6a5a44') })
      // the twin-lobe "butterfly" leaf
      for (let i = 0; i < 7; i++) {
        const a = i * 1.3, y = h * (0.4 + (i % 4) * 0.15)
        const base = V(Math.cos(a) * 0.06, y, Math.sin(a) * 0.06)
        b.leaf(base, V(Math.cos(a + 0.4), 0.6, Math.sin(a + 0.4)), 0.12, 0.055, LEAF, 0.5, 0.3)
        b.leaf(base, V(Math.cos(a - 0.4), 0.6, Math.sin(a - 0.4)), 0.12, 0.055, LEAF, 0.5, 0.3)
      }
      tips.forEach((t, k) => {
        const c = t.clone().add(V(0, 0.04, 0))
        for (let i = 0; i < 5; i++) b.petal(c, (i / 5) * Math.PI * 2 + k, 0.5, 0.08, 0.055, C('#f7f3e0'), { cup: 0.6, curl: 0.35, dark: 0.75, notch: 0.3, segU: 4, segV: 3 })
        for (let i = 0; i < 3; i++) {
          const a = (i / 3) * Math.PI * 2 + 0.5
          b.tube(new THREE.CatmullRomCurve3([c.clone(), c.clone().add(V(Math.cos(a) * 0.05, 0.06, Math.sin(a) * 0.05))]), 0.004, 0.003, C('#e8d878'), 3, 3)
        }
      })
      return b.build()
    },
  },
  nirgundi: {
    weight: 0.7, scale: [0.85, 1.15], tints: ['#ffffff', '#e8dcff'], headH: 0.85,
    build() {
      const h = 0.85, b = new Builder(h)
      b.tube(stemCurve(h, 0.04, 0.03), 0.012, 0.009, C('#4a7a4a'))
      // palmate leaflets at each node
      for (let n = 0; n < 3; n++) {
        const y = 0.18 + n * 0.22
        for (let i = 0; i < 5; i++) {
          const a = (i / 5) * Math.PI * 2 + n
          b.leaf(V(0.01, y, 0), V(Math.cos(a), 0.5, Math.sin(a)), 0.13, 0.03, LEAF, 0.3, 0.45)
        }
      }
      // whorls of small violet flowers near the top
      for (let n = 0; n < 3; n++) {
        const y = h * (0.62 + n * 0.16)
        for (let i = 0; i < 5; i++) {
          const a = (i / 5) * Math.PI * 2 + n * 0.7
          const c = V(Math.cos(a) * 0.035 + 0.02, y, Math.sin(a) * 0.035 + 0.02)
          bloom(b, c, { n: 5, len: 0.03, wid: 0.02, tilt: 0.7, color: '#7a5fd0', center: '#f2e27a', centerR: 0.006, dark: 0.55, cup: 0.5, roll: a })
        }
      }
      return b.build()
    },
  },
  redHotCatTail: {
    weight: 0.65, scale: [0.9, 1.2], tints: ['#ffffff', '#ffd0c8'], headH: 0.9,
    build() {
      const h = 0.9, b = new Builder(h)
      b.tube(stemCurve(h, 0.05, 0.03), 0.014, 0.01, C('#4a7a34'))
      for (let i = 0; i < 5; i++) {
        const a = i * 1.4, y = 0.12 + i * 0.12
        b.leaf(V(0.01, y, 0), V(Math.cos(a), 0.5, Math.sin(a)), 0.16, 0.09, LEAF_D, 0.55, 0.45)
      }
      // two drooping crimson tassels
      for (let s = 0; s < 2; s++) {
        const x = 0.04 + s * 0.06, z = s ? -0.04 : 0.05
        const curve = new THREE.CatmullRomCurve3([V(x * 0.5, h - 0.05, z * 0.5), V(x, h + 0.03, z), V(x * 1.3, h - 0.1, z * 1.2), V(x * 1.4, h - 0.3, z * 1.3)])
        spike(b, curve, { n: 14, color: '#d62828', size: 0.02, from: 0.15, to: 1, side: 0.014, petals: 4, tilt: 1.0, droop: 0 })
      }
      return b.build()
    },
  },
  barleria: {
    weight: 0.7, scale: [0.85, 1.1], tints: ['#ffffff', '#e0d4ff'], headH: 0.55,
    build() {
      const h = 0.55, b = new Builder(h)
      b.tube(stemCurve(h, 0.04, 0.02), 0.011, 0.008, C('#4f8a35'))
      for (let i = 0; i < 4; i++) {
        const a = i * 1.7
        b.leaf(V(0.008, 0.1 + i * 0.08, 0), V(Math.cos(a), 0.5, Math.sin(a)), 0.13, 0.05, LEAF, 0.35, 0.35)
      }
      const c = top(h, 0.04, 0.02)
      for (let s = 0; s < 2; s++) {
        const cc = c.clone().add(V(s ? 0.05 : -0.03, -s * 0.07, s ? -0.03 : 0.02))
        // a five-lobed violet trumpet with a pale throat
        for (let i = 0; i < 5; i++) b.petal(cc, (i / 5) * Math.PI * 2 + s, 0.45, 0.06, 0.045, C('#6a4fd0'), { cup: 0.65, curl: 0.2, dark: 0.5, notch: 0.15, segU: 3, segV: 3 })
        b.tube(new THREE.CatmullRomCurve3([cc.clone().add(V(0, -0.03, 0)), cc]), 0.012, 0.02, C('#8a72e0'), 5, 3)
        b.dome(cc.clone().add(V(0, 0.004, 0)), 0.014, 0.01, C('#f2ecff'), 5, true)
      }
      return b.build()
    },
  },

  /* ------------------------------------------------------- creepers, vines and ground */
  bougainvillea: {
    weight: 0.75, scale: [0.8, 1.1], tints: ['#ffffff', '#ffd9f0', '#ffe8d0'], headH: 0.62,
    build() {
      const h = 0.62, b = new Builder(h)
      // arching thorny stems
      for (let s = 0; s < 3; s++) {
        const a = s * 2.1
        const curve = new THREE.CatmullRomCurve3([V(0, 0, 0), V(Math.cos(a) * 0.08, h * 0.5, Math.sin(a) * 0.08), V(Math.cos(a) * 0.16, h * 0.9, Math.sin(a) * 0.16)])
        b.tube(curve, 0.009, 0.005, C('#6a7a4a'), 4, 5)
        for (let i = 0; i < 3; i++) {
          const p = curve.getPointAt(0.3 + i * 0.25)
          b.leaf(p, V(Math.cos(a + 1), 0.5, Math.sin(a + 1)), 0.1, 0.06, LEAF, 0.4, 0.4)
          // a cluster of three paper bracts around the tiny white flower
          const c = p.clone().add(V(0, 0.05, 0))
          for (let j = 0; j < 3; j++) b.petal(c, (j / 3) * Math.PI * 2 + s, 0.35, 0.08, 0.05, C('#d93ba0'), { cup: 0.3, curl: -0.2, dark: 0.5, notch: 0.3, segU: 3, segV: 3, shape: (u) => Math.sin(Math.PI * Math.pow(u, 0.75)) })
          bloom(b, c.clone().add(V(0, 0.01, 0)), { n: 5, len: 0.018, wid: 0.01, tilt: 0.4, color: '#fffdf4', centerR: 0.006, dark: 0.85 })
        }
      }
      return b.build()
    },
  },
  passionflower: {
    weight: 0.65, scale: [0.85, 1.1], tints: ['#ffffff', '#f0e4ff'], headH: 0.56,
    build() {
      const h = 0.56, b = new Builder(h)
      const curve = new THREE.CatmullRomCurve3([V(0, 0, 0), V(0.07, h * 0.4, 0.05), V(-0.03, h * 0.75, -0.03), V(0.05, h, 0.02)])
      b.tube(curve, 0.008, 0.005, C('#5a8a3a'), 4, 7)
      for (let i = 0; i < 4; i++) {
        const p = curve.getPointAt(0.2 + i * 0.2)
        b.leaf(p, V(Math.cos(i * 2), 0.5, Math.sin(i * 2)), 0.12, 0.08, LEAF, 0.5, 0.35)
      }
      for (let s = 0; s < 2; s++) {
        const c = curve.getPointAt(0.55 + s * 0.35).add(V(0, 0.04, 0))
        for (let i = 0; i < 5; i++) b.petal(c, (i / 5) * Math.PI * 2 + s, 0.2, 0.08, 0.04, C('#efe8f8'), { cup: 0.3, curl: -0.2, dark: 0.7, segU: 4, segV: 3 })
        // the corona: a ring of purple-white filaments
        for (let i = 0; i < 12; i++) b.petal(c.clone().add(V(0, 0.01, 0)), (i / 12) * Math.PI * 2 + 0.2, 0.9, 0.05, 0.008, C('#6a3fa0'), { cup: 0.2, curl: 0.3, dark: 0.9, segU: 2, segV: 2 })
        for (let i = 0; i < 3; i++) {
          const a = (i / 3) * Math.PI * 2
          b.tube(new THREE.CatmullRomCurve3([c.clone().add(V(0, 0.012, 0)), c.clone().add(V(Math.cos(a) * 0.02, 0.05, Math.sin(a) * 0.02))]), 0.005, 0.004, C('#c8e8a0'), 3, 3)
          b.dome(c.clone().add(V(Math.cos(a) * 0.022, 0.052, Math.sin(a) * 0.022)), 0.008, 0.007, C('#8a6a30'), 3, true)
        }
      }
      return b.build()
    },
  },
  gloriosa: {
    weight: 0.6, scale: [0.85, 1.15], tints: ['#ffffff', '#ffe0c0'], headH: 0.85,
    build() {
      const h = 0.85, b = new Builder(h)
      const curve = new THREE.CatmullRomCurve3([V(0, 0, 0), V(0.08, h * 0.35, 0.06), V(-0.04, h * 0.7, -0.04), V(0.06, h, 0.03)])
      b.tube(curve, 0.008, 0.005, C('#5a8a3a'), 4, 8)
      for (let i = 0; i < 4; i++) {
        const p = curve.getPointAt(0.25 + i * 0.2)
        b.leaf(p, V(Math.cos(i * 2.2), 0.7, Math.sin(i * 2.2)), 0.14, 0.03, LEAF2, 0.3, 0.6)
      }
      for (let s = 0; s < 2; s++) {
        const c = curve.getPointAt(0.6 + s * 0.35).add(V(0, 0.05, 0))
        // flame petals swept backwards with golden bases
        for (let i = 0; i < 6; i++) b.petal(c, (i / 6) * Math.PI * 2 + s, 1.1, 0.13, 0.04, C('#e63946'), { cup: 0.2, curl: -1.6, dark: 0.55, segU: 4, segV: 3, shape: (u) => Math.sin(Math.PI * Math.pow(u, 0.8)) })
        for (let i = 0; i < 6; i++) b.petal(c.clone().add(V(0, 0.004, 0)), (i / 6) * Math.PI * 2 + 0.5, 1.2, 0.05, 0.02, C('#f2c21b'), { cup: 0.3, curl: -1.2, dark: 0.7, segU: 3, segV: 3 })
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * Math.PI * 2 + 0.3
          b.tube(new THREE.CatmullRomCurve3([c.clone(), c.clone().add(V(Math.cos(a) * 0.09, -0.03, Math.sin(a) * 0.09))]), 0.004, 0.003, C('#e8b93a'), 3, 3)
        }
      }
      return b.build()
    },
  },
  cypressVine: {
    weight: 0.7, scale: [0.8, 1.1], tints: ['#ffffff', '#ffd0c0'], headH: 0.72,
    build() {
      const h = 0.72, b = new Builder(h)
      const curve = new THREE.CatmullRomCurve3([V(0, 0, 0), V(0.08, h * 0.4, 0.05), V(-0.04, h * 0.75, -0.04), V(0.05, h, 0.03)])
      b.tube(curve, 0.008, 0.005, C('#5a9a3a'), 4, 7)
      // thread-fine foliage
      for (let i = 0; i < 8; i++) {
        const p = curve.getPointAt(0.15 + i * 0.1)
        for (let t = 0; t < 3; t++) b.leaf(p, V(Math.cos(i + t * 2), 0.7, Math.sin(i + t * 2)), 0.08, 0.006, LEAF2, 0.1, 0.4)
      }
      for (let s = 0; s < 4; s++) {
        const c = curve.getPointAt(0.35 + s * 0.2).add(V(0, 0.04, 0))
        // scarlet star trumpet
        for (let i = 0; i < 5; i++) b.petal(c, (i / 5) * Math.PI * 2 + s, 0.15, 0.07, 0.028, C('#e63926'), { cup: 0.35, curl: -0.1, dark: 0.5, segU: 3, segV: 3, shape: (u) => Math.sin(Math.PI * Math.pow(u, 0.6)) })
        b.tube(new THREE.CatmullRomCurve3([c.clone().add(V(0, -0.05, 0)), c]), 0.012, 0.02, C('#c22a1a'), 5, 3)
        b.dome(c.clone().add(V(0, -0.002, 0)), 0.014, 0.008, C('#f2d024'), 5, true)
      }
      return b.build()
    },
  },
  morningGlory: {
    weight: 0.75, scale: [0.8, 1.1], tints: ['#ffffff', '#e0e4ff', '#ffd9ee'], headH: 0.52,
    build() {
      const h = 0.52, b = new Builder(h)
      const curve = new THREE.CatmullRomCurve3([V(0, 0, 0), V(0.09, h * 0.45, 0.06), V(0.02, h * 0.8, -0.03), V(0.07, h, 0.04)])
      b.tube(curve, 0.008, 0.005, C('#5a9a3a'), 4, 7)
      for (let i = 0; i < 4; i++) {
        const p = curve.getPointAt(0.2 + i * 0.2)
        b.leaf(p, V(Math.cos(i * 2.4), 0.45, Math.sin(i * 2.4)), 0.13, 0.1, LEAF, 0.55, 0.4)
      }
      for (let s = 0; s < 3; s++) {
        const c = curve.getPointAt(0.4 + s * 0.28).add(V(0, 0.05, 0))
        // fused blue trumpet with a white star throat
        for (let i = 0; i < 5; i++) b.petal(c, (i / 5) * Math.PI * 2 + s, 0.55, 0.09, 0.075, C('#5a6fd8'), { cup: 0.9, curl: -0.35, dark: 0.5, segU: 4, segV: 3, shape: (u) => Math.sin(Math.PI * Math.pow(u, 0.55)) })
        b.tube(new THREE.CatmullRomCurve3([c.clone().add(V(0, -0.06, 0)), c.clone().add(V(0, -0.01, 0))]), 0.014, 0.026, C('#4a5fc0'), 5, 3)
        for (let i = 0; i < 5; i++) b.petal(c.clone().add(V(0, 0.004, 0)), (i / 5) * Math.PI * 2 + 0.3, 0.5, 0.04, 0.02, C('#fdfdf8'), { cup: 0.6, dark: 0.9, segU: 2, segV: 2 })
      }
      return b.build()
    },
  },
  spiderLily: {
    weight: 0.65, scale: [0.85, 1.1], tints: ['#ffffff', '#fff8e0'], headH: 0.46,
    build() {
      const h = 0.46, b = new Builder(h)
      blades(b, 5, { len: 0.3, wid: 0.025, color: LEAF2, tilt: 0.8, fold: 0.6 })
      const curve = new THREE.CatmullRomCurve3([V(0, 0, 0), V(0.02, h * 0.6, 0.01), V(0, h, 0.02)])
      b.tube(curve, 0.01, 0.008, C('#4f9a3c'))
      // an umbel of white spiders: narrow curled petals and long stamens
      for (let s = 0; s < 4; s++) {
        const a = (s / 4) * Math.PI * 2
        const c = V(Math.cos(a) * 0.03, h + 0.01, Math.sin(a) * 0.03)
        for (let i = 0; i < 6; i++) b.petal(c, (i / 6) * Math.PI * 2 + s, 0.5, 0.08, 0.014, C('#fdfdf6'), { cup: 0.3, curl: 1.2, dark: 0.85, segU: 3, segV: 3 })
        for (let i = 0; i < 6; i++) {
          const a2 = (i / 6) * Math.PI * 2 + 0.3
          b.petal(c, a2, 0.75, 0.1, 0.006, C('#f2e27a'), { cup: 0.1, curl: 0.6, dark: 0.8, segU: 2, segV: 2 })
        }
        b.dome(c.clone().add(V(0, 0.004, 0)), 0.01, 0.008, C('#cfe8a0'), 4, true)
      }
      return b.build()
    },
  },
  crinumLily: {
    weight: 0.65, scale: [0.9, 1.15], tints: ['#ffffff', '#fff0f4'], headH: 0.64,
    build() {
      const h = 0.64, b = new Builder(h)
      blades(b, 6, { len: 0.36, wid: 0.035, color: LEAF2, tilt: 0.75, fold: 0.65 })
      const curve = new THREE.CatmullRomCurve3([V(0, 0, 0), V(0.02, h * 0.5, 0.01), V(0, h, 0)])
      b.tube(curve, 0.014, 0.01, C('#4f9a3c'))
      for (let s = 0; s < 3; s++) {
        const a = (s / 3) * Math.PI * 2 + 0.4
        const c = V(Math.cos(a) * 0.035, h + 0.02, Math.sin(a) * 0.035)
        for (let i = 0; i < 6; i++) b.petal(c, (i / 6) * Math.PI * 2 + s, 0.4, 0.1, 0.02, C('#fbf7f4'), { cup: 0.35, curl: 0.3, dark: 0.85, segU: 4, segV: 3, shape: (u) => Math.sin(Math.PI * Math.pow(u, 0.7)) })
        for (let i = 0; i < 6; i++) b.petal(c.clone().add(V(0, 0.005, 0)), (i / 6) * Math.PI * 2 + 0.5, 0.9, 0.05, 0.01, C('#e8a0b8'), { cup: 0.3, dark: 0.8, segU: 2, segV: 2 })
        b.dome(c.clone().add(V(0, 0.008, 0)), 0.012, 0.01, C('#e8d070'), 5, true)
      }
      return b.build()
    },
  },
  pricklyPear: {
    weight: 0.55, scale: [0.85, 1.15], tints: ['#ffffff', '#ffe8b0'], headH: 0.6,
    build() {
      const h = 0.6, b = new Builder(h)
      // stacked flattened pads
      const pad = (x, y, z, ry, s) => {
        b.blob(V(x, y, z), 0.05 * s, 0.13 * s, 0.03 * s, C('#5a8a4a'), false, 6)
        for (let i = 0; i < 6; i++) {
          const a = i * 1.1 + ry
          b.dome(V(x + Math.cos(a) * 0.04 * s, y + Math.sin(i) * 0.08 * s, z + 0.03 * s), 0.004, 0.004, C('#dfe8b0'), 3, true)
        }
      }
      pad(0, 0.14, 0, 0, 1)
      pad(-0.07, 0.34, 0.02, 0.6, 0.85)
      pad(0.07, 0.3, -0.03, -0.5, 0.8)
      // golden cups on the pad rims
      for (const [x, y, z] of [[-0.08, 0.46, 0.02], [0.08, 0.42, -0.03]]) {
        const c = V(x, y, z)
        for (let i = 0; i < 6; i++) b.petal(c, (i / 6) * Math.PI * 2, 0.55, 0.05, 0.035, C('#f2c21b'), { cup: 0.6, curl: 0.2, dark: 0.5, segU: 3, segV: 3 })
        b.dome(c.clone().add(V(0, 0.006, 0)), 0.016, 0.012, C('#e8642a'), 5, true)
      }
      return b.build()
    },
  },
  touchMeNot: {
    weight: 0.75, scale: [0.8, 1.05], tints: ['#ffffff', '#ffd9e8'], headH: 0.32,
    build() {
      const h = 0.32, b = new Builder(h)
      for (let s = 0; s < 3; s++) {
        const a = s * 2.1
        const curve = new THREE.CatmullRomCurve3([V(0, 0, 0), V(Math.cos(a) * 0.04, h * 0.5, Math.sin(a) * 0.04), V(Math.cos(a) * 0.09, h * (0.8 + s * 0.1), Math.sin(a) * 0.09)])
        b.tube(curve, 0.006, 0.004, C('#5a9a44'), 3, 4)
        // ferny sensitive leaflets
        for (let i = 0; i < 3; i++) {
          const p = curve.getPointAt(0.3 + i * 0.25)
          for (let t = 0; t < 4; t++) b.leaf(p, V(Math.cos(a + t * 1.5), 0.5, Math.sin(a + t * 1.5)), 0.05, 0.014, LEAF, 0.2, 0.3)
        }
        const c = curve.getPointAt(0.98)
        b.blob(c, 0.02, 0.02, 0.02, C('#ef7fa8'), true, 5)
        for (let i = 0; i < 8; i++) b.petal(c, (i / 8) * Math.PI * 2, 0.9, 0.022, 0.006, C('#f7a8c4'), { cup: 0.2, curl: -0.3, dark: 0.7, segU: 2, segV: 2 })
      }
      return b.build()
    },
  },
  fourOclock: {
    weight: 0.7, scale: [0.8, 1.1], tints: ['#ffffff', '#ffe0f0', '#fff0c0'], headH: 0.46,
    build() {
      const h = 0.46, b = new Builder(h)
      const tips = stalks(b, h, 4, { thick: 0.01, lean: 0.14 })
      stemLeaves(b, h * 0.6, 4, { len: 0.12, wid: 0.05, color: LEAF })
      tips.forEach((t, k) => {
        for (let i = 0; i < 2; i++) {
          const c = t.clone().add(V(Math.cos(k + i * 2.5) * 0.03, i * 0.03, Math.sin(k + i * 2.5) * 0.03))
          // pink trumpet flared from a yellow tube
          for (let j = 0; j < 5; j++) b.petal(c, (j / 5) * Math.PI * 2 + k, 0.55, 0.06, 0.05, C('#e83d8a'), { cup: 0.75, curl: -0.3, dark: 0.5, segU: 3, segV: 3 })
          b.tube(new THREE.CatmullRomCurve3([c.clone().add(V(0, -0.05, 0)), c]), 0.01, 0.018, C('#f2d024'), 5, 3)
        }
      })
      return b.build()
    },
  },
  sunRose: {
    weight: 0.75, scale: [0.75, 1.0], tints: ['#ffffff', '#ffe0c0', '#ffd0d8'], headH: 0.24,
    build() {
      const h = 0.24, b = new Builder(h)
      // succulent mat of needle leaves
      for (let i = 0; i < 10; i++) {
        const a = i * 1.9, r = 0.02 + (i % 3) * 0.02
        b.leaf(V(Math.cos(a) * r, 0.01, Math.sin(a) * r), V(Math.cos(a), 1.2, Math.sin(a)), 0.07, 0.01, C('#6a9a4a'), 0.2, 0.1)
      }
      for (let s = 0; s < 4; s++) {
        const a = s * 1.8, r = 0.05 + (s % 2) * 0.03
        const c = V(Math.cos(a) * r, 0.1 + (s % 2) * 0.06, Math.sin(a) * r)
        b.tube(new THREE.CatmullRomCurve3([V(Math.cos(a) * r * 0.4, 0.01, Math.sin(a) * r * 0.4), c]), 0.005, 0.004, C('#6a9a4a'), 3, 3)
        for (let i = 0; i < 5; i++) b.petal(c, (i / 5) * Math.PI * 2 + s, 0.3, 0.055, 0.04, C('#f2d024'), { cup: 0.4, curl: -0.2, dark: 0.55, segU: 4, segV: 3 })
        b.dome(c.clone().add(V(0, 0.005, 0)), 0.014, 0.01, C('#e85a2a'), 5, true)
      }
      return b.build()
    },
  },
  lantana: {
    weight: 0.8, scale: [0.8, 1.1], tints: ['#ffffff', '#ffe0d0'], headH: 0.62,
    build() {
      const h = 0.62, b = new Builder(h)
      const tips = stalks(b, h, 5, { thick: 0.011, lean: 0.17 })
      stemLeaves(b, h * 0.65, 5, { len: 0.12, wid: 0.055, color: LEAF_D })
      tips.forEach((t, k) => {
        // a dome of tiny florets that shift from yellow at the edge to orange inside
        const c = t.clone().add(V(0, 0.03, 0))
        for (let i = 0; i < 11; i++) {
          const y = 1 - (i / 10) * 1.3
          const rr = Math.sqrt(Math.max(0.03, 1 - y * y)) * 0.04
          const a = i * 2.4
          const p = c.clone().add(V(Math.cos(a) * rr, y * 0.03, Math.sin(a) * rr))
          const col = i % 3 === 0 ? '#f2d024' : '#f2921a'
          bloom(b, p, { n: 4, len: 0.02, wid: 0.014, tilt: 0.5 + (1 - y) * 0.3, color: col, center: '#e8641a', centerR: 0.005, dark: 0.6, cup: 0.5, roll: a })
        }
      })
      return b.build()
    },
  },
  datura: {
    weight: 0.6, scale: [0.9, 1.2], tints: ['#ffffff', '#f0e8ff'], headH: 0.75,
    build() {
      const h = 0.75, b = new Builder(h)
      b.tube(stemCurve(h, 0.05, 0.04), 0.016, 0.011, C('#4a7a34'))
      for (let i = 0; i < 5; i++) {
        const a = i * 1.4, y = 0.12 + i * 0.11
        b.leaf(V(0.012, y, 0), V(Math.cos(a), 0.5, Math.sin(a)), 0.18, 0.1, LEAF_D, 0.55, 0.4)
      }
      // moon-white trumpets with a violet throat
      for (let s = 0; s < 3; s++) {
        const a = s * 2.1
        const c = V(Math.cos(a) * 0.07 + 0.03, h - 0.02 + (s % 2) * 0.06, Math.sin(a) * 0.07 + 0.02)
        for (let i = 0; i < 5; i++) b.petal(c, (i / 5) * Math.PI * 2 + s, 0.6, 0.12, 0.1, C('#fbfbf4'), { cup: 1.0, curl: -0.5, dark: 0.7, segU: 4, segV: 3, shape: (u) => Math.sin(Math.PI * Math.pow(u, 0.5)) })
        b.tube(new THREE.CatmullRomCurve3([c.clone().add(V(0, -0.09, 0)), c.clone().add(V(0, -0.02, 0))]), 0.016, 0.03, C('#8a6ac0'), 6, 3)
        b.dome(c.clone().add(V(0, 0.004, 0)), 0.02, 0.012, C('#e8dcf5'), 6, true)
      }
      return b.build()
    },
  },
  tulsi: {
    weight: 0.8, scale: [0.8, 1.1], tints: ['#ffffff', '#e8dcff'], headH: 0.46,
    build() {
      const h = 0.46, b = new Builder(h)
      b.tube(stemCurve(h, 0.03, 0.02), 0.01, 0.007, C('#5a7a4a'))
      for (let i = 0; i < 5; i++) {
        const a = i * 1.5, y = 0.08 + i * 0.05
        b.leaf(V(0.008, y, 0), V(Math.cos(a), 0.5, Math.sin(a)), 0.08, 0.04, LEAF, 0.4, 0.35)
        b.leaf(V(-0.008, y + 0.015, 0), V(Math.cos(a + Math.PI), 0.5, Math.sin(a + Math.PI)), 0.07, 0.035, LEAF, 0.4, 0.35)
      }
      // whorled tiny violet flowers up four slender racemes
      for (let s = 0; s < 4; s++) {
        const a = s * 1.6
        const curve = new THREE.CatmullRomCurve3([V(0, h * 0.5, 0), V(Math.cos(a) * 0.04, h * 0.8, Math.sin(a) * 0.04), V(Math.cos(a) * 0.06, h + 0.04 + (s % 2) * 0.03, Math.sin(a) * 0.06)])
        b.tube(curve, 0.005, 0.003, C('#6a8a4a'), 3, 4)
        spike(b, curve, { n: 7, color: '#8a6fd0', size: 0.016, from: 0.35, to: 1, side: 0.012, petals: 4, tilt: 0.8, center: '#f2e27a' })
      }
      return b.build()
    },
  },
}
