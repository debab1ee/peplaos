# PeplaOS 25 🦭

A fake Mac-style operating system for Punnu's 25th birthday, made by the peplaz.

## Two users
PeplaOS has a shared login screen with a card per person:
- **Punnu** (25, 26 Nov)
- **Sri Bish / Sristi / Chullu** (25, 8 Nov, the belated edition)

Passwords and hints are set in each profile file (`js/profiles/<id>.js`).

## Editing
- **Shared settings** (author, group, card order): `js/data.js`
- **Each person's content** (names, password + hints, messages, letter, app content): `js/profiles/punnu.js`, `js/profiles/chullu.js`
- **Photos/videos**: drop them into `images/punnu/` or `images/chullu/`, then run:
  ```
  node scripts/list-images.js
  ```
- **Albums and captions**: `js/gallery/punnu.js`, `js/gallery/chullu.js`
- **Apps**: shared and Punnu's apps are in `js/apps.js`; Sri Bish's apps are in `js/apps-chullu.js`. An app with `users: ["chullu"]` only shows for her.
- **Songs**: put `.mp3` files in `audio/` and list them (for her, under `songs` in her profile).

## Tests
- Static checks (data, files, captions, banned words):
  ```
  node tests/check.js
  ```
- In-browser smoke test: open the site with `?smoke` (Punnu) or `?smoke&user=chullu` (Sri Bish),
  e.g. http://localhost:5525/?smoke&user=chullu. It logs in, opens every app and prints a results table in the console.

Built by Debabideb. Bugs khoma korben.

## Run locally
```
python -m http.server 5525
```
then open http://localhost:5525

## Deploy (GitHub Pages)
Push this folder to a GitHub repo → Settings → Pages → Deploy from branch → `main` / root.
(The mic-blowing cake needs https, which Pages gives you.)

## Credits
- Birthday seal photo (cake.exe): "Wild smiling harbor seal at Jökulsárlón (Iceland)" by Giles Laurent, CC BY-SA 4.0, via Wikimedia Commons.
- Icons: Lucide (ISC license).
