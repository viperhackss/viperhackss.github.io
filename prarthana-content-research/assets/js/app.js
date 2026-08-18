/* ==================================================================
   Prarthana Content Research — application
   Hash-routed, dependency-free, static-host friendly.
   ================================================================== */
(function () {
'use strict';

/* ------------------------------ helpers ------------------------------ */
const $  = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const app = $('#app');

const esc = s => String(s == null ? '' : s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

const KEY_STORE   = 'pcr.ytkey';
const THEME_STORE = 'pcr.theme';

const isSeries = it => it.kind !== 'video';
const thumbOf  = id => 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg';

const KIND_LABEL = {
  video:'Video', playlist:'Playlist', channel:'Channel series',
  external:'External archive', search:'Search-resolved'
};

const ytSearchUrl = (term, channelUrl) => {
  const q = channelUrl && /youtube\.com/.test(channelUrl)
    ? term
    : term;
  return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
};

/* ------------------------------ flat index ------------------------------ */
const ALL = [];
CATS.forEach(c => c.items.forEach(it => { it.cat = c.id; ALL.push(it); }));
const byId = Object.fromEntries(ALL.map(it => [it.id, it]));
const catOf = it => LIBRARY[it.cat];

/* ------------------------------ filter state ------------------------------ */
const state = { aud: 'all', lang: 'all' };

function passes(it) {
  if (state.aud !== 'all' && it.audience !== state.aud && it.audience !== 'both') return false;
  if (state.lang !== 'all' && !(it.lang || []).includes(state.lang)) return false;
  return true;
}

/* ------------------------------ theme ------------------------------ */
const prefersLight = window.matchMedia('(prefers-color-scheme: light)');

/* Un-stamped root follows the viewer's OS; an explicit pick overrides it either way. */
function resolvedTheme() {
  return document.documentElement.getAttribute('data-theme')
      || (prefersLight.matches ? 'light' : 'dark');
}
function paintThemeBtn() {
  $('#themeBtn').innerHTML = '<svg><use href="#'
    + (resolvedTheme() === 'dark' ? 'i-moon' : 'i-sun') + '"/></svg>';
}
function applyTheme(t) {
  document.documentElement.setAttribute('data-theme', t);
  paintThemeBtn();
  try { localStorage.setItem(THEME_STORE, t); } catch (e) {}
}
(function () {
  let stored = null;
  try { stored = localStorage.getItem(THEME_STORE); } catch (e) {}
  if (stored === 'dark' || stored === 'light') applyTheme(stored); else paintThemeBtn();
})();
prefersLight.addEventListener('change', () => {
  if (!document.documentElement.hasAttribute('data-theme')) paintThemeBtn();
});
$('#themeBtn').addEventListener('click', () =>
  applyTheme(resolvedTheme() === 'dark' ? 'light' : 'dark'));

$('#menuBtn').addEventListener('click', function () {
  const open = $('#tabs').classList.toggle('open');
  this.setAttribute('aria-expanded', String(open));
});

/* ------------------------------ badges ------------------------------ */
function badges(it) {
  const out = [];
  (it.lang || []).forEach(l => out.push('<span class="badge lang">' + esc(l) + '</span>'));
  if (it.audience === 'secular')    out.push('<span class="badge sec">Secular</span>');
  if (it.audience === 'devotional') out.push('<span class="badge dev">Devotional</span>');
  if (it.rigour === 'rigorous')     out.push('<span class="badge rig">Rigorous</span>');
  if (it.rigour === 'vet-each')     out.push('<span class="badge vet">Vet each</span>');
  out.push(it.conf === 'H'
    ? '<span class="badge h" title="URL or handle verified in research">Verified</span>'
    : '<span class="badge m" title="Channel verified, specific playlist id to confirm via the YouTube Data API">Confirm id</span>');
  return out.join('');
}

/* ------------------------------ tiles ------------------------------ */
function catTile(cat, section, count) {
  return '<a class="tile tile-cat" href="#/' + section + '/' + cat.id + '" style="--accent:' + cat.accent + '">'
    + '<span class="t-num">' + cat.num + '</span>'
    + '<span class="t-glyph"><svg><use href="#y-' + cat.glyph + '"/></svg></span>'
    + '<h3>' + esc(cat.title) + '</h3>'
    + '<div class="t-deva">' + esc(cat.sanskrit) + '</div>'
    + '<div class="t-tag">' + esc(cat.tagline) + '</div>'
    + '<div class="t-foot"><b>' + count + '</b> '
    + (section === 'lessons' ? (count === 1 ? 'video' : 'videos') : (count === 1 ? 'series' : 'series'))
    + '<span class="t-arrow"><svg width="17" height="17"><use href="#i-arrow"/></svg></span></div>'
    + '</a>';
}

function itemTile(it) {
  const cat = catOf(it);
  const href = it.kind === 'video' ? '#' : '#/course/' + it.id;
  const tag  = it.kind === 'video' ? 'button' : 'a';
  const attr = it.kind === 'video'
    ? ' type="button" data-play="' + esc(it.id) + '"'
    : ' href="' + esc(href) + '"';

  /* a play affordance only where something actually plays in-page */
  const playable = !!(it.videoId || it.playlistId);
  const affordance = '<span class="play"><i><svg><use href="#i-'
    + (playable ? 'play' : 'ext') + '"/></svg></i></span>';

  /* Deleted videos and blocked image hosts both 404 the thumbnail; fall back to the glyph. */
  const glyph = '<span class="thumb-glyph"><svg><use href="#y-' + cat.glyph + '"/></svg></span>';
  const media = it.videoId
    ? '<img src="' + thumbOf(it.videoId) + '" alt="" loading="lazy" decoding="async"'
      + ' onerror="this.closest(\'.thumb\').classList.add(\'thumb-art\');this.remove();">'
      + glyph + affordance
    : glyph + affordance;

  return '<' + tag + ' class="tile tile-item" style="--accent:' + cat.accent + '"' + attr + '>'
    + '<span class="thumb' + (it.videoId ? '' : ' thumb-art') + '">' + media
      + '<span class="thumb-kind">' + esc(KIND_LABEL[it.kind] || it.kind) + '</span>'
      + (it.kind === 'video' && it.scope ? '<span class="thumb-len">' + esc(it.scope) + '</span>' : '')
    + '</span>'
    + '<span class="item-body">'
      + '<h4>' + esc(it.title) + '</h4>'
      + '<span class="item-by">' + esc(it.speaker) + '</span>'
      + '<span class="item-desc">' + esc(it.covers || it.fit || '') + '</span>'
      + (it.kind !== 'video' && it.scope ? '<span class="item-scope">' + esc(it.scope) + '</span>' : '')
      + '<span class="item-meta">' + badges(it) + '</span>'
    + '</span>'
    + '</' + tag + '>';
}

/* ------------------------------ reveal animation ------------------------------ */
let io = null;
function reveal() {
  if (io) io.disconnect();
  const tiles = $$('.tile');
  if (!('IntersectionObserver' in window)) { tiles.forEach(t => t.classList.add('in')); return; }
  io = new IntersectionObserver((entries, obs) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const i = Number(e.target.dataset.i || 0);
      e.target.style.transitionDelay = Math.min(i, 9) * 45 + 'ms';
      e.target.classList.add('in');
      obs.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
  tiles.forEach((t, i) => { t.dataset.i = i % 10; io.observe(t); });
}

/* ------------------------------ auto-scrolling rail ------------------------------ */
const FEATURED = ['gita-geeta-capsules','sci-nptel-math','upa-sarvapriyananda','epic-ami-ganatra',
  'vedas-ignca','sans-parichaya','gita-paramarthananda','yoga-bihar','v-jY7yY6oZxn0',
  'gita-holybg','ved-sarvapriyananda-prakarana','v-yPRufctxAO0','gita-jayarow','upa-arshavidya']
  .map(id => byId[id]).filter(Boolean);

function rail() {
  const card = it => {
    const href = it.kind === 'video' ? '#' : '#/course/' + it.id;
    const t = it.kind === 'video' ? 'button' : 'a';
    const a = it.kind === 'video' ? ' type="button" data-play="' + esc(it.id) + '"' : ' href="' + esc(href) + '"';
    return '<' + t + ' class="rail-card"' + a + '>'
      + '<span class="rc-kind">' + esc(catOf(it).title) + '</span>'
      + '<span class="rc-title">' + esc(it.title) + '</span>'
      + '<span class="rc-by">' + esc(it.speaker) + '</span></' + t + '>';
  };
  const set = FEATURED.map(card).join('');
  return '<section class="rail-sec"><div class="wrap">'
    + '<div class="rail-head"><h3>Start here</h3><span>Highest-confidence sources · hover to pause</span></div></div>'
    + '<div class="rail-mask"><div class="rail-track">' + set + set + '</div></div></section>';
}

/* ============================== VIEWS ============================== */

function viewSection(section) {
  const isLessons = section === 'lessons';
  const cats = CATS.map(c => ({
    cat: c,
    n: c.items.filter(it => (isLessons ? !isSeries(it) : isSeries(it)) && passes(it)).length
  })).filter(x => x.n > 0);

  const total = cats.reduce((s, x) => s + x.n, 0);
  $('#fcount').textContent = total + (isLessons ? ' videos' : ' series') + ' across ' + cats.length + ' categories';

  const head = isLessons
    ? { k:'Section 01', h:'Videos &amp; Lessons',
        p:'Standalone talks and single lessons. Open a category to see every video in it, then tap a tile to play it embedded — you never leave the page.' }
    : { k:'Section 02', h:'Lecture Series &amp; Playlists',
        p:'Multi-part courses, full verse-by-verse series and channel archives. Opening one gives you a course view with the playlist queue on the right and the player on the left.' };

  return (isLessons ? rail() : '')
    + '<section class="sec"><div class="wrap">'
    + '<div class="sec-head"><div class="sec-kicker">' + head.k + '</div><h2>' + head.h + '</h2><p>' + head.p + '</p></div>'
    + (cats.length
        ? '<div class="grid cats">' + cats.map(x => catTile(x.cat, section, x.n)).join('') + '</div>'
        : emptyState('No categories match these filters.'))
    + (isLessons
        ? '<div class="notice">Categories with no standalone videos in the brief — the Vedas, Ayurveda, temple architecture and the darśanas — live entirely under <a href="#/series" style="color:var(--gold)">Lecture Series</a>.</div>'
        : '')
    + '</div></section>';
}

function viewCategory(section, catId) {
  const cat = LIBRARY[catId];
  if (!cat) return notFound();
  const isLessons = section === 'lessons';
  const items = cat.items.filter(it => (isLessons ? !isSeries(it) : isSeries(it)) && passes(it));
  $('#fcount').textContent = items.length + (isLessons ? ' videos' : ' series') + ' in ' + cat.title;

  return '<div class="wrap">'
    + crumbs([[isLessons ? 'Videos & Lessons' : 'Lecture Series', '#/' + section], [cat.title, null]])
    + '</div>'
    + '<section class="sec"><div class="wrap" style="--accent:' + cat.accent + '">'
    + '<div class="sec-head">'
      + '<div class="sec-kicker">' + cat.num + ' · ' + esc(cat.sanskrit) + '</div>'
      + '<h2>' + esc(cat.title) + '</h2><p>' + esc(cat.blurb) + '</p>'
    + '</div>'
    + (cat.caution ? '<div class="notice stop"><strong>Caution.</strong> ' + cat.caution + '</div>' : '')
    + (items.length ? '<div class="grid items">' + items.map(itemTile).join('') + '</div>'
                    : emptyState('Nothing in this category matches the current filters.'))
    + (cat.note      ? '<div class="notice">' + cat.note + '</div>' : '')
    + (cat.alsoCover ? '<div class="notice"><strong>Also cover.</strong> ' + esc(cat.alsoCover) + '</div>' : '')
    + '</div></section>';
}

/* ------------------------------ course view ------------------------------ */
function viewCourse(id) {
  const it = byId[id];
  if (!it) return notFound();
  const cat = catOf(it);
  const hasList = !!it.playlistId;

  const player = hasList
    ? '<div class="course-frame"><iframe id="courseFrame" src="https://www.youtube.com/embed/videoseries?list='
      + encodeURIComponent(it.playlistId) + '" title="' + esc(it.title)
      + '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"'
      + ' referrerpolicy="strict-origin-when-cross-origin" allowfullscreen loading="lazy"></iframe></div>'
    : unresolvedPanel(it);

  const facts = [
    ['Speaker / source', it.speaker],
    ['Language',         (it.lang || []).join(' · ')],
    ['Scope',            it.scope],
    ['Covers',           it.covers],
    ['Audience fit',     it.fit],
    ['Confidence',       it.conf === 'H' ? 'H — URL or handle verified in research'
                                         : 'M — channel verified, playlist id to confirm via the Data API'],
    ['Licence',          it.licence]
  ].filter(r => r[1]);

  return '<div class="wrap">'
    + crumbs([['Lecture Series', '#/series'], [cat.title, '#/series/' + cat.id], [it.title, null]])
    + '</div>'
    + '<section class="sec" style="padding-top:22px"><div class="wrap course" style="--accent:' + cat.accent + '">'
    + '<div class="course-main">'
      + player
      + '<div class="course-hd"><h1>' + esc(it.title) + '</h1><div class="by">' + esc(it.speaker) + '</div>'
      + '<div class="ov-row">' + badges(it)
        + (it.url ? '<a class="btn" href="' + esc(it.url) + '" target="_blank" rel="noopener noreferrer">'
                    + '<svg><use href="#i-ext"/></svg>Open source</a>' : '')
        + (it.search ? '<a class="btn" href="' + esc(ytSearchUrl(it.search, it.url)) + '" target="_blank" rel="noopener noreferrer">'
                    + '<svg><use href="#i-search"/></svg>Search “' + esc(it.search) + '”</a>' : '')
      + '</div></div>'
      + '<dl class="course-facts">' + facts.map(r =>
          '<div class="fact"><dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd></div>').join('') + '</dl>'
      + (cat.caution ? '<div class="notice stop"><strong>Category caution.</strong> ' + cat.caution + '</div>' : '')
    + '</div>'
    + '<aside class="syll" id="syll">' + syllabusShell(it) + '</aside>'
    + '</div></section>';
}

function unresolvedPanel(it) {
  const searchHref = it.search ? ytSearchUrl(it.search, it.url) : null;
  return '<div class="course-frame" style="display:grid;place-items:center;background:var(--surface-2);border-style:dashed">'
    + '<div style="text-align:center;padding:28px;max-width:52ch">'
      + '<span style="display:inline-block;width:62px;height:62px;color:var(--accent);opacity:.6">'
        + '<svg style="width:100%;height:100%"><use href="#y-' + catOf(it).glyph + '"/></svg></span>'
      + '<p style="margin-top:14px;font-size:13.5px;color:var(--text-dim);line-height:1.6">'
      + (it.kind === 'external'
          ? 'This source is an archive or website rather than a YouTube playlist, so there is no player to embed. Open it directly below.'
          : 'The channel is verified but the exact playlist id was not independently confirmed, so nothing is embedded blindly here. Resolve it with the exact search term below, then swap the confirmed id into <code style="font-family:var(--font-mono)">data.js</code>.')
      + '</p>'
      + '<div class="ov-row" style="justify-content:center;margin-top:16px">'
        + (it.url ? '<a class="btn solid" href="' + esc(it.url) + '" target="_blank" rel="noopener noreferrer">'
                    + '<svg><use href="#i-ext"/></svg>Open source</a>' : '')
        + (searchHref ? '<a class="btn" href="' + esc(searchHref) + '" target="_blank" rel="noopener noreferrer">'
                    + '<svg><use href="#i-search"/></svg>Search “' + esc(it.search) + '”</a>' : '')
      + '</div>'
    + '</div></div>';
}

function syllabusShell(it) {
  if (!it.playlistId) {
    return '<div class="syll-hd"><h4>Course view</h4></div>'
      + '<div class="syll-empty"><p>A lesson-by-lesson syllabus needs a confirmed playlist id. This entry is '
      + 'channel-verified only, so it links out instead of listing lessons.</p>'
      + '<p>Once you confirm the id via <code>playlists.list</code>, add it as <code>playlistId</code> in '
      + '<code>data.js</code> and the syllabus appears automatically.</p></div>';
  }
  return '<div class="syll-hd"><h4>Syllabus</h4><span class="n" id="syllN"></span></div>'
    + '<div class="syll-list" id="syllList"></div>'
    + '<div class="syll-empty" id="syllEmpty">'
      + '<p>The embedded player already carries the full playlist queue — use its own list control to move between lessons.</p>'
      /* The standalone preview build runs under a sandbox that blocks googleapis.com,
         so the key form is omitted there rather than offered and left to fail. */
      + (window.PCR_STANDALONE
          ? '<p>The full build adds an optional YouTube Data API v3 key here, which turns this panel into a '
            + 'numbered syllabus with thumbnails and an automatic <code>embeddable</code> check. This preview’s '
            + 'sandbox blocks that request, so the form is hidden.</p>'
          : '<p>For a numbered syllabus with thumbnails and an automatic <code>embeddable</code> check, add a YouTube '
            + 'Data API v3 key. It is kept in this browser’s local storage and is sent only to googleapis.com.</p>'
            + '<div class="keyform"><input id="keyInput" type="password" placeholder="YouTube Data API v3 key" autocomplete="off" spellcheck="false">'
            + '<button class="btn solid" id="keySave">Load</button></div>'
            + '<div class="keystate" id="keyState"></div>')
    + '</div>';
}

/* ------------------------------ library / record / embed ------------------------------ */
function viewLibrary() {
  return '<section class="sec"><div class="wrap">'
    + '<div class="sec-head"><div class="sec-kicker">Section 03 · downloadable</div>'
    + '<h2>Open Library</h2><p>Ancient scriptures are public domain, but modern translations, commentaries, '
    + 'typesetting and site content may carry separate copyright. Verify per item.</p></div>'
    + '<div class="notice"><strong>Practical takeaway.</strong> For content you actually download and ship inside an app, '
    + 'restrict yourself to <em>Sacred Books of the East</em>, Griffith, LibriVox and Wikisource, with attribution. '
    + 'Everything else is embed / link-only or non-commercial-only.</div>'
    + '<div class="tablewrap"><table><thead><tr>'
    + '<th>Resource</th><th>What it hosts</th><th>Licence / status</th><th>Re-host?</th></tr></thead><tbody>'
    + OPEN_LIBRARY.map(r => {
        const lab = REHOST_LABEL[r.rehost];
        return '<tr><td><a href="' + esc(r.url) + '" target="_blank" rel="noopener noreferrer">' + r.name + '</a>'
          + (r.url2 ? '<br><a href="' + esc(r.url2) + '" target="_blank" rel="noopener noreferrer" style="font-size:11.5px">'
                      + esc(r.url2.replace(/^https?:\/\//, '')) + '</a>' : '')
          + '</td><td>' + esc(r.hosts) + '</td><td>' + esc(r.licence) + '</td>'
          + '<td><span class="pill ' + lab.tone + '">' + esc(lab.text) + '</span></td></tr>';
      }).join('')
    + '</tbody></table></div></div></section>';
}

function viewRecord() {
  return '<section class="sec"><div class="wrap">'
    + '<div class="sec-head"><div class="sec-kicker">The documented record</div>'
    + '<h2>Indian science &amp; mathematics,<br>stated carefully</h2>'
    + '<p>India’s genuine contributions to mathematics, astronomy, linguistics, medicine and metallurgy are well '
    + 'documented in peer-reviewed and standard history-of-science sources, and they do not need embellishment.</p></div>'
    + '<div class="prose">' + RECORD.map(r =>
        '<div class="rec"><h4>' + r.h + '</h4><p>' + r.p + '</p></div>').join('') + '</div>'
    + '<div class="notice stop"><strong>' + DEBUNKED.h + '</strong><br>' + DEBUNKED.p + '</div>'
    + '<div class="sec-head" style="margin-top:52px"><div class="sec-kicker">Rollout</div><h2>Staged recommendations</h2></div>'
    + '<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(260px,1fr))">'
    + PHASES.map(p => '<div class="phase"><div class="n">' + esc(p.n) + '</div><h4>' + esc(p.t) + '</h4><p>' + p.d + '</p></div>').join('')
    + '</div>'
    + '<div class="sec-head" style="margin-top:52px"><div class="sec-kicker">Caveats</div><h2>What is still unverified</h2></div>'
    + '<ul class="list-plain prose">' + CAVEATS.map(c => '<li>' + esc(c) + '</li>').join('') + '</ul>'
    + '</div></section>';
}

function viewEmbed() {
  return '<section class="sec"><div class="wrap">'
    + '<div class="sec-head"><div class="sec-kicker">Legal &amp; practical</div><h2>Embedding &amp; licences</h2>'
    + '<p>Every video in this library is embedded through YouTube’s own player. Nothing is downloaded, mirrored or re-hosted.</p></div>'
    + '<div class="notice"><strong>Validation notice.</strong> YouTube channel handles, playlist ids and video ids change, '
    + 'get renamed, or are deleted. Before bulk-embedding, validate every id programmatically via the YouTube Data API v3 '
    + '(<code>videos.list</code> / <code>playlists.list</code> with <code>part=status</code>) and check that '
    + '<code>status.embeddable == true</code>. Where a playlist id could not be independently verified, this library shows '
    + 'the verified channel URL plus an exact search term rather than a fabricated id.</div>'
    + '<ul class="list-plain prose">' + EMBED_NOTES.map(n => '<li>' + n + '</li>').join('') + '</ul>'
    + '<div class="sec-head" style="margin-top:46px"><div class="sec-kicker">How this app is built</div><h2>Reading the badges</h2></div>'
    + '<div class="tablewrap"><table><thead><tr><th>Badge</th><th>Meaning</th></tr></thead><tbody>'
    + '<tr><td><span class="badge h">Verified</span></td><td>Confidence <strong>H</strong> — the URL or handle was verified during research. Still re-check <code>status.embeddable</code> before a bulk rollout.</td></tr>'
    + '<tr><td><span class="badge m">Confirm id</span></td><td>Confidence <strong>M</strong> — the channel is verified but the specific playlist id was not. The app deliberately refuses to embed these and shows the channel plus the exact search term instead.</td></tr>'
    + '<tr><td><span class="badge rig">Rigorous</span></td><td>NPTEL / IIT-grade academic source.</td></tr>'
    + '<tr><td><span class="badge vet">Vet each</span></td><td>Mixed-quality space — check each individual video against archaeology or peer-reviewed scholarship before including it.</td></tr>'
    + '<tr><td><span class="badge sec">Secular</span> <span class="badge dev">Devotional</span></td><td>Drives the audience toggle in the filter bar, so the same scripture surfaces different sources per audience.</td></tr>'
    + '</tbody></table></div></div></section>';
}

/* ------------------------------ chrome bits ------------------------------ */
function crumbs(parts) {
  return '<nav class="crumbs">' + parts.map((p, i) =>
    (i ? '<span class="sep">/</span>' : '')
    + (p[1] ? '<a href="' + esc(p[1]) + '">' + esc(p[0]) + '</a>' : '<span class="cur">' + esc(p[0]) + '</span>')
  ).join('') + '</nav>';
}
function emptyState(msg) {
  return '<div class="empty"><svg><use href="#i-empty"/></svg><p>' + esc(msg) + '</p></div>';
}
function notFound() {
  return '<section class="sec"><div class="wrap">' + emptyState('That page does not exist.')
    + '<div style="text-align:center"><a class="btn solid" href="#/lessons">Back to the library</a></div></div></section>';
}

/* ------------------------------ hero (home only) ------------------------------ */
function hero() {
  const nVid = ALL.filter(i => !isSeries(i)).length;
  const nSer = ALL.filter(isSeries).length;
  return '<section class="hero"><div class="wrap">'
    + '<div class="hero-yantra"><svg><use href="#y-hero"/></svg></div>'
    + '<div class="hero-eyebrow">Vedic &amp; Indian scriptural knowledge</div>'
    + '<h1>A library you can actually <em>browse</em>.</h1>'
    + '<p class="hero-sub">Curated video lessons and lecture series across ten traditions — verse-by-verse Gita, '
    + 'the four Vedas, the Upanishads, the epics, Ayurveda, yoga, Indian mathematics, temple architecture, the '
    + 'darśanas and Sanskrit. Every source is transcribed from the research brief; nothing is invented, and '
    + 'unverified playlist ids are shown as such rather than embedded blindly.</p>'
    + '<div class="hero-stats">'
      + '<div class="stat"><b>' + CATS.length + '</b><span>Categories</span></div>'
      + '<div class="stat"><b>' + nSer + '</b><span>Series &amp; playlists</span></div>'
      + '<div class="stat"><b>' + nVid + '</b><span>Standalone videos</span></div>'
      + '<div class="stat"><b>' + OPEN_LIBRARY.length + '</b><span>Open text sources</span></div>'
    + '</div></div></section>';
}

/* ============================== ROUTER ============================== */
function route() {
  const h = (location.hash || '#/lessons').replace(/^#\/?/, '');
  const seg = h.split('/').filter(Boolean);
  const head = seg[0] || 'lessons';
  let html, tab = head, showFilters = false;

  if (head === 'lessons' || head === 'series') {
    showFilters = true;
    html = seg[1] ? viewCategory(head, seg[1]) : (seg.length === 1 && head === 'lessons' ? hero() : '') + viewSection(head);
  } else if (head === 'course') {
    tab = 'series';
    html = viewCourse(seg[1]);
  } else if (head === 'library') { html = viewLibrary(); }
  else if (head === 'record')    { html = viewRecord(); }
  else if (head === 'embed')     { html = viewEmbed(); }
  else                           { html = notFound(); tab = null; }

  $('#filterbar').hidden = !showFilters;
  $$('.tab').forEach(t => t.classList.toggle('on', t.dataset.tab === tab));
  $('#tabs').classList.remove('open');
  $('#menuBtn').setAttribute('aria-expanded', 'false');

  app.innerHTML = html;
  reveal();
  if (head === 'course') initCourse(byId[seg[1]]);
  window.scrollTo({ top: 0, behavior: 'auto' });
}

/* ============================== PLAYER OVERLAY ============================== */
const overlay = $('#overlay'), ovBox = $('#ovBox');

function openPlayer(id) {
  const it = byId[id];
  if (!it || !it.videoId) return;
  ovBox.innerHTML =
      '<div class="ov-frame"><iframe src="https://www.youtube.com/embed/' + encodeURIComponent(it.videoId)
    + '?autoplay=1&rel=0" title="' + esc(it.title)
    + '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"'
    + ' referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>'
    + '<div class="ov-meta"><h3>' + esc(it.title) + '</h3>'
    + '<div class="by">' + esc(it.speaker) + '</div>'
    + '<p>' + esc([it.covers, it.fit].filter(Boolean).join(' — ')) + '</p>'
    + '<div class="ov-row">' + badges(it)
    + '<a class="btn" href="' + esc(it.url) + '" target="_blank" rel="noopener noreferrer">'
    + '<svg><use href="#i-ext"/></svg>Watch on YouTube</a>'
    + '<a class="btn" href="#/lessons/' + esc(it.cat) + '">More from ' + esc(catOf(it).title) + '</a>'
    + '</div></div>';
  overlay.classList.add('on');
  document.body.style.overflow = 'hidden';
  $('#ovClose').focus();
}
function closePlayer() {
  overlay.classList.remove('on');
  ovBox.innerHTML = '';
  document.body.style.overflow = '';
}
$('#ovClose').addEventListener('click', closePlayer);
overlay.addEventListener('click', e => { if (e.target === overlay) closePlayer(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && overlay.classList.contains('on')) closePlayer(); });

document.addEventListener('click', e => {
  const t = e.target.closest('[data-play]');
  if (t) { e.preventDefault(); openPlayer(t.dataset.play); }
});
$('#app').addEventListener('click', e => { if (e.target.closest('a[href^="#/"]')) closePlayer(); });

/* ============================== COURSE / SYLLABUS ============================== */
function getKey() { try { return localStorage.getItem(KEY_STORE) || ''; } catch (e) { return ''; } }
function setKey(k) { try { k ? localStorage.setItem(KEY_STORE, k) : localStorage.removeItem(KEY_STORE); } catch (e) {} }

function initCourse(it) {
  if (!it || !it.playlistId) return;
  const save = $('#keySave'), input = $('#keyInput');
  if (save) {
    const existing = getKey();
    if (existing) input.value = existing;
    save.addEventListener('click', () => {
      const k = input.value.trim();
      setKey(k);
      if (k) loadSyllabus(it, k); else $('#keyState').textContent = 'Key cleared.';
    });
    input.addEventListener('keydown', e => { if (e.key === 'Enter') save.click(); });
  }
  const key = getKey();
  if (key) loadSyllabus(it, key);
}

async function loadSyllabus(it, key) {
  const stateEl = $('#keyState'), listEl = $('#syllList'), emptyEl = $('#syllEmpty'), nEl = $('#syllN');
  if (stateEl) { stateEl.className = 'keystate'; stateEl.textContent = 'Loading playlist…'; }

  try {
    const items = [];
    let pageToken = '';
    for (let page = 0; page < 4; page++) {
      const url = 'https://www.googleapis.com/youtube/v3/playlistItems'
        + '?part=snippet,contentDetails&maxResults=50&playlistId=' + encodeURIComponent(it.playlistId)
        + (pageToken ? '&pageToken=' + pageToken : '') + '&key=' + encodeURIComponent(key);
      const res = await fetch(url);
      const json = await res.json();
      if (json.error) throw new Error(json.error.message || 'API error');
      (json.items || []).forEach(x => items.push({
        vid:   x.contentDetails && x.contentDetails.videoId,
        title: x.snippet && x.snippet.title,
        by:    x.snippet && x.snippet.videoOwnerChannelTitle,
        thumb: x.snippet && x.snippet.thumbnails && (x.snippet.thumbnails.default || {}).url
      }));
      pageToken = json.nextPageToken || '';
      if (!pageToken) break;
    }

    const live = items.filter(x => x.vid && x.title !== 'Private video' && x.title !== 'Deleted video');

    /* honour the brief: check status.embeddable before trusting the embed */
    const notEmbeddable = new Set();
    for (let i = 0; i < live.length; i += 50) {
      const ids = live.slice(i, i + 50).map(x => x.vid).join(',');
      const res = await fetch('https://www.googleapis.com/youtube/v3/videos?part=status&id=' + ids
        + '&key=' + encodeURIComponent(key));
      const json = await res.json();
      (json.items || []).forEach(v => { if (v.status && v.status.embeddable === false) notEmbeddable.add(v.id); });
    }

    if (!live.length) throw new Error('The playlist returned no public videos.');

    listEl.innerHTML = live.map((x, i) => {
      const blocked = notEmbeddable.has(x.vid);
      return '<button class="lesson" type="button" data-vid="' + esc(x.vid) + '" data-i="' + (i + 1) + '"'
        + (blocked ? ' data-blocked="1"' : '') + '>'
        + '<span class="l-n">' + String(i + 1).padStart(2, '0') + '</span>'
        + (x.thumb ? '<img class="l-thumb" src="' + esc(x.thumb) + '" alt="" loading="lazy">' : '')
        + '<span><span class="l-t">' + esc(x.title) + '</span>'
        + '<span class="l-d">' + esc(x.by || '') + (blocked ? ' · embedding disabled' : '') + '</span></span>'
        + '</button>';
    }).join('');

    nEl.textContent = live.length + ' lessons';
    emptyEl.hidden = true;

    listEl.addEventListener('click', e => {
      const b = e.target.closest('.lesson');
      if (!b) return;
      $$('.lesson', listEl).forEach(l => l.classList.remove('on'));
      b.classList.add('on');
      if (b.dataset.blocked) {
        window.open('https://www.youtube.com/watch?v=' + b.dataset.vid + '&list=' + it.playlistId,
                    '_blank', 'noopener');
        return;
      }
      $('#courseFrame').src = 'https://www.youtube.com/embed/' + b.dataset.vid
        + '?list=' + encodeURIComponent(it.playlistId) + '&index=' + b.dataset.i + '&autoplay=1&rel=0';
    });

    if (notEmbeddable.size) {
      const warn = document.createElement('div');
      warn.className = 'keystate err';
      warn.style.padding = '10px 16px';
      warn.textContent = notEmbeddable.size + ' lesson(s) have embedding disabled and will open on YouTube instead.';
      listEl.parentNode.insertBefore(warn, listEl.nextSibling);
    }
  } catch (err) {
    if (stateEl) {
      stateEl.className = 'keystate err';
      stateEl.textContent = 'Could not load the syllabus — ' + err.message;
    }
  }
}

/* ============================== FILTERS ============================== */
$('#audChips').addEventListener('click', e => {
  const b = e.target.closest('[data-aud]'); if (!b) return;
  state.aud = b.dataset.aud;
  $$('#audChips .chip').forEach(c => c.classList.toggle('on', c === b));
  route();
});
$('#langChips').addEventListener('click', e => {
  const b = e.target.closest('[data-lang]'); if (!b) return;
  state.lang = b.dataset.lang;
  $$('#langChips .chip').forEach(c => c.classList.toggle('on', c === b));
  route();
});

/* ============================== BOOT ============================== */
window.addEventListener('hashchange', route);
if (!location.hash) location.replace('#/lessons');
route();

})();
