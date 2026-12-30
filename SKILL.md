---
name: character-svg
description: Draw an original flat-vector character as a clean, editable SVG from a short brief, with depth, palette discipline and a verification loop. Use when a task needs a mascot, sticker, avatar, illustration or character sheet as vector art and no reference image is to be traced.
---

# Drawing a character

This skill builds characters from primitives. Read `references/style-constitution.md` before the first path, and `references/parts-library.md` before inventing anatomy. Both are normative: where this file is silent, they decide.

## When this applies

Use it when the deliverable is a character as vector art: a mascot for an app, a sticker, an avatar, an illustrated figure in a landing page, a set of characters that must look related.

Do not use it to reproduce an existing artwork, to trace a supplied picture, or to convert a raster logo into vector. Those are different jobs with different failure modes, and this pipeline's rules (chosen palette, invented geometry, deliberate asymmetry) are the opposite of what they need.

## Hard rules

1. No reference image is traced, embedded or sampled per shape. No `<image>`, no `xlink:href` to a raster, no base64.
2. No auto-tracing. Every path is authored: a handful of commands with named intent, not thousands of points.
3. The palette is declared before drawing and stays fixed for the character. Count the colours; the constitution caps them.
4. Every form gets at most three tones: base, shadow, and either rim or highlight.
5. One light direction for the whole character, props included. Top-right unless the brief says otherwise.
6. The character touches the ground through a contact shadow. Nothing floats.
7. Outlines, if used, keep one weight across the drawing. Mixed weights read as an accident.
8. Every element must be justified by the brief. No shape exists only to fill space.

## Build order

Skipping a stage is the most common way a character ends up looking like stock vector art. Do them in order.

### 1. Plan
Fill `references/brief-worksheet.md`. The output is a short plan: subject, archetype, silhouette word, palette with hex values, light direction, three props or details, one asymmetry, canvas. Write it into `brief.md` next to the SVG. Do not draw until the plan names a silhouette that could be recognised as a solid black shape.

### 2. Silhouette
Draw the dominant shape only, filled with the ink colour, on the ground colour. Render at 32 px. If the shape is not identifiable, change the shape, not the details. Most failures at this stage are shapes that are too even: a perfect circle, a perfect rectangle, a symmetric vase. Push one edge out, narrow one side, add one interruption.

### 3. Mass and depth
Replace the ink fill with the base tone, then add:

- a shadow tone on the side away from the light, as a shape that follows the form's contour rather than an offset copy;
- a rim where two forms overlap (head over body, shade over arm), drawn on the lower form and clipped to it;
- a soft contact shadow on the ground: an ellipse with a vertical gradient, never a hard grey pill.

### 4. Face
Place the eye set from the parts library, scaled to the head. Eyes sit on the horizontal midline or slightly above it; below the midline the character reads as sad or tired. Add one specular dot per eye. Set the mouth asymmetric: a smile whose ends differ by two or three units is warmer than a mirrored arc. Blush goes on the cheek plane, under the eyes, not beside them.

### 5. Details and props
Chips, seams, stitches, cords, caps, badges, labels. Three to six elements, each with a reason: a seam says the object is manufactured, a cord says it is powered, a badge says it is certified. Vary their size; equal-sized props read as a pattern.

### 6. Verify
```
node scripts/render.mjs character.svg --out out/
```
Look at all three renders. Then, when revising:
```
node scripts/compare.mjs out/old-512.png out/new-512.png --out out/diff.png
```
Fix in this order: silhouette breaks at 32, depth failures at 512, then placement, then colour. Report which parts are close and which are approximations; do not claim a match that was not measured.

## Composition

- Canvas 512 × 512, margin 48. The character occupies 60–80% of the short edge.
- Ground is a saturated flat colour or a two-stop vertical gradient. It never competes with the character's accent.
- Props and labels sit inside the margin; the composition may bleed on one edge only, and only deliberately.
- Weight sits low: the visual centre of mass at about 55% height reads grounded; above 45% it floats.

## Palette law

One saturated ground, one dominant body family of two or three tones, one accent used at most twice, one ink for outlines and eyes, one specular near-white. Total 7 to 10 colours. If a form needs a fourth tone, the form is doing too much: split it into two forms or drop the detail.

## What this refuses

- Tracing, embedding or colour-picking a reference image.
- Auto-traced blobs, thousands of points, or an SVG that is really a raster in disguise.
- A fourth tone smuggled in as "just a shadow".
- Symmetry everywhere; a character mirrored on both axes looks manufactured, not alive.
- Gradient-as-depth: a linear gradient across a whole body instead of a drawn shadow shape.
- Decorative noise: stars, sparkles, dots and speed lines added to make an empty composition feel busy.
- Characters that do not touch the ground.
- Delivering without having looked at the 32 px render.

## File map

| Path | Contents |
| --- | --- |
| `references/style-constitution.md` | Palette law, depth recipe, outline policy, radii, minimum sizes, grid, type rules. |
| `references/parts-library.md` | Copy-ready SVG fragments: body archetypes, eyes, mouths, blush, arms, feet, props, badges. |
| `references/brief-worksheet.md` | The eleven answers a brief must produce, and the failure each prevents. |
| `scripts/render.mjs` | SVG to PNG at exact sizes; audits for embedded rasters and group structure. |
| `scripts/contact-sheet.mjs` | Labelled grid of renders for judging a family. |
| `scripts/compare.mjs` | Side-by-side plus difference blend between two renders, with a mismatch percentage. |
| `examples/` | Three characters with their briefs and verification notes. |

## Failure modes and their fixes

| Symptom | Cause | Fix |
| --- | --- | --- |
| Reads as clip art | Symmetric silhouette, flat fills, no contact shadow | Rebuild the silhouette with one asymmetry; add the rim and contact shadow passes |
| Reads as a blob at 32 px | Detail carried the identity instead of shape | Move one identifying feature into the silhouette: a spike, a spout, a cap |
| Muddy colour | Too many mid-tones, accent used everywhere | Drop to two body tones, reserve the accent for one element |
| Looks pasted on the background | No cast shadow, no ground plane interaction | Add the contact shadow and warm the ground under the character |
| Looks flat despite shading | Shadow drawn as an offset copy | Redraw the shadow to follow the contour, and clip the rim to the lower form |
| Feels dead | Perfect symmetry, mirrored smile, evenly spaced details | Offset the mouth ends, vary prop sizes, move one detail off-centre |
