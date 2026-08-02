# RTX 50 Interactive Concept

An independent, bilingual product-experience concept for the desktop NVIDIA
GeForce RTX 50 Series. The project combines a premium editorial interface,
procedural 3D GPU exploration, verified product data, explainable comparison,
technology stories and safe outbound purchase links.

> Unofficial design concept. NVIDIA, GeForce and related trademarks belong to
> NVIDIA Corporation. This project is not endorsed by or affiliated with
> NVIDIA.

## What is included

- English and Russian UI with persistent language switching.
- Desktop RTX 5060, RTX 5070, RTX 5080 and RTX 5090 only.
- Dedicated product routes for every GPU.
- Arrow-driven series explorer and workload filters.
- Dedicated `/explorer` GPU Lab that opens in a separate browser tab, supports
  on-screen and keyboard arrows, and keeps the 3D stage and key specifications
  visible together.
- Three.js / React Three Fiber viewer with rotation, constrained zoom, reset,
  fullscreen, hotspots, front/edge/back camera presets and an exploded “Inside”
  layer view.
- Four distinct procedural exterior systems: ASUS Prime RTX 5060, MSI Gaming
  Trio RTX 5070, ASUS TUF Gaming RTX 5080 and MSI Gaming Trio RTX 5090.
- Touch controls: one finger rotates and two fingers zoom.
- Static multi-layer fallback when WebGL is unavailable, with the same
  model-specific fan count, proportions, shroud language, backplate and
  exterior/layer modes.
- Up-to-four-card comparison with desktop matrix and mobile stacked layout.
- RTX technology explorer: DLSS 4.5, path tracing, Reflex 2, neural shaders,
  CUDA, Studio, Broadcast and ACE.
- Region-aware buying guide that shows historical US launch MSRP separately
  from current market price and never imitates checkout.
- Metadata, manifest, robots, sitemap, Open Graph artwork and conservative
  Product structured data without ratings, inventory or fake offers.
- Reduced-motion, keyboard, focus, skip-link and 200%-zoom considerations.
- No supplied product photographs, remote product imagery or unlicensed 3D
  assets are displayed or bundled.

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Cinematic overview and series selector |
| `/geforce` | Arrow carousel, 3D explorer and filters |
| `/explorer` | Dedicated full-space 360° GPU Lab with arrows, exterior/inside modes and key specifications |
| `/geforce/rtx-5060` | RTX 5060 3D view and verified specifications |
| `/geforce/rtx-5070` | RTX 5070 3D view and verified specifications |
| `/geforce/rtx-5080` | RTX 5080 3D view and verified specifications |
| `/geforce/rtx-5090` | RTX 5090 3D view and verified specifications |
| `/compare` | Interactive four-card comparison |
| `/technologies` | RTX technology system |
| `/shop` | Honest outbound buying guide |

## 3D accuracy and licensing

The included GPU geometry is generated procedurally in
`components/GpuViewer.tsx`. Each card has independent proportions, shroud
panels, materials, cooling details and lighting informed by the corresponding
public ASUS or MSI product page. The reconstruction is **not official CAD**, a
measurement-accurate digital twin or a board-level teardown.

The four user-supplied photographs were used only during design analysis and
are not present in the interface or repository. To replace the procedural
geometry with exact GLB/GLTF assets, first obtain a suitable license, document
it in `ATTRIBUTIONS.md` and retain the on-screen accuracy label unless the asset
is an authorized exact model.

## Data architecture

All product values live in `data/gpus.ts`. Each GPU carries field-level
provenance with an official URL and access date. Shared architecture,
connectivity and technology values use `sharedProvenance`. Human-readable source
notes are in `SOURCES.md`.

The dataset intentionally separates:

- desktop and laptop GPUs;
- RTX 5060 from Ti variants;
- NVIDIA Founders Edition/reference details from partner-card dimensions;
- historical US launch MSRP from live retail pricing;
- official NVIDIA engine metrics from independent application benchmarks.

## Stack

- Next.js App Router API surface through Vinext / Vite
- React 19 and strict TypeScript
- CSS design tokens plus Tailwind’s PostCSS pipeline
- Three.js, React Three Fiber and Drei
- Cloudflare Workers/Sites deployment target
- Node test runner, TypeScript, ESLint

The 3D module is split with `next/dynamic`, so Three.js is not required for the
initial server render.

## Local setup

Requirements: Node.js 22.13 or newer, npm, Linux/macOS/WSL. The Sites helper
scripts use GNU `timeout` and `flock`; on native Windows use WSL.

```bash
npm ci
npm run dev
```

Open the URL printed by Vite.

Optional public-origin configuration:

```bash
cp .env.example .env.local
```

Set `NEXT_PUBLIC_SITE_URL` to the deployed origin so canonical and sitemap URLs
are correct.

## Verification commands

```bash
npm run typecheck
npm run lint
npm run test:unit
npm run test:e2e
npm test
npm run build
npm run validate:artifact
```

`npm test` executes the central data contract and then builds the production
worker before checking every primary route. Browser interaction results and
limitations are recorded in `QA_REPORT.md`.

## Production build and deployment

```bash
npm run build
npm run start
```

This checkout contains `.openai/hosting.json` for OpenAI Sites. The managed Sites
lifecycle validates the exact Git source state, saves a version and publishes
the resulting Worker. For another provider, deploy the generated Vinext worker
and static assets according to that provider’s Cloudflare Worker instructions.

## Performance strategy

- Dynamic 3D import and no eager loading of four models.
- Procedural geometry avoids large GLB and texture downloads.
- Device-pixel ratio is capped, shadows are lightweight, camera distance follows
  each card’s proportions and rendering pauses while the scene or document is
  not visible.
- WebGL capability detection provides a functional static fallback.
- No autoplay video, sound, product photographs or remote imagery.
- Motion is disabled or simplified under `prefers-reduced-motion`.

Lighthouse targets are goals, not fabricated guarantees. See `QA_REPORT.md` for
the measurements the delivery environment could actually run.

## Project files

- `SOURCES.md` — official research sources and verified snapshot.
- `ATTRIBUTIONS.md` — third-party packages, marks and asset status.
- `QA_REPORT.md` — commands, browser scenarios and known limitations.
- `LICENSE-NOTICE.md` — concept and trademark notice.
- `docs/screenshots/home.jpg` — supplied baseline primary viewport.
- `docs/screenshots/gpu-lab.jpg` — supplied baseline GPU Lab viewport.
