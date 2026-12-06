# 23Labs Design System

Source of truth for the visual language established on the homepage and applied
site-wide. All values live as CSS custom properties in `app/globals.css` (`:root`).
Change a token there, not in an individual component, to adjust the system.

## Typography

Font family: Poppins (loaded in `app/layout.tsx`, weight 400 only is used anywhere
on the site — **no bold or semibold text**).

| Token | Value | Used for |
|---|---|---|
| `--h1-size` | `clamp(34px, 3.4vw + 20px, 52px)` | Page/hero H1 |
| `--h2-size` | `clamp(28px, 1.9vw + 16px, 40px)` | Section H2 |
| `--h2-color` | `#171717` | H1/H2 text |
| `--h2-weight` | `400` | |
| `--h2-line-height` | `1.15` | |
| `--h2-letter-spacing` | `-0.025em` | |
| `--h3-size` | `clamp(18px, 0.3vw + 17px, 20px)` | Card titles, process-step titles |
| `--h3-color` | `#171717` | |
| `--h3-line-height` | `1.35` | |
| `--eyebrow-size` | `clamp(12px, 0.2vw + 11.5px, 13px)` | Small uppercase labels (`.mono`) |
| `--eyebrow-color` | `#666666` | |
| `--eyebrow-letter-spacing` | `0.1em` | |
| `--eyebrow-line-height` | `1.4` | |
| `--desc-size` | `clamp(15px, 0.3vw + 14px, 17px)` | Supporting description under a heading (`.lead`) |
| `--desc-color` | `#555555` | |
| `--desc-line-height` | `1.6` | |
| `--desc-max-width` | `650px` | Applied per-section where a description needs wrapping control |
| `--body-size` | `clamp(15px, 0.15vw + 14.5px, 16px)` | Card/paragraph body copy |
| `--body-color` | `#444444` | |
| `--body-line-height` | `1.7` | |
| `--label-size` | `14px` | Small labels, dates, categories, numbered badges |
| `--label-color` | `#777777` | |

Spacing between typographic elements:

| Token | Value | Gap |
|---|---|---|
| `--type-eyebrow-gap` | `20px` | eyebrow → heading |
| `--type-heading-desc-gap` | `16px` | heading → description |
| `--type-desc-content-gap` | `clamp(28px, 4vw, 48px)` | description → section content |
| `--type-para-gap` | `20px` | paragraph → paragraph |

Headings always wrap naturally (no forced `<br>`s); each section's own `max-width`
(in `ch` units) controls line balance, not the font-size tokens above.

## Colour

| Token | Value | Role |
|---|---|---|
| `--paper` | `#f3f1ee` | Default page/card background (warm off-white) |
| `--paper-2` | `#ece9e4` | Alternating-section background, same warm family, one step darker |
| `--card` | `#f3f1ee` | Card surfaces (flat — same tone as the page, distinguished by a border, not elevation) |
| `--ink` | `#18181b` | General text (effectively the same near-black as `--h2-color`/`--h3-color`) |
| `--ink-soft` | `#52525b` | Secondary text in places not yet migrated to `--body-color`/`--desc-color` |
| `--accent` | `#2563eb` | The one blue — primary buttons, links, hover states. Used sparingly, never as a section background |
| `--accent-dark` | `#1d4ed8` | Hover/active state for `--accent` |
| `--line` | `#e7e7e4` | Subtle component-level borders (cards, list rows) |
| `--home-line` | `rgba(0, 0, 0, 0.82)` | Bold divider lines between major sections (homepage + the bordered editorial grids) |
| `--foot-bg` | `#0a0a0d` | Footer only — the one intentionally dark surface on the site |

## Layout

| Token | Value |
|---|---|
| `--maxw` | `1400px` — the one content-container width, used by `.wrap`/`.container` everywhere |
| `--pad` | `clamp(20px, 4vw, 60px)` — horizontal gutter paired with `--maxw` |
| `--sec-pad` | `clamp(56px, 9vw, 104px)` — vertical section padding |

`.home-wrap` is now numerically identical to `.wrap`; it's kept as an additional
class on homepage sections for historical clarity but doesn't need to be added to
new markup — `.wrap` alone is sufficient everywhere, including the shared `Navbar`.

## Components

- **Buttons** (`.btn`, `.btn-primary`, `.btn-ghost`, `.btn-light`): `border-radius: 0`
  globally. Primary = solid `--accent` fill, white text. Secondary = outlined,
  transparent background. Consistent height/padding regardless of page.
- **Corners**: every component on the site uses `border-radius: 0` except literal
  circles (`50%` — numbered badges, icon circles). There are no other rounded
  elements anywhere in `globals.css`.
- **Shadows**: none exist anywhere in the stylesheet. Elevation is communicated
  with a 1px border, never a shadow.
- **Cards** (`.service-card`, `.industry-card`, `.proc-card`, `.blog-body`,
  homepage `.home-cell`): flat, bordered, no background distinct from the page,
  title/body text pointed at the `--h3-*`/`--body-*` tokens above.
- **Eyebrow labels** (`.mono`): the only eyebrow style site-wide. Uppercase,
  `--eyebrow-*` tokens, never blue. `.hero-badge` (the old blue-dot eyebrow
  variant) has been fully removed from every real page — see "Design
  consistency rules" below for the pass that retired it.
- **Nav & Footer**: one shared `Navbar`/`Footer` component pair, rendered once in
  `app/layout.tsx`. Solid `--paper`-toned bar, permanent 1px bottom border,
  square dropdown panels, no blur/shadow.

## Design consistency rules (the hero/heading/CTA/highlight system)

This section is the source of truth for page anatomy, hero layout, section
headings, the one-blue-phrase highlight rule, buttons/CTAs and copy style.
Where anything above conflicts with this section, this section wins — it
documents the pass that unified what had become three different hero
layouts, inconsistent highlight usage, six-plus CTA button labels and two
competing closing-CTA components.

### Page anatomy

Fixed block order (a page may skip a block, never reorder):
Hero → proof strip (optional) → problem/context → what we do → how it
works (process steps) → proof → FAQ (optional) → related links (optional)
→ closing CTA → footer.

### Hero — one component, `components/sections/DetailPageHero.tsx`

Every hero on the site renders through this one component: centred,
`--paper-2` background, a `--home-line` bottom divider, content capped at
720px. Props: `eyebrow` (required, 1-3 words), `title` + `highlight`
(required — see highlight rule below), `description`, optional
`breadcrumb` (case studies only — a small link row above the eyebrow),
optional `primaryCta`/`secondaryCta` (omitted entirely for Contact, Legal
and blog articles). `Highlighted` (`components/ui/Highlight.tsx`) does the
actual wrapping: it finds `highlight` as a substring of `title` and wraps
just that phrase in `<span className="em">`, so the phrase can sit
anywhere in the sentence, not only at the end.

The hero never carries a media image. Every hero that previously had one
(Solution detail, Location detail, New Zealand) had it removed as part of
unifying the layout — losing the image is the direct cost of "one hero
everywhere."

### Section headings — `components/ui/SectionHeading.tsx`

Every section heading except the hero H1 and the closing CTA's H2 goes
through this component: optional `eyebrow`, `title`, optional `body`.
Always centred (`.sec-head` has no left-aligned variant any more — the
`align` prop was removed, since centring was already unconditional at the
CSS level and the prop was dead). Card/paragraph text inside a section
stays left-aligned; only the heading block itself is centred.

**Split-section exception**: a genuine image-beside-copy layout (About's
story/media split, Home's "Why 23Labs") keeps its own left-aligned
heading and copy, capped at 2 per page. A heading-beside-copy layout with
no image is not this exception and should use the centred `SectionHeading`
instead (the industries hub's old "Our story"-style headings were
converted, not exempted).

An inline "View all X" link that used to sit beside a section H2
(`.home-sec-head-row`) now sits centred below the section's content
instead, via the `.home-view-all` class.

### The highlight rule

- **H1**: always exactly one `<span className="em">` phrase (via
  `DetailPageHero`'s required `highlight` prop).
- **Closing CTA H2**: always exactly one (via `ClosingCta`'s required
  `highlight` prop).
- **Every other H2/H3**: none. `SectionHeading` has no highlight prop at
  all any more — it was removed, not just left unused, so a future page
  can't accidentally reintroduce one.
- The phrase is 1-4 words, a complete phrase, not Title Case, never the
  company name.
- `scripts/check-highlight-rule.mjs` (`npm run check:highlights`, needs
  `npm run build && npm run start` first) crawls every URL in the live
  sitemap and fails if any H1 doesn't have exactly one `.em`, or any
  non-closing-CTA H2/H3 has one.
- The 39 individual blog post H1s are not hand-curated with a specific
  highlight phrase — `app/blog/[slug]/page.tsx` derives one
  deterministically from the post's own title (its last 2-4 words). This
  keeps the rule mechanically satisfied without requiring an editorial
  pass over every post; flagged for an editor to review/improve later if
  wanted.

### Closing CTA — `components/sections/ClosingCta.tsx`

The one closing-CTA component (merges the former `FinalCta.tsx` and
`CtaSection.tsx`, both deleted). Centred, `--paper-2` background, bordered
box, one highlighted phrase in the H2, one-sentence `body`, a single
button defaulting to label `"Let's talk"` → `/contact` (both overridable,
e.g. the enquiry-form deep link `/contact#enquiry` on solution pages).
Used on every page except Contact and Legal (`/privacy-policy`,
`/security` — both now end with their last content section, no CTA band).

### Buttons and approved labels

Three styles only: primary (solid), secondary (outlined, never alone),
text link (`--accent` + arrow). Approved, consistent labels now in use:

- Header nav and every closing CTA: **"Let's talk"** → `/contact`
- Hero primary on Home, every service page, every industry page
  (including the 3 cluster pages and both new industries) and every
  location page: **"Book a workflow review"** → `/workflow-review`
- Case-study / proof-section links: **"Discuss a similar project"**
- Portfolio: **"See our work"** (Home hero secondary)
- Listing "view all" links: **"View all case studies"** / **"View all
  articles"** / **"View all industries"** / **"View all services"**

Retired entirely: "Talk to us", "Start a conversation", "Book a discovery
call", "Discuss a workflow to automate" and the other bespoke per-service
CTA labels, "All case studies", "All industries", "Let's Talk" (Title
Case, was the homepage's own outlined button directly under the header's
solid one — now one solid "Book a workflow review" in the hero).

### Copy style

Sentence case everywhere (headings, buttons, nav, labels); no trailing
full stops on headings; "and" not "&" in visible copy; "Success stories"
as the collective noun (a single item is a "case study"); blog is
"Insights" everywhere, including every section that lists posts
(homepage, individual article pages' related-articles block).

**One process-step set**: `lib/data.ts`'s `howWeWorkSteps` ("Understand
the workflow / Agree a practical approach / Build and integrate / Support
and improve") is the one generic "how we work" explainer, used on Home,
About, the industries hub and every industry detail page. It replaced
About's separate "Discover/Map/Build/Optimise" framework and the
industries hub's own Title-Case step set. A service or solution's own
`engagement`/`approach` steps are real, differentiated content describing
that specific offering's process and are deliberately *not* folded into
this generic set.

## Homepage-specific patterns

A few treatments exist only on the homepage, via `.home-*` classes, and were a
deliberate design choice rather than something every page needed:

- The bordered multi-column "cell grid" (`.home-cell-grid`) used for What We
  Build / Built for businesses that are growing / Selected work / Insights.
- The diagonal clip-path image treatment (`.home-why-media`) for Why 23Labs
  (one of the two split-section exceptions on this page, alongside About).

The homepage's own "How we work" section no longer has a bespoke 2-column
layout (`.home-process-*`) — it now renders through `ProcessSection`, the
same numbered-card component every other page's process steps use, which
also centres its heading per the rule above.

These were intentionally not forced onto every other page's layout — the brief
was to standardise the *visual language* (type, colour, spacing, corners), not
to restructure every page into the homepage's specific section shapes.

## Tool and form components (added via the growth/SEO workstream)

These were built after the pass above, inside the existing token system —
no new colours, radii, shadows or fonts were introduced for them:

- **Automation savings calculator** (`/tools/automation-savings-calculator`,
  `.calc-*` classes in `app/globals.css`): inputs, scenario buttons and the
  results panel all use the same `--line`/`--ink`/`--paper-2` tokens and
  `border-radius: 0` as every other card and input on the site.
- **Contact form** (`.contact-form` and related classes): a real working
  enquiry form again (see `docs/RELEASE_READINESS.md` for the history —
  it existed, was removed in a redesign pass, and has been rebuilt). Its
  input/textarea styling already matched this design system's underlined,
  no-border-radius field treatment before and after the rebuild. The one
  genuine fix made while reviving it: its `:focus` rule was setting
  `outline: none` with no replacement, silently defeating this system's
  global `:focus-visible` outline (§ above the Typography section in
  `globals.css`) for every field inside a `.contact-form` — including the
  new service `<select>`, which that global rule didn't cover at all
  before this fix. Both are now fixed; `select` styling otherwise follows
  the same input treatment, with a small CSS-only dropdown arrow (no new
  asset).

## Outstanding / not covered in this pass

- A long tail of page-specific component classes (the Calendly booking
  section, location-page and solution-page specific cards, case-study
  outcome/workflow blocks) still use `--ink-soft`/`--ink-faint` directly
  rather than the new `--body-color`/`--label-color` tokens.
- `--line` (subtle component borders) was left as-is rather than unified with
  the bolder `--home-line` used for homepage section dividers.
- **Contact page layout**: rule says the enquiry form and the Calendly
  booking widget should sit side by side; they're still stacked (form,
  then booking). Not restructured in this pass — flagged, not fixed.
- **Cards and grids**: the four-card-type rule (feature/proof/article/
  process-step, no orphans) was not audited page by page. One known
  orphan: `ServiceLandingPage`'s "You might also need" related-services
  grid can render 3 items in what reads as a 2-up layout on some pages.
  Spot-checked via screenshots, not exhaustively swept.
- **Blog post H1 highlights** are derived programmatically (see "The
  highlight rule" above), not hand-curated per post.
- **Case study "results row" (3 key numbers)**: not added. None of the 4
  published case studies have clean, already-approved 3-number summary
  data to populate it without inventing figures, so the block was
  skipped rather than filled with placeholder numbers.
- `npm run check:highlights` (new) passed on all 93 sitemap URLs as of
  this pass; `npm run qa:screenshots` was run and visually reviewed for
  Home, About, one service detail, the Industries hub, Recruitment,
  Success stories (/work), one case study, the Blog hub, one article,
  Contact, Melbourne and Privacy. Not every one of the 102 routes was
  individually screenshotted — only one page per distinct template.
