# MusicX v2.1 — Music Discovery

Next.js app for discovering tracks from Audius, Internet Archive, and iTunes, plus live radio from Radio Browser. Favorites and listening history are stored in the user's browser (LocalStorage); no login or database is required.

## Requirements
- Node.js 20.9+ (Node 22 recommended)
- npm

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Production build
```bash
npm run build
npm start
```

## Deploy to Vercel
Import this folder/repository into Vercel. Framework preset: Next.js. Build command and output directory can stay at their defaults. No environment variables or database are required.

## Providers and playback notes
- **Audius:** searches public tracks and uses the public stream endpoint when available.
- **Internet Archive:** searches audio items. Archive search results are opened on archive.org; this build does not guess a downloadable file URL because an item's metadata and rights vary.
- **iTunes:** provides catalog metadata and preview clips where Apple supplies `previewUrl`. Full tracks open at Apple's own page.
- **Radio Browser:** lists public radio stations; stream availability depends on each station.

Only play or redistribute audio where the provider and rights holder permit it. Provider availability and CORS/stream behavior can change independently of MusicX.

## v2.1 discovery features
- Mood-based search shortcuts and genre browsing.
- Aggregated search across three catalogs with per-provider status.
- Indonesia-focused iTunes storefront selection (country `id`).
- Favorites and recently played history in LocalStorage.
- Radio Browser station discovery.
- Responsive premium dark/soft-aesthetic UI.

## Notes
The `Fokus Indonesia` toggle selects the Indonesian iTunes storefront; it does not guarantee every result is by an Indonesian artist. Trending labels are intentionally not fabricated: the mood and genre sections are discovery shortcuts, not live popularity rankings.
