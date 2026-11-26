# Galaxy Odyssey

A browser-based 3D solar system explorer with spacecraft profiles, mission timelines, narrated events, image galleries, and a guide that answers from the bundled mission records.

[Open Galaxy Odyssey](https://galaxy-odyssey-explorer.vercel.app/)

## Run locally

Open this folder in VS Code. In the terminal, start the app with Python 3.

```powershell
py -3 run.py
```

On macOS or Linux, use `python3 run.py`. The launcher prints the local URL and opens it in your browser. Use a WebGL 2-capable browser. If you use VS Code Live Server, open `public/` as the web root so asset paths resolve correctly.

## Project layout

| Path | Contents |
| --- | --- |
| `public/index.html` | App entry point |
| `public/assets/` | Compiled browser application and styles |
| `public/data/` | Mission data, search index, and references |
| `public/models/`, `public/images/`, `public/audio/` | Local models, images, and narration |
| `public/sw.js`, `public/manifest.webmanifest` | Offline caching and installable app metadata |
| `vercel.json` | Static deployment settings |
| `run.py` | Local development launcher |

## Deployment

The repository contains the full static release. Vercel serves `public/` directly using `vercel.json`. The app needs no environment variables, package install, or build step. Once this repository is linked to the existing Vercel project, pushes to the configured production branch can update the live site.

## Credits

Galaxy Odyssey is a renamed and recolored adaptation of the published [Cosmic Tales explorer](https://poetic-gaufre-d6eb2a.netlify.app/). This repository packages the deployed browser build. The original authoring project and unbundled source are separate.

The in-app **Sources** panel lists original credits and mission references. See also the [image sources](public/data/sources.json) and [narration notice](public/audio/narration/NOTICE.txt). Third-party materials remain subject to their respective terms.
