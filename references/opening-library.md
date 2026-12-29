# Opening Page Library

The opening page is the product's first impression and its signature. Design it as a physical ritual with layers, timing and fallback — not a loading screen with a fade.

## Universal opening rules

- One dominant action: tap seal, open doors, part curtains, unfold letter, scratch, light candles, slide ticket.
- The control is a real button with an accessible label.
- Add a subtle instruction unless testing proves the affordance is obvious.
- Lock scroll while sealed/opening; restore scroll and move focus when open.
- Provide skip after about 800 ms and a reduced-motion direct path.
- Start music inside the opening gesture; show mute immediately after opening.
- Animate `transform` and `opacity`; avoid layout animation.
- Preload only critical cover layers. Missing assets must not trap guests.
- Keep names/date readable after opening; do not hide essential information behind a fragile animation.
- Test repeated opening, slow network, missing audio, keyboard, screen reader, 360/390/430 px widths.

## State machine

```ts
type OpeningState = "loading" | "sealed" | "opening" | "open";
```

Optional substates for complex choreography:

```ts
type OpeningPhase =
  | "sealed"
  | "pressed"
  | "flap-open"
  | "card-rising"
  | "sides-parting"
  | "hero-reveal"
  | "open";
```

Use timers tied to animation durations, but always provide a final timeout that opens the invitation even if an animation event fails.

## Choreography patterns

### 1. Wax-seal envelope

- **Layers:** envelope front, flap layer, inner card, ribbon, seal, silk sides, hero beneath.
- **Timeline:** seal press/glow 0–250 ms; flap rotateX 0→180° 250–1150 ms; card rises/scales 700–1800 ms; silk sides part 1500–2700 ms; hero blur-to-clear 2200–3400 ms.
- **Assets:** envelope texture, flap, inner card, seal/monogram, silk/ribbon.
- **Best for:** pearl stationery, classic, formal, love letter.
- **Pitfalls:** flap transform origin, seal position, card clipping, jank from large textures.

### 2. Double gates / doors

- **Layers:** left door, right door, gate artwork, light gap, hero.
- **Timeline:** handles/seal glow; doors rotateY outward or translate apart; light widens; hero scales from 0.96 to 1.
- **Assets:** left/right door panels with matching edges, hinges/handles, background.
- **Best for:** garden estate, palace, arch, secret garden.
- **Pitfalls:** centre seam mismatch, perspective distortion, text hidden behind doors.

### 3. Theatre curtains

- **Layers:** left/right velvet curtains, valance, spotlight, hero.
- **Timeline:** house lights dim; curtains gather to sides with slight sway; spotlight circle expands; names appear.
- **Assets:** curtain texture with folds, valance, tiebacks.
- **Best for:** theatre, old Hollywood, dramatic evening.
- **Pitfalls:** flat red rectangles, excessive darkness, motion sickness.

### 4. Book / story chapter

- **Layers:** book cover, page stack, turning page, illustrated spread, hero text.
- **Timeline:** cover rotates open; page turns; illustration and names settle.
- **Assets:** cover, page texture, chapter illustration, spine shadow.
- **Best for:** literary, fairytale, story-led couples.
- **Pitfalls:** page text too small, 3D page clipping, long duration.

### 5. Passport / boarding pass

- **Layers:** passport cover or envelope, ticket, stamp, route line.
- **Timeline:** cover opens or ticket slides out; stamp lands; route draws to venue/city.
- **Assets:** original passport/ticket artwork, stamps, map line.
- **Best for:** destination, travel, multicultural.
- **Pitfalls:** fake official look, copied airline branding, unreadable microtype.

### 6. Arch window / lattice doors

- **Layers:** arch frame, lattice panels, light/garden behind, hero.
- **Timeline:** panels slide apart; light increases; botanical shadows move subtly; names reveal.
- **Assets:** arch/lattice SVG or illustration, garden background.
- **Best for:** conservatory, courtyard, East Asian garden, heritage venue.
- **Pitfalls:** pattern moiré, culturally inaccurate details, busy background behind text.

### 7. Lantern / candle lighting

- **Layers:** dark cover, lanterns/candles, flame glow, hero.
- **Timeline:** tap lights first lantern; others ignite in sequence; warm light reveals names.
- **Assets:** lantern/candle illustrations, glow gradients, dark texture.
- **Best for:** evening, winter, Diwali-season or candlelit celebrations with appropriate context.
- **Pitfalls:** contrast, flame animation performance, religious symbolism used carelessly.

### 8. Scratch reveal

- **Layers:** photo/date beneath, scratch canvas, pearl/gold coating, fallback button.
- **Timeline:** guest scratches; at about 42–50% erased, coating fades and date locks in.
- **Assets:** reveal image, coating texture/pattern.
- **Best for:** Save the Date, playful, photo-led.
- **Pitfalls:** scroll conflict, mouse/touch differences, no fallback, canvas resize resetting progress.

### 9. Frosted glass clear

- **Layers:** hero image, frost overlay, condensation/light wipe, names.
- **Timeline:** tap or drag clears frost from centre; names sharpen; overlay fades.
- **Assets:** hero image, frost texture, glass frame.
- **Best for:** winter, conservatory, minimal luxury.
- **Pitfalls:** blur performance, text unreadable before clear, drag discoverability.

### 10. Split panels / arch reveal

- **Layers:** two or three vertical/arch panels, hero beneath, monogram seam.
- **Timeline:** panels slide apart at staggered speeds; hero content rises.
- **Assets:** panel artwork/texture, seam motif.
- **Best for:** minimal editorial, boho arch, modern.
- **Pitfalls:** looking like a generic website preloader; add material and ceremonial typography.

### 11. Origami / folded paper

- **Layers:** folded shapes, crease shadows, unfolding card, hero.
- **Timeline:** folds rotate open in sequence; final card flattens; motif settles in corner.
- **Assets:** paper texture, fold panels with matched edges.
- **Best for:** handmade, Japanese-inspired, modern paper craft.
- **Pitfalls:** complex 3D clipping, sharp low-poly look, cultural clichés.

### 12. Vinyl record

- **Layers:** sleeve, record, label/monogram, tonearm optional, hero.
- **Timeline:** record slides out, begins slow spin, music starts, sleeve fades to hero.
- **Assets:** sleeve artwork, vinyl texture, label.
- **Best for:** music lovers, retro.
- **Pitfalls:** copied album art, spinning text, motion distraction after opening.

### 13. Map journey

- **Layers:** illustrated map, route path, pins, venue marker, hero.
- **Timeline:** route draws from home/city to venue; pin lands; names/date appear.
- **Assets:** original map illustration, pins, route SVG.
- **Best for:** destination, long-distance, travel.
- **Pitfalls:** inaccurate geography, tiny labels, route animation too slow.

### 14. Photo curtain / film strip

- **Layers:** photo panels, film perforations, light leak, hero.
- **Timeline:** panels slide like curtains or film advances; final frame becomes hero.
- **Assets:** couple photos with safe crops, film frame.
- **Best for:** photo-led, cinematic, retro.
- **Pitfalls:** faces cropped, heavy images, privacy/consent, stock-photo feel.

## Timing guide

| Opening type | Total duration | Notes |
|---|---:|---|
| Minimal split/frost | 1.6–2.4 s | Quick, modern |
| Envelope/gates/curtains | 2.8–3.6 s | Ceremonial default |
| Book/passport/map | 3.2–4.2 s | Story-led; skip essential |
| Scratch/candle | Guest-controlled | Reveal fallback required |

Use one easing family, commonly `cubic-bezier(0.22, 1, 0.36, 1)`. Stagger layers; do not animate everything at once.

## Opening brief template

For every opening concept, specify:

- Name and physical metaphor.
- Sealed state composition.
- Tap target and instruction.
- Layers in z-order.
- Timeline with milliseconds.
- Music start/mute behaviour.
- Skip and reduced-motion behaviour.
- Asset list and dimensions.
- Failure fallback.
- Screenshot states: sealed, mid-opening, hero.
