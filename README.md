# MedKurd: website source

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
| `index.html` | Layout, all CSS, routing, lessons, quiz, flashcards, search |
| `data.js`, `long.js` | Lesson text, tables, laboratory values, tools, links |
| `bank.js`, `cases.js` | Questions, flashcards, clinical cases |
| `anim.js`, `art/` | Animated teaching figures and their pictures |
| `intro.js`, `intro/` | Opening scroll animation |
| `anat*.js`, `anat/` | 3D anatomy: pages, viewer, names, diseases, models |
| `drug*.js`, `mol.json` | Pharmacy section and 3D molecules |
| `sim*.js`, `people.js`, `decor.js`, `ppl/`, `sim/` | 3D patient room |
| `skill*.js`, `skl/` | Hands-on procedures |
| `img/` | Medical pictures and instruments |
| `lib/three.js` | three.js library |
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
