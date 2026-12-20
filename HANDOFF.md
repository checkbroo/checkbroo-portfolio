# CHEKBROO portfolio — handoff (for editing in any Claude account)

Vite + React 18 + Framer Motion. Bilingual EN / UZ (Uzbek in the NEW 2026 Latin alphabet: Ö Ğ Ş Ç).

## Where things are
- `src/projects.js`   → ALL projects, categories, images, texts (EN + UZ). Add / replace / remove work here.
- `public/projects/<project>/` → project images (served untouched, original quality).
- `src/main.jsx`      → components (hero, grid, case study, lightbox) and all UI texts (`S` object: `en` / `uz`).
- `src/styles.css`    → all styling.
- `tools/make-preview.sh` → builds `chekbroo-preview.html`, a single self-contained file for Claude artifacts.

## Common edits
- New project: copy an entry in `src/projects.js`, add images in `public/projects/<id>/`, add a `const X = f => \`/projects/<id>/${f}\`` helper at the top.
- New post / cover: add `P('file.jpg')` to the section's `images` list. Carousel post = `{ slides: [P('a.jpg'), P('b.jpg')] }`.
- Text fixes: edit the `{ en, uz }` strings. Keep Uzbek in the new alphabet (o‘→ö, g‘→ğ, sh→ş, ch→ç).

## Build / publish
- If `npm install` fails with ENOTFOUND the Claude chat has no internet: ask the owner to turn network access on in Claude settings (Capabilities → code execution / network), then retry.
- Production site: `npm install && npm run build` → `dist/` (deploy on Vercel / Netlify, see README.md).
- Claude artifact preview: `bash tools/make-preview.sh` → publish `chekbroo-preview.html` with the Artifact tool.
  Later fixes: edit files, re-run the script, publish again (pass the same artifact URL to update it).

## Prompt to paste in a new Claude chat (with the zip attached)
"This is my CHEKBROO portfolio project (see HANDOFF.md). Fix: <what to change>. Keep the design as is.
Then run tools/make-preview.sh and publish chekbroo-preview.html as an artifact, and send me the updated zip."


## Current state (update this list after every change)
Projects in `src/projects.js`, in order:
1. `it-school` — IT SCHOOL (reels, posts, carousels)
2. `mendeleyev` — MENDELEYEV (10 reels, 5 posts incl. 3 carousels)
3. `mendeleyev-schools` — MENDELEYEV MAKTABLARI (red logo/accent; 10 reels, 4 posts incl. 2 carousels). Natijalar carousel is missing slides 3 and 6 of the original 6.
4. `premium-school` — PREMIUM SCHOOL (blue/orange; 10 reels, 4 posts: Navro'z, Qabul ochiq, 9-May, Qurbon hayiti)
5. `qoqoncha-marketing` — QO‘QONCHA MARKETING (blue accent; 10 reels covers + 1 carousel post “Marketing faqat reklama emas” with 6 slides = `post-01-s1..s6.jpg`; logo is cropped from the project cover; the cover image says “AGENSTVA” — typo for agentligi)
Every project has a `highlights` list (“Dizayn yönalişi” / Design direction, 5 points tailored to its design) shown in its case-study overview.
6. `romax` — ROMAX LOYIHASI (door & window company; orange accent `#f7931e` on dark navy; card = cover `card.jpg`, logo = wordmark cropped from it; 10 reels covers 1215x2160 in the order the designer sent). Images in `public/projects/romax/`
7. `youtube-thumbnails` — title shown as MCMILAN STREAMER LOYIHASI / MCMILAN STREAMER PROJECT (category youtube, red accent; 4 thumbnails in order: CS2 FACEIT 9→10 lvl, Hindi horror, Ilk uchrashuv (live show), Reaction stream; `card.jpg` is a collage generated from the 4 thumbnails and `logo.png` a generic red play mark — replace them if the owner sends real ones). Sections can set `cols: 2` for wide (16/9) galleries.
8. `zbki` — ZBKI LOYIHASI / ZBKI PROJECT (category social; light-green `#6fdc9a` accent on deep green `#072a1b` (project field `bg` sets the case-study background; white + deep green, little light green); `card.jpg` = the cover the owner sent (864x1152), `logo.png` = transparent white ZBKI wordmark cropped from it; 15 vertical designs `reels-01..15.jpg` in the order sent: Reels covers + 1080x1920 announcement stories (offline meeting, Qatar business tour, ZBKI Premium, 90% course discount). Single section “Covers & Stories”). Images in `public/projects/zbki/`
Image order = the order the designer sent the files. Previews can be a compressed build (images ~600–800px); the zip keeps the originals.
Owner writes Uzbek; reply in Uzbek. After each change: give the updated zip + a preview link.
Selected Works wall (v3): a `Wall` wrapper (dotted paper + a red line that draws itself on scroll) holding 3 staggered `Card`s. Each card uses its project `accent` colour (`--a`/`--ar`) for tape, outlined number (CSS counter), “NN designs” sticker, vertical spine label and a spinning “VIEW PROJECT” seal; desktop cards tilt in 3D with a glare that follows the mouse and float while scrolling; neighbours dim on hover. Above the grid: count-up stats (projects / designs / ∞ ideas). Code: `Card`, `CountUp`, `Wall` in `src/main.jsx`; CSS block “Selected Works wall (v3)” near the end of `src/styles.css`. Mobile: same look without tilt, seal always visible.
Preview build: `bash tools/make-preview.sh` shrinks photos to 720px for the preview only (keeps the single file under the 16 MB artifact limit); the zip and the production build keep the originals.
Case-study titles auto-fit the screen (`useFit` in `src/main.jsx`); multi-word titles wrap onto two lines on phones.
Performance (v4): cursor/nav no longer use heavy blend+blur on the cursor, card hover has no filters, glare/tilt are rAF-throttled, the grain is a small PNG tile instead of SVG feTurbulence, background animations pause while a case study is open. Keep new effects cheap (avoid `mix-blend-mode`, `backdrop-filter`, `filter` on large/moving layers).


## About / Craft + Contact (v5) — owner info
- Craft section (`#about`, component `About` in `src/main.jsx`): big name XUMOYUN / MIRZO, portrait `src/about/me.jpg` (replace the file to change the photo), role pills, bio, facts (age 17, Qo‘qon / Fergana region, since 2024 · 3 years, 15+ projects), tools (Photoshop, Illustrator, After Effects), slogan “I DON’T DESIGN. I DEFINE.”, then the 4 services list (`DIS` / `dis` in `S`).
- All its EN + UZ texts are in the `AB` object (above `function App`) and in `S.*.dis`. Change numbers/years/bio there.
- Contact: “Taking orders / Buyurtma qabul qilaman” + `Order` form (service chips, name, message). The button is a link `https://t.me/checkbroo1?text=...`, so the message opens in the owner’s Telegram, ready to send (no server, no secrets). Handles: Telegram @checkbroo1, Instagram @khumoyunmirzzo (constants `TG`, `IG`).
- The 3D orb in the hero and the blue sphere in Contact were removed on purpose (the owner does not want 3D objects between the lettering). Hero texts no longer mention 3D.
- Top-left brand stays “CHEKBROO ©26”; the owner’s name appears only in the Craft section.
- `tools/make-preview.sh` now shrinks project photos to 640px / q70 so the single file stays under the 16 MiB artifact limit.
- Services list (Craft, bottom) now has 10 rows: Branding, Naming, Social Media Design, YouTube Thumbnails, Art Direction, Motion Design, Creative Concepts, Instagram Profile Design, Typography, Social Media Branding. EN = `DIS`, UZ = `dis` inside `S.uz`.
- Hero wordmark is now CHECK / BROO (owner’s request; nav + loader still say CHEKBROO ©26). In front of BROO there is a spinning twisted tower of squares: component `Twist` in `src/main.jsx`, CSS block “hero: spinning twisted tower” at the end of `src/styles.css` (pure CSS 3D, cheap). Hero size var `--fs` was reduced so 5 letters fit.

## Phone fixes (v6)
- Mobile (≤800px): fixed top nav now has a dark gradient background and no `mix-blend-mode`, so it stays readable over content; bigger tap targets for nav links and EN/UZ buttons; project cards 90% wide; `html{overflow-x:clip}` removes the 2px sideways scroll. CSS block “phone fixes (v6)” at the end of `src/styles.css`.
- Tested at 390x844 (iPhone size): hero, Selected Works wall, case study — no horizontal overflow.

## Phone fixes (v7) — phone only (≤800px), desktop unchanged
- Hero: the spinning twisted tower is now big (62vw) and sits in the empty space between the CHECK/BROO wordmark and the tagline. Code: `<Twist m/>` (extra copy, class `tw tw-m`) as a direct child of the hero section in `src/main.jsx`; the inline tower in front of BROO is hidden on phones. CSS block “phone (v7)” at the end of `src/styles.css`. Desktop still shows the tower in front of BROO.
- Craft name: on phones XUMOYUN + MIRZO are shown on ONE line as XUMOYUNMIRZO (MIRZO stays orange), same in EN and UZ. Desktop keeps the two-line layout. Text lives in `AB.en.name` / `AB.uz.name` (`['XUMOYUN','MIRZO']`).

## Phone fixes (v8) — PHONES ONLY (≤600px wide); iPad and desktop keep the old layout
- The v7 phone rules (big tower, one-line name) were moved from ≤800px to ≤600px so iPad mini/portrait tablets are unchanged.
- Hero lockup on phones: BROO is scaled up (`--bs:1.27` on `.ln.r`) so CHECK and BROO are exactly the same width (poster-style block); the big twisted tower sits below with an orange glow (`.hero::before`) in the empty space. CSS block “phone (v7/v8)” at the end of `src/styles.css`.
- Craft name `XUMOYUNMIRZO`: on phones `.ab-name b{transform:none!important}` makes it always visible (the scroll-reveal animation did not fire in some in-app browsers and the name disappeared). Desktop/iPad still use the reveal animation.

## Phone fixes (v9) — PHONES ONLY (≤600px wide); iPad and desktop unchanged
- Stats row (08 / 122+ / ∞): now a clean 3-column grid with a thin top line per column, number on top, small label below (`.wk-stats` rules in the “phone (v9)” block at the end of `src/styles.css`).
- Hero wordmark CHECK / BROO is centred (equal left/right margins; `left:-.82vw` corrects the glyph side-bearing so it looks centred).
- Craft name is two big lines again: XUMOYUN (black) over MIRZO (orange), both the same width (`--ms:1.53` scales MIRZO). The name is always visible (`transform:none!important` on `.ab-name b`, because the scroll-reveal sometimes did not fire in in-app browsers).
- Hero 3D tower is bigger (`--fs:72vw`) and centred lower (`top:58%`), with the orange glow behind it.
