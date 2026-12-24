# IRA X LAB · BRAND VISUALS

Use this file in every IRA X LAB project. Every page, deck, PDF, post, email and website follows these rules. Taken from the IRA X LAB Business Hub, Brand Visuals, December 14, 2026.

---

## 01 · LOGO

- Two versions only:
  - Black logo on a pure white background (#FFFFFF).
  - White logo on a pure black background (#000000).
- High contrast. Nothing else.
- Logo font: Axiforma Heavy. Logo only. Never for normal text.

The logo must never:
- Use any color other than black or white. No gradients. No effects.
- Sit on Bronze, Blue, Silence, Stellar, Platinum, Secret or photos.
- Get an outline, shadow or frame.
- Be redrawn, stretched, squeezed or rotated.
- Stand vertical.
- Have a pattern on top.

Logo files: use the two logo files from the Business Hub (black on white, white on black). Never rebuild the logo from type.

---

## 02 · COLORS

8 colors. Use only these. Everywhere.

| Name | Hex | Role |
|---|---|---|
| White | #FFFFFF | Primary. Default background. Every final file. |
| Black | #000000 | Primary. Default text. Strong and clear. |
| Blue | #AABEC9 | Primary. Used with White and Black. Soft accent. |
| Silence | #D1DCE3 | Secondary. Soft backgrounds. Dividers. |
| Stellar | #89929A | Secondary. Supporting elements. Screen use. |
| Platinum | #C0C0C0 | Secondary. Accents. Small details. |
| Secret | #495464 | Supportive. Dark backgrounds. Table headers. |
| Bronze | #AA976C | Supportive. Luxury accents. Never behind the logo. |

For code:

```css
:root {
  --white:    #FFFFFF;
  --black:    #000000;
  --blue:     #AABEC9;
  --silence:  #D1DCE3;
  --stellar:  #89929A;
  --platinum: #C0C0C0;
  --secret:   #495464;
  --bronze:   #AA976C;
}
```

---

## 03 · CONTRAST & PRINT

Light background, black text. Dark background, white text. No exceptions.

| Background | Text |
|---|---|
| White | Black |
| Silence | Black |
| Platinum | Black |
| Bronze | Black |
| Blue | White |
| Stellar | White |
| Secret | White |
| Black | White |

- Text is pure Black or pure White. No other text colors. No gray text.
- Never dark on dark. Never light on light.
- No gradients. No shadows. No glow.
- Small labels stay easy to read on their background.
- Every final file has a pure white background (#FFFFFF). Never off-white, cream or light grey.

Printing and PDFs:
- White page. Black text. Thin lines.
- No full dark pages. Black, Secret and Stellar fills are for screens only.
- No color backgrounds or big color blocks. Color only for small accents.
- Images only where needed.

---

## 04 · TYPOGRAPHY

| Use | Font | Notes |
|---|---|---|
| Titles | Inter Bold | All caps. Page titles and headings. Never for body text. |
| Text | Titillium Web | Body, subheads, labels. |
| Logo | Axiforma Heavy | Logo only. Never for text. |

Titillium Web weights:
- Regular: body text, captions, tables.
- SemiBold: subheads, labels, buttons.
- Bold: key words, card titles, emphasis.

Sizes:

| Use | Website | PDF | Email |
|---|---|---|---|
| Display | 54 px | 36 pt | 36 px |
| Titles | 36 px | 27 pt | 27 px |
| Headings | 27 px | 18 pt | 21 px |
| Subheads | 21 px | 15 pt | 18 px |
| Body | 18 px | 12 pt | 15 px |
| Labels | 12 px | 9 pt | 12 px |

Rules:
- Every size is a multiple of 3.
- Mobile titles: 27 px.
- Line spacing: 1.5 × the text size.
- Lines stay under 70 characters.
- Labels are short words, always in capitals, never full sentences.

Web fonts:

```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@700&family=Titillium+Web:wght@400;600;700&display=swap" rel="stylesheet">
```

```css
body  { font-family: "Titillium Web", sans-serif; font-size: 18px; line-height: 1.5; color: #000000; background: #FFFFFF; }
h1, h2, h3 { font-family: "Inter", sans-serif; font-weight: 700; text-transform: uppercase; }
```

---

## 05 · LAYOUT & GRID

- 3 columns is the default grid. Cards, images and text.
- 6 or 9 columns for dense content. Small cards and photo sets.
- Never 2, 4 or 5 columns.
- Spacing in steps of 3, 6 and 9: 9 · 18 · 27 · 36 px for margins, padding and gaps.
- Text aligned left. Only one key item centered. Never decorative.
- Corners: 3 px at most. Never soft or bubbly.
- Thin hairline lines between content. No frames, no heavy boxes. Empty space does the work.
- Main images go edge to edge. No margins around them.
- Alternate pages: one full image page, one plain white page. Repeat.
- Every section is numbered with two digits: 01, 02, 03. Page info small at the bottom edge.
- Museum labels: small, quiet text in the corner of a photo, like a label in a museum. Example: PLATE 01 · THE ARCHIVE · 2026
- Photo sets come in 3, 6 or 9. Every photo has the same crop and the same height, so rows line up and captions sit on one line.
- Desktop: split screen. Still image left, text scrolls on the right.
- Mobile: full-width images, short text between them, small menu in the corner.

Principles:
- Never cluttered. If in doubt, remove it. Space is structure.
- No decoration. Beauty comes from structure.
- One focal point per design. Nothing competes with it.

---

## 06 · VAN DE GRAAF GRID (fixed pages)

Use it for PDFs, documents, letters, print, social posts, carousels and image layouts. Not for websites, emails or app screens (those use the 3, 6, 9 grid).

- Divide the page into 9 columns and 9 rows.
- Margins: inside 1/9, top 1/9, outside 2/9, bottom 2/9.
- The text block is 2/3 of the page width and 2/3 of the height.
- Small images sit inside the text block, full block width, with a museum label right under them.
- Main images fill the whole page, edge to edge. The facing page stays text.
- Never place an image in the margins.

---

## 07 · IMAGE STYLE

A clean digital space. White rooms, code and numbers. Not a medical or science lab.

- Large white spaces. Still compositions. Soft, even light. White, silver, bronze.
- One main subject. Lots of empty space.
- Real textures, real light. No plastic look.
- Still by default. Motion only with meaning, slow and controlled.
- Materials: stone, marble, glass, matte metal, concrete, heavy paper, brushed aluminum, bronze, quiet air or wind in fabric or paper.

Never show:
- Neon. Clutter. Decoration.
- Lab props: test tubes, microscopes, medical props.
- Busy or crowded rooms. Dark, gloomy scenes.
- Warm or earthy colors. Bronze is the only warm accent.
- Stock-photo looks: posed smiles, handshakes.
- Text or logos baked into images. Add text after.

---

## 08 · FINAL CHECKLIST

- Logo is Black on White or White on Black.
- Only the 8 brand colors.
- Inter Bold caps for titles. Titillium Web for text. Axiforma for the logo only.
- Black text on light. White text on dark. No gray text.
- Pure white background. No big color areas. No dark areas in print.
- Grid of 3, 6 or 9. Spacing in 3 / 6 / 9 steps. Text left-aligned.
- One focal point. No clutter. Plenty of space.
- Images follow the Image Style rules.
- Every group has 3, 6 or 9 items.
- Sections numbered 01, 02, 03. Museum labels small and quiet.
- Every picture in a row is the same height. Captions line up.
