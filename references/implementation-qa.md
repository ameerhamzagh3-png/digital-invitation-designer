# Implementation and QA Reference

## Architecture

Prefer small components and a theme config over one giant invitation file.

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
themes/<design-id>.ts
```

The demo and guest invitation should share the experience component. Demo-only behaviour: sample data, demo label, local RSVP. Guest behaviour: real data, real RSVP submission, couple panel updates.

## Data model requirements

A design theme should include:

- id, name, category, tags, price label where applicable.
- colours, fonts, shape language, motion settings.
- opening type and asset paths.
- section visibility/order and background treatments.
- music URL/type and default volume.
- RSVP policy: plus-one, children, meal, dietary, multi-event, deadline.
- language/RTL settings.

Invitation content should include couple/hosts, date/timezone, venue, schedule, dress code, transport, hotels, gifts, registry, RSVP deadline, closing and contact.

## Interaction specifications

### Countdown

- Use event timezone explicitly; do not rely on guest device timezone for the target instant.
- Update every second; tabular numerals; handle past date gracefully.
- Labels remain readable at 360 px.

### Scratch reveal

- Pointer Events for mouse/touch/pen.
- `touch-action: none` only on the canvas.
- Brush about 44–52 px; round caps/joins.
- Sample erased alpha; reveal around 42–50%.
- Handle devicePixelRatio and resize without trapping the guest.
- Always provide a reveal fallback button.

### Music

- Create/resume AudioContext or play audio inside the opening tap handler.
- Fade in low; sticky mute toggle; correct aria-label/pressed state.
- Suspend/pause on mute; clean up timers/context on unmount.
- Missing/blocked audio must not block opening.

### Maps, calendar, hotels, gifts

- Map buttons open real map queries/directions.
- Calendar download uses correct date/timezone and location.
- Hotel button labelled “Book” only if it opens a booking page; otherwise “View on map.”
- Registry button opens a real registry or is omitted.
- Copy buttons confirm success and handle clipboard failure.
- Never show sample bank details in a customer demo.

### RSVP

State table:

| Guest choice | Show | Hide |
|---|---|---|
| Attending | Plus-one, children, meal/dietary, transport, note | Decline-only fields |
| Declining | Name, note, send | Plus-one, children, meal/dietary |
| Plus-one yes | Guest name/dietary | — |
| Children > 0 | One dietary/age field per child as required | — |
| Multi-event | Attendance per event | Events not invited to |

Requirements:

- Validation beside fields; focus first error.
- Sending state disables duplicate submit.
- Success state confirms what was saved; demo mode says not sent/saved.
- Error state preserves entered data and offers retry.
- Backend writes are authorised and scoped; panel shows the response.
- Do not expose panel tokens in guest pages, logs, analytics or share text.

## Responsive rules

Test widths: 320 (stress), 360, 390, 430, tablet, desktop frame.

- No horizontal scroll.
- Names do not collide with seal, frame or phone notch/dynamic island.
- Section headings wrap elegantly; script descenders are not clipped.
- Buttons remain at least 48 px high.
- Form inputs at least 16 px font to reduce iOS auto-zoom.
- Safe-area padding for sticky music/demo controls.
- Desktop demo centres a 400–430 px column; do not stretch sections full width.

## Accessibility

- Semantic landmarks and heading order.
- Opening control, music toggle, scratch fallback and RSVP controls have accessible names.
- Visible focus states.
- Body/label contrast meets WCAG AA where feasible; decorative pale text must not carry essential information.
- Script fonts only for names/short headings.
- Reduced-motion path for opening and reveals.
- Form labels, fieldsets/legends, error announcements.
- Alt text for meaningful images; empty alt for decoration.
- Language attributes and RTL layout where applicable.

## Performance

- Critical opening assets preloaded; below-fold images lazy with aspect boxes.
- Animate transform/opacity only.
- Avoid huge blur/backdrop-filter over full-screen layers on low-end phones.
- Compress images; responsive sizes; modern formats.
- No layout shift from fonts/images/countdown.
- Test slow network and missing assets.

## Build and preview

- Inspect git status/branch before editing.
- Build on preview branch/route when preview-before-live applies.
- Run typecheck and production build.
- For Next.js route additions, run a clean-room build: fresh clone on home disk, `npm ci`, `npm run build`; record page count.
- Push preview branch only; verify deployment status and preview URL.
- Do not merge/deploy live without explicit approval.
- Verify the served preview route, not only dashboard status.

## QA report format

```md
## Result
Preview: <url>
Branch/commit: <branch> <sha>
Build: PASS/FAIL — <page count>
Deployment: PASS/FAIL/NOT TESTED

## Checks
- Opening sealed/mid/hero: PASS/FAIL/NOT TESTED
- Skip + reduced motion: PASS/FAIL/NOT TESTED
- Music start/mute: PASS/FAIL/NOT TESTED
- Countdown: PASS/FAIL/NOT TESTED
- Scratch mouse/touch/fallback: PASS/FAIL/NOT TESTED
- RSVP attending/declining/plus-one/children: PASS/FAIL/NOT TESTED
- 360/390/430/desktop screenshots: PASS/FAIL/NOT TESTED
- Accessibility basics: PASS/FAIL/NOT TESTED
- Performance/image weight: PASS/FAIL/NOT TESTED

## Known gaps
- <demo-only behaviour, placeholder assets, licensing, untested devices>
```

## Definition of done

A design is done for preview when:

- Cover/hero look premium in screenshots.
- Opening ritual works with skip/reduced-motion fallback.
- Every section has a distinct material treatment.
- Assets are original/licensed and consistent.
- Interactions and RSVP logic work or are honestly labelled demo-only.
- Mobile widths show no overflow or blank image gaps.
- Build passes and preview deployment is verified.
- Known gaps are reported plainly.
