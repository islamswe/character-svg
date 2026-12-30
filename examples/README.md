# Examples

Three characters built with this system. Each folder holds the filled brief worksheet and the delivered SVG; the renders below are the SVGs themselves, so what GitHub shows is the shipped file, not a screenshot.

Each example followed the build order in `../SKILL.md`: worksheet, silhouette, mass and depth, face, details, then a verification pass at 32, 128 and 512 px. The briefs record what the verification found and what is still approximate.

## Lumen — object-with-face

Desk-lamp mascot. Stout base, two-segment arm, shade tilted 8° carrying the face.

![Lumen](lumen-desk-lamp/character.svg)

## Bramble — round

Hedgehog mascot. Spiked dome silhouette, snout integrated into the body outline, one amber accent on the nose.

![Bramble](bramble-hedgehog/character.svg)

## Nib — tall

Pencil character. Hexagonal facets as three tones, metal ferrule, blue eraser, one raised arm.

![Nib](nib-pencil/character.svg)

## What the three have in common

- One saturated ground each, hue at least 60° from the body hue.
- Three tones maximum per form, and the same light direction in all three.
- A contact shadow that is wider than the base of the character.
- One accent used once or twice, never on the silhouette.
- One deliberate asymmetry each: a tilt, an off-centre snout, a raised arm.

## Rebuilding the renders

```
node ../scripts/render.mjs lumen-desk-lamp/character.svg --out out/
node ../scripts/contact-sheet.mjs out/*-128.png --out out/contact-sheet.png --title "examples"
```
