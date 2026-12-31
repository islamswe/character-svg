# Style constitution

Fixed rules for every character this system draws. They are not defaults to be overridden per job; a run that departs from one documents why in `brief.md` and says so in its delivery note.

## 1. Palette law

| Role | Count | Rule |
| --- | --- | --- |
| Ground | 1 | Saturated, mid-to-high value, hue at least 60° away from the dominant body hue. Flat or a two-stop vertical gradient of the same hue. |
| Body family | 2–3 | One hue. Base tone at mid value, shadow tone 12–18% darker in lightness, optional highlight 8–12% lighter. |
| Accent | 1 | Complementary or triadic to the body. Used at most twice in the whole drawing. |
| Ink | 1 | Near-black with the body hue mixed in (never pure `#000`). Used for outlines, eyes, mouth, label text. |
| Specular | 1 | Near-white, slightly warm or cool to match the light. Used only for highlight dots and the brightest rim. |
| Support | 0–2 | Only if the brief needs them: a secondary material tone (wood, metal, paper) and a blush tone. |

Total: 7 to 10 colours. Worked example of a legal palette:

```
ground    #FFD23F   body      #2E7D7A   shadow  #1F5E5C   highlight #3FA39B
accent    #F26B5E   ink       #14312F   specular #FFFDF6  blush    #F2917E
```

Illegal, and the two most common failures: a fourth body tone added to model a curve (split the form instead), and an accent repeated on every detail until nothing is emphasised.

## 2. Depth recipe

Applied in this order. A form that stops before step 4 reads flat; a form that needs step 5 to read has a shape problem.

1. **Base fill.** The form's base tone, as one path.
2. **Shadow shape.** A second path over the base, filled with the shadow tone, following the contour of the form on the side away from the light. Not an offset copy of the form: an offset copy produces a uniform band that reads as a stroke. Close the shadow path along the form's own edge, and let its inner boundary be a curve.
3. **Rim.** Where one form overlaps another, draw a rim of the shadow tone on the *lower* form, inside a `clipPath` of that form. The rim is thickest where the upper form meets it and fades to nothing away from the contact. Implement the fade with a `linearGradient` from shadow tone at 70% opacity to the same tone at 0%.
4. **Contact shadow.** On the ground, under the character: an ellipse whose fill is a `radialGradient` from the ink at 22% opacity to 0%. Width 60–75% of the character's base width; height 8–12% of the character's height. Offset 2–4 px away from the light.
5. **Specular.** One dot per glossy element (eyes, glass, metal, varnish). Small: 3–6% of the element's width. Placed on the light side, never centred.

Light direction is top-right by default: shadows fall to the lower-left, rims sit on the lower form nearest the contact, and speculars sit at the upper-right of their element. One direction for the entire drawing.

## 3. Outline policy

Two modes, chosen per character and held for the whole drawing:

- **Outlined** — every silhouette and every interior division carries a stroke of the ink colour, weight 3 px at 512 px canvas (0.6% of the short edge), `stroke-linejoin="round"`, `stroke-linecap="round"`. Interior details may use 2 px. Never mix 2, 3 and 5 px in one drawing without a stated reason.
- **Unoutlined** — no strokes at all; forms are separated by tone contrast and rims only. Requires a palette where every adjacent pair differs by at least 12% lightness. Faces still need the ink for eyes and mouth.

An outlined character may drop the outline on one element to make it recede (a far arm, a background prop). Say which element and why.

## 4. Geometry scale

| Element | Size at 512 px |
| --- | --- |
| Minimum shape dimension | 8 px (smaller shapes vanish at 32 px) |
| Minimum stroke width | 3 px outlined, 6 px unoutlined separation |
| Corner radius, small detail | 4–6 px |
| Corner radius, body | 12–20% of the form's short side |
| Eye diameter | 6–11% of head width |
| Eye separation | 1.6–2.2 eye diameters between centres |
| Mouth width | 14–22% of head width |
| Blush ellipse | 8–12% of head width |
| Contact shadow height | 8–12% of character height |

Numbers are anchors, not a grid to snap to. Two characters in one family should differ by at least 15% in their body proportions or they read as recolours.

## 5. Canvas and grid

- Default 512 × 512, `viewBox="0 0 512 512"`.
- Safe margin 48 px (9.4% of the short edge) on all four sides. Nothing that matters crosses it; one element may bleed deliberately, and only one.
- Character occupies 60–80% of the short edge. Under 60% the character floats in the frame; over 85% the ground has no room to breathe.
- Visual centre of mass at 50–58% of canvas height.
- Optional 32 px construction grid: 16 columns. Use it while planning, delete the guides from the delivered file.

## 6. Faces

- Eyes on or slightly above the head's horizontal midline. Below the midline reads sad or tired; use that only when the brief asks for it.
- Both eyes the same size and tone. Asymmetry belongs in the mouth, the brow or the body, not in the eye pair, unless the brief calls for a wink.
- Mouth asymmetric by 2–4 units at the two ends. A mirrored smile reads as an icon, not a character.
- Blush on the cheek plane, vertically between the eye and the mouth, horizontally inside the head's edge.
- No nostrils, no teeth, no detailed tongue unless the brief asks. Faces at this scale are three features and a highlight.

## 7. Props, badges and labels

- Props are drawn from the same palette; a prop with its own unrelated colour becomes the subject.
- Badge: disc + 1.2–2 px ring in the ink + two lines of centred text, rotated as a whole by 6–14° from the horizontal. Ring weight stays constant around the circle.
- Label pill: rounded rect, corner radius = half its height, 2–3 px border, 1–2 px drop shadow at 20% opacity, offset down and away from the light.
- Text: one family, two sizes maximum per drawing, letter-spacing 0.02–0.04 em. Text is not converted to paths unless the brief needs exact letterforms.
- Labels sit in the corners, never over the character's silhouette, and never both bottom corners at once.

## 8. Asymmetry budget

Every character carries at least one, at most three, deliberate asymmetries:

- a mouth whose ends differ;
- one prop out of alignment by 2–5°;
- one eye a pixel lower, only if the brief wants a wink or a squint;
- one limb in a different pose;
- one detail missing on one side (a stitch, a button, a chip).

Perfectly mirrored characters read as icons. Randomly scattered detail reads as noise. The budget is what separates the two.

## 9. What counts as done

- Renders at 32, 128 and 512, and all three were inspected.
- Palette counted and within the cap.
- One light direction verified across every form.
- Contact shadow present.
- Asymmetry budget spent.
- The three weakest areas named in the delivery note.
