# Brain / Bio-Scan Portal

Interactive neuroscience, clinical neuroanatomy, curated exhibit, and Brain–Computer Interface (BCI) static web portal styled in Obsidian & Champagne-Amber (Dark Mode) and Archival Porcelain (Light Mode).

## Sections
- **Overview** — Interactive Bio-Scan Console (`3D Cortex`, `Sagittal T1`, `Axial T2`, `Cerebral MRA`) and quick-launch portal cards.
- **Brain Explorer** — Interactive 3D cortical & subcortical explorer with hover/click selection, 10–20 EEG landmarks, frequency bands, and lateral reference view.
- **Brain e-Anatomy** — Human & comparative veterinary brain neuroimaging modules, anatomical structures, clinical neuroradiology e-Cases, Foundations curriculum, and e-MRI physics courses with a built-in Clinical PACS viewer.
- **Exhibits** — Curatorial neuroscience monograph (Chapters I–VI), Guided PhD Trails, Exhibit Index, BibTeX export, high-resolution image downloads, and local Reading List.
- **Knowledge Base** — 9-chapter BCI, HCI & Neuroscience guide featuring 7 high-resolution composite scientific diagrams, interactive brainwave explorer, 12-modality sensing matrix, 1929–2026 landmark paper canon, 27-startup ecosystem directory, and searchable glossary.

## Local Preview
No build step or backend is required — the entire site is static inside `static/`:

```bash
python -m http.server 8050 --directory static
```
Then open `http://127.0.0.1:8050/`.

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
