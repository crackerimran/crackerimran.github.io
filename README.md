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

## Customization Guide

### 1. Swapping Your Portrait & Graphic Design Works
- **Hero Portrait:** Replace `assets/images/portrait-placeholder.svg` with your portrait image (e.g., `portrait.jpg`) and update the `<img>` `src` inside the `.portrait-frame` block in `index.html`.
- **Design Portfolio Gallery:** Add your artwork files into `assets/images/` and update the `PORTFOLIO_DATA.designs` array inside `js/data.js`. Each item supports `title`, `category`, `image`, `client`, `tools`, and `brief`.

### 2. Updating Your CV PDF
- Replace `assets/cv/Imran_Ibne_Hossain_CV.pdf` with your finalized CV PDF using the exact same filename so all "Download CV" buttons work automatically.

### 3. Activating Live Contact Form Submissions
The contact form in `index.html` is pre-configured with client-side validation and static-host support:
1. Create a free form endpoint at [Formspree](https://formspree.io/) or [Web3Forms](https://web3forms.com/).
2. Open `index.html` and locate `<form id="contact-form" action="https://formspree.io/f/YOUR_FORM_ID" method="POST">`.
3. Replace `YOUR_FORM_ID` with your live Formspree form ID (or point `action` to `https://api.web3forms.com/submit` with a hidden `access_key` input).

### 4. Updating Canonical Domain in `sitemap.xml` & `robots.txt`
- Replace `https://crackerimran.github.io/` in `sitemap.xml` and `robots.txt` if you attach a custom domain.

## Deployment
Live Link: https://crackerimran.github.io/

### GitHub Pages
1. Push the repository to GitHub (e.g., `crackerimran.github.io`).
2. Open **Settings → Pages**, select the `main` branch and `/ (root)` folder, and click **Save**.

### Netlify / Vercel
- Import the repository with **no build command** and publish directory set to `.` (root).
