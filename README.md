# Brain / Bio-Scan Portal

Interactive neuroscience, clinical neuroanatomy, curated exhibit, and Brain–Computer Interface (BCI) static web portal styled in Obsidian & Champagne-Amber (Dark Mode) and Archival Porcelain (Light Mode).

## Sections
- **Overview** — Interactive Bio-Scan Console (`3D Cortex`, `Sagittal T1`, `Axial T2`, `Cerebral MRA`), 5-Domain Frontier Pillars, 6 Quick-Launch Portal Cards, and Global `⌘K` Command Palette.
- **Brain Explorer** — Interactive 3D cortical & subcortical explorer with hover/click selection, 10–20 EEG landmarks, frequency bands, lateral reference view, and 5 PhD EEG paradigm montage presets.
- **Brain e-Anatomy** — Human & comparative veterinary brain neuroimaging modules, anatomical structures, clinical neuroradiology e-Cases, Foundations curriculum, and e-MRI physics courses with a built-in Clinical PACS viewer.
- **Disorders & Research** — Structured evidence-backed dossiers covering 12 neurological, psychiatric & neuro-oncologic conditions with causes, safety precautions, breakthroughs achieved, verified DOI papers, and BibTeX/Markdown export.
- **Exhibits** — Curatorial neuroscience monograph (Chapters I–VI), Guided PhD Trails, Exhibit Index, BibTeX export, high-resolution image downloads, and local Reading List.
- **Knowledge Base** — 11-chapter BCI, HCI, Robotics, Computational Neuroscience & Neuroscience guide featuring 7 high-resolution composite scientific diagrams, Live EEG/FFT & LIF Spiking Neuron simulators, Robotics Latency Budgeter, Disorders Evidence (Ch. 10), 1929–2026 landmark paper canon, 27-startup ecosystem directory, and searchable glossary.

## Local Preview
Run the included local preview server (which mirrors the Netlify visitor counter, private owner analytics, and Edge bot-guard behavior):

```bash
ANALYTICS_ADMIN_KEY=your-local-passkey python server.py --host 127.0.0.1 --port 8050
```
Then open `http://127.0.0.1:8050/` (or `http://127.0.0.1:8050/?owner=1` to test the hidden owner console).

## Private Visitor Analytics & Bot Crawl Control (Netlify)
- **Public View**: Only aggregate `unique visitors` and `total visits` are shown at the bottom of the Homepage (`/api/track` never returns IPs, locations, or bot data).
- **Private Owner Console**: Stored server-side in **Netlify Blobs** with Edge GeoIP (`context.ip` + `context.geo`). Completely invisible to visitors — open `https://<your-site>.netlify.app/?owner=1` and unlock with your private passkey.
- **Selective Bot Crawl Policy**: `static/robots.txt`, HTTP `X-Robots-Tag` headers in `netlify.toml`, and `netlify/edge-functions/bot-guard.mjs` allow standard search engines (`Googlebot`, `Bingbot`, `DuckDuckBot`, `Applebot`) on the Homepage only while blocking `/assets/*`, JSON manifests, APIs, and AI/bulk scrapers (`GPTBot`, `ClaudeBot`, `CCBot`, `Bytespider`, `Scrapy`, etc.) with `403 Forbidden`.

### Required One-Time Netlify Setup
In **Netlify Dashboard → Site configuration → Environment variables**, add:
- **Key**: `ANALYTICS_ADMIN_KEY`
- **Value**: a strong private passkey only you know (at least 6 characters)

Then trigger a redeploy (or push to `main`).

## Deploy to Netlify
This repository includes a pre-configured `netlify.toml` (`publish = "static"`):

1. **GitHub + Netlify Auto-Deploy (Recommended):**
   - Push this repo to GitHub, then click **Add new site → Import an existing project** in Netlify.
   - Netlify automatically detects `netlify.toml` (`Publish directory: static`, no build command) and deploys immediately.
2. **Netlify CLI:**
   ```bash
   npx netlify-cli deploy --prod --dir=static
   ```
3. **Netlify Drop:**
   - Drag and drop the `static/` folder directly onto https://app.netlify.com/drop.
