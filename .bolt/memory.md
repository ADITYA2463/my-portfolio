# Project memory

## Product intent & audience

- Cinematic, movie-inspired personal portfolio for Aditya Bhadane, backend/SAP engineer; targets recruiters, collaborators, and hiring managers.
- Sections: Hero, About, Skills, Experience timeline, Projects, Education/Achievements, Resume, Contact — each treated as a "movie scene".
- Goal: premium experience ("not just a portfolio"), not a generic template.

## Brand personality & voice

- Dark vigilante/superhero aesthetic; bold, confident, editorial voice.
- Uppercase cinematic headings ("ENGINEERED TO BUILD.", "THE FOUNDATION.", "LET'S BUILD SOMETHING EXTRAORDINARY.").
- Copy grounded strictly in real credentials; no invented experience, outcomes, or skill percentages.

## Visual design & UX direction

- Premium red-and-black identity; red glowing CTAs, red light sweeps, red active-nav indicator; avoid generic gradients and excessive rounded cards.
- Motion system: GSAP ScrollTrigger + Framer Motion + Lenis smooth scrolling; parallax layers, alternating left/right element drift, horizontal pinned project showcase, word-by-word text reveals, floating particles.
- Mask-reveal portrait: user's real portrait with a black vigilante eye-mask silhouette overlay that dissolves on scroll into view. Overlay must clearly read as Batman-inspired eye-mask (first attempt too faint/blocky, rejected); face/features unaltered.
- All animations gated by `prefers-reduced-motion`; skippable cinematic intro; mobile-optimized to avoid GPU-heavy effects.
- Minimal floating navbar (logo "ADITYA", 7 links): transparent → dark glassmorphism on scroll; cinematic hamburger on mobile; smooth scroll to sections.
- Responsive phones → ultra-wide; lazy loading, no layout shifts.

## Decisions, constraints & rationale

- Framework is Vite + React (not Next.js as spec suggested); React/Tailwind/Lucide only, no extra UI/icon packages.
- Displayed name is "Aditya Bhadane" (dropped "Narendra") everywhere.
- Contact: "+91 7020269349" is the user's WhatsApp number — "Start a conversation" CTA and contact link open a WhatsApp chat via wa.me deep link.
- Contact form prepares a prefilled email update addressed to the user (visitor presses Send in their email app); honest UX — no backend/email service connected yet, never fakes successful send.
- Resume PDF ("Resume ABAP.pdf") not available; buttons open/download web resume profile until real file provided.
- Project links are clearly marked placeholders; no invented GitHub URLs. Real links: LinkedIn (aditya-bhadane-763845286), GitHub (ADITYA2463), email abhadane2406@gmail.com, WhatsApp +91 7020269349.
- Five user-provided reference images used as imagery; no stock photos.
- Intro sequence is session-only (plays once per session).
- Project content fixed: Siemens Energy (SAP S/4HANA, ABAP/CDS/RAP/OData), Lecture Management System (Java/Spring Boot/AWS), SmartAgri (Bi-LSTM crop price forecasting).

## Open questions & assumptions

- Awaiting real "Resume ABAP.pdf" to replace web resume fallback.
- Awaiting actual GitHub/project URLs to replace placeholders.
- User asked for form updates "sent via mail" — currently implemented as prefilled email draft; may need a real email service/backend (e.g. form service) if automatic sending is expected.
- Possible further tuning of mask-reveal overlay strength/placement after user review.