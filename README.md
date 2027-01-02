# Charakhwaz (چارەخواز): website source

A static website: plain HTML, CSS and JavaScript (ES modules). No build step, no framework, no server code.
Kurdish Sorani, right to left. All pages are views inside `index.html`, chosen by the hash (`#lessons`, `#quiz`, `#sim` ...).

## Run it
Needs a web server. Opening `index.html` directly from disk will break the 3D parts.

    python3 -m http.server 8000

Then open http://localhost:8000

## Put it online
Upload everything, with `index.html` at the root, to any static host (Cloudflare Pages, Netlify, Nginx, cPanel `public_html`).
Connect the domain there and turn on HTTPS. JSON, JS and WebP should be served compressed and cached.

## Files
| Path | What it is |
|---|---|
| `index.html` | Page structure only: top bar, menu, start page, one `<section data-v>` for each view, footer |
| `css/site.css` | All styles. Brand colours are the variables on the first line (`--r` teal, `--rd` dark teal, `--rt` pale); `--no` is red and only means wrong or dangerous |
| `js/app.js` | Routing, lessons, quiz, flashcards, tables, search, start page. `MENU` holds the five parts of the site |
| `js/desk.js`, `js/deskdata.js`, `js/desk3d.js` | The pharmacist’s room (`#pharm`) and the doctor’s room (`#doc`): flow, cases, 3D scene |
| `js/gear.js`, `js/geardata.js`, `js/gear3d.js` | Devices worked by hand (`#gear`): page, steps and words, 3D models and gestures |
| `js/look.js` | The camera of the 3D rooms: contact shadows, out-of-focus background, glow. Switches itself off on slow devices |
| `js/voice.js`, `voice/` | Voices of the patients: one mp3 for each line, named by a hash of its text. Change a line and it goes silent until it is recorded again. Non-commercial licence, see `licenses.txt` |
| `js/ask.js` | 3D room: understands questions the student types, in Kurdish or simple English |
| `js/motion.js` | Quiet motion: content fades up, numbers count |
| `subjects/` | Pictures of the subjects, from the 3D anatomy (CC BY-SA 4.0, like `anat/`), `art/` and `sim/` |
| `js/data.js`, `js/long.js` | Lesson text, tables, laboratory values, tools, links |
| `js/bank.js`, `js/cases.js` | Questions, flashcards, clinical cases |
| `js/anim.js`, `art/` | Animated teaching figures and their pictures |
| `js/intro.js`, `intro/` | Opening scroll animation |
| `js/anat*.js`, `anat/` | 3D anatomy: pages, viewer, names, diseases, models |
| `js/drug*.js`, `mol.json` | Pharmacy section and 3D molecules |
| `js/sim*.js`, `js/people.js`, `js/decor.js`, `ppl/`, `sim/` | 3D patient room |
| `js/skill*.js`, `skl/` | Hands-on procedures |
| `img/` | Medical pictures and instruments |
| `lib/three.js` | three.js library |
| `js/labdata.js`, `js/labphoto.js`, `dlab/lkit/` | Medical laboratory (`#lab`, `#lkit`): the text of 158 items, and the real photographs with their credits. An item with no entry in `labphoto.js` shows its 3D model. Models are in `js/lab3d.js`, working them by hand in `js/labplay.js`. The walk-in room is `js/labroom3d.js`, its patients `js/labcase.js`, and how each machine works `js/labdeep.js` |
| `licenses.txt` | Licences of third-party material |

Every text data file explains its own format in the comment at the top.

## Data
Study progress is kept in the visitor's browser: `localStorage` key `nk1` (JSON). It stays on that device unless `cloud` is on.
Fonts (Poppins, Vazirmatn) load from Google Fonts.

## Sign-in: `login/`
Firebase accounts (email + password). The start page is open; every other page asks for sign-in. Settings are in `login/config.js`:
with an empty `apiKey` the whole site is open. `cloud: true` also saves progress and phone numbers in Firestore (create the database and
publish `login/firestore.rules` first). `phone: true` adds sign-in with an SMS code (needs the paid Blaze plan).
This is a gate in the browser: the site files stay public. Paid content needs protection on a server.

## Licences: keep these
Keep `licenses.txt` and the credits in the footer. The 3D anatomy models and the pictures made from them (`anat/`, except
`anat/fem.json`, and `intro/`) are CC BY-SA 4.0: credit is required, and changed versions must carry the same licence.

## The look of the site
- `css/site.css`: base styles of every page. `css/shell.css`: the top bar and the phone menu. `css/home.css`: the start page. `css/parts.css`: the front page of each part.
- `js/light.js`: the lamp and its rays behind the body on the first screen; `js/intro.js`: the scroll film.
- `home/`: pictures of the three rooms, wide and tall (`-m`), taken in the site's own 3D rooms.

## ددانسازی (`#dent`)
`js/dentdata.js` وانە، پرسیار، کردار و مادەکانی پێنج ساڵ، `js/dent.js` پەڕەکە، `js/tooth3d.js` ددانەکان بە 3D (بە حیسابکردن دروست دەبن، هیچ فایلێک دانابەزێت)، `css/dent.css` شێوەکەی.

## ژووری ددانساز (`#dchair`)
`js/dentcases.js` نەخۆشەکان و هەنگاوەکانی چارەسەر، `js/dchair.js` پەڕەکە و نمرە، `js/dental3d.js` ژوورەکە، `js/mouth3d.js` ناو دەم و ئامێرەکان، `css/dchair.css` شێوەکەی، `home/dx-*.webp` وێنەکانی X-ray (لە ددانە 3D ـەکانی خۆمانەوە حیساب کراون)، `voice/dc-*` دەنگەکان.

## Prostho هەنگاو بە هەنگاو (`#prostho`)
`js/dprosdata.js` هەنگاو و دەقەکان، `js/dpros3d.js` دیمەنەکان، `js/forms3d.js` شێوەی پووکی بێ ددان، گەچ، tray، مۆم و تاقم. پەڕەکان لە `js/dlab.js` ـدان و وێنە بچووکەکان لە `dlab/prostho/`. دوو نەخۆشەکەی (`dc-full`، `dc-bridge`) لە `js/dentcases.js` ـدان.

## نەخۆشی دەم، ئامێر و پڕکردنەوە (`#mouth`، `#dkit`، `#dhand`)
`js/dlab.js` هەر سێ پەڕەکە، `css/dlab.css` شێوەکەی. `js/mdisdata.js` نەخۆشییەکان و `js/mdis3d.js` شێوەی 3D ـیان. `js/dkitdata.js` ئامێر و ماددەکان و `js/dkit3d.js` شێوەیان. `js/dhand3d.js` بڕین و پڕکردنەوەی ددان بە دەست. `js/studio.js` ڕووناکی و ماددەی PBR. `js/dtools3d.js` ئامێرەکانی ناو دەم (لەگەڵ `#dchair` هاوبەشە). `dlab/` وێنە بچووکەکان، لە هەمان مۆدێلی 3D گیراون.
