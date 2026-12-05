# Little Words — content

The words and topics shown in the **Little Words** app, plus its privacy policy and support pages.

Published with GitHub Pages at **https://oaattia.github.io/little-words-content/**. The app downloads
[`content.json`](content.json) when it opens, keeps a copy on the device, and works offline.

## Editing content

1. Edit `content.json` (on github.com with the ✏️ button, or locally — VS Code autocompletes and checks fields
   using [`content.schema.json`](content.schema.json)).
2. **Bump `contentVersion`** (e.g. `2026-12-06.1`) so apps know there is something new.
3. Commit to `main`. GitHub Actions validates the file and, only if it's valid, publishes it (about a minute).
4. Apps pick up the change the next time they are opened.

Check locally before committing:

```bash
node scripts/validate.mjs
```

### Add a topic

```json
{
  "id": "vehicles",
  "title": "Vehicles",
  "emoji": "🚗",
  "color": "#9AD0EC",
  "words": [
    { "id": "car", "text": "Car", "emoji": "🚗" },
    { "id": "bus", "text": "Bus", "emoji": "🚌" },
    { "id": "train", "text": "Train", "emoji": "🚆" },
    { "id": "plane", "text": "Plane", "emoji": "✈️" }
  ]
}
```

### Rules

- **Never rename a topic's `id`** — children's stars are saved against it. Changing `title` is fine.
- Every topic needs at least **2 words** (4+ is best, the game shows 4 pictures).
- Word `id`s must be unique within their topic.
- Optional word fields: `label` (big text above the picture, like a letter), `say` (what is spoken, if different
  from `text`), `count` (repeat the picture, for counting), `imageUrl` (an `https://` picture, normally one of ours from `images/`;
  the emoji is used if it can't load).
- `"noArticle": true` on a topic makes the game say "Find red" instead of "Find the red".
- If a published file is ever invalid, the app ignores it and keeps the last good content.
- `schemaVersion` only changes together with an app update.

## Illustrations

Every picture is drawn in code, so they all share one style (flat colours, thick dark outline, big friendly
eyes, transparent background):

- `art/lib.mjs` — shared helpers (eyes, cheeks, outlines, leaves...).
- `art/<topic>/make.mjs` — the drawings for one topic. Run `node art/<topic>/make.mjs` to (re)write its SVGs.
- `scripts/build-images.sh` — turns every `art/<topic>/*.svg` into a 512×512 WebP in `images/<topic>/`
  (needs `brew install librsvg webp`).

Then point a word at it:
`"imageUrl": "https://oaattia.github.io/little-words-content/images/<topic>/<name>.webp"`.
Pictures can be shared between topics (ABC uses the cat from Animals). The validator fails if a linked
picture is missing from `images/`.
