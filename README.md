# Emorae — Emotional Reflection Quiz

A lightweight, responsive, browser-based quiz that turns ten self-reflection answers into a simple emotional-archetype summary. Built with vanilla HTML, CSS and JavaScript; no backend or build step is required.

> **Important:** Emorae is a self-reflection/entertainment tool, not a validated psychological assessment, diagnostic instrument, or substitute for professional advice.

## Features

- Ten questions across five self-reflection traits.
- Four descriptive archetype summaries with trait scores.
- Previous/next navigation and answer progress.
- Optional local saving of results in the browser.
- Share through the Web Share API, with clipboard fallback.
- Copy result text and export a PDF.
- Light/dark theme with the preference stored locally.
- Responsive layout and keyboard-operable answer controls.
- Runs as a static site; no account or server required.

## Run locally

1. Clone or download this repository.
2. Open `index.html` in a modern browser, or serve the folder with any static HTTP server.
3. No package installation or compilation is needed.

For example, with Python installed:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Customize

The application is intentionally self-contained in `index.html`.

- Edit the `QUESTIONS` array to change question text and trait assignments.
- Edit the `ARCHETYPES` array to change result titles and descriptions.
- Adjust the CSS variables near the top of the file to change the visual theme.

Keep the trait keys consistent between questions and result calculations.

## Privacy and storage

- Quiz answers are held in memory while the quiz is running.
- Saved results and the theme preference are stored in the browser's `localStorage` on the current device.
- There is no server-side account, synchronization, or cloud backup.
- Clearing site data in the browser can remove locally saved results.
- Sharing and clipboard features depend on browser permissions and support. PDF export loads jsPDF from a CDN, so that feature requires an internet connection.

## Quality checks

Run the dependency-free smoke tests with Node.js 20 or later:

```bash
node --test
```

The tests check the embedded JavaScript syntax, referenced UI elements, and key feature hooks. They are not a replacement for manual browser testing across devices.

## License

See the repository's license terms before redistributing or using this project commercially.
