# Portfolio — Muhammad Arya Hafsah Nurfianta

Interactive bilingual (EN/ID) portfolio website built with **pure HTML, CSS & JavaScript** (no build step).

## Structure

```
portfolio-website/
├── index.html          # Single-page layout
├── css/style.css       # Styles + responsive + animations
├── js/main.js          # i18n toggle, typewriter, scroll reveal, mobile nav
└── assets/
    ├── photo.jpg                                    # Profile photo
    └── CV_Muhammad_Arya_Hafsah_Nurfianta_Revised.pdf # Downloadable CV
```

## Run locally

Open `index.html` directly in a browser, or serve it:

```bash
# with Node
npx serve .
# or Python
python -m http.server 8080
```

## Deploy on Replit (easiest way)

1. Go to **replit.com** → **Create Repl** → choose the **"HTML, CSS, JS"** template.
2. Delete the default files (`index.html`, `style.css`, `script.js`) — or keep and overwrite.
3. Upload the files from this folder keeping the same structure:
   - `index.html` → root
   - `css/` and `js/` folders → upload as folders
   - `assets/` folder → includes photo + CV PDF
4. Replit auto-detects the static site and serves `index.html`. Click **Run**.
5. For a custom URL: click the **Deploy** button in Replit (free subdomain like `yourname.replit.app`).

> Tip: The CV PDF link in the hero button points to `assets/CV_Muhammad_Arya_Hafsah_Nurfianta_Revised.pdf`. Replace it with your own file (keep the same name) or update the path in `index.html`.

## Customize

- **Language texts**: edit the `translations` object in `js/main.js` (keys `en` / `id`).
- **Colors**: change CSS variables at the top of `css/style.css` (`--navy`, `--teal`, `--gold`).
- **Profile photo**: replace `assets/photo.jpg` (square crop works best).
- **Experience / Projects / Education / Leadership**: edit the arrays inside `js/main.js`.
