# MindWeave
Every thought connected.

**[Try MindWeave in your browser →](https://mindweave-artemis542.curlybison8.chatgpt.site/)**

Explore 248 sample notes without signing in. Select a node and open its preview to edit a note. Changes stay in your browser.

A French-language local notebook with an interactive 3D map. Version 0.1.0
is a personal portfolio prototype. No subscription, account or API key.

![Universe — interactive knowledge graph](docs/universe.png)

## Run
Use Node 22.12+ and npm. Install with `npm ci`, then `npm run dev`.
Run `npm test` for the type check. To produce an offline bundle with notices,
run `npm run build`, then `python3 notices.py` with Python 3.10+.
Serve it with `python3 -m http.server 4173 --bind 127.0.0.1 -d dist`
and visit http://localhost:4173. Use the same browser profile and origin each time.
For the browser smoke test, run `python3 tests/smoke.py` with the server
running, Playwright Python installed and Chromium at /usr/bin/chromium.

## Explore
Drag to rotate, Shift-drag to pan, scroll or pinch to zoom, Space to reset.
Click a node and open its preview. Use Ctrl/Cmd+K to search. Workspace
supports Markdown preview, headings, favorites and manual links. Focus
hides the graph. Escape backs out. In settings, select Carnet personnel to
start fresh. The editable demo has 248 sample entries, including templated
prompts. Floating background particles are decorative.

![Workspace — Markdown editor and related notes](docs/workspace.png)

## Data and limitations
React + TypeScript + Vite. Three.js vectors and quaternions drive perspective
projection on Canvas 2D. No WebGL dependency. Dexie saves the active notebook
in IndexedDB. No cloud sync, remote AI, telemetry or server. Suggestions
use shared words. Only load trusted JSON exports. Restoring replaces the
selected notebook. Use one tab at a time as the last write wins. Notes
are not encrypted. Export backups regularly and before changing origin,
browser or device. Clearing site data can permanently erase notes.

## Rights
Source available for personal and educational noncommercial use under
[LICENSE](LICENSE). See [brand rules](BRANDING.md) and [notices](NOTICE).
This is not an OSI open-source license.

## Documentation

[Agent instructions](AGENTS.md) · [Project docs](docs/README.md) · [Roadmap](docs/ROADMAP.md) · [Handoff](docs/HANDOFF.md)
