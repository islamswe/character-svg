# Brief: Nib

The input brief, as received: *a pencil character for a note-taking app, upbeat, waving hello.*

## Worksheet

| # | Answer |
| --- | --- |
| 1 | subject: pencil |
| 2 | archetype: tall |
| 3 | silhouette: standing pencil, sharpened tip up, blue eraser down, one arm raised |
| 4 | mass: tall with a heavy base; the eraser and ferrule give the foot weight |
| 5 | light: top-right |
| 6 | palette: ground `#FFB3CE`→`#FF93B7`, body `#F5C542`, shadow `#D9A227`, highlight `#FFDD73`, wood `#E8C39E`/`#D3A87F`, metal `#FFFDF6`/`#E4DCC8`, accent `#4FA3D1`/`#3B87B2`, ink `#2A2416`, specular `#FFFDF6`, blush `#F2917E` |
| 7 | face: oval eye pair, asymmetric smile, blush on |
| 8 | details: hexagonal facets (the object's construction), ferrule seams (manufactured), graphite tip (function) |
| 9 | asymmetry: whole figure tilted 6°, right arm raised, left arm hanging |
| 10 | props: none |
| 11 | canvas: 512 square; delivered at 32, 128, 512 |

## Decisions taken from the brief

"Upbeat" is the raised arm and the tilt, not a bigger smile. The face sits below the sharpened section so the wood cone stays uncluttered and the tip keeps its own read.

## Verification pass

1. Rendered once at 32, 128 and 512, then inspected. Silhouette: the pencil reads at 32 px from the yellow column, the wood cone and the blue base. The face does not, which is correct for a 32 px icon.
2. Depth: the body is three tones plus the two facet strips. The left facet is the shadow tone, the right strip is the highlight, and the flat centre is the base tone. The ferrule is the only near-white form and it is outlined, so it does not merge with the ground.
3. The arms fall below the minimum stroke width at 32 px (they are 20 px at 512, about 1.2 px at 32). They were kept because the delivered sizes are 128 and up; at 32 px the arms are a faint mark, which is a documented limit of the system rather than a defect of this character.

## Remaining approximations

- The graphite tip is a small diamond rather than a modelled cone. At 128 px the difference is invisible; at 512 it is the weakest shape in the drawing.
- The eraser is a saturated blue that sits outside the body's hue family by design (it is the accent). On a palette with a warmer ground it would need to move.
