# Patrol Puzzle (`G0347`)

> **THINK SMART. STAY UNDETECTED.**

**Genre:** Stealth  
**Difficulty:** Medium  
**Live Game URL:** [https://ajayzion2007-crypto.github.io/G0347_Patrol_Puzzle/](https://ajayzion2007-crypto.github.io/G0347_Patrol_Puzzle/)  
**GitHub Repository:** [https://github.com/ajayzion2007-crypto/G0347_Patrol_Puzzle](https://github.com/ajayzion2007-crypto/G0347_Patrol_Puzzle)

---

## Description

Infiltrate a high-security tactical facility. Manipulate environmental crates to block raycasted guard vision cones and alter patrol routes, flip switches to unlock laser security doors, and trigger noise decoys to slip past unseen.

---

## Screenshots

The welcome page features an interactive custom SVG preview and theme tailored to **Patrol Puzzle**, transitioning directly into the 60 FPS HTML5 Canvas arena.

---

## Features

- 4 tactical stealth levels with multi-guard patrol routes
- Raycasted guard vision cones clipped by walls, doors, and crates
- Pushable crates that physically block sightlines and reroute guards
- Interactive door switches and noise distraction decoys

---

## Gameplay Instructions

Stay out of red guard vision cones while navigating to the green Exit Zone. Push crates into patrol lanes to force guards to turn back, flip cyan switches to open locked doors, and trigger amber decoys to lure guards away.

## Controls

| Input | Action |
|-------|--------|
| `WASD / Arrow Keys` | Move operative |
| `E` | Interact with switches or decoys |
| `Mouse Click` | Select crate or trigger nearby decoy |
| `R` | Restart level |

---

## Technologies Used

- **HTML5 & HTML5 Canvas**
- **CSS3** (Custom theme, animations, responsive layout)
- **Vanilla JavaScript (ES6+)**
- **Web Audio API** (Procedural sound effects)
- **localStorage** (Persistent high scores and progress)

---

## Project Folder Structure

```text
G0347_Patrol_Puzzle/
├── index.html
├── README.md
├── LICENSE
├── .gitignore
├── assets/
│   └── icons/
│       └── gamehub.svg
├── css/
│   ├── common.css
│   └── style.css
├── js/
│   ├── common.js
│   └── game.js
├── docs/
│   ├── GAMEPLAY.md
│   └── DEVELOPMENT.md
└── .github/
    └── workflows/
        └── deploy.yml
```

---

## Installation & Local Setup

1. Clone this repository:
   ```bash
   git clone https://github.com/ajayzion2007-crypto/G0347_Patrol_Puzzle.git
   cd G0347_Patrol_Puzzle
   ```
2. Start a local static server (or use **VS Code Live Server**):
   ```bash
   python -m http.server 5500
   ```
3. Open `http://localhost:5500/` in your browser.

---

## GitHub Pages Deployment

This repository deploys automatically via GitHub Actions (`.github/workflows/deploy.yml`) on every push to `main` (and supports manual `workflow_dispatch`).

---

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/improvement`)
3. Commit your changes and open a Pull Request

## Credits

Developed by **Team T113**. Licensed under the [MIT License](./LICENSE).

---

## Automated Smoke Test & Scripts

- Start local server: `npm start` (or `python -m http.server 5500`)
- Run standalone smoke test: `npm test`
- Press `Escape` or `P` anytime during gameplay to pause/resume (auto-pauses when switching browser tabs).
