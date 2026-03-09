# AISync Pitch Deck — Web Version

Vite + React presentation. Clean, editable, deployable.

---

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

Navigate with **← →** arrow keys or the on-screen buttons.

---

## Add slide images

Place image files in `/public/assets/slides/`.

Each image is referenced by filename in `/src/data/slides.js`.

**Required images** (extract from the original PDF — use Adobe Acrobat, Preview, or any PDF viewer that lets you export pages as PNG):

| Filename | Slide | Content |
|---|---|---|
| `slide-01-logo.png` | 1 | AISync logo |
| `slide-02a-illustration.png` | 2a | Stressed worker vs. calm worker |
| `slide-02b-adoption.png` | 2b | Adoption graph |
| `slide-02b-fear.png` | 2b | Rocket / taxi illustration |
| `slide-02b-shallow.png` | 2b | Excavator illustration |
| `slide-03a-illustration.png` | 3a | Human + 3 robots |
| `slide-03b-before.png` | 3b | Before hierarchy diagram |
| `slide-03b-after.png` | 3b | After hierarchy diagram |

If an image file is missing, the slot is simply invisible — no error shown.

---

## Edit slide content

All text is in **`/src/data/slides.js`**.

- To change a bullet: find the slide by `id`, edit the array.
- To reorder slides: move the object in the array.
- To add a slide: copy an existing object, give it a new `id` and matching `type`.

---

## Change the DEMO link

Open `/src/components/TopRibbon.jsx` and update `DEMO_URL`.

---

## Deploy to Vercel

1. Push to GitHub:

```bash
git init
git add .
git commit -m "Initial pitch deck"
git branch -M main
git remote add origin <YOUR_REPO_URL>
git push -u origin main
```

2. Go to [vercel.com](https://vercel.com), import the repo.
3. Framework preset: **Vite**. No other config needed.
4. Click Deploy.

To redeploy after edits: `git add . && git commit -m "update" && git push` — Vercel auto-deploys.

---

## Build for static hosting

```bash
npm run build
```

Output goes to `/dist`. Can be served from any static host (Netlify, S3, etc.).
