# Imran Ibne Hossain — Personal Portfolio Website

A dependency-free, responsive personal portfolio built with semantic HTML5, modular CSS3 custom properties, and Vanilla ES6+ JavaScript. Designed around an **Obsidian Black × Emerald Mint × Electric Cyan** aesthetic uniting software engineering discipline with editorial graphic design.

## Project Structure

```text
/
├── index.html          # Semantic HTML5, Open Graph tags, JSON-LD schema
├── css/
│   ├── variables.css   # Design tokens (colors, typography, spacing, motion)
│   ├── style.css       # Core layout, components, responsive rules
│   └── animations.css  # Scroll reveals & prefers-reduced-motion overrides
├── js/
│   ├── data.js         # Centralized project & design gallery data
│   └── main.js         # Navigation, scroll-spy, filtering, lightbox, modals, form handling
├── assets/
│   ├── images/         # Portrait & graphic design portfolio artworks
│   └── cv/             # Downloadable CV PDF (Imran_Ibne_Hossain_CV.pdf)
├── sitemap.xml
├── robots.txt
└── README.md
```


## Deployment
Live Link: https://crackerimran.github.io/

### GitHub Pages
1. Push the repository to GitHub (e.g., `crackerimran.github.io`).
2. Open **Settings → Pages**, select the `main` branch and `/ (root)` folder, and click **Save**.

### Netlify / Vercel
- Import the repository with **no build command** and publish directory set to `.` (root).
