# My Portfolio

A modern, dark + gradient personal portfolio built with **Next.js** and **Tailwind CSS**.

## ✏️ How to customize (start here)

**Everything you need to edit lives in one file:** [`lib/data.js`](./lib/data.js)

Open it and replace the placeholder text with your real information:

- `profile` — your name, role, summary, email, location, initials
- `socials` — your GitHub / LinkedIn / Twitter / email links
- `stats` — the headline numbers in the hero
- `about` — your bio paragraphs and highlights
- `skillGroups` — your tech skills, grouped
- `projects` — your projects (set `featured: true` on your best one)
- `experience` — your work history timeline

### Adding a photo
Put an image at `public/avatar.jpg`, then set `photoUrl: "/avatar.jpg"` in `profile`.
Leave it empty to show your initials instead.

### Adding a resume
Put your PDF at `public/resume.pdf`, then set `resumeUrl: "/resume.pdf"` in `profile`.

### Project images
By default each project shows a colorful gradient placeholder (`image: "gradient-1"` … `"gradient-5"`).
To use a real screenshot, put it in `public/` and set `image: "/my-screenshot.png"`.

## 🚀 Running it

```bash
npm install      # first time only
npm run dev      # start the dev server at http://localhost:3000
```

## 📦 Deploying (free)

The easiest option is [Vercel](https://vercel.com):

1. Push this folder to a GitHub repo.
2. Import the repo on Vercel — it auto-detects Next.js. No config needed.
3. Done. You get a live URL you can share.

To build locally for production:

```bash
npm run build
npm start
```

---

Built with Next.js App Router, Tailwind CSS, and plain React (no TypeScript, so it's easy to edit).
