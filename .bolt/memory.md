# Project memory

## Product intent & audience

- Single-page marketing/landing site (Next.js + Tailwind + TypeScript) targeting a Polish-speaking female audience.
- Rebrand completed: „CieplaRandka" → „MokryNumerek" (browser title, header/footer logo text).
- Affiliate-style conversion goal: all outbound CTAs point to a single tracking link (`radarkobiet.pl/link/3572/68806476`).
- Site is built as a fully static export: `next.config.mjs` uses `output: 'export'` + `images: { unoptimized: true }`; build produces an `out/` folder (HTML, images, styles) deployable to any static hosting.

## Brand personality & voice

- Polish-language, warm and inviting tone aimed at women.
- User prefers paraphrased copy: same meaning as original texts, but reworded.

## Visual design & UX direction

- Orange accent (buttons, icons, heading underlines) fully replaced with pink.
- Page layout/structure untouched — only text, brand name, colors, and links changed; photos and section order preserved.

## Decisions, constraints & rationale

- Edits are rebranding-level only; no structural changes.
- External links replaced with the affiliate URL rather than removed.
- Static export config is required by the user's hosting/deployment approach — keep `output: 'export'` and unoptimized images in any future config changes.
- Rebranding pass and static build both verified working.

## Open questions & assumptions

- The logo is an image file — brand-name text was updated but the logo graphic still shows the old branding; user may supply a new graphic.
- Exact pink shades were chosen during the pass; confirm if user wants specific tones.
- Static hosting target not specified; assume any static-capable host.