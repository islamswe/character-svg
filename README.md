# character-svg

A construction system for drawing original flat-vector characters as SVG from a short written brief: a fixed style constitution, a parts library, a mandatory build order, and a verification loop that renders the result at three sizes and diffs one revision against the next.

The deliverable is one self-contained SVG a human can open and edit: named groups, real primitives, no embedded rasters, no auto-traced point clouds, no clip-art.

## Design position

Tracing a reference image reproduces one picture and teaches nothing. Every character produced by this system is built from primitives that were chosen for the brief: a silhouette, a mass, a light direction, a face, and a small number of deliberate imperfections. The style therefore lives in the repository rather than in whichever image happened to be traced, and a run can produce a family of characters that visibly belong together.

Two consequences follow, and both are enforced:

1. **No reference image input.** A photograph, screenshot, illustration or brand asset may inform the *brief* (subject, mood, audience) but is never traced, embedded, or used to sample colours per shape. Palettes are chosen from the constitution, not eyedropped from a picture.
2. **No rasterisation as a shortcut.** Gradients, blurs and filters are permitted only where the depth model in `references/style-constitution.md` asks for them. A character that needs a filter to read as three-dimensional is a character with a weak depth pass.

## Output contract

| Artifact | Requirement |
| --- | --- |
| `character.svg` | One root `<svg>` with `viewBox`, `role="img"`, a `<title>`, and named `<g>` groups per part (`#ground`, `#contact-shadow`, `#body`, `#body-shadow`, `#body-rim`, `#face`, `#details`, `#props`). Plain `path`, `circle`, `ellipse`, `rect`, `line`, `polygon`, `linearGradient`, `radialGradient`. |
| Canvas | 512 × 512 default, safe margin 48 px on every side. Any canvas size is allowed if the margin stays at 9.4% of the short edge. |
| Palette | 7 to 10 colours total: one ground, two or three tones per form, one accent, one ink, one specular. |
| Renders | `character-32.png`, `character-128.png`, `character-512.png` for verification. |
| Contact sheet | `contact-sheet.png` when the brief covers more than one character. |

## Pipeline

1. **Read the brief into a plan.** Subject, archetype, pose, mood, palette family, props, canvas. Written down before any path is drawn. Template: `references/brief-worksheet.md`.
2. **Silhouette.** One dominant shape that reads at 32 px. Nothing else is drawn until it reads.
3. **Mass and depth.** Base fill, shadow tone on the side away from the light, rim where forms overlap, soft contact shadow. Three tones maximum per form.
4. **Face.** Eye set, mouth, blush. Placement is asymmetric on purpose; symmetry is reserved for machines and cutlery.
5. **Details and props.** Chips, stitches, seams, badges, cords, labels. Each one carries meaning; nothing is added to fill space.
6. **Compose and verify.** Render at 32, 128 and 512. Look at all three. Fix what breaks at 32 first, then what reads wrong at 512.

## Style system

- `references/style-constitution.md` — the fixed rules: palette law, the depth recipe, outline policy, corner radii, minimum shape size, canvas grid, safe margin, type and label rules.
- `references/parts-library.md` — body archetypes, eye sets, mouths, blush, arms, hands, feet, props and badges, each as a copy-ready SVG fragment with its parameters.
- `references/brief-worksheet.md` — the eleven answers a brief must produce before drawing starts, plus the failure modes each one prevents.

## Scripts

Node 18 or newer, no npm dependencies. The only external requirement is a Chromium-family browser binary (`google-chrome`, `chromium`, `chromium-browser`, or a path in `CHROME`).

```
node scripts/render.mjs path/to/character.svg --out out/ [--sizes 32,128,512]
node scripts/contact-sheet.mjs out/*-128.png --out out/contact-sheet.png [--columns 3]
node scripts/compare.mjs before.png after.png --out out/diff.png [--label-before A --label-after B]
```

- `render.mjs` rasterises an SVG at exact pixel sizes through headless Chromium and reports the intrinsic size, the number of top-level groups, and any raster or `<image>` reference it finds (the check that keeps the no-embedding rule honest).
- `contact-sheet.mjs` composes a labelled grid so a family can be judged side by side.
- `compare.mjs` stacks two renders and adds a `mix-blend-mode: difference` overlay: black where the two agree, colour where they diverge. It also prints the share of pixels that differ by more than a tolerance.

## Verification loop

1. Render the current revision at 32, 128 and 512.
2. Inspect the 32 px render first. If the silhouette is not identifiable, the build is wrong at the shape level; no amount of detail fixes it.
3. Inspect the 512 px render for the depth pass: a form with a single flat fill, a missing rim, or a floating character (no contact shadow) fails.
4. When a revision follows an earlier one, run `compare.mjs` and name the three largest remaining differences before drawing again.
5. Record what changed and what is still approximate. A run that cannot name its own weakest area has not looked.

## Quality bar

A character ships only if all of these hold:

- Reads as the intended subject at 32 px.
- Three tones maximum per form, all from the declared palette.
- One light direction across every form, including props.
- Contact shadow present and grounded, not a floating grey blob.
- At least one deliberate asymmetry in the face or body.
- Outline weight consistent with the constitution, or a documented reason to drop the outline for one element.
- Nothing decorative that carries no meaning.

## Repository layout

```
README.md
SKILL.md
references/style-constitution.md
references/parts-library.md
references/brief-worksheet.md
scripts/render.mjs
scripts/contact-sheet.mjs
scripts/compare.mjs
examples/README.md
examples/<slug>/brief.md
examples/<slug>/character.svg
```

## Examples

Three characters built with this system, each with the brief that produced it, the SVG, and the notes from its verification pass. They are original characters; none is a recreation of an existing artwork.

- `examples/lumen-desk-lamp` — object-with-face archetype, tall composition, two-tone teal body on a saturated yellow ground.
- `examples/bramble-hedgehog` — round archetype, spiked silhouette, warm brown on mint.
- `examples/nib-pencil` — tall archetype, three-tone body, graphite tip, single accent band.

## Known limits

- Faces are limited to the eye sets and mouths in the parts library. A brief that needs a detailed expression (a scowl, a wink with a raised brow, an open mouth with teeth) has to extend the library first.
- Thin limbs at 32 px drop below the minimum stroke width and must be thickened or removed for that size; the system does not auto-simplify per size.
- Text in badges and labels is set in a generic sans-serif stack. The SVG is not self-contained with respect to fonts; a run that needs exact letterforms must convert them to paths.
- The renderer needs a Chromium binary. Headless rendering of gradients and blend modes differs slightly between Chromium versions, so diff percentages are comparable within one machine, not across machines.
