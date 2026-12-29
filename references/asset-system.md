# Asset System for Premium Invitations

Premium quality is usually an asset problem before it is a code problem. Prepare a coherent family, review it together, and only then build sections.

## Asset inventory

| Asset | Typical format | Source size | Purpose |
|---|---|---:|---|
| Cover/envelope background | WebP/AVIF | 1200×1800 | Full-bleed sealed state |
| Moving flap/door/curtain layers | Transparent PNG/WebP or SVG | Match cover | Opening choreography |
| Inner card | Transparent PNG/WebP | 1000×1400 | Rising invitation card |
| Seal/monogram | Transparent PNG/WebP/SVG | 600×600 | Tap target and closing motif |
| Paper/material texture | WebP/AVIF | 1200×1800 | Section backgrounds |
| Venue illustration/photo | WebP/AVIF | 1200×900 | Location and scratch reveal |
| Attire illustration | Transparent PNG/WebP | 900×900 | Dress code |
| Frame/border | SVG/PNG | 1000×1400 | Lace, arch, ornate plaque |
| Travel collage/map | Transparent PNG/WebP | 1200×800 | Transportation/destination |
| RSVP envelope/reply card | Transparent PNG/WebP | 1000×700 | RSVP reveal |
| Botanical corners/motifs | Transparent PNG/SVG | 800×800 | Hero/section accents |
| Scratch reveal image | WebP/AVIF | 900×700 | Date/photo reveal |
| Social/share image | JPG/WebP | 1200×630 | Link preview |
| Story/reel cover | JPG/WebP | 1080×1920 | Social promotion |

## Consistency rules

- One illustration medium: watercolour, ink, gouache, line art, photography, or paper craft.
- One palette and one metallic treatment.
- Consistent line weight, lighting direction and level of detail.
- No text baked into artwork except monogram initials approved by the couple.
- No watermarks, logos, copied motifs, or readable fake signage.
- Decorative assets get empty alt text; meaningful illustrations get descriptive alt text.
- Reserve aspect-ratio boxes; never let lazy images create blank gaps.
- Keep a contact sheet with filenames, dimensions, source, licence and usage.

## Asset routes

### Supplied/couple assets

- Confirm consent for photos and names.
- Check resolution, colour, crops and face-safe areas.
- Colour-grade to the design palette without altering people unnaturally.

### Licensed assets

- Record source, licence, permitted commercial use, attribution and expiry.
- Do not use editorial-only or personal-use assets in a paid template.

### Generated assets

Generate the family from one style brief. Review together. Regenerate outliers rather than forcing them in.

Style brief template:

```text
Original [medium] illustration family for a premium digital wedding invitation.
Palette: [hex colours]. Materials/motifs: [materials]. Mood: [three words].
Consistent fine line weight, soft directional light, generous negative space,
plain warm ivory background where specified. No text, letters, numbers, logos,
watermarks, people/faces unless explicitly requested, no copied design.
```

Individual prompts should add only subject, composition, background and size. Example:

```text
Create an original vertical full-bleed luxury wedding envelope cover background.
[Style brief]. Abstract shell-fan pearl inlay, elegant folded-paper seams,
quiet centre for a separate wax-seal button. No text or monogram.
```

### SVG/CSS assets

Use SVG/CSS for seals, frames, lace patterns, arch geometry, rules, monograms, stamps and simple motifs. Do not use CSS gradients as a substitute for venue/attire illustration when the concept promises bespoke artwork.

## Naming

Use predictable paths:

```text
public/invitations/<design-id>/
  envelope-cover.webp
  envelope-flap.webp
  inner-card.webp
  seal.webp
  paper-texture.webp
  venue.webp
  attire.webp
  travel-stamps.webp
  rsvp-envelope.webp
  monogram.svg
```

Record generated sidecar metadata outside public folders or delete it before commit.

## Optimisation

- Convert photographic/illustrated assets to WebP/AVIF.
- Resize to display size ×2 maximum; do not ship 4000 px images for a 430 px column.
- Critical opening payload target: under 1.5 MB.
- Below-fold image target: under 250 KB each where quality allows.
- Preload cover/seal/hero only. Lazy-load below-fold images with reserved space.
- Test on slow 4G and a mid-range Android phone.
- Provide background colour/gradient fallback while images load.

## Music assets

- Use licensed music, original composition, or generated audio with rights recorded.
- Start only after user gesture; fade in at low volume; provide mute.
- Loop seamlessly; avoid sudden peaks.
- Do not use a copyrighted song file in a commercial template without licence.
- If using WebAudio synthesis, label it honestly as generated/ambient rather than implying a recorded track.

## Asset acceptance checklist

- [ ] Contact sheet reviewed as one family.
- [ ] No copied competitor artwork or motifs.
- [ ] No text, watermark, logo or fake signage.
- [ ] Palette and line weight consistent.
- [ ] Transparent edges clean; no halos.
- [ ] Crops safe at 360/390/430 px.
- [ ] Files named, optimised and licensed/recorded.
- [ ] Aspect ratios reserved in code.
- [ ] Missing-asset fallback designed.
