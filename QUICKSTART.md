# AFH WABO-Ready — Quick Start

Get the app running in under 5 minutes.

## 1. Prerequisites

- **Node.js** 18+ (20+ recommended; 22+ if using Moltbot)
- **npm** or pnpm

## 2. Install and run

```bash
cd afh_wabogr
npm install
npm run dev
```

## 3. Open the app

In your browser: **http://localhost:3000**

## 4. First steps in the app

1. **Home** — Read the one-stop permit flow and click **Open Permit Portal**.
2. **Permit Portal** — Use Quick Actions: Apply for Permit, Schedule Inspections, Inspection Checklist.
3. **Property** — Check area (Lewis, Thurston, Pierce) and inspection checklists (WABO, DSHS 10-695, 15-604).
4. **Floor Plan** — Follow workflow: floor plan → isometric → mixboard → notebooklm.
5. **Case Study** — See 2606 Cooks Hill Rd (Centralia) permit docs and layout.

## 5. Optional: Moltbot (AI orchestration)

```bash
npm install -g moltbot@latest
moltbot onboard --install-daemon
```

Use **AI Agents** in the app for command reference.

## 6. Build for production

```bash
npm run build
npm start
```

---

**More:** [README](README.md) · [Manual](docs/MANUAL.md) · [Tutorial](docs/TUTORIAL.md)
