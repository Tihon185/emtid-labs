# EMTID Labs v15 — stable layout + optical hero

This version intentionally rolls back the accumulated CSS override stack from v14 to the cleaner v10 design foundation. It keeps the multi-page content architecture, legal pages, footer, and distinct product narratives, while restoring the original Inter + Space Grotesk + DM Mono typography.

## Design corrections
- Straightforward desktop navigation with visible labels and a clearly readable CTA.
- Product / work grids use explicit minmax(0, ...) columns, min-width: 0, and predictable tablet/mobile breakpoints.
- Repeated card actions use flex/grid column layouts and bottom alignment; button heights are normalized.
- Body/UI font is Inter; display font is Space Grotesk; metadata uses DM Mono. No Inter Tight or Instrument Serif overrides.
- Product accents stay within their own product areas: Amp lime, Zenith violet, Vitalis warm amber. Studio palette stays charcoal/ink with restrained Sakura Pink.

## Optical hero
- Homepage hero uses a transparent WebGL canvas and a separate transparent beam canvas. There is no square panel, border or background card around the 3D object.
- The 3D object is a custom asymmetrical cut-glass crystal generated from an SDF in a WebGL fragment shader. The shader ray-marches the volume, shades the surface with Fresnel / studio reflections, and traces transmitted camera rays with wavelength-dependent IOR values.
- The white beam is drawn from CPU-side 3D ray paths through the same SDF, using Snell refraction and wavelength-dependent refractive indices. The spectral spread is restrained.
- Pointer movement steers the light incidence and subtly changes object orientation. The scene eases back to centre when the pointer leaves; a slow idle drift is used only when motion is allowed.
- No photographs, video or downloaded 3D models are used. The inline SVG fallback is code-drawn and has no framed card surface.
- Rendering pauses when the page is hidden or the hero is outside the viewport. Pixel ratio and frame rate are capped; `prefers-reduced-motion` is respected.

## Pages
- `index.html` — Home
- `projects.html` — Work index
- `services.html` — Capabilities
- `studio.html` — Studio
- `amp.html`, `zenith.html`, `vitalis.html` — individual product pages
- `contact.html` — Contact
- `privacy.html`, `terms.html`, `cookies.html` — legal notices
- `404.html` — not found

## Typography and external requests
The existing Google Fonts request for Inter, Space Grotesk and DM Mono remains in `styles.css`. The optical engine itself has no external runtime dependencies.

## Deployment
Upload the ZIP directly to Cloudflare Pages Direct Upload with `index.html` at the archive root.

## Validation notes
HTML structure, local links, local assets, duplicate IDs, JavaScript syntax and responsive layout constraints were checked statically. The WebGL shader could not be visually GPU-rendered in this environment, so final appearance must be confirmed in a normal browser with WebGL enabled.

## Deployment notes
- Upload the contents of this folder (or the ZIP) to the existing Cloudflare Pages project.
- HTTPS is provided by Cloudflare Pages; enable **Always Use HTTPS** in the dashboard. HSTS is deliberately not hard-coded here.
- Google Fonts are still loaded remotely for the original Inter, Space Grotesk and DM Mono families; the visual assets and optical engine are local.
- The 3D shader is progressive enhancement. If WebGL is unavailable or the context is lost, the inline vector artwork remains visible.
