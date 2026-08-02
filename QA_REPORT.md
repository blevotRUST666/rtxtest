# QA report

Date: **2026-07-30**

This report records only checks that were actually executed. Final command
results are filled from the clean delivery run; nothing is marked as passing
solely because code exists.

The production URL is recorded in the final release hand-off after this verified
source state is published through the managed Sites lifecycle.

## Automated verification

| Check | Command | Result |
| --- | --- | --- |
| Direct clean install | `npm ci` | Environment-limited — while the managed preview held `node_modules`, npm attempted to write to unavailable `/root/.npm`; no pass is claimed for this attempt |
| Isolated clean lockfile install | `npm run install:ci` | Pass — preview stopped, locked Vinext tarball integrity verified and 560 packages installed through one bounded `npm ci` |
| TypeScript strict check | `npm run typecheck` | Pass — exit 0 |
| ESLint | `npm run lint` | Pass — exit 0 |
| Central data contract | `npm run test:unit` | Pass — 5/5 |
| Rendered route checks | `npm run test:e2e` | Pass — production build plus 12/12 rendered-route checks, including `/explorer` |
| Complete test command | `npm test` | Pass — 5/5 data-contract and 12/12 rendered-route checks |
| Standalone production build | `npm run build` | Pass — all five Vinext environments built after stopping the competing preview |
| Deployable artifact validation | `npm run validate:artifact` | Pass — Worker `default.fetch` and hosting manifest present |

## Browser interaction checks

Executed against the managed development preview using an instrumented Chromium
session.

| Scenario | Observed result |
| --- | --- |
| Home page | Loaded and rendered primary experience |
| Dedicated GPU Lab | `/explorer?gpu=rtx-5090` loaded with a large stage, model index, arrow rails, exterior/inside switch and specifications |
| Partner-design switching | RTX 5090 Gaming Trio → RTX 5080 TUF → RTX 5060 Prime changed model identity and kept the `gpu` URL parameter synchronized |
| Distinct exterior systems | Gaming Trio showed angular black construction and violet/cyan lighting; TUF showed armored silver corner plates; Prime showed a restrained graphite/silver layout |
| Photo removal | No supplied JPEG/WebP, product-photo component or exact-photo mode remains in source or `public/`; the home teaser now renders an original CSS 3D study |
| Dedicated Inside view | “Inside / layers” changed to pressed state and separated backplate, PCB, heatsink and shroud layers; switching GPU reset the mode to exterior |
| WebGL fallback | With WebGL disabled by the managed browser sandbox, capability detection selected the static three-fan reconstruction without a renderer error overlay |
| GPU Lab language switch | English → Russian changed the document language, primary heading and 3D control labels |
| Language switch | English → Russian → English changed UI and document language |
| GPU carousel | Next arrow changed RTX 5090 to RTX 5060 |
| Inside view | Button changed to pressed state and expanded fallback layers |
| Product routes | RTX 5060, 5070, 5080 and 5090 routes each loaded the correct model |
| Compare selection | Removing RTX 5060 changed selected cards from four to three and table columns updated |
| Technology tabs | Eight tabs rendered; Reflex 2 became selected after hydration |
| Region control | European Union selection updated its pricing note |
| Outbound buying actions | Four official NVIDIA Marketplace links present |
| Layout overflow | Every primary route matched its 1348 CSS-pixel document width in the managed 1363 × 936 browser viewport; the remaining home-page overflow was traced to decorative beams and a long comparison heading and fixed |
| Console | Fresh final preview tab reported no application-origin warnings or errors; repeated metadata errors came only from the managed Chrome extension |
| Visual inspection | Final home hero, GPU Lab exterior, GPU Lab layers and all four partner-design families were visually inspected and captured |
| Official external links | NVIDIA specification/technology links and first-party ASUS/MSI board-design sources were checked on 2026-07-29 |

## Mobile and accessibility review

- Responsive rules cover 320, 360, 390, 430, 768, 1024 and larger layout
  classes, including a two-column mobile model selector, 44–48 px arrow rails,
  stacked anatomy explanation and a stacked mobile comparison.
- Viewer controls have a 44 × 44 CSS-pixel minimum target.
- Pointer gestures use OrbitControls with one-finger rotate and two-finger zoom.
- Viewer interaction is isolated from page scrolling only while engaged.
- `prefers-reduced-motion`, skip link, focus-visible styling, semantic tables,
  labelled controls and static 3D descriptions are implemented.
- The managed browser viewport was fixed at 1363 × 936 and did not expose
  viewport emulation or browser zoom. Physical iOS/Android hardware, a true
  mobile screenshot, touch gestures, orientation changes, an on-screen keyboard
  and an empirical 200% zoom pass remain device-lab checks.

## Lighthouse

The delivery environment did not expose a local Chrome binary or Lighthouse
runner connected to the managed preview. No Lighthouse score is claimed.
Performance was instead constrained through dynamic 3D loading, capped pixel
ratio, lightweight procedural geometry, no hero video or product photography,
reduced-motion handling and a WebGL fallback. The final production artifacts
measure 932,296 bytes for the lazy `GpuViewer` client chunk (246,173 bytes
gzip), 190,223 bytes for the shared framework chunk (59,026 bytes gzip) and
119,108 bytes for the application CSS (23,385 bytes gzip). Three.js remains
code-split away from the initial server-rendered page.

## Known limitations

1. Procedural GPU models are independent partner-design reconstructions, not
   official CAD or measurement-accurate digital twins.
2. The exploded view explains visible component layers, not exact PCB topology.
3. Supplied ASUS/MSI photographs were used only as temporary analysis
   references and are not displayed or bundled.
4. The managed browser rendered the static fallback rather than a hardware
   WebGL context, so controls and exploded-state behavior were verified there;
   final realtime shading and context-restoration behavior still need a
   hardware-WebGL device check.
5. Current stock and retail price are not shown because no official commerce
   API is connected.
6. Language switching uses one URL and client-side state; separate locale URLs
   would be preferable for fully independent localized indexing.
7. Performance targets require confirmation on production with a real mobile
   lab and throttled Lighthouse.
