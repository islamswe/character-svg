# Parts library

Copy-ready fragments on a 512 × 512 frame, 48 px margin. Coordinates are anchors: scale, skew and re-anchor them per brief, but keep the topology (how many paths a part is made of) and the tone roles. Every fragment assumes the light is top-left.

## Body archetypes

### Round
Wide, low, slightly heavier on the left so it does not read as a circle.

```svg
<g id="body">
  <path d="M256 116C344 116 408 178 408 262C408 348 342 410 254 410C168 410 104 350 104 264C104 180 168 116 256 116Z" fill="var(--body)"/>
  <path d="M104 264C104 180 168 116 256 116C300 116 340 132 368 160C338 146 302 138 264 138C182 138 126 194 124 268C123 316 140 358 168 388C130 366 104 320 104 264Z" fill="var(--shadow)"/>
</g>
```

The shadow path is a closed contour along the left edge: it follows the body outline on the outside and returns along a curve inside. That is the shape of a lit-from-the-right shadow, and it is why the fragment does not look like a stroked band.

### Tall
Rounded rectangle with a taper and a heavier foot.

```svg
<g id="body">
  <path d="M198 112H318C336 112 348 126 348 144L356 372C357 396 342 414 318 414H194C170 414 155 396 156 372L164 144C164 126 180 112 198 112Z" fill="var(--body)"/>
  <path d="M164 144C164 126 180 112 198 112H226L214 414H194C170 414 155 396 156 372Z" fill="var(--shadow)"/>
  <path d="M318 112H348L356 372C357 396 342 414 318 414H292L304 112Z" fill="var(--highlight)" opacity=".45"/>
</g>
```

### Blob
Three cubic segments, no symmetry, one flat-ish underside so it can sit.

```svg
<g id="body">
  <path d="M170 402C120 372 106 300 138 236C168 176 232 132 296 142C366 152 412 214 402 288C392 356 330 406 262 410C226 412 196 412 170 402Z" fill="var(--body)"/>
  <path d="M138 236C168 176 232 132 296 142C320 146 342 156 360 170C330 152 296 148 262 156C204 170 158 220 148 284C142 322 150 358 168 386C136 356 118 300 138 236Z" fill="var(--shadow)"/>
</g>
```

### Object with a face
The host object keeps its own proportions; the face sits on a plate, not floating on the surface.

```svg
<g id="host">
  <rect x="132" y="150" width="248" height="230" rx="46" fill="var(--body)"/>
  <path d="M132 196C132 170 150 150 178 150H212V380H178C150 380 132 360 132 334Z" fill="var(--shadow)"/>
  <rect x="120" y="128" width="272" height="44" rx="18" fill="var(--highlight)"/>
</g>
<g id="face-plate">
  <ellipse cx="256" cy="272" rx="86" ry="62" fill="var(--highlight)" opacity=".55"/>
</g>
```

The plate is what stops a face on a box from looking like a sticker: it gives the eyes a surface with its own tone.

## Eye sets

All sets use the ink for the eye and the specular tone for the dot. `r` is the eye radius; `dx` is half the separation between centres.

```svg
<!-- A. oval pair, friendly default -->
<g id="eyes">
  <ellipse cx="226" cy="244" rx="17" ry="20" fill="var(--ink)"/>
  <ellipse cx="286" cy="244" rx="17" ry="20" fill="var(--ink)"/>
  <circle cx="232" cy="237" r="5" fill="var(--specular)"/>
  <circle cx="292" cy="237" r="5" fill="var(--specular)"/>
</g>

<!-- B. tall pair, alert -->
<g id="eyes">
  <ellipse cx="226" cy="246" rx="14" ry="24" fill="var(--ink)"/>
  <ellipse cx="286" cy="246" rx="14" ry="24" fill="var(--ink)"/>
  <circle cx="231" cy="236" r="4.5" fill="var(--specular)"/>
  <circle cx="291" cy="236" r="4.5" fill="var(--specular)"/>
</g>

<!-- C. dot pair, small-scale safe -->
<g id="eyes">
  <circle cx="228" cy="248" r="11" fill="var(--ink)"/>
  <circle cx="284" cy="248" r="11" fill="var(--ink)"/>
  <circle cx="232" cy="244" r="3.5" fill="var(--specular)"/>
  <circle cx="288" cy="244" r="3.5" fill="var(--specular)"/>
</g>

<!-- D. closed, content -->
<g id="eyes">
  <path d="M210 248C218 258 234 258 242 248" stroke="var(--ink)" stroke-width="7" fill="none" stroke-linecap="round"/>
  <path d="M270 248C278 258 294 258 302 248" stroke="var(--ink)" stroke-width="7" fill="none" stroke-linecap="round"/>
</g>
```

Set C is the only one that survives 32 px on a small head. Use it whenever the delivery size goes below 64 px.

## Mouths

```svg
<!-- soft smile, ends deliberately unequal -->
<path d="M232 296C242 312 266 314 280 300" stroke="var(--ink)" stroke-width="7" fill="none" stroke-linecap="round"/>

<!-- open smile: mouth shape plus a tongue-free interior -->
<path d="M230 294C238 316 270 318 282 296C266 306 244 306 230 294Z" fill="var(--ink)"/>
<path d="M240 300C248 308 264 308 272 300" stroke="var(--highlight)" stroke-width="4" fill="none" stroke-linecap="round"/>

<!-- small o, surprised -->
<ellipse cx="256" cy="302" rx="12" ry="15" fill="var(--ink)"/>

<!-- flat with one corner up, deadpan -->
<path d="M232 302H276" stroke="var(--ink)" stroke-width="7" stroke-linecap="round"/>
<path d="M276 302C280 298 284 296 288 296" stroke="var(--ink)" stroke-width="7" fill="none" stroke-linecap="round"/>
```

## Blush

```svg
<g id="blush" fill="var(--blush)" opacity=".55">
  <ellipse cx="204" cy="286" rx="21" ry="12"/>
  <ellipse cx="310" cy="286" rx="21" ry="12"/>
</g>
```

Offset the pair from the eye centres by one eye radius outward. Blush level with the eyes reads as a mask; level with the mouth reads as a chin.

## Arms

Capsule strokes. `stroke-width` 20–26 at 512 px; below 18 the arm disappears at 128 px.

```svg
<!-- straight arm, hanging -->
<path d="M186 288C170 316 164 344 166 372" stroke="var(--body)" stroke-width="22" fill="none" stroke-linecap="round"/>

<!-- bent arm, waving: shadow copy offset down-left, drawn first -->
<path d="M326 300C348 288 362 266 358 244" stroke="var(--shadow)" stroke-width="24" fill="none" stroke-linecap="round" opacity=".8"/>
<path d="M330 296C352 284 366 262 362 240" stroke="var(--body)" stroke-width="24" fill="none" stroke-linecap="round"/>
<circle cx="362" cy="236" r="17" fill="var(--body)"/>
<circle cx="368" cy="230" r="6" fill="var(--highlight)" opacity=".6"/>
```

Draw the shadow copy first and slightly offset: the arm then has a lit edge and a shaded edge without a fourth tone.

## Feet

```svg
<g id="feet">
  <ellipse cx="206" cy="404" rx="40" ry="18" fill="var(--shadow)"/>
  <ellipse cx="306" cy="404" rx="40" ry="18" fill="var(--shadow)"/>
  <ellipse cx="206" cy="400" rx="40" ry="17" fill="var(--body)"/>
  <ellipse cx="306" cy="400" rx="40" ry="17" fill="var(--body)"/>
</g>
```

Feet are the cheapest way to make a floating object sit down. They also give the contact shadow something to sit under.

## Contact shadow

```svg
<defs>
  <radialGradient id="contact" cx="50%" cy="50%" r="50%">
    <stop offset="0%" stop-color="var(--ink)" stop-opacity=".22"/>
    <stop offset="70%" stop-color="var(--ink)" stop-opacity=".08"/>
    <stop offset="100%" stop-color="var(--ink)" stop-opacity="0"/>
  </radialGradient>
</defs>
<ellipse cx="258" cy="424" rx="150" ry="30" fill="url(#contact)"/>
```

Offset the ellipse 2–4 px away from the light and make it wider than the base: a shadow the same width as the base reads as a plinth.

## Badge

```svg
<g id="badge" transform="rotate(-8 316 96)">
  <circle cx="316" cy="96" r="54" fill="var(--badge-fill)"/>
  <circle cx="316" cy="96" r="54" fill="none" stroke="var(--ink)" stroke-width="1.6"/>
  <circle cx="316" cy="96" r="44" fill="none" stroke="var(--ink)" stroke-width="1.2" opacity=".7"/>
  <text x="316" y="88" text-anchor="middle" font-family="system-ui, sans-serif" font-size="15" font-weight="700" fill="var(--badge-ink)" letter-spacing="0.6">CERTIFIED</text>
  <text x="316" y="108" text-anchor="middle" font-family="system-ui, sans-serif" font-size="15" font-weight="700" fill="var(--badge-ink)" letter-spacing="0.6">HANDMADE</text>
</g>
```

Badge fill is a tint of the accent or the body, never a new hue. Rotate the whole group, not the text.

## Label pill

```svg
<g id="label">
  <rect x="52" y="404" width="196" height="52" rx="26" fill="var(--ink)" opacity=".18" transform="translate(-2 3)"/>
  <rect x="52" y="404" width="196" height="52" rx="26" fill="var(--label-fill)" stroke="var(--ink)" stroke-width="2.5"/>
  <text x="150" y="437" text-anchor="middle" font-family="system-ui, sans-serif" font-size="19" font-weight="700" fill="var(--ink)" letter-spacing="0.8">SMALL BATCH</text>
</g>
```

The shadow is a duplicate rect, not a filter: it stays crisp at every size and costs nothing to edit.

## Rim between two forms

```svg
<defs>
  <clipPath id="clip-lower"><use href="#lower-form"/></clipPath>
  <linearGradient id="rim-fade" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="var(--shadow)" stop-opacity=".75"/>
    <stop offset="100%" stop-color="var(--shadow)" stop-opacity="0"/>
  </linearGradient>
</defs>
<g clip-path="url(#clip-lower)">
  <rect x="0" y="0" width="512" height="512" fill="url(#rim-fade)"/>
</g>
```

The rim lives on the lower form, clipped to it, fading away from the contact. That is what makes a head sit on a body rather than hover over it.

## Assembly order

```svg
<svg viewBox="0 0 512 512" role="img" xmlns="http://www.w3.org/2000/svg">
  <title>...</title>
  <defs><!-- gradients, clip paths --></defs>
  <g id="ground"><rect width="512" height="512" fill="var(--ground)"/></g>
  <g id="contact-shadow">...</g>
  <g id="props-back">...</g>
  <g id="body">...</g>
  <g id="arms">...</g>
  <g id="feet">...</g>
  <g id="face">...</g>
  <g id="details">...</g>
  <g id="props-front">...</g>
</svg>
```

Back-to-front is not decorative ordering: it is what makes the rim and the contact shadow land correctly.
