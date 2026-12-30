# Brief: Lumen

The input brief, as received: *a friendly desk-lamp mascot for a study app, warm and a bit sleepy.*

## Worksheet

| # | Answer |
| --- | --- |
| 1 | subject: desk lamp |
| 2 | archetype: object-with-face |
| 3 | silhouette: stout base, two-segment arm, shade leaning right |
| 4 | mass: low and heavy; the shade overhangs the base to the right |
| 5 | light: top-right |
| 6 | palette: ground `#FFD23F`, body `#2E7D7A`, shadow `#1F5E5C`, highlight `#3FA39B`, accent `#F26B5E`, ink `#14312F`, specular `#FFFDF6`, blush `#F2917E` |
| 7 | face: oval eye pair, asymmetric soft smile, blush on |
| 8 | details: base seam (manufactured), joint bolt (adjustable), pull cord with bead (powered) |
| 9 | asymmetry: shade rotated 8°, cord hangs off-centre right |
| 10 | props: none |
| 11 | canvas: 512 square; delivered at 32, 128, 512 |

## Decisions taken from the brief

"Sleepy" is carried by the mouth, not by half-closed eyes: a mouth line that ends lower on one side reads tired without losing the eye highlight that makes the character alive at 32 px. The shade, not the base, is the identifying shape, so the shade carries the face and the tilt.

## Verification pass

1. First render at 32 px: the base and shade merged into one mass because the arm was 20 px wide and the gap between the arm and the shade's lower edge was 6 px. Fixed by widening the arm-to-shade angle, not by adding outline weight.
2. Second render: the shade read as a flat triangle. Cause: a single fill with no shadow inside it. Fixed with a shadow band down the left slope and the dark opening ellipse at the mouth of the shade.
3. 512 px pass: the character floated because the contact shadow was the same width as the base. Widened to 1.4× the base and offset left, away from the light.

## Remaining approximations

- The pull cord is drawn as two curves; at 32 px it collapses into a single dot. It is kept because it reads at 128 and 512 and carries meaning (the lamp is powered).
- The joint bolt is 9 px radius, close to the minimum shape size. At 32 px it is a smudge, which is acceptable: the arm's angle already communicates the joint.
