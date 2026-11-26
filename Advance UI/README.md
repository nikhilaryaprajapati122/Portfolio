# Nikhil Arya Prajapati — Developer Portfolio

A dark, animated, single-page portfolio built with **pure HTML, CSS and JavaScript** (no framework, no build step).

## Features
- Cut-out hero with morphing headline, 3D head-turn, grayscale + colour spotlight on hover, floating chips and dust particles
- Loader, scroll progress bar, custom cursor, magnetic buttons, card spotlight
- Education journey timeline (latest → oldest) with eased scroll-fill
- Gurukul, skills marquee, projects, medals with certificate viewer, contact form (mailto)
- **Motion: Full / Calm** switch in the nav for less movement
- Orbiting hero chips, interactive Gurukul values explorer (auto-plays, click to explore), split-text headings, scroll-spy nav, back-to-top
- Responsive. If the device has "reduce motion" on, the site starts in Calm mode (use the nav button to switch to Full)

## Structure
```
index.html      page markup
style.css       all styles
script.js       all interactions
404.html        not-found page
favicon.svg     site icon
assets/img/     cut-out + original photo
assets/certificates/   put certificate images here
```

## Run locally
Open `index.html` in a browser, or use the VS Code **Live Server** extension. No installation needed. Internet is only used for Google Fonts.

## Deploy free on GitHub Pages
1. Create a repo (e.g. `portfolio`) and upload all files, keeping `index.html` in the root.
2. Go to **Settings → Pages → Deploy from a branch → main / (root)** and save.
3. Your site goes live at `https://<username>.github.io/<repo>/`.

## Customise
- Text: edit `index.html`.
- Colours: change the variables at the top of `style.css` (`--ac`, `--bg`).
- Certificates: add images to `assets/certificates/` (names inside that folder's README).
- Social preview: after deploying, change `og:image` in `index.html` to the full URL of `assets/img/nikhil.jpg`.

## Contact
nikhilaryaprajapati122@gmail.com · [GitHub](https://github.com/nikhilaryaprajapati122) · [LinkedIn](https://www.linkedin.com/in/nikhil-arya-prajapati-45a154433/) · [Instagram](https://instagram.com/remover12_34)
