# AFH WABO-Ready — User Manual

Complete guide to using the AFH WABO-Ready app for property search, permit prep, and initial inspection pass in Lewis, Thurston, and Pierce counties (WA).

---

## 1. Introduction

### 1.1 Purpose

- Find single-family homes for sale in **Lewis, Thurston, Pierce** (WA) suitable for AFH conversion.
- Prepare the home to be **WABO-ready** and pass the **initial building inspection** (local jurisdiction).
- Use **AI agents** (Moltbot/Clawdbot, design agents) as your “team” from property search to permit-ready drawings.

### 1.2 Scope

- **In scope:** Getting the property physically inspected and **passed** by the local building official (WABO checklist).
- **Out of scope:** Full DSHS licensing steps after initial inspection (handled in another project).

### 1.3 References

- **WAC 388-76** — AFH licensing  
- **WAC 51-51-0330 / IRC R330** — AFH building (WABO)  
- **RCW 70.128** — Adult family homes  
- **WABO** — [www.wabo.org](https://www.wabo.org)  
- **DSHS** — Forms 10-695 (self-prep), 15-604 (local building inspection)  
- **MyBuildingPermit** — [www.mybuildingpermit.com](https://www.mybuildingpermit.com) (where your jurisdiction participates)

---

## 2. Installation and Setup

### 2.1 Requirements

- Node.js 18+ (20+ recommended; 22+ for Moltbot)
- npm or pnpm

### 2.2 Install

```bash
cd afh_wabogr
npm install
```

### 2.3 Run development server

```bash
npm run dev
```

Open **http://localhost:3000**.

### 2.4 Production build

```bash
npm run build
npm start
```

---

## 3. App Structure and Pages

### 3.1 Home

- Overview and one-stop permit flow.
- Link to **MyBuildingPermit** for participating jurisdictions.
- **Permit Portal** entry and cards: Permit Portal, AI Agents, Property, Floor Plan, Curriculum, Top 100 Q&A, Case Study.

### 3.2 Permit Portal

- **One-stop flow** aligned with [MyBuildingPermit](https://www.mybuildingpermit.com/).
- **Quick Actions:** Apply for Permit, Check Status, View My Dashboard, Schedule Inspections, Pay Fees, Visit Training and Seminars (each links to the right section).
- **Available application types** — Building (AFH) highlighted.
- **More information:** Why Permits are Important, Getting Started, Plan Review, Inspection Checklist, tip sheets (MBP + in-app links).
- **Today’s inspections** — Link to MBP or your local portal.

Use this page as your main hub for permit and inspection steps.

### 3.3 AI Agents

- **Department ↔ agent mapping:** Vision, Research, Planning, Budgeting, Design, Documents, Operations, Marketing.
- **Top 10 Moltbot/Clawdbot commands:** onboard, gateway, agent, doctor, status, models status, logs, config, etc.
- **Design workflow:** floor plan → isometric → mixboard → notebooklm.

Use this when assigning tasks to AI tools and when running Moltbot.

### 3.4 Property

- **Area / location:** Lewis, Thurston, Pierce (supply/demand notes).
- **Search listings:** Criteria for 6-bed AFH (egress, bedroom sizes, budget).
- **Schedule Inspections:** Link to local building dept or MyBuildingPermit.
- **Inspection checklists:** WABO, DSHS 10-695, 15-604 (with links where applicable).
- **More information on permitting:** MBP and Permit Portal.

Use this to pick areas, evaluate listings, and prep for inspections.

### 3.5 Floor Plan

- **Processing order:** Floor plan → Isometric → Mixboard → NotebookLM.
- **WAC/IRC requirements** for drawings (bedrooms, egress, grab bars, alarms).
- **2D → 3D:** Nano Banana or other AI tools for permit-ready 3D.

Use this to follow the drawing workflow and stay code-compliant.

### 3.6 Curriculum

- **8 modules:** Intro, Supply/Demand, Listings, Floor Plan, Inspection Prep, Documents, AI Orchestration, Q&A.
- Objectives, tasks, AI integration, best practices per module.

Use this to train as a consultant or to guide clients through initial inspection prep.

### 3.7 Top 100 Q&A

- **Categories:** General, Postings, Bedrooms, Bathrooms, Safety, Environment.
- **Filter by category** and expand questions for answers with WAC/RCW/code refs.

Use this to study for inspections and to answer client questions.

### 3.8 Case Study (2606 Cooks Hill Rd, Centralia)

- **As-is / to-be:** 6-bed WABO-ready layout and modifications.
- **Permit documents:** City of Centralia / Lewis County (checklist, forms, specs).
- **Floor plan text summary** and permit package outline.

Use this as a template for your own Centralia/Lewis County submission.

---

## 4. Typical Workflows

### 4.1 From property search to inspection pass

1. **Property** — Choose county (Lewis/Thurston/Pierce), review listings criteria.
2. **Permit Portal** — Apply for Permit (→ Floor Plan), then Schedule Inspections (→ Property #inspections).
3. **Floor Plan** — Create/modify floor plan, isometric, mixboard, docs (NotebookLM).
4. **Case Study** — Use as reference for permit forms and layout.
5. **Property** — Complete checklists (10-695, 15-604), schedule local inspection.
6. **Top 100 Q&A** — Review before inspection.

### 4.2 Using AI agents

1. **AI Agents** — Assign tasks by “department” (research, design, documents, etc.).
2. **Moltbot** — Use commands from the AI Agents page (onboard, gateway, agent, doctor, status, logs, config).
3. **Design agents** — Use for floor plan → isometric → mixboard; 2D→3D per Floor Plan page.

---

## 5. Permits and Jurisdictions

- **Lewis County / Centralia:** Use Case Study and local building dept or iWorQ.
- **Thurston (Olympia, Lacey, Tumwater):** Use local portals; prep in-app.
- **Pierce (Tacoma, etc.):** Use local portals; prep in-app.
- **King County / MBP cities:** Use [MyBuildingPermit](https://www.mybuildingpermit.com/) for apply/schedule/status where available.

Always confirm current forms and fees with your city or county building department.

---

## 6. Troubleshooting

| Issue | Action |
|-------|--------|
| App won’t start | Run `npm install` again; ensure Node 18+. |
| Build fails | Run `npm run build`; fix any TypeScript/ESLint errors shown. |
| Moltbot not found | Install globally: `npm install -g moltbot@latest`; ensure Node 22+. |
| Links to MBP/DSHS broken | Check URLs in app; DSHS: dshs.wa.gov, MBP: mybuildingpermit.com. |

---

## 7. Document Index

- **README.md** — Project overview and setup.
- **QUICKSTART.md** — Shortest path to run the app.
- **docs/MANUAL.md** — This user manual.
- **docs/TUTORIAL.md** — Step-by-step tutorial.
- **docs/ADS.md** — Ad copy for Facebook, Instagram, Threads, blogs, newsletter, email.

---

*AFH WABO-Ready — User Manual. For Lewis, Thurston, Pierce counties (WA). Focus: initial inspection pass.*
