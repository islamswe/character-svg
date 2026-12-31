# Brief worksheet

Eleven answers before the first path. Each one exists because leaving it open produces a specific, predictable failure.

| # | Question | Answer shape | Failure it prevents |
| --- | --- | --- | --- |
| 1 | What is the subject, in one noun? | `desk lamp`, `hedgehog`, `pencil` | A character that is a mood rather than a thing |
| 2 | Which archetype? | `round`, `tall`, `blob`, `object-with-face` | Anatomy invented from scratch on every run, which is what makes a set look unrelated |
| 3 | Silhouette in one word or short phrase | `stout with a leaning shade`, `spiked dome` | Detail carrying the identity, so the character vanishes at 32 px |
| 4 | Where does the mass sit? | `low and wide`, `tall with a heavy base`, `top-heavy` | Floating characters and compositions that die at small sizes |
| 5 | Light direction | `top-left` (default), `top`, `back-left` | Inconsistent shadows that read as dirt |
| 6 | Palette: ground, body, shadow, accent, ink | Five hex values | Palettes that grow one tone at a time until they are muddy |
| 7 | Face: eye set, mouth, blush | `oval pair, soft smile, blush on` | Faces that default to the same three-feature mask on every character |
| 8 | Three details with a reason each | `seam (manufactured)`, `cord (powered)`, `cap (closed)` | Decorative noise added to fill space |
| 9 | One deliberate asymmetry | `shade tilted 8°`, `mouth ends differ by 3` | Characters that look manufactured rather than alive |
| 10 | Props or badge | `none`, `badge "CERTIFIED" top right`, `label pill bottom left` | Props that hijack the composition or introduce a second subject |
| 11 | Canvas and use | `512 square, app icon`, `1024×768, sticker sheet` | Cropping at the target aspect and detail that is invisible at the delivery size |

## Worked example

```
1  subject            desk lamp
2  archetype          object-with-face
3  silhouette         stout base, two-segment arm, leaning conical shade
4  mass               low and heavy, shade overhangs to the right
5  light              top-right
6  palette            ground #FFD23F  body #2E7D7A  shadow #1F5E5C
                      accent #F26B5E  ink #14312F  specular #FFFDF6
7  face               oval eye pair, asymmetric soft smile, blush on
8  details            base seam, pull cord with bead, joint bolt on the arm
9  asymmetry          shade tilted 8 degrees, cord hangs off-centre
10 props              none
11 canvas             512 square, app icon at 32 and 128
```

## Reading a brief that arrives as a sentence

A request like "a friendly lamp mascot for a study app" answers 1, 2 (by implication: an object with a face), and nothing else. The rest is decided by the run and written down:

- archetype from the object's own proportions: a lamp with a wide base is `object-with-face` with a low mass;
- silhouette word from the identifying feature: the shade, not the base;
- palette from the product's existing colours if the brief names a product, otherwise from the constitution's palette law;
- details from how the object works: a cord, a switch, a seam;
- asymmetry from the pose: a tilt, not a distortion.

Write the filled worksheet into `brief.md` beside the SVG so the choices are reviewable rather than invisible.
