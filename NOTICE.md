# NOTICE

## Original work

Her Garden 3D is a personalized, independently maintained version of **"Her Garden"**,
originally created by **Arpita Tech AI** (GitHub: [Argupta99](https://github.com/Argupta99),
Instagram: [@arpita_techai](https://instagram.com/arpita_techai)) as part of the
[creative-code-reels](https://github.com/Argupta99/creative-code-reels/tree/main/her-garden)
collection.

The original concept — a 20-second day-to-night 3D flower garden reel in which fireflies
write a message in the sky — and a substantial part of the original implementation
(terrain, shaders, creature systems, reel timeline, firefly text rendering) derive from
that work.

**Credit:** Original author — Arpita Tech AI · [@arpita_techai](https://instagram.com/arpita_techai)

## License status of the original

As of the upstream commit this project was forked from
(`Argupta99/creative-code-reels@c0c13e0`), the original repository's `package.json`
declares the **ISC** license, but no LICENSE file is present in the repository.
This fork retains that declaration (`license: "ISC"` in `package.json`) and preserves
the original author's credit as required by ISC. If you plan to redistribute this
project, keep this notice and the author credit intact.

## Modifications

This version adds/changes:

- Branding replaced with **@kkchetan3-web** / **Her Garden 3D**
- Personalized firefly message ("my love") and UI copy
- Visual polish (typography, safe-area insets, responsive reel titles, boot splash)
- Accessibility improvements (ARIA labels, live regions, reduced-motion support)
- Code-quality changes (font import consolidation, DOM lookup caching, chunk splitting,
  removal of dev logging)
- Documentation (README, this notice)
- Reel playback: press-to-play gate, single-run 24 s timeline with "bloom again" replay,
  and an end-of-reel letter that rises after the fireflies finish writing
- Garden expansion: 60-species flower database with English + Konkani names and regions
  (Konkani forms compiled from public Konkani teaching sites — konkanilearn.com,
  flowersnames.info, konkani.net, whatiscalled.com), white click-outline + bilingual
  detail card, ponds with lotuses and water lilies, and a stroll mode (on-screen
  joystick / WASD, clothed male & female character, first- and third-person views)

## Third-party dependencies

Bundled dependencies keep their own licenses, including but not limited to:
React (MIT), three.js (MIT), @react-three/fiber (MIT), @react-three/drei (MIT),
@react-three/postprocessing (MIT), postprocessing (MIT), GSAP (standard license),
zustand (MIT), Vite (MIT), and the @fontsource font packages (SIL Open Font License).
See each package's license file in `node_modules/` after installation.
