# Trending Elder · Channel handoff

**Trending Elder** is a faceless short-form channel. One character, **Alar Voss**, a calm 72-year-old European elder with a long silver-white beard, sits in a quiet room and states what is true about relationships, self-respect, discipline and human behavior. Every video is 7 to 15 seconds: a hook, a statement, five points, a closing line and a soft call to follow.

- Handle: `@TrendingElder` on Instagram (primary), TikTok and YouTube
- Voice: Eleven Labs, voice **Clint**, locked settings (Module 6.3)
- Images: Google Gemini Nano Banana / Whisk (Module 6.1)
- Positioning: timeless clarity inside a modern, trend-driven world

This repository is the complete handoff: a website that explains the whole system, the 26 source documents, the character images and the AI channel instructions. Someone new should be able to run or rebuild the channel from it.

> Status: **final handoff** (December 23, 2026). Open decisions were settled by creative direction; see `missing.html`.

---

## 01 · Open the site

The site is plain HTML, CSS and JavaScript. Nothing needs to be installed or built to view it.

- **On your computer or from Google Drive:** download and unzip the folder, then double-click `index.html`. It opens in your browser as the full website, with every page, image and download working. Keep the folder together: the pages link to the files next to them. (Google Drive itself shows HTML files as text, so download the folder first, then open it.)
- **On the web:** publish it with GitHub Pages (below) and share the link.

## 02 · What is on the site

The menu has eight items. The home page is reached from the name at the top left.

| Page | File | What it gives you |
|---|---|---|
| Home | `index.html` | The channel in one screen, where to start, the locked facts |
| Alar Voss | `alar-voss.html` | The character, his voice, the nine reference plates, the master character prompt |
| The rooms | `rooms.html` | The Restoration Hardware rooms he sits in: rules, the room images, which room for which post, the RH guide and blueprint |
| Ready posts | `posts.html` | Post 00 (three versions) and Posts 01 to 20, every production pack in full, with the images Ira made for Posts 00 to 08 |
| Recreate | `recreate.html` | Nine numbered steps from reading the rules to running the channel daily |
| Instructions | `instructions.html` | The AI system prompt for writing scripts, plus the image and music master prompts, with copy buttons |
| Modules | `system.html` | All 26 documents in six parts, each as a readable page with its PDF |
| Downloads | `downloads.html` | Every file, one click each |

Also linked from these pages: `inspiration.html` (the reference channel and the rough feeling to carry over) and `missing.html` (what is still needed for a full handoff).

Every module page has a contents list, the full text of the PDF, copy buttons on every prompt, a search box on the long libraries (outfits, rooms, 100 titles, posts, hooks), and a Download PDF button.

## 03 · Repository layout

```
index.html, alar-voss.html, rooms.html, recreate.html, instructions.html, system.html, downloads.html, inspiration.html, missing.html
modules/                      one page per module (generated from the PDFs)
assets/css/site.css           all styling (IRA X LAB brand visuals)
assets/js/site.js             menu, copy buttons, search filter
assets/images/                web-size character plates; assets/images/rooms/ the 18 room images
docs/CHANNEL_INSTRUCTIONS.md  the AI system prompt as a text file
docs/IRAXLAB-Brand-Visuals.md the brand guide the site follows
docs/style/                   Men's Style Standard PDF: the clothes only, for any man in any project
docs/source/modules/          the 26 source PDFs (the source of truth)
docs/source/character-images/ full-size originals of the nine plates
docs/source/reference/        deck, mind map, infographic, Pages files, RH video
tools/build_site.py           rebuilds the site from the PDFs
tools/pages/                  editable page fragments for the six main pages
tools/cache/                  text extracted from the PDFs, used by the builder
tools/style/                  rebuilds the style PDF: key.py cuts the plates, make_pdf.py lays out the PDF
```

## 04 · The system in six parts

1. **System Identity**: 1.1 Master Operating System, 1.2 Brand Strategy, 2.1 Alar Voss Character Bible
2. **Authority & Rules**: Master System Map, 2.2 Tone & Content Rules
3. **Visual System**: 3.1 Visual Brand System, 3.2 Outfit System (31 looks), 3.3 Environment Prompt Library (30 rooms)
4. **Content Engine**: 4.1 Content Architecture, 4.2 LSI Keywords, 4.3 Book Integration, 7.1 Posts 1–50, 7.2 Posts 51–100, 7.3 Hook Library
5. **Platform & Production**: 5.1 Instagram, 5.2 TikTok, 5.3 YouTube, 6.1 AI Images, 6.2 Video Production, 6.3 Voice
6. **Growth & Scale**: 8.1 90-Day Launch Plan, 8.2 Viral Multiplication, 8.3 Engagement & Community

When two documents disagree, the decisions on `missing.html` win; for anything not listed there, Module 1.1 (Section 02, authority hierarchy) decides. The PDFs in `docs/source/modules/` are the source of truth; the web pages are generated from them.

## 05 · Publish on GitHub Pages

1. Create a new **private** repository on GitHub named `trending-elder`. A public one would show the images, the full system and the contact email to anyone.
2. Push the contents of this folder with GitHub Desktop or the commands below. The GitHub website's upload button takes at most 100 files at a time and 25 MB per file, and this folder has more files than that, so use GitHub Desktop or git:
   ```
   git init
   git add .
   git commit -m "Trending Elder handoff site"
   git branch -M main
   git remote add origin https://github.com/YOUR-ACCOUNT/YOUR-REPO.git
   git push -u origin main
   ```
3. In the repository, open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, and save.
4. After a minute the site is live at `https://YOUR-ACCOUNT.github.io/YOUR-REPO/`.

GitHub Pages on a private repository needs a paid GitHub plan. The `.nojekyll` file is already included so GitHub serves the files as they are.

The full-size originals in `docs/source/character-images/` are about 260 MB in total. Every file is under GitHub's 100 MB limit. For a lighter repository, keep only the web-size copies in `assets/images/`; the Downloads page then needs those links removed.

## 06 · Update the site

- **Change a main page** (home, setup guide, missing list): edit the fragment in `tools/pages/`, then rebuild.
- **A module PDF changed**: replace the PDF in `docs/source/modules/` with the same file name, then rebuild.
- **Change the AI instructions**: edit `docs/CHANNEL_INSTRUCTIONS.md`, then rebuild.

Rebuild:

```
python3 -m pip install pymupdf pymupdf4llm
python3 tools/build_site.py
```

## 07 · Design

The site follows the IRA X LAB Brand Visuals guide (`docs/IRAXLAB-Brand-Visuals.md`): the 8 brand colors only, black or white text only, Inter Bold capitals for titles, Titillium Web for text, sizes in multiples of 3, spacing in 9 / 18 / 27 / 36 px steps, 3 px corners at most, hairlines instead of boxes, sections numbered 01, 02, 03, museum labels on photos, and a split screen on desktop.

The **video** rules are different and live in Module 3.1 (soft white #F4F4F2 text, warm gold #C6A96B accents, warm rooms, no pure white). Those rules are content for making videos; they do not style this site.

The header shows the Trending Elder logo, an open antique bronze Dharma wheel (locked on December 23, 2026), from `assets/images/logo/`. The SVG files are the vector masters. Antique bronze on black is the main version; black-on-white and white-on-black versions follow the IRA X LAB rule. See `docs/LOGO.md` for the rules and the prompt to recreate it.

## 08 · What is still missing

See `missing.html` (or `MISSING.md`). Every conflict between documents is settled there, with the decision written out. What is still missing are files only the owner can supply: module 9.2, the YouTube banner and thumbnail template, the Eleven Labs voice ID, music and ambient sound files, images for the rooms that have none, the 60-second Post 00, the link-in-bio page and free guide, and the planning sheets. The owner also needs to reserve the @TrendingElder handles and register the email domain.

## 09 · Rules for anyone using this repository

- Never store account logins, passwords or API keys in this repository.
- All rights reserved (see `LICENSE`). Keep the repository private.
- The character is locked: age 72, long silver-white beard, ring on the right ring finger, Eleven Labs Clint voice.
- Structure precedes expansion. Deviation from the system is not creativity; it is brand damage (Module 1.1).
