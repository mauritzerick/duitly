# Duitly.com

Premium fintech landing page for cross-border payments and global money movement.

## Stack

- Next.js (App Router)
- Tailwind CSS v4
- Framer Motion
- Lenis (smooth scroll)
- React Three Fiber + Three.js

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Customization

### CTAs

Placeholder links point to `#get-started` and section anchors. When your app is ready, update hrefs in:

- `src/components/ui/Button.tsx` usages
- `src/components/layout/Header.tsx`

### Brand assets

Replace the typographic wordmark in `src/components/ui/Wordmark.tsx` with your logo when available.

### Copy & corridors

Edit `src/lib/constants.ts` for headlines, features, testimonials, and transfer arcs.

## Performance notes

- 3D scenes load only on desktop (`≥768px`) and when `prefers-reduced-motion` is off.
- Mobile uses lightweight SVG/stat fallbacks.
- Three.js bundles are code-split via `next/dynamic`.
