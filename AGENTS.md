# Awesome English

A static website combining three English-learning resources into one site, styled with the "English Boss" design system. Deployed as a static site and PWA with offline support (service worker).

## Resources

1. **Everyday phrases** (`index.html`) — 451 phrases across 16 chapters (English Boss data).
2. **Sentence patterns** (`structures.html`) — 66 essential English structures.
3. **Spoken English guide** (`guide.html`) — 47 classes of spoken phrases, vocab, mistakes.

## Tech Stack

- Plain HTML, CSS, JavaScript — no build step, no runtime deps.
- Local SVG icons, no remote assets.
- CSS: `css/tokens.css`, `css/layout.css`, `css/components.css`.
- JS: `js/icons.js`, `js/data.js`, `js/ui.js`, `js/theme.js`, `js/app.js`.
- PWA: `manifest.json` + `sw.js` service worker (offline-first caching).
- Resource picker nav links between the three pages.

## Structure

```
index.html            Everyday phrases
structures.html       Sentence patterns (placeholder)
guide.html            Spoken English guide (placeholder)
manifest.json
css/  js/  assets/
english-learn-website/   original older site (source data)
english-boss/            original newer site (source design + data)
```