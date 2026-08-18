# Prarthana Content Research

A tile-based UI platform for browsing a curated library of Vedic and Indian scriptural
video content. Static, dependency-free, and hostable on GitHub Pages as-is.

**Live path once merged:** `https://viperhackss.github.io/prarthana-content-research/`

---

## What it does

Two browsing sections, each a three-level drill-down:

| Section | Level 1 | Level 2 | Level 3 |
|---|---|---|---|
| **Videos & Lessons** | Category tiles (10 traditions, each with its own yantra glyph) | Video tiles with YouTube thumbnails | Full-screen embedded player overlay |
| **Lecture Series** | Category tiles | Playlist / channel / archive tiles | Course view — player on the left, syllabus on the right |

Plus three reference views: **Open Library** (public-domain text sources with licence
status), **The Record** (the documented history-of-science material, stated carefully),
and **Embedding** (YouTube ToS and the badge legend).

## Design

Each of the ten categories is represented by a geometric line-art glyph drawn as inline
SVG — a 24-spoke dharma wheel for the Gita, concentric sheaths converging on a bindu for
the Upanishads, a tri-dosha Venn for Ayurveda, a vāstu-puruṣa grid for temple
architecture, a ṣaṭkoṇa for the darśanas, and so on. The home view opens with a
composite śrī-yantra figure and an auto-scrolling rail of the highest-confidence sources
(hover to pause). Dark "astral" theme by default, parchment light theme via the toggle;
both are token-driven and the whole thing respects `prefers-reduced-motion`.

## Course view

For any entry with a **confirmed** playlist id, the course view embeds
`youtube.com/embed/videoseries?list=…`, which carries the full queue on its own.

Optionally, paste a **YouTube Data API v3 key** into the syllabus panel and the app will:

1. page through `playlistItems.list` to build a real numbered syllabus with thumbnails,
2. call `videos.list?part=status` and flag any lesson where `status.embeddable === false`,
   routing those to YouTube instead of a dead iframe,
3. let you click any lesson to swap the player to that video, in playlist context.

The key is held in `localStorage` under `pcr.ytkey` and is only ever sent to
`googleapis.com`. Without a key everything still works — you just get the player's own
queue instead of a numbered syllabus.

## Confidence handling

The research brief marks each source **H** (URL/handle verified) or **M** (channel
verified, playlist id *not* confirmed). This app does not paper over that distinction:

- **H** → badge reads `Verified`, and playlist ids are embedded.
- **M** → badge reads `Confirm id`. The app **refuses to embed a playlist it cannot
  vouch for** and instead shows the verified channel URL plus the exact search term from
  the brief, with a one-click YouTube search. Once you confirm the id via
  `playlists.list`, add it as `playlistId` in `data.js` and the embed and syllabus appear
  automatically.

Two further badges carry the brief's rigour flags: `Rigorous` (NPTEL / IIT-grade) and
`Vet each` (mixed-quality space — check every video before including it).

## Filters

- **Audience** — All / Secular / Devotional, implementing the brief's
  "Secular ↔ Devotional toggle" so the same scripture surfaces different sources.
- **Language** — All / English / Hindi / Sanskrit.

## Files

```
prarthana-content-research/
├── index.html              app shell + SVG symbol sprite (all glyphs and icons)
├── assets/css/app.css      theme tokens, tiles, course view, responsive rules
├── assets/js/data.js       the entire catalogue — edit this to add sources
├── assets/js/app.js        hash router, tile rendering, player, syllabus loader
├── build-standalone.js     inlines everything into one portable HTML file
├── RESEARCH-SOURCE.md      the original research brief, verbatim
└── README.md
```

`data.js` is the only file you need to touch to add content. Each item:

```js
{
  id: 'unique-slug',
  kind: 'video' | 'playlist' | 'channel' | 'external' | 'search',
  title, speaker,
  lang: ['English'],           // 'English' | 'Hindi' | 'Sanskrit'
  audience: 'secular' | 'devotional' | 'both',
  conf: 'H' | 'M',
  scope, covers, fit,          // shown on tiles and in the course-view fact table
  videoId:    'abc123',        // kind: 'video'
  playlistId: 'PL…',           // kind: 'playlist' — enables the embed + syllabus
  url, search,                 // link-out and the exact search term for M-confidence items
  rigour: 'rigorous' | 'vet-each',   // optional
  licence: '…'                 // optional, shown in the fact table
}
```

Items with `kind: 'video'` land in **Videos & Lessons**; everything else lands in
**Lecture Series**.

## Single-file build

`node build-standalone.js` inlines the CSS, catalogue and app into one
`dist-standalone.html` you can open from disk or drop anywhere — no server, no
assets folder. It sets `window.PCR_STANDALONE`, which hides the API-key form,
since sandboxed hosts block `googleapis.com`. The file is gitignored; regenerate
it whenever the sources change.

## Theme

The palette follows the viewer's OS until they pick one with the toggle, at which
point the choice is stored and wins in both directions. Dark is the design's
default when there is no signal either way.

## Running locally

No build step, no dependencies.

```sh
cd prarthana-content-research
python3 -m http.server 8899
# open http://localhost:8899/
```

## Content and licensing

Every URL in `data.js` is transcribed verbatim from `RESEARCH-SOURCE.md` — nothing is
invented. Videos are embedded through YouTube's own player and are never downloaded or
re-hosted, per YouTube's Terms of Service. The Open Library view records the licence
status of each downloadable text source; only *Sacred Books of the East*, Griffith,
LibriVox and Wikisource are safe to ship inside an app, with attribution.

Before any bulk rollout, validate every id via the YouTube Data API v3
(`videos.list` / `playlists.list` with `part=status`) and check `status.embeddable`.
