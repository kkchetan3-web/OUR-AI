# 🌸 Her Garden 3D

**A 24-second 3D reel and an interactive garden, made entirely with code** — React + Three.js (React Three Fiber).

She loves flowers… so here is a garden that never wilts:

- The camera spirals down from the sky into a valley of flowers.
- Golden hour turns into sunset, then a blue night with stars and a rising moon.
- 950 real flowers (rose, peony, tulip, ranunculus, marigold, lotus, lavender, mogra) each turn into a **glowing night twin**.
- Up to 200,000 blades of grass grow in tufts.
- At the end the **fireflies fly in and write "my love"** in the air, with little glowing hearts.

Made by **[@kkchetan3-web](https://github.com/kkchetan3-web)** — see [NOTICE](NOTICE.md) for the original author's credit.

## Features

- **Interactive garden** (`/`) — cinematic intro flight, scroll / arrow-key / touch journey along a path, cursor-lean camera, synthesized nature ambience (no audio files), fullscreen mode.
- **Flower database** — 60 species (jasmine, mogra, hibiscus, marigold, dahlia, lotus and every other bloom in the garden) with **English + Konkani names** (Devanagari and transliteration), botanical name and where the flower is found. Click any bloom: a **white outline** rings the exact flower you picked and a detail card opens with its names and regions. Konkani names follow Goan usage as recorded by public Konkani teaching sites (konkanilearn.com, flowersnames.info, konkani.net, whatiscalled.com).
- **Ponds with lotuses** — two still ponds carved into the valley floor, rippling water, lily pads, instanced lotuses and blue water lilies (all clickable, of course).
- **Stroll mode** — press *Stroll the garden* to leave the path: an on-screen **joystick** (or `W A S D` / arrow keys) moves a **3D character** — her or him, clothed in kurta or shirt — anywhere in the garden, with **first-person and third-person** views.
- **The reel** (`?reel`) — a deterministic 24-second day-to-night timeline with a press-to-play gate: aerial spiral, golden hour, sunset, moonrise, fireflies writing in the sky, then a letter at the end.
- **Code-reel layout** (`?reel&code`) — the scene on top, a self-typing code editor underneath (great for screen recording).
- **Quality tiers** — `?q=low | medium | high` scales grass, flowers, shadows and post-processing for slower machines.
- **Reduced motion** — honours `prefers-reduced-motion` across all UI transitions.
- **Single-file build** — one self-contained HTML file with everything inlined.

## Technologies

| Layer | Choice |
|---|---|
| Framework | React 18 + Vite 5 |
| 3D | three.js, @react-three/fiber, @react-three/drei |
| Post-processing | @react-three/postprocessing (bloom, vignette, DOF, custom night grade) |
| State | zustand (UI ↔ 3D bridge) |
| Animation | GSAP (camera tweens), custom GLSL wind/time-of-day shaders |
| Typography | self-hosted @fontsource (Cormorant Garamond, Manrope, Great Vibes, JetBrains Mono) |
| Audio | Web Audio API synthesis (wind, leaves, birdsong — zero audio files) |
| Export | Python + Playwright + ffmpeg (`render.py`) |

## Run it locally

You need **Node.js 18+** ([nodejs.org](https://nodejs.org)).

```bash
npm install
npm run dev
```

Then open one of these in Chrome:

| Link | What you see |
|---|---|
| http://localhost:5173/?reel&code | press play → the reel exactly as posted: garden on top, code typing below |
| http://localhost:5173/?reel | press play → the reel full screen, no code editor |
| http://localhost:5173/ | the interactive garden: scroll to walk, click a flower |

Press **let it bloom** to start the reel — it plays once (24 seconds) and ends with a letter; press **bloom again** to watch it again.
Add `&q=medium` or `&q=low` if your laptop is slow, e.g. `http://localhost:5173/?reel&code&q=medium`.

### Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Vite dev server with hot reload |
| `npm start` | same as `npm run dev` |
| `npm run build` | production build → `dist/` (vendor-split for caching) |
| `npm run build:single` | one self-contained HTML file → `dist-single/` (fonts inlined) |
| `npm run preview` | serve the production build locally |

## Make it yours ✏️

| What to change | Where |
|---|---|
| The words the fireflies write | `src/night/FireflyHearts.jsx`, `text = 'my love'` |
| The POV title at the start | `src/night/Reel.jsx`, `ReelOverlay` |
| The letter at the end | `src/night/Reel.jsx`, `LETTER` / `LETTER_SIGN` |
| The play-button label | `src/night/Reel.jsx`, `.gate-label` ("let it bloom") |
| Day/night timing, colours | `src/night/tod.js` (`todAt`) |
| The reel length | `src/night/tod.js`, `DUR` (keep `FPS, DUR` in `render.py` in sync) |
| The camera move (spiral, orbits) | `src/night/Reel.jsx`, `camPose` |
| The code that types under the video | `src/night/CodeEditor.jsx`, `SNIPS` |
| The flowers | `public/night/daynight-atlas.png` (each flower: day image + night twin) |
| The watermark | `src/night/Reel.jsx` and `src/night/CodeEditor.jsx` (`@kkchetan3-web`) |

## Export it as an MP4 (optional)

Keep `npm run dev` running, then in a second terminal:

```bash
pip install playwright imageio-ffmpeg
playwright install chromium
python render.py
```

You get `her_garden_reel.mp4` (1080×1920, 30 fps). The exporter caches frames in `frames/` — delete that folder after changing the code or timeline so everything re-renders (a `frames/.meta` stamp already clears it automatically when `FPS`/`DUR` change).

## Project structure

```
├── index.html            # shell, meta tags, first-paint splash
├── vite.config.js        # dev server + normal/single-file builds
├── render.py             # Playwright/ffmpeg MP4 exporter
├── public/
│   ├── garden/atlas.webp # photo-flower sprite atlas
│   └── night/            # day & night flower atlases
└── src/
    ├── main.jsx          # entry, all font imports
    ├── App.jsx           # Canvas + overlays, boot splash
    ├── World.jsx         # scene assembly + quality tiers
    ├── store.js          # zustand: UI ↔ 3D shared state
    ├── styles.css        # UI styling (glass pills, focus card, hints)
    ├── camera/           # interactive camera director (scroll/drag/click + walk mode)
    ├── character/        # stroll mode: walk state + clothed 3D character
    ├── creatures/        # butterflies, rabbits, bees
    ├── data/             # flower database: English + Konkani + regions
    ├── flowers/          # hand-built 3D species (storybook + Goa) + layout
    ├── garden/           # photo-flower cards + white click-outline ring
    ├── night/            # the reel: timeline, night grade, fireflies,
    │                     #   grass, day/night flowers, code editor
    ├── shaders/          # wind uniforms
    ├── ui/               # overlay: sound, fullscreen, focus card, joystick
    └── world/            # terrain, ponds, sky, clouds, atmosphere, sprites
```

## Deployment

The build is fully static, so any static host works:

- **GitHub Pages** — `npm run build`, publish `dist/` (or use `npm run build:single` and publish the single HTML file; set `base: './'` in `vite.config.js` if deploying to a sub-path).
- **Vercel / Netlify** — build command `npm run build`, output directory `dist`.

## Licensing & attribution

This project is a personalized, independently maintained version of
[**Her Garden** by Arpita Tech AI](https://github.com/Argupta99/creative-code-reels/tree/main/her-garden)
(Instagram: @arpita_techai), used with credit under the ISC license declared in the
original `package.json`. See [NOTICE.md](NOTICE.md) for the full attribution notice.

Third-party libraries keep their own licenses (React, three.js, GSAP, zustand, postprocessing,
fontsource fonts — see their respective `package.json` / LICENSE files under `node_modules/`).
