# Trending Elder logo

**Status: LOCKED, December 23, 2026.** Approved by Ira. This open antique bronze Dharma wheel is the final logo. Use the files as they are; never redraw, recolor or stretch them.

## What it means

The logo is a Dharma wheel, the old symbol of a teaching set in motion. Its eight spokes stand for the eight parts of the right path: right view, intention, speech, action, livelihood, effort, mindfulness and concentration. The lotus at the center stands for a calm, clear mind that grows out of difficulty. The octagon plate and the heavy rim give it weight and steadiness: an elder's wisdom, earned and unshaken. The wheel is open between the spokes, so light and space pass through it: nothing in it is closed off.

## Files

All files are in `assets/images/logo/`. The SVG files are the vector masters: use them for print, merch and any large size. The PNG files are 2000 px wide.

| File | Use |
|---|---|
| trending-elder-logo-antique-on-black | Main version: shaded bronze on black |
| trending-elder-logo-antique-on-black-patina.png | The most antique look, with patina, for profile pictures, intros and end cards |
| trending-elder-logo-antique | Shaded bronze, see-through background |
| trending-elder-logo-bronze-on-black / -bronze | Flat one-color bronze #B08D57, for small sizes, embossing and engraving |
| trending-elder-logo-black-on-white / -white-on-black | The two versions the IRA X LAB guide asks for |
| trending-elder-logo-black / -white | See-through backgrounds |
| trending-elder-logo-name-* | The same, with TRENDING ELDER underneath in EB Garamond |
| trending-elder-profile-800.png | Profile picture for YouTube, TikTok and Instagram |
| favicon-48.png, apple-touch-icon.png | Browser and phone icons |
| reference/ | Ira's two reference photos of antique Dharma wheels. For reference only: they are not the logo and are not ours to publish. |

## Rules

- Colors: aged bronze on near-black #0A0A0A. The flat bronze is #B08D57. Black-and-white versions for documents.
- Below 64 px, use the flat bronze version; the shaded one loses detail.
- Keep clear space around the mark of at least a quarter of its width.
- Never stretch, rotate, recolor, outline or add effects.
- The name uses EB Garamond, already turned into outlines, so no font is needed to use the files.

## How it was made

The vector was drawn in code, so it can be rebuilt exactly: run `python3 tools/logo/make_logo.py <output folder> <path to EBGaramond[wght].ttf>` (needs the Python packages `fonttools`, `cairosvg`, `pillow` and `numpy`; EB Garamond is free from Google Fonts).

## Prompt to recreate it with an image tool

```
Antique bronze Dharma wheel emblem for "Trending Elder", a wisdom channel led by a calm elder mentor. An eight-spoked wheel set inside a thick octagonal bronze plate, on a solid near-black background #0A0A0A. Eight turned, baluster-shaped spokes, each with small carved collars, run from a lotus hub to a heavy round rim. The wheel is open: the spaces between the spokes are cut through, so the black background shows between them. The hub is a double ring of sixteen lotus petals around a smooth domed center boss. A ring of small round beads circles the rim, framed by fine engraved lines, and the octagon has a thin inner border line. Warm aged bronze, from pale gold highlights #EBCB8E to deep brown shadows #6E5029, with a soft patina and gentle wear on the raised edges, like a centuries-old temple relic. Perfectly symmetrical, centered, seen straight from the front, quiet and dignified: wisdom, respect, peace and enlightenment, strong and masculine. No text, no people, no extra ornaments, no glow. Square format, with generous black space around it: the octagon fills only about 70 percent of the width. Still clear at small sizes.
```

For the version with the name, use the same prompt, remove "no text" and add:

```
Below the emblem, the words TRENDING ELDER in one line of widely spaced uppercase serif letters, in warm bronze #C9A46A, about as wide as the octagon.
```

Image tools often misspell words, so check the name letter by letter.
