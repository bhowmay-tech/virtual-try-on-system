# Virtual Try-On Fashion System

![Virtual Try-On Fashion System Preview](./assets/preview.svg)

> **Fashion & Vision AI (MAJOR PROJECT 06)** · Part of the [BHOWMAVERSE](https://github.com/bhowmay-tech/bhowmaverse) Project Ecosystem by **Gagan Sai Sarva Bhowma**.

## Problem Statement

Online shoppers cannot judge how garment cuts, proportions, and colors complement their frame before buying.

## Solution

Provides an interactive HTML5 Canvas try-on studio supporting custom photo upload or mannequin silhouette, scalable/repositionable garment overlays with live color-tint blending, a chest/shoulder size recommender API, and one-click look export.

## Key Features

- Interactive garment overlay (Blazer, Hoodie, Jacket, Tee)
- Live color swatch tinting, scale, vertical & horizontal fit controls
- Real chest/height body-size recommendation engine
- Upload your own portrait photo locally (never uploaded to third parties)
- One-click PNG look export

## Architecture

```mermaid
flowchart LR
  UI["Interactive Web UI (HTML/CSS/JS)"] --> API["Node.js REST API (server.mjs)"]
  API --> ENGINE["Core Engine (src/engine.mjs)"]
  ENGINE --> DEMO["Deterministic Local Demo / Algorithmic Mode"]
  ENGINE -. Optional env key .-> EXT["External AI API (Optional)"]
```

See [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) for module responsibilities and extension points.

## Tech Stack

- **Node.js**
- **HTML5 Canvas**
- **Fit Recommendation API**
- **Image Compositing**
- **HTML/CSS/JS**

## Getting Started

### Prerequisites
- Node.js **18+** (zero external npm install required — runs natively using Node built-ins)

### Installation & Run

```bash
git clone https://github.com/bhowmay-tech/virtual-try-on-system.git
cd virtual-try-on-system
cp .env.example .env   # optional — demo/algorithmic mode works out of the box
npm start
```

Open **http://localhost:4206** in your browser.

### Run Automated Tests

```bash
npm test
```

## Environment Variables (Optional)

| Variable | Description | Default |
|---|---|---|
| `PORT` | HTTP server port | `4206` |
| `AI_API_KEY` | Optional external AI API key for enhanced synthesis | _(not set — local engine active)_ |

> Never commit `.env` files or API keys.

## License

MIT License — see [LICENSE](./LICENSE).
