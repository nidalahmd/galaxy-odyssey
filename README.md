# Galaxy Odyssey

Galaxy Odyssey is an interactive 3D solar system explorer. Start with an orbital view, choose a destination, and follow the stories of the landers, rovers, orbiters, and telescopes that explored it. The app brings together 3D models, spacecraft profiles, mission timelines, image galleries, narrated events, and a guide you can ask questions.

[Launch Galaxy Odyssey](https://galaxy-odyssey-explorer.vercel.app/)

## Features

| Feature | What you can do |
| --- | --- |
| **3D solar system** | Drag to orbit the scene and scroll to zoom. Use the Galaxy Odyssey title to return to the solar system overview. |
| **Destination filters** | Select **Moon**, **Mars**, or **Deep Space** to browse spacecraft for that destination. The mission bar lets you open a spacecraft profile directly. |
| **Interactive markers** | Select a glowing spacecraft marker in the scene to focus the camera and open its profile. |
| **Spacecraft search** | Start typing a mission name or alias in **Search machines** and select a suggestion to jump to that spacecraft. Try `Eagle`, `Sojourner`, or `Kepler`. |
| **Spacecraft profiles** | Read the mission purpose, launch information, status, and other available details. Lunar and Martian records can include surface locations. |
| **Mission timelines** | Follow dated milestones from launch through discoveries, anomalies, and mission end where documented. Select timeline markers to skip to an event, or use the left and right arrow keys. |
| **Narration and sound** | Use the timeline’s playback controls to listen to the mission story. The speaker button in the main interface controls ambient sound separately. |
| **Photo galleries** | Browse mission imagery alongside timeline events. Open the full gallery to view larger images and move between them using the thumbnail strip. |
| **Space Guide** | Open the floating guide, select a suggested question, or type your own. It answers from the mission records bundled with the site. Try “How did Mars Pathfinder land?” or “How does Kepler find planets?” |
| **Mission references** | Open **Sources** for supporting resources or use **Detailed info** in a timeline to open the associated mission reference. |
| **Installable and offline-ready** | Supported browsers can install the explorer as a standalone web app. Its service worker saves core files and caches supported models, images, and narration as they’re used. Visit online first to load the material you plan to use offline. |

## Missions you can explore

| Destination | Spacecraft | What to look for |
| --- | --- | --- |
| Moon | Apollo 11 Lunar Module **Eagle** | The first crewed lunar landing and departure from Tranquility Base |
| Moon | Apollo 12 Lunar Module **Intrepid** | Precision landing and the crew’s visit to Surveyor 3 |
| Moon | Apollo 15 Lunar Module **Falcon** | The first lunar rover drives and the hammer-and-feather demonstration |
| Moon | **Surveyor 3** | Robotic landing and tests of the lunar soil |
| Mars | **Mars Pathfinder & Sojourner** | Airbag-assisted landing and rover experiments |
| Mars | **Viking 1** | The lander’s search for signs of life and the orbiter’s mission |
| Deep Space | **Kepler Space Telescope (K2)** | Exoplanet discoveries and the change to the K2 observing mission |
| Deep Space | **NEAR Shoemaker** | The journey to asteroid Eros, orbital operations, and landing |

## Quick walkthrough

1. Open the live site and wait for the 3D scene to load.
2. Select **Moon**, then choose **Apollo 11 Lunar Module “Eagle”** from the mission bar.
3. Open **Timeline** and select the landing event. Use **Play** to hear the story or open the gallery to explore the imagery.
4. Return to the solar system overview and search for **Kepler** to switch to a deep-space mission.
5. Open the **Space Guide** to ask a follow-up question about a mission.

## Run locally in VS Code

Clone the repository and open the project folder in VS Code. You’ll need Python 3 and a browser with WebGL 2 support.

```bash
git clone https://github.com/nidalahmd/galaxy-odyssey.git
cd galaxy-odyssey
```

On Windows, run the following in the VS Code terminal. You can also double-click `Start-Windows.bat`.

```powershell
py -3 run.py
```

On macOS or Linux, use:

```bash
python3 run.py
```

The launcher opens the app in your browser and prints its local URL. It normally uses port `8000` and picks a free port if that one is busy. Keep the terminal open while exploring and press **Ctrl+C** to stop. With VS Code Live Server, open `public/` as the web root so the app can resolve its asset paths.

## How the project is organized

The repository contains a static browser release. The compiled JavaScript runs the 3D scene and interactions, the stylesheet defines the theme, and JSON files provide the mission content. The live site needs no backend, package install, or build step.

| Path | Purpose |
| --- | --- |
| `public/index.html` | Main page, canvas, navigation, and panel containers |
| `public/assets/galaxy-odyssey.js` | Compiled browser application |
| `public/assets/cosmic-amber.css` | Amber and copper UI theme and responsive styling |
| `public/data/` | Mission profiles, timeline events, gallery metadata, reference links, and the guide’s search index |
| `public/models/` and `public/draco/` | 3D models, textures, and model decoders |
| `public/images/` and `public/audio/` | Images, thumbnails, and mission narration |
| `public/sw.js` and `public/manifest.webmanifest` | Offline caching and app installation |
| `run.py` and `Start-Windows.bat` | Local development launchers |
| `vercel.json` | Static hosting configuration |

## Deployment and troubleshooting

Vercel serves `public/` from the connected GitHub repository. Push changes to `main` to trigger a production deployment. The app uses no deployment environment variables.

- **The 3D scene won’t load.** Use a WebGL 2-capable browser and check whether hardware acceleration is enabled. Serve the app over HTTP locally or use the live HTTPS site.
- **Narration is silent.** Start playback with the timeline’s **Play** button, then check the tab and device volume.
- **A photo or clip is unavailable offline.** Reconnect and open that mission or play that clip while online so the browser can cache its files.
