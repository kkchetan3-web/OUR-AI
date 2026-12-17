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
(`Argupta99/creative-code-reels@c0c13e0`), the original repository **does not declare an
open-source license** (no LICENSE file is present). No license is asserted here on the
original author's behalf. This fork is published for personal/educational use with
attribution preserved. If you plan to redistribute or use this project beyond personal
use, obtain permission from the original author.

## Modifications

This version adds/changes:

- Branding replaced with **@kkchetan3-web** / **Her Garden 3D**
- Personalized firefly message ("my love") and UI copy
- Visual polish (typography, safe-area insets, responsive reel titles, boot splash)
- Accessibility improvements (ARIA labels, live regions, reduced-motion support)
- Code-quality changes (font import consolidation, DOM lookup caching, chunk splitting,
  removal of dev logging)
- Documentation (README, this notice)

## Third-party dependencies

Bundled dependencies keep their own licenses, including but not limited to:
React (MIT), three.js (MIT), @react-three/fiber (MIT), @react-three/drei (MIT),
@react-three/postprocessing (MIT), postprocessing (MIT), GSAP (standard license),
zustand (MIT), Vite (MIT), and the @fontsource font packages (SIL Open Font License).
See each package's license file in `node_modules/` after installation.
