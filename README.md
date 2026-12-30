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
Study progress is kept in the visitor's browser: `localStorage` key `nk1` (JSON). There is no server and no account yet.
Fonts (Poppins, Vazirmatn) load from Google Fonts.

## Adding sign-in: `optional-login/`
A working Firebase sign-in: email + password, phone with SMS code, and progress saved to the account in Firestore.
It is NOT connected to this version. It was written for an earlier version of the site, where it was tested with the
Firebase emulators. To connect it:
1. Fill in `config.js` with the owner's Firebase project and publish `firestore.rules`.
2. In `auth.js`, replace the hooks to the old opening page: `window.NKIntro` (`show`, `hide`, `enter`) and the buttons `#in1`, `#in2`.
   The user's name and sign-out button go into `.ms_` in the side menu.
3. Correct the import path `./lib/firebase.js` (the bundle is `optional-login/firebase.js`).
This is a gate in the browser: the site files stay public. Paid content needs protection on a server.

## Licences: keep these
Keep `licenses.txt` and the credits in the footer. The 3D anatomy models and the pictures made from them (`anat/`, except
`anat/fem.json`, and `intro/`) are CC BY-SA 4.0: credit is required, and changed versions must carry the same licence.
