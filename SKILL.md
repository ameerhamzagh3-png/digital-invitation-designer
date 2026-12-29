---
name: digital-invitation-designer
description: Plan, design, build, redesign, and audit premium digital wedding and event invitations, invitation templates, Save the Dates, opening pages, envelope reveals, and RSVP experiences. Use when creating new invitation styles, formats, versions, or variants; comparing reference templates; designing wax-seal, curtain, gate, book, ticket, scratch, or other opening choreography; generating an asset plan; or implementing a phone-first invitation in an existing web project. Produces original art direction, variant matrices, asset packs, staged implementation, and honest visual QA instead of generic recolours or one-shot landing pages.
---

# Digital Invitation Designer

Create invitations that feel like designed stationery and a small ceremony, not ordinary websites squeezed into a phone frame.

The quality bar comes from four things working together:

1. **Original art direction** — a named visual world with its own materials, motifs and illustration style.
2. **A consistent asset family** — cover, seal, venue, attire, frames, textures and RSVP artwork belong together.
3. **Typography and restraint** — large ceremonial type, short lines, generous whitespace, few cards.
4. **Choreography** — a staged opening ritual and purposeful interactions, not scattered fade-ins.

## Non-negotiables

- **Originality:** A reference may inform structure, quality level and interaction ideas. Never copy a competitor's name, wording, artwork, monogram, illustrations, textures, frames, or exact composition. If the user asks for an “exact copy,” build an original near-equivalent and say so plainly.
- **No fake luxury:** Do not present CSS gradients, emoji, stock icons, or a palette change as finished artwork. If assets are missing, name the missing slots and either create/commission original assets or stop at an honest placeholder stage.
- **No one-shot mega-build:** Plan first, approve the cover/hero visually, then build sections and interactions in stages.
- **Phone first:** Design at 360, 390 and 430 px. Desktop is a centred phone column or framed demo, not a widened website.
- **Real actions only:** Every button must work or be honestly labelled. No dead registry, fake booking, sample bank details, or demo RSVP presented as saved.
- **Preview before live:** When working in a project with a preview rule, build on a preview branch/route and do not merge or deploy live without explicit approval.
- **Honest reporting:** Report visual, interaction, build and deployment checks as PASS, FAIL, or NOT TESTED. Never claim a screenshot, device test, payment, RSVP save, or deployment that was not verified.

## Choose the mode

Infer the mode from the request. Ask only when a missing choice would materially change the work.

| Mode | Use when | Output |
|---|---|---|
| **Plan** | User wants ideas, styles, formats, or a new collection | Design brief + 3–6 variant cards + recommendation |
| **Variant** | User wants another version of an existing design | Variant matrix showing what changes and what stays |
| **Opening only** | User asks for a cover/opening page | Opening concept, layers, timeline, assets, implementation |
| **Build** | User asks to create it in a project | Staged implementation with preview and QA |
| **Redesign** | Existing invitation feels generic or broken | Audit, gap analysis, revised art direction, staged fixes |
| **Audit** | User asks why a template works or fails | Teardown of structure, design system, interactions, flaws |

If the user gives a long brief, treat it as the spec. If they give a one-liner, make sensible assumptions, state them briefly, and proceed. Do not stall with a questionnaire when a strong default exists.

## Workflow

### 1. Inspect before designing

When working in an existing project:

- Read project instructions, README, package file, routes, invitation components, data model, fonts, global CSS and asset folders.
- Identify the current demo route, guest route, RSVP backend, catalog/design registry and deployment/preview method.
- Note what must be preserved: brand, pricing, routes, database, checkout, admin, existing designs.
- Check git status and branch. Never overwrite unrelated user work.
- Reuse the existing stack and components where they are sound; replace the visual system where it is generic.

When planning without a project, skip code inspection and produce the brief/variants.

### 2. Write the design brief

Use `assets/design-brief-template.md`. Lock these before building:

- Event type, couple/hosts, date, venue, city, language(s), cultural/religious requirements.
- Format: full invitation, Save the Date, RSVP-only, multi-event, bilingual, QR landing, demo, or reel/story cover.
- Audience and guest journey: how the link is received, what guests must do, deadline, plus-one/children policy.
- Mood in three words, colours to use/avoid, motifs, materials, illustration style.
- Opening ritual, music, sections, RSVP complexity.
- Asset source: supplied, licensed, generated, illustrated, SVG/CSS, or missing.
- Constraints: deadline, budget, performance, accessibility, preview/live rules.

Leave unknown personal details as clearly marked placeholders. Never invent bank details, registry links, hotel rates, or venue facts.

### 3. Teardown references ethically

For each reference, record observations separately from inferences:

- Entry state, opening sequence, section order, navigation, sticky controls.
- Layout width, alignment, spacing, type voices, palette, button treatment.
- Asset family: textures, illustrations, frames, motifs, photography.
- Interactions: music, countdown, scratch, maps, calendar, RSVP conditional logic.
- Weaknesses: dead actions, layout shift, poor contrast, missing tap cue, sample data, language leaks.
- Transferable principles vs protected expression that must not be copied.

Name the quality mechanism. Example: “Premium because of bespoke stationery assets + script typography + slow opening + restraint,” not merely “it looks elegant.”

### 4. Generate genuinely different variants

Read `references/style-library.md` and `references/opening-library.md`.

Create 3–6 variants by changing at least three major axes. A recolour is not a new variant.

**Variant axes**

- Visual world: pearl stationery, garden estate, stained glass, Riviera watercolour, theatre, minimal editorial, destination passport, cultural celebration, etc.
- Opening: wax-seal envelope, double gates, curtains, book, ticket, arch window, lantern, scratch, frosted reveal, split panels.
- Typography: script + serif, editorial serif, modern sans, calligraphic + mono labels, bilingual pairing.
- Material: pearl, lace, silk, velvet, marble, handmade paper, glass, brass, botanical watercolour.
- Layout density: ceremonial/spacious, editorial, playful, information-rich, cinematic.
- Section identity: stationery panels, travel documents, programme/playbill, gallery, map journey, story chapters.
- Interaction: scratch, tap-to-light, countdown, music, photo reveal, guest-name personalisation, multi-event tabs.
- RSVP style: envelope, reply card, ticket stub, formal form, conversational steps.

For each variant provide:

- Original name and one-line promise.
- Palette with hex values and typography pairing.
- Opening page concept and timeline.
- Section order and signature sections.
- Asset list and illustration style.
- Best for / avoid when.
- Production effort, risk, and what makes it distinct.

Score variants 1–5 for distinctiveness, guest clarity, asset feasibility, mobile performance, and brand fit. Recommend one, but preserve the user's right to combine elements. When combining, keep one dominant visual world; do not mix five motifs into visual noise.

Use `assets/variant-matrix-template.md` when comparing options.

### 5. Lock the design system

Before coding, define tokens:

- Colours: paper, surface, ink, accent, secondary accent, metallic, muted text, success/error.
- Fonts: ceremonial/script, serif/display, body, labels. Script is for names and short emotional headings only.
- Type scale for phone: names, section headings, body, labels, buttons, form text.
- Spacing: content padding, section padding, line length, button height, image aspect ratios.
- Shape language: arch, oval, rectangle, ticket perforation, scallop, sharp editorial, etc.
- Motion: duration range, easing, reveal style, opening timeline, reduced-motion fallback.
- Imagery: illustration medium, line weight, palette, background treatment, crop rules.

Default phone baseline unless the concept demands otherwise:

- Column max-width 400–430 px; content padding 28–36 px.
- Major section padding 88–128 px; body copy max-width about 320 px.
- Couple names `clamp(4rem, 18vw, 5.5rem)` for script-led designs.
- Section headings 2–2.375rem; body 1–1.0625rem/1.65.
- Labels 0.625–0.6875rem, uppercase, tracking 0.28–0.38em.
- Buttons at least 48 px high; tap targets at least 44 px.
- Cards only where the concept calls for them: hotels, tickets, reply cards, programme, gift panel.

### 6. Prepare the asset pack before sections

Read `references/asset-system.md`.

Minimum premium asset family:

- Cover/opening background and moving layers.
- Seal/monogram or equivalent focal mark.
- Hero motif/background.
- Venue illustration or photograph treatment.
- Attire/dress-code illustration where used.
- Section frames/textures: lace, silk, marble, paper, glass, botanical corners.
- Travel/transport artwork where used.
- RSVP envelope/reply-card artwork.
- Closing monogram/motif.
- Scratch/photo reveal image where used.

Review assets as a contact sheet. Reject muddy, inconsistent, clip-arty, text-bearing, watermarked, or off-palette pieces. Reserve aspect-ratio boxes for every image. Optimise for mobile; target under 1.5 MB for critical opening assets and ideally under 250 KB per below-fold image.

### 7. Build in stages

#### Stage 1 — Cover and hero

Deliver theme tokens, fonts, asset slots, sealed cover, hero, desktop frame and mobile full-bleed layout. Screenshot at 390×844 and desktop. Stop for visual approval when the user is reviewing design direction. If the cover/hero do not already feel premium, fix art direction before adding sections.

#### Stage 2 — Opening ritual

Implement an explicit state machine, for example:

```ts
type OpeningState = "loading" | "sealed" | "opening" | "open";
```

Requirements:

- Seal/door/curtain control is a real button with an accessible label.
- Add a subtle instruction such as “Tap to open” unless the concept intentionally hides it and usability testing supports that.
- Animate transform/opacity only; use correct transform origins and layer order.
- Total opening usually 2.8–3.6 seconds; provide skip after about 800 ms.
- Start music inside the opening tap if music is enabled; show an immediate mute toggle.
- Lock scroll while sealed/opening; restore scroll and move focus when open.
- `prefers-reduced-motion` goes directly to the hero.
- Missing image/audio must never trap the guest.

Read `references/opening-library.md` for choreography patterns.

#### Stage 3 — Static sections

Build the section story with final spacing and assets. Typical full invitation:

1. Hero
2. Countdown / scratch or photo reveal
3. Location
4. Schedule / programme
5. Dress code
6. Transportation
7. Where to stay
8. Gifts / registry
9. RSVP
10. Closing

Adapt order to the event. Multi-event and cultural celebrations may need separate ceremony cards, host lines, language toggle, or event-specific RSVP.

Each section needs its own background/material treatment. Do not repeat the same white card down the page.

#### Stage 4 — Interactions and RSVP

Implement only interactions that serve guests:

- Live countdown with correct timezone/date handling.
- Scratch reveal with Pointer Events, touch/mouse support, erase threshold and fallback reveal.
- Music with gesture start, mute, and no autoplay violation.
- Map, calendar, hotel, registry and copy actions with real destinations or honest labels.
- RSVP envelope/reply-card expansion where the concept calls for it.

RSVP logic must cover, as applicable:

- Required name and validation beside fields.
- Attending/declining.
- Plus-one policy and guest name/dietary fields.
- Children count and per-child fields.
- Meal choice, allergies, accessibility, transport, song request, note.
- Multi-event attendance.
- Sending, success, error/retry, duplicate-submit protection.
- Demo mode clearly labelled; live mode connected to the real backend/panel.

#### Stage 5 — Polish, QA and preview

Read `references/implementation-qa.md`.

- Screenshot 360, 390 and 430 px widths plus desktop frame.
- Test opening, skip, reduced motion, music mute, scratch, RSVP paths, keyboard focus and slow/missing assets.
- Check contrast, tap targets, horizontal overflow, layout shift and image weight.
- Run typecheck/build. For Next.js projects adding routes, prefer a clean-room build from a fresh clone on the home disk before pushing a preview branch.
- Push only the preview branch/route when preview-before-live applies. Verify deployment status and preview URL response.
- Report PASS/FAIL/NOT TESTED with links, branch, commit, page count and known gaps.

## Implementation architecture

Do not put a premium invitation in one giant component. Prefer:

```text
InvitationShell
OpeningSequence
MusicController
sections/
  HeroSection
  CountdownSection
  ScratchReveal
  VenueSection
  ScheduleSection
  DressCodeSection
  TransportSection
  StaySection
  GiftSection
  RsvpEnvelope
  RsvpForm
  ClosingSection
themes/
  <design-id>.ts
```

The theme/data model must express more than two colours. Include colours, fonts, assets, opening type, section visibility/order, hotels, transport, gifts, RSVP policy, music and language. See `assets/theme-config-template.ts`.

The same experience should power demo and real guest routes where possible. Demo chrome must not break immersion: provide a full-screen demo mode with no site header/sales banner inside the phone.

## Formats

Choose format deliberately:

- **Full guest invitation:** opening + all logistics + RSVP.
- **Phone-frame sales demo:** framed on desktop, full-bleed on mobile, sample data, demo RSVP labelled.
- **Save the Date:** opening/hero + date reveal + countdown + calendar + minimal details.
- **RSVP-only:** short cover + form + deadline + contact.
- **Multi-event:** event selector or chaptered sections; RSVP per event.
- **Bilingual:** language toggle before opening or on cover; complete translations, correct script/font support, RTL where needed.
- **QR/print companion:** short URL, large tap targets, no dependence on hover, fast load.
- **Story/reel cover:** 9:16 composition, safe zones, one message, no tiny logistics.

## Anti-patterns

Reject or revise work that has:

- Generic SaaS cards, dashboard grids, badges, gradient blobs, glassmorphism without concept.
- A two-colour palette swap sold as a new design.
- Script font used for instructions or form labels.
- Tiny pale labels, low contrast, or image-only affordances.
- Blank lazy-load gaps and layout shift.
- Heavy scroll-jacking, parallax everywhere, or fade-up on every element.
- Dead buttons, fake booking/registry, sample bank details, invented reviews or prices.
- Music that cannot be muted, scratch with no fallback, opening with no skip/reduced-motion path.
- Desktop layout merely shrunk to mobile.
- Competitor artwork, names, copy, monograms or exact compositions.

## Output contract

For planning requests, return:

1. Recommendation and rationale.
2. Variant cards or matrix.
3. Opening-page concept for the recommended design.
4. Asset list and production route.
5. Build stages and risks.
6. One clear next decision only if needed.

For build requests, return:

1. Preview link first.
2. What was built and which original design name was used.
3. Build/deployment verification.
4. PASS/FAIL/NOT TESTED checks.
5. Known gaps: demo RSVP, music licensing, placeholder assets, untested devices.
6. Exact next step: visual review, merge approval, asset replacement, or backend connection.

## Reference navigation

- Read `references/style-library.md` when inventing styles, collections, or variants.
- Read `references/opening-library.md` when designing any cover/opening page.
- Read `references/asset-system.md` before generating, commissioning, or organising artwork.
- Read `references/implementation-qa.md` before coding interactions or declaring completion.
- Copy `assets/design-brief-template.md` for a new design brief.
- Copy `assets/variant-matrix-template.md` for comparing variants.
- Adapt `assets/theme-config-template.ts` for the project data model.

## Example invocations

- “Use digital-invitation-designer to plan six new luxury invitation variants with different openings.”
- “Create a pearl-stationery invitation like this reference, but original. Build Stage 1 first.”
- “Design three opening pages for a South Asian wedding invitation: arch doors, lanterns, and a book.”
- “Audit this invitation demo and tell me why it feels generic.”
- “Turn this design into a Save the Date and a bilingual multi-event version.”
