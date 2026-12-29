# Christian Wedding Invitation Website

A timeless, responsive, mobile-first digital Christian wedding invitation built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, and Lucide icons. Crafted in an ivory, champagne gold, blush pink, and deep burgundy palette featuring an heirloom cross & olive-branch design system, animated wax-seal envelope opening, live countdown timer, configurable order of celebrations, Google Maps church location integration, filterable photo gallery with lightbox, and optional Canon in D–inspired ambient harp music.

## Project Structure

```text
royal-wedding-invitation/
├── public/
│   ├── audio/
│   │   └── wedding-theme.wav         # Replaceable ambient harp loop (Canon in D)
│   └── images/                       # Wedding photographs (easy to replace)
│       ├── hero-couple.jpg
│       ├── album-01.jpg
│       ├── album-02.jpg
│       ├── album-03.jpg
│       └── album-04.jpg
├── scripts/
│   └── generate-audio.mjs            # Regenerates the royalty-free harp loop
├── src/
│   ├── config/
│   │   └── weddingConfig.ts          # CENTRAL CONFIG: edit all wedding details here
│   ├── components/
│   │   ├── Ornaments.tsx             # Cross emblem, olive branch dividers & petals
│   │   ├── OpeningEnvelope.tsx       # Full-screen digital invitation opening card
│   │   ├── HeroSection.tsx           # Welcome hero with couple photograph
│   │   ├── CountdownSection.tsx      # Live countdown timer + post-wedding message
│   │   ├── EventsSection.tsx         # Bride's side (left) & Groom's side (right) events + maps
│   │   ├── GallerySection.tsx        # Clean photo album + fullscreen lightbox
│   │   ├── MusicPlayer.tsx           # Persistent optional play/pause music button
│   │   └── ClosingSection.tsx        # Final blessings footer + replay opening
│   ├── App.tsx
│   ├── index.css                     # Theme tokens, fonts, and subtle animations
│   └── main.tsx
├── index.html
├── vercel.json                       # Vercel build & caching configuration
└── vite.config.ts
```

## Quick Start (Local Development)

```bash
npm install
npm run dev
```

Verify TypeScript types and create a production build:

```bash
npm run typecheck
npm run build
npm run preview
```

## Easy Customization

Everything personal lives in **one file**: `src/config/weddingConfig.ts`.

- **Names, parents & scripture:** Update `couple.bride`, `couple.groom`, `couple.scriptureQuote`, and `couple.scriptureReference`.
- **Wedding date & timezone:** Update `displayDate`, `displayDay`, and `weddingDateISO` (ISO-8601 format with timezone offset).
- **Order of Celebrations & Map Links:** Edit `weddingConfig.brideEvents` (left column) and `weddingConfig.groomEvents` (right column). Each event includes its own `address` and `googleMapsDirectionsUrl` button.
- **Photos:** Replace or add images inside `public/images/` and update `weddingConfig.gallery` (you can add as many couple, pre-wedding, family, and ceremony photos as you like).
- **Background Music:** Replace `public/audio/wedding-theme.wav` with any MP3/M4A/WAV file and update `music.audioUrl`, `music.title`, and `music.artist`.

## Deploying to Vercel via GitHub

1. Push this project to a GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Christian wedding invitation website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo-name>.git
   git push -u origin main
   ```
2. Sign in at [vercel.com](https://vercel.com) with GitHub, click **Add New → Project**, and import your repository.
3. Vercel automatically detects **Vite** (configured in `vercel.json`: build command `npm run build`, output directory `dist`).
4. Click **Deploy** to get your shareable HTTPS URL.
