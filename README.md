# birthday-surprise

A cinematic, one-page birthday surprise site: an intro, a hero, a memories
gallery, an interactive constellation, a handwritten letter, and a gift
reveal. Built with React + Vite + Framer Motion, no backend, ready to publish
to GitHub Pages.

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

Opens a local dev server (usually `http://localhost:5173`) with hot reload.

## Production build

```bash
npm run build
```

Outputs the static site to `dist/`.

## Preview the production build

```bash
npm run preview
```

---

## Personalizing the site

Everything you'd want to change lives in **`src/data/birthday.js`** — you
never need to touch a component file.

### Change her name / nickname

```js
export const birthday = {
  name: 'Her Name',            // used in the hero and the final screen
  nickname: 'Your Favorite Human', // used in the letter's heading
  ...
```

### Change the memories

Edit the `memories.items` array. Each entry is:

```js
{
  image: '/photos/memory-1.jpg',
  number: '01',
  date: 'Where it started',
  title: 'The Beginning',
  text: 'The actual story goes here.',
}
```

Add or remove entries freely — the grid adapts.

### Add photos

Drop image files into `public/photos/`, e.g.:

```
public/photos/memory-1.jpg
public/photos/memory-2.jpg
public/photos/memory-3.jpg
```

Then reference them from `birthday.js` as `/photos/your-file.jpg`. If a
photo is missing, the card shows a soft placeholder instead of a broken
image — nothing breaks.

### Add background music

Drop an MP3 at:

```
public/music/birthday.mp3
```

A small floating music button appears automatically in the bottom-right
corner once the file exists. It never autoplays — the visitor has to tap
it. If there's no file, the button quietly doesn't render.

### Edit the letter

Edit `letter.paragraphs` — it's just an array of strings, one per
paragraph. `letter.signature` and `letter.signatureSub` are the closing
lines.

### Edit the "reasons you're amazing" list

Edit `reasons.items` — a plain array of short lines. Works with any number
of items (the layout is built for 6).

### Edit the constellation messages

Edit `constellation.stars` — exactly 8 entries, each with a short `label`
and a `message`. Positions in the sky are handled automatically; you only
write the words.

### Edit the gift reveal message

Edit `gift.revealTitle` and `gift.revealMessage`, shown once the box is
opened.

---

## Deploying to GitHub Pages

This repo includes `.github/workflows/deploy.yml`, which builds the site
and deploys it automatically on every push to `main`.

1. **Set the base path.** Open `vite.config.js` and set `base` to match
   your repository name exactly:

   ```js
   base: '/your-repo-name/',
   ```

   (If your repo is named `USERNAME.github.io`, use `base: '/'` instead.)

2. **Push the project to GitHub:**

   ```bash
   git init
   git add .
   git commit -m "birthday surprise"
   git branch -M main
   git remote add origin https://github.com/USERNAME/REPOSITORY.git
   git push -u origin main
   ```

3. **Enable GitHub Pages via Actions.** In your repo on GitHub, go to
   **Settings → Pages**, and under **Build and deployment → Source**,
   select **GitHub Actions**. The included workflow will pick it up on the
   next push automatically.

4. Wait for the **Actions** tab to show a green check on the "Deploy to
   GitHub Pages" workflow, then visit:

   ```
   https://USERNAME.github.io/REPOSITORY/
   ```

---

## Project structure

```
birthday-surprise/
├── public/
│   ├── photos/            ← her photos go here (memory-1.jpg, ...)
│   └── music/              ← optional birthday.mp3
├── src/
│   ├── components/         ← Intro, Hero, Memories, Reasons,
│   │                          Constellation, Letter, GiftReveal,
│   │                          FinalReveal, MusicPlayer, Starfield
│   ├── data/
│   │   └── birthday.js     ← all editable content lives here
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css           ← design tokens (colors, type, easing)
├── .github/workflows/deploy.yml
├── index.html
├── vite.config.js
└── package.json
```

## Notes

- Respects `prefers-reduced-motion`.
- Fully responsive from 375px phones up to 1920px desktops.
- No external services, accounts, or paid APIs required.
