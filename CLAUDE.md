# CLAUDE.md — Frontend Website Rules

## Always Do First
- **Invoke the `frontend-design` skill** before writing any frontend code, every session, no exceptions.

## Reference Images
- If a reference image is provided: match layout, spacing, typography, and color exactly. Swap in placeholder content (images via `https://placehold.co/`, generic copy). Do not improve or add to the design.
- If no reference image: design from scratch with high craft (see guardrails below).
- Screenshot your output, compare against reference, fix mismatches, re-screenshot. Do at least 2 comparison rounds. Stop only when no visible differences remain or user says so.

## Project Setup (Next.js 15, App Router, TypeScript, Tailwind 3, Framer Motion)
- This is NOT a single `index.html` project. Code lives in `app/`, `components/`, `context/`, `lib/`, `data/`.
- Node comes from nvm: run `export NVM_DIR="$HOME/.nvm" && . "$NVM_DIR/nvm.sh"` before npm/node.
- Dev server: `npm run dev` → http://localhost:3000. If it is already running, do not start a second one. Always check with `npm run build` before finishing.
- Fonts are self-hosted via `next/font` in `app/layout.tsx`; use `var(--font-bebas)`, `var(--font-mono)`, `var(--font-body)`, `var(--font-barlow)`. Never `@import` Google Fonts.
- The project folder name contains an apostrophe: do not use `app/icon.png` (breaks the build); the favicon is `public/icon.png`.
- Legal/company data lives in `lib/company.ts`. Never invent register or VAT numbers; keep `[[placeholders]]` until David provides them.
- No tracking or third-party embeds without consent (see `lib/consent.ts`). Texts must work in DE and EN (`context/LanguageContext.tsx`).

## Screenshot Workflow
- Always screenshot from localhost: `node screenshot.mjs http://localhost:3000` (optional label as 2nd argument). Files go to `./temporary screenshots/` (auto-numbered).
- Read the PNG with the Read tool and compare specifically ("heading is 32px but should be 24px"). Check desktop (1440) and mobile (390).
- Check: spacing, font size/weight, colors (exact hex), alignment, radius, shadows, image sizing, console errors, 404s.

## Output Defaults
- Tailwind via the project config (custom `brand` colors), no CDN.
- Prefer own photos from `brand_assets/` / `public/` over stock images; no hotlinked images or videos.
- Mobile-first responsive

## Brand Assets
- Always check the `brand_assets/` folder before designing. It may contain logos, color guides, style guides, or images.
- If assets exist there, use them. Do not use placeholders where real assets are available.
- If a logo is present, use it. If a color palette is defined, use those exact values — do not invent brand colors.

## Anti-Generic Guardrails
- **Colors:** Never use default Tailwind palette (indigo-500, blue-600, etc.). Pick a custom brand color and derive from it.
- **Shadows:** Never use flat `shadow-md`. Use layered, color-tinted shadows with low opacity.
- **Typography:** Never use the same font for headings and body. Pair a display/serif with a clean sans. Apply tight tracking (`-0.03em`) on large headings, generous line-height (`1.7`) on body.
- **Gradients:** Layer multiple radial gradients. Add grain/texture via SVG noise filter for depth.
- **Animations:** Only animate `transform` and `opacity`. Never `transition-all`. Use spring-style easing.
- **Interactive states:** Every clickable element needs hover, focus-visible, and active states. No exceptions.
- **Images:** Add a gradient overlay (`bg-gradient-to-t from-black/60`) and a color treatment layer with `mix-blend-multiply`.
- **Spacing:** Use intentional, consistent spacing tokens — not random Tailwind steps.
- **Depth:** Surfaces should have a layering system (base → elevated → floating), not all sit at the same z-plane.

## Hard Rules
- Do not add sections, features, or content not in the reference
- Do not "improve" a reference design — match it
- Do not stop after one screenshot pass
- Do not use `transition-all`
- Do not use default Tailwind blue/indigo as primary color
