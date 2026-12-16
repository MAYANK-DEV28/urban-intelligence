# URBAN//INTELLIGENCE

**See the city differently.** An interactive city-exploration prototype for **Pune, India**: a 3D map that brings places, culture, safety, affordability, traffic and weather signals together in one interface.

🔗 **Live demo:** https://urban-intelligence-mu.vercel.app

> Team prototype, originally created by [@pratik180807](https://github.com/pratik180807). This repository is a fork.

## Features

| View | What it does |
|---|---|
| **Explore** | 3D MapLibre map of Pune with clickable locations and a detail panel for each place |
| **City Scan** | Type what you're looking for and get a suggested multi-stop city plan |
| **Safety** | Area-level safety layer with a legend, plus a form to report a concern |
| **Compare** | Side-by-side comparison of neighbourhoods (cost, safety, connectivity) |

A "city pulse" bar shows weather, traffic and air-quality status at a glance.

## Tech stack

- **Vite**: dev server and build
- **MapLibre GL JS**: interactive 2D/3D vector map
- Vanilla **JavaScript** (ES modules) and **CSS**, with no front-end framework

## Project structure

```text
urban-intelligence/
├── index.html               # app layout and panels
├── src/
│   ├── main.js              # app controller: navigation, panels, events
│   ├── map/map-manager.js   # MapLibre setup, layers, markers, 3D toggle
│   ├── data/pune-data.js    # city metadata, locations, safety and comparison data
│   └── style.css
└── package.json
```

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Limitations

- This is a **prototype**. Places, safety, comparison and "pulse" values come from a hand-curated dataset (`src/data/pune-data.js`), not from live APIs.
- Only Pune is supported.

## Possible next steps

- Replace the static data with live sources: weather and AQI APIs, and open government data for safety statistics.
- Add more cities by moving the city data into separate JSON files.
- Store community reports in a backend instead of in memory.
