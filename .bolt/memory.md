# Project memory

## Product intent & audience

- Single-page personal portfolio for "Musabbir" — developer and disaster-management researcher building geospatial and AI tools for flood response and environmental monitoring.
- Audience: recruiters, collaborators, researchers; content is edit-heavy via typed data files (`data/site.ts`, `data/projects.ts`, `data/research.ts`, `data/experience.ts`, `data/skills.ts`) so copy can change without touching components.
- Static site; no backend or data persistence needed (no Supabase).

## Brand personality & voice

- Editorial, precise, research-serious but personable; "Swiss editorial" positioning.
- No emojis, no stock photos (except the hero portrait placeholder), no lorem ipsum; placeholder copy is clearly marked with no invented statistics.
- Mono labels for metadata/section numbers reinforce a technical, map/data sensibility.

## Visual design & UX direction

- Palette: pure black/white base (light default: #FFFFFF bg, #0A0A0A ink, #E5E5E5 borders, #525252 muted; dark: #0A0A0A bg, #FAFAFA ink, #262626 borders, #A3A3A3 muted). Accents strictly limited to buttons, small tags/badges, link hovers, mockups, hero photo frame, and contact threads: cobalt #2B4EFF (primary), teal #2DD4BF, amber #F59E0B. Never big background washes; no gradients.
- Type: Inter body; Inter 800 display headings, tightly tracked, fluid clamp() sizes (oversized hero name); JetBrains Mono for small labels, numbers, tags. Hero name has a cobalt period.
- Layout: strong grid, generous whitespace, thin 1px dividers, numbered sections (01–06), max content width ~1200px, 8px consistent radii.
- Hero: two-column on desktop — name/tagline left, portrait right (below on mobile). Portrait is a black-and-white placeholder (`photoUrl` in `data/site.ts`, single source for swapping), thin border + offset cobalt outline, mono caption, entrance animation, zoom on hover.
- Sections: sticky blurred header (animated underlines, active-section highlight, full-screen mobile overlay with staggered links, theme toggle), hero, featured work (3 editorial cards with code-drawn browser mockups: pulsing teal flood shape, self-drawing agent diagram, alumni dashboard UI), Catena 2023 research card, experience timeline, skills chips + hover-pausing marquee, about, contact CTA with copy-email toast (sonner).
- Contact section: balloon-style social links (GitHub, LinkedIn, YouTube, Email) — icons in circular discs hanging from thin colored threads (cycling cobalt/teal/amber) dropping from a horizontal rail at the top of the section. Threads are straight lines (deliberately grid-consistent; S-curved "real balloon strings" offered as an option but not requested yet). Balloons sway around their anchor at staggered speeds and lengths; hover lifts/enlarges; keyboard-accessible with labels; disabled under prefers-reduced-motion.
- Motion: 200–700ms, cubic-bezier(0.22, 1, 0.36, 1); whileInView once:true fade/translate; cobalt scroll-progress bar; mockup lift/scale on hover (tap states on mobile); magnetic primary CTA desktop-only; icon-morph theme toggle; all disabled under prefers-reduced-motion.
- A11y/perf: semantic HTML, skip-to-content, visible focus rings, 44px touch targets, WCAG AA both themes, Cmd/Ctrl+K command palette (cmdk) for section jumps and theme toggle, no heavy images, lazy-load below fold, OG/meta placeholders.
- Framework: Next.js App Router + TypeScript + Tailwind + shadcn/ui + framer-motion + lucide-react; next-themes for theming (no flash, persisted, system-respecting).

## Decisions, constraints & rationale

- All design tokens (colors, radii, spacing, animation timing) live as CSS variables at the top of the global stylesheet for easy retheming.
- Mockups and decorative elements are code-drawn (divs/SVG/CSS animations), no image files; sole image exception is the hero portrait placeholder, deliberately black-and-white.
- Contact balloon threads use straight lines to preserve the Swiss grid aesthetic; user may request curved strings later.
- See `.bolt/prompt` for global instructions: "use client" directive rules, Tailwind/shadcn/lucide-only UI stack, icon usage, and production-quality bar.
- Build and typecheck pass; page renders statically.

## Open questions & assumptions

- Real content still placeholder: email, GitHub/LinkedIn/YouTube URLs, 2023 Catena paper title, real portrait (swap `photoUrl` in `data/site.ts`), experience bullet points, alumni platform details.
- Mobile menu overlay behavior, mockup animations, and the new contact balloon threads/sway not yet visually verified in a browser — needs a preview pass.
- Case-study links ("View case study") have no destinations yet; assume anchors or future pages.
- Exact experience dates: Zepto Apps ≈2.5 years, Aemers Admission LLC ≈1 year — confirm precise ranges.
- Whether straight threads suffice or user wants curved/hand-drawn balloon strings.