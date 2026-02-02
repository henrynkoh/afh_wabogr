# AFH WABO-Ready

Next.js app for a solo entrepreneur to find single-family homes in Lewis, Thurston, and Pierce counties (WA), convert them to WABO-ready, and pass the initial inspection for DSHS AFH license. Uses multiple AI agents (Moltbot/Clawdbot, design agents) as “departments” from property search to permit-ready drawings.

## Scope

- **Focus:** Get the property physically inspected and passed by the local jurisdiction (WABO/local building official). DSHS licensing steps after initial inspection are out of scope.
- **References:** WAC 388-76, WAC 51-51-0330 / IRC R330, RCW 70.128, WABO (www.wabo.org), DSHS Forms 10-695, 15-604.
- **Case study:** 2606 Cooks Hill Rd, Centralia 98531 (City of Centralia / Lewis County permit docs).

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Documentation

| Doc | Description |
|-----|-------------|
| [QUICKSTART.md](QUICKSTART.md) | Get running in under 5 minutes. |
| [docs/MANUAL.md](docs/MANUAL.md) | Full user manual (installation, pages, workflows, troubleshooting). |
| [docs/TUTORIAL.md](docs/TUTORIAL.md) | Step-by-step tutorial (7 steps from run to Moltbot). |
| [docs/ADS.md](docs/ADS.md) | Ad copy for Facebook, Instagram, Threads, Blogger, Naver Blog, Tistory, WordPress, newsletter, email. |

## Moltbot / Clawdbot (Optional)

For AI orchestration (messaging, agent queries, gateway):

- **Prerequisite:** Node ≥ 22.
- **Install:** `npm install -g moltbot@latest` or `pnpm add -g moltbot@latest`.
- **Top commands:** See **AI Agents** page in the app (onboard, gateway, agent, doctor, status, logs, config).

## Pages

| Page | Description |
|------|-------------|
| Home | Overview, one-stop permit flow, links to all sections. |
| Permit Portal | One-stop flow (apply, check status, schedule inspections, pay fees, training); aligns with [MyBuildingPermit](https://www.mybuildingpermit.com/). |
| AI Agents | Department ↔ agent mapping; Top 10 Moltbot commands; design workflow. |
| Property | Area analysis (Lewis, Thurston, Pierce); listings criteria; inspection checklists; schedule inspections. |
| Floor Plan | Workflow: floor plan → isometric → mixboard → notebooklm; WAC/IRC refs; 2D→3D tools. |
| Curriculum | 8-module consultant curriculum (intro to initial inspection pass). |
| Top 100 Q&A | AFH initial inspection prep Q&A with WAC/RCW/code refs. |
| Case Study | 2606 Cooks Hill Rd: as-is, to-be 6-bed layout; Centralia/Lewis County permit docs. |

## Landing page

The home page (`/`) is a full landing with:

- **Left sidebar** (desktop): scrollable list of sections; click to scroll to Overview, Permit Portal, AI Agents, Property, Floor Plan, Curriculum, Top 100 Q&A, Case Study.
- **Main content**: hero, then each section with a short description and link to the full page.
- **Bottom-right**: **View on GitHub** link. Set `NEXT_PUBLIC_GITHUB_URL` (e.g. your repo URL) in `.env.local`; if unset, it falls back to `https://github.com`.

## Build

```bash
npm run build
npm start
```

## License

Private / project use.
