# Husky Haulers React Website

A responsive React + Vite recreation based on the supplied website screenshots.

## Run locally

1. Install Node.js (LTS).
2. Extract this folder and open it in VS Code.
3. Open the terminal in this project folder.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL printed by Vite (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

## Project structure

- `src/App.jsx` – all page sections and interactive components
- `src/styles.css` – responsive styling
- `src/main.jsx` – React entry point
- `index.html` – page metadata

## Notes

- Images are remote Unsplash image URLs used as replaceable demo assets. Replace them with the actual images/logo supplied by the interviewer for a closer visual match.
- The quote form currently demonstrates client-side validation and a success state. It does not send data to a server. Connect it to an API or form service before production.
- The cookie banner stores the visitor's choice in localStorage.
- Business details and licensing values are reproduced from the supplied screenshots; verify them with the business before publishing.
\n\n## Scroll animations\nThe page now uses IntersectionObserver-based reveal animations. Elements slide and fade into view as you scroll, with staggered timing for cards and gentle floating motion on the About-section trust badges. Users who prefer reduced motion receive a simplified experience.\n

## Responsive reference implementation
The layout is tuned to the supplied reference screens while retaining DM Sans and the established cream, blue, navy, aqua, and red palette. Sections reflow for tablet and mobile screens. Scroll reveal animations are powered by IntersectionObserver and respect reduced-motion preferences.
