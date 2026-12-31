# Brief: Bramble

The input brief, as received: *a hedgehog mascot for a foraging app, round and calm, something you would trust to find mushrooms.*

## Worksheet

| # | Answer |
| --- | --- |
| 1 | subject: hedgehog |
| 2 | archetype: round |
| 3 | silhouette: spiked dome, pointed snout to the right |
| 4 | mass: low and wide; the quill band carries the top third |
| 5 | light: top-right |
| 6 | palette: ground `#6FD3AC`→`#5CC79B`, body `#C98B5E`, shadow `#9E6239`, highlight `#DDA277`/`#E3AC82`, quills `#6B4A33`, ink `#2B1B12`, accent `#F0B429`, blush `#F09A8E`, specular `#FFFDF6` |
| 7 | face: single eye (three-quarter view), amber nose, small mouth, blush on |
| 8 | details: quill band with texture strokes (animal), two feet (grounded), lit chest patch (form) |
| 9 | asymmetry: snout off-centre right, quill band heavier on the left |
| 10 | props: none |
| 11 | canvas: 512 square; delivered at 32, 128, 512 |

## Decisions taken from the brief

"Calm" is carried by the eye position and the mouth, not by the posture: the eye sits slightly above the body's midline, and the mouth is a short upward arc that ends higher on the right. The accent is the nose alone, so the eye goes to the snout first at every size.

## Verification pass

1. First render: the snout was a separate wedge overlapping the body, which produced a hard vertical seam and a mouth that appeared to float. Fixed by drawing the snout as part of the body silhouette, then shading the underside with a second path.
2. First render also had an ear: a small outlined ellipse on the head. At 128 px it read as a second, closed eye. Removed. The character lost nothing; the quills carry the animal read.
3. Body read flat: the hand-drawn shadow crescent was a sliver because the path closed on itself. Replaced with a shadow ellipse clipped to the body path, and a lit chest ellipse clipped the same way. That is the technique the parts library documents for round bodies.
4. 32 px pass: the quill band survives as a serrated edge, which is the whole silhouette, so the character is identifiable at icon size.

## Remaining approximations

- The quill band's inner edge is a plain arc; a real hedgehog's quills overlap in layers. Adding a second layer cost more clarity at 32 px than it bought, so it was left out.
- The chest highlight is a soft ellipse. It reads as light, not as fur texture. Fur texture would need a fourth tone, which the palette law forbids.
