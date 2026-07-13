# Migration Notes: React (Vite + TS) → Next.js (App Router, JS)

## What changed
- All `.tsx`/`.ts` files converted to `.jsx`/`.js` (TypeScript types stripped via Babel codemod)
- `react-router-dom` → Next.js navigation:
  - `<Link to="...">` → `<Link href="...">` (`next/link`)
  - `useNavigate()` → `useRouter()` from `next/navigation`, `navigate(path)` → `router.push(path)`
  - `useLocation()` → `usePathname()` from `next/navigation` (hash tracked manually via `window.location.hash` + `hashchange` listener where needed, since Next's router doesn't expose it)
- All 41 routes from `App.tsx`'s `<Routes>` mapped to `app/<route>/page.jsx` folders
- `SiteLayout` (Navbar/Footer wrapper) now lives in the root `app/layout.js`
- Interactive components marked `"use client"` (this site is a fully client-interactive marketing site — smooth scroll, scroll-reveal animations, dropdowns, forms — so most components need it)
- Client logo images moved from `src/assets/Clients/*` (bundler imports) to `public/assets/clients/*` (referenced by string path), since Next's static image imports return objects, not strings, which would've broken the existing `<img src={logo.src}>` pattern
- Tailwind kept at v3 (matching the original config/behavior) instead of the v4 Next.js scaffold default, since your `index.css` and `tailwind.config.js` used v3 syntax
- `lucide-react` pinned to `^0.344.0` to match your original `package.json` — the latest version renamed/removed some icons (`Twitter`, `Youtube`) that your code uses

## Verified
- `npm run build` completes successfully, all 41 routes statically generated
- Production server smoke-tested (`/`, `/blog`, `/our-work`) — 200 responses, correct titles, image paths resolve

## Known follow-ups worth doing
- `@supabase/supabase-js` is in `package.json` but unused in source — safe to remove if you don't need it
- Consider migrating `<img>` tags to `next/image` for automatic optimization (not done here, to keep behavior identical to the original)
- Run through the site manually to double check scroll-to-anchor behavior (`/#contact` style links) since hash routing was reimplemented manually
