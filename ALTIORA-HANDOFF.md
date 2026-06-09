# Altiora Website — Strategic Handoff Document

**Session date:** 2026-06-09  
**Status:** Strategy finalized. No code written. Ready for implementation.

---

## 1. Repository Snapshot

**Stack:** Next.js 15 · React 19 · TypeScript · Tailwind CSS v4 · App Router  
**Package manager:** pnpm  
**Fonts:** Nacelle (custom, in `/public/fonts/`) + Inter (Google Fonts)  
**Animations:** AOS (Animate On Scroll)

### Current file structure (relevant files only)

```
app/
  layout.tsx                        root layout, mounts header globally
  (default)/
    layout.tsx                      mounts footer, initialises AOS
    page.tsx                        homepage — composes section components
  (auth)/
    layout.tsx
    signin/page.tsx
    signup/page.tsx
    reset-password/page.tsx
  css/
    style.css                       main entry, imports Tailwind
    additional-styles/theme.css     fonts, typography scale, keyframe animations
    additional-styles/utility-patterns.css   .btn, form inputs

components/
  ui/
    header.tsx                      nav bar (currently: Sign In / Register only)
    footer.tsx                      4-column SaaS footer (all placeholder links)
    logo.tsx                        logo wrapper — needs Altiora asset
  hero-home.tsx                     hero (currently: centered, video modal)
  features.tsx                      features grid
  workflows.tsx                     workflows section
  testimonials.tsx                  testimonials / masonry
  cta.tsx                           bottom CTA
  modal-video.tsx                   video modal
  page-illustration.tsx             background SVG illustration
  spotlight.tsx                     spotlight effect

utils/
  useMasonry.tsx
  useMousePosition.tsx              likely needed for any cursor effects

public/
  fonts/                            nacelle-*.woff2 (4 weights)
  images/                           15 assets (SVGs, PNGs, JPGs — all template placeholders)
  videos/video.mp4                  template placeholder video
```

---

## 2. What to Keep, Remove, and Build

### Keep (repurpose)

| File | Action |
|---|---|
| `app/(default)/page.tsx` | Rewrite — becomes new homepage |
| `components/hero-home.tsx` | Rewrite — new split/worldview hero |
| `components/features.tsx` | Rewrite — becomes "What Altiora Solves" |
| `components/testimonials.tsx` | Rewrite — becomes "Selected Results" |
| `components/cta.tsx` | Rewrite — becomes bottom CTA with business CTAs |
| `components/ui/header.tsx` | Full rewrite — new nav structure |
| `components/ui/footer.tsx` | Full rewrite — Altiora links and brand |
| `components/ui/logo.tsx` | Swap asset only |
| All CSS files | Keep — add navy color token, update variables |
| All fonts | Keep — Nacelle + Inter are appropriate |
| `utils/useMasonry.tsx` | Keep — results/proof section may use it |
| `utils/useMousePosition.tsx` | Keep — subtle cursor effects if used |

### Remove

| File | Reason |
|---|---|
| `app/(auth)/signin/page.tsx` | No user accounts in this model |
| `app/(auth)/signup/page.tsx` | No user accounts |
| `app/(auth)/reset-password/page.tsx` | No user accounts |
| `app/(auth)/layout.tsx` | Entire auth group retired |
| `components/workflows.tsx` | Replaced by "How We Work" section |
| `components/modal-video.tsx` | No video modal in new structure |
| `public/videos/video.mp4` | No video in new structure |
| `app/api/hello/route.ts` | Placeholder stub — delete or repurpose for contact form later |

### Build from scratch

| File | What it is |
|---|---|
| `app/(default)/services/page.tsx` | Full services page (4 engagement types) |
| `app/(default)/about/page.tsx` | Victoria / Control Tower page |
| `app/(default)/articles/page.tsx` | Articles index |
| `app/(default)/articles/[slug]/page.tsx` | Individual article pages |
| `app/(default)/contact/page.tsx` | Contact / booking page |
| `components/founder.tsx` | Founder credibility section (homepage) |
| `components/how-we-work.tsx` | Diagnose → Decide → Deploy section |
| `components/engagements.tsx` | Ways to work together (4 engagement types) |

**Hold for later (needs content first):**
- Case studies / Flight Log page — do not build placeholder
- `cases.html` equivalent — only build when real client results are ready

---

## 3. Core Positioning

**One-sentence positioning:**  
> Altiora helps ambitious companies adapt, expand, and execute with strategies designed for the real conditions of the markets they operate in.

**Strategic pillar:**  
> "Growth doesn't happen in a vacuum. Different markets operate differently."

**Supporting copy lines (approved):**
- Built across New York, Singapore, Dubai, and Florida.
- Different markets reward different playbooks.
- Companies don't fail because they lack ideas. They fail when execution can't keep up with ambition.
- Strategy only matters when it survives contact with the real world.
- Altiora closes the gap between strategy and execution.

---

## 4. Tone and Theme Direction

### Aviation / travel theme: REDUCED, NOT REMOVED

**Keep:**
- Movement, routes, navigation as metaphors
- Internationality as credibility signal
- "Flight path" as occasional accent language
- Subtle departure-board visual inspiration (texture only, not structure)

**Avoid:**
- Gates, terminals, runways as section labels
- Airport-sounding CTAs ("File Your Flight Plan") as primary actions
- Any copy that evokes airport stress (delays, queues, lost luggage)
- Gimmick-first design choices that distract from the business message

### Tone overall
Premium consulting. Direct. Worldly. Victoria's voice — not a brand voice committee.  
Think: McKinsey confidence + founder authenticity + international perspective.

---

## 5. Navigation Structure

```
Logo  |  Services   How We Work   About   Articles  |  [Work with Victoria →]
```

**Services dropdown (if used):**
- Strategic Audit
- Market Entry & GTM
- Execution Sprint
- AI & Systems

**No dropdown alternative (simpler, recommended for launch):**  
Single "Services" link → `/services` page that covers all four engagement types.

**Mobile:** Hamburger → full-screen overlay, stacked links.

---

## 6. Revised Sitemap

```
altiora-us.com/
│
├── /                           Homepage
├── /services                   How Altiora works + 4 engagement types
├── /about                      Victoria — founder story, background, mission
├── /articles                   Articles index (thought leadership + SEO)
│   └── /articles/[slug]        Individual article pages
├── /contact                    Book a Strategic Audit / get in touch
└── /privacy-policy             Keep as-is
```

**Retired from original strategy:**
- `agents.html` — AI services are now one of four engagement types under `/services`, not a standalone page
- `sky-code.html` (Altiora Labs) — defer; not part of core site at launch
- `cases.html` — defer until real case study content exists
- `departure-board.html` — merged into homepage as subtle visual element only

**Vectora Media:** Referenced in footer as sister brand with external link to `vectora.media`. Not in primary navigation.

---

## 7. Homepage Section Structure

### Section 1 — Hero
**Goal:** State the worldview. Establish Victoria's perspective immediately.  
**Layout:** Large headline, 1–2 sentence subhead, single primary CTA.  
**No services list. No bullet points. No video.**

```
Headline:
  "Growth doesn't happen in a vacuum."
  "Different markets reward different playbooks."

Subhead:
  "Altiora works with ambitious companies to close the gap between
   strategy and execution — across markets, categories, and growth stages."

CTA (primary):   Work with Victoria →
CTA (secondary): See how we work
```

Subtle visual: dark background, large Nacelle type, optional minimal motion element (route lines, not a departure board).

---

### Section 2 — Founder Credibility
**Goal:** Victoria is the product. Establish this early.  
**Layout:** Photo (left) + bio/credentials (right), or full-bleed with overlay text.

```
Eyebrow: "Who you're working with"

Headline: "Victoria [Last Name]"
Sub-headline: "Founder, Altiora"

Body:
  Short paragraph — her background: analytics, marketing, operations,
  AI implementation. Built across New York, Singapore, Dubai, and Florida.

Credential markers (4–6 items):
  - Markets worked in: US · UAE · Singapore · Europe
  - Disciplines: GTM · Operations · AI Implementation · Digital Marketing
  - [Other credibility signals when available: companies, results, publications]

CTA: "About Victoria →" → /about
```

---

### Section 3 — What Altiora Solves
**Goal:** Client recognises their problem here.  
**Layout:** 4–5 problem statements, icon or minimal graphic per item.

```
Headline: "Where ambition meets friction"

Problems (pick 4–5 from):
  - Entering a new market without a clear playbook
  - Growth that's outpaced the systems keeping it running
  - A strategy that made sense on paper but stalled in execution
  - Marketing spend with no clear return or direction
  - AI tools adopted without a workflow to support them
  - An operations layer that breaks every time the team scales
```

No airport language in this section. Plain, direct problem framing.

---

### Section 4 — How We Work
**Goal:** Reduce anxiety about the engagement process. Show structure.  
**Layout:** 3-step horizontal or vertical flow.

```
Headline: "How Altiora works"
Optional subhead: "Every engagement starts with clarity."

Step 1 — Diagnose
  "We map where you are, where you want to go,
   and what's actually standing in the way."

Step 2 — Decide
  "You get a clear plan — markets, priorities, sequencing.
   No 80-slide decks. A decision framework you can act on."

Step 3 — Deploy
  "We work alongside your team to execute.
   Strategy that survives contact with the real world."
```

---

### Section 5 — Ways to Work Together
**Goal:** Make it easy to self-select an entry point.  
**Layout:** 4 cards or rows, each with a name, 1-line description, and CTA.

```
Headline: "Ways to work together"

1. Strategic Audit with Victoria
   "A focused session to diagnose your biggest growth bottleneck
    and leave with a prioritised action plan."
   CTA: Book a Strategic Audit →

2. Market Entry & GTM Roadmap
   "For companies entering a new market or relaunching in one.
    Research, strategy, sequencing, and execution support."
   CTA: Discuss Expansion →

3. Execution Sprint
   "Short-term, high-intensity engagement to unblock a specific
    project — launch, campaign, ops fix, or hiring plan."
   CTA: Start with a Diagnostic →

4. AI & Systems Implementation
   "Custom AI agent builds, automation workflows, and toolstack
    design for teams ready to operate at a different scale."
   CTA: Discuss AI Readiness →
```

---

### Section 6 — Selected Results
**Goal:** Proof. Numbers where available. Qualitative outcomes where not.  
**Layout:** 2–4 result cards or a simple testimonial grid.

```
Headline: "Selected results"
Optional subhead: [leave blank until content is confirmed]

Format per result:
  - Metric or outcome (bold)
  - Context (1 sentence)
  - Market / sector (label)

Placeholder structure — populate with real data before launch.
Do NOT use fake metrics.
```

---

### Section 7 — Articles Preview
**Goal:** Surface thought leadership. Supports SEO.  
**Layout:** 2–3 most recent article cards with title, category, and read link.

```
Headline: "Perspectives"
Optional subhead: "Research, frameworks, and observations from the markets Altiora works in."

Article card contains:
  - Category tag (e.g. "Market Entry", "AI & Ops", "GTM")
  - Article title
  - 1-sentence description
  - "Read →" link

CTA below grid: "All articles →" → /articles
```

---

### Section 8 — Bottom CTA
**Goal:** Final conversion point on every page.  
**Layout:** Full-width dark section, headline + single CTA.

```
Headline: "Ready to close the gap?"
Subhead (optional): "Most engagements start with a single conversation."

CTA (primary): Work with Victoria →   → /contact
```

Avoid: "File Your Flight Plan." Use the direct CTA.

---

## 8. Articles / Insights Architecture

### Routes
```
/articles                       Index — paginated list of all articles
/articles/[slug]                Individual article
/articles/category/[category]   Optional — filtered by category
```

### Article page metadata (per article)
```typescript
// Suggested frontmatter / metadata shape
{
  title: string
  slug: string
  description: string           // used for meta description + card preview
  publishedAt: string           // ISO date
  category: string              // e.g. "Market Entry" | "GTM" | "AI & Ops" | "Operations"
  tags: string[]                // optional, for future filtering
  author: "Victoria [Last Name]"
  readTime: string              // e.g. "6 min read"
  featured: boolean             // surfaces on homepage preview
}
```

### Implementation approach
Use **MDX files** in `/content/articles/[slug].mdx` — no CMS needed at launch, easy to migrate later.  
Next.js App Router supports MDX natively with `next-mdx-remote` or `@next/mdx`.

Each article page should include:
- SEO meta tags (title, description, OG image)
- Author attribution: Victoria's name + link to `/about`
- Category tag + link to `/articles/category/[category]`
- Estimated read time
- Internal CTA block at article end (links to relevant service or `/contact`)
- Related articles (optional at launch — can be 2 hardcoded picks initially)

### Article index page
- List all articles sorted by date descending
- Show category filter tabs (or simple tag links)
- Featured article (first or manually flagged) gets larger card treatment
- Pagination or "load more" — pagination preferred for SEO

---

## 9. CTA Language Reference

| Context | Primary CTA | Secondary CTA |
|---|---|---|
| Homepage hero | Work with Victoria → | See how we work |
| Services page | Book a Strategic Audit → | — |
| About page | Work with Victoria → | — |
| Article end | [Relevant service CTA] | All articles → |
| Bottom of every page | Work with Victoria → | — |
| Contact page | — (is the destination) | — |

**Retired CTAs:** "File Your Flight Plan", "Check Your Departure Time", "Browse Terminals", "Register", "Sign In"

**Occasional accent use only (not CTAs):**
- "Your next market is waiting."
- "Chart a different course."
- "See the full route →" (on services overview)

---

## 10. Open Decisions Before Build Starts

These must be resolved before implementing the listed sections:

| Decision | Blocks |
|---|---|
| What does "Work with Victoria" link to? (Calendly / Typeform / contact page form) | Every CTA on the site |
| Victoria's last name, photo, bio copy | Section 2 (Founder), /about page |
| Navy color hex value (to add to theme.css) | All styling |
| Altiora logo asset ready? | header.tsx, footer.tsx, logo.tsx |
| Are any real client results / metrics available? | Section 6 (Results) |
| Any articles ready to publish at launch? | Section 7 (Articles preview) |
| Vectora Media — what is the relationship? (sister brand / subsidiary) | Footer copy, /services mention |
| Altiora Labs / sky-code.html — include or defer? | Nav, sitemap |

---

## 11. Suggested Build Order

1. **Delete** auth pages and placeholder components
2. **Rewrite** `header.tsx` — new nav with correct links
3. **Rewrite** `app/(default)/page.tsx` — homepage with all 8 sections (placeholder copy where content missing)
4. **Rewrite** `footer.tsx` — Altiora links
5. **Build** `/about` page — Victoria section
6. **Build** `/services` page — 4 engagement types
7. **Build** `/contact` page — booking/contact form
8. **Build** `/articles` index + `[slug]` template
9. **Add** first article(s) in MDX
10. **Polish** — color tokens, mobile, SEO metadata

---

*This document represents the full strategic output of the pre-build planning session. No code has been written. All decisions above are confirmed unless marked as open.*
