# DoIt — Landing Page

> A clean, fast landing page for **DoIt**, a Windows task-tracking desktop app built with Electron + React.

![HTML](https://img.shields.io/badge/HTML5-semantic-orange?logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-vanilla-blue?logo=css3&logoColor=white)
![JS](https://img.shields.io/badge/JavaScript-vanilla-yellow?logo=javascript&logoColor=black)
![License](https://img.shields.io/badge/license-MIT-green)

---

## Preview

![DoIt landing page preview](assets/preview.png)

---

## Features

- **Sticky navbar** with GitHub link
- **Hero section** with download CTA and app screenshot
- **Feature cards** with hover scale + icon pop-out animation
- **Fully responsive** — centered layout on mobile
- **Accessible** — skip link, ARIA labels, focus-visible styles, reduced-motion support
- **Zero dependencies** — pure HTML / CSS / JS

---

## Color Palette

| Swatch | Hex | Usage |
|--------|-----|-------|
| ![](https://via.placeholder.com/12/DDD1C7/000000?text=+) Beige | `#DDD1C7` | Accents |
| ![](https://via.placeholder.com/12/C2CFB2/000000?text=+) Light Sage | `#C2CFB2` | Background |
| ![](https://via.placeholder.com/12/8DB580/000000?text=+) Sage | `#8DB580` | Accent / button |
| ![](https://via.placeholder.com/12/7E8987/000000?text=+) Grey-Green | `#7E8987` | Feature cards |
| ![](https://via.placeholder.com/12/4B4A67/000000?text=+) Dark Indigo | `#4B4A67` | Navbar · Footer · CTA |

---

## Project Structure

```
DoItWeb/
├── index.html          # Semantic landing page
├── styles.css          # All styles, organized into 12 sections
├── script.js           # Download button feedback (no framework)
├── assets/             # Images and icons
│   ├── doit_logo.png
│   ├── preview.png
│   ├── github.png
│   ├── add.png
│   ├── rocket.png
│   └── desktop.png
└── download/
    └── DoIt-Setup.exe  # Windows installer served by the CTA button
```

## Download Flow

The CTA button is a plain `<a href="download/DoIt-Setup.exe" download>` — works with JavaScript disabled.  
JS only adds a short *"Downloading…"* label for 1.4 s of friendly feedback.

---

## License

MIT © [prashant-ahirwar](https://github.com/prashant-ahirwar)
