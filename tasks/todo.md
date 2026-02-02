# AFH WABO-Ready Next.js Project – Task Plan

## Purpose
Next.js app for a solo entrepreneur to: (1) find optimal single-family homes for sale in Lewis, Thurston, Pierce (WA); (2) convert homes to WABO-ready and pass initial inspection for DSHS AFH License; (3) orchestrate multiple AI agents (Moltbot/Clawdbot, design agents) as “departments”; (4) deliver curriculum, Top 100 Q&A, permit docs, and case study (2606 Cooks Hill Rd, Centralia).

## Scope (Limited to Initial Inspection Pass)
- Focus: get property physically inspected and passed by local jurisdiction (WABO/local building official).
- DSHS licensing steps after initial inspection are out of scope (left to another project).

## Key References
- WAC 388-76 (AFH licensing), WAC 51-51-0330 / IRC R330 (AFH building), RCW 70.128
- WABO (www.wabo.org), DSHS Forms 10-695, 15-604
- Counties: Lewis, Thurston, Pierce WA
- Case study: 2606 Cooks Hill Rd, Centralia 98531

## Tasks

### Phase 1: Project Setup
- [x] Create Next.js project (App Router, TypeScript, Tailwind)
- [x] Add base layout, navigation, and shared styles
- [x] Add README with setup and Moltbot/prereqs

### Phase 2: AI Agent Orchestration
- [x] Document “department” roles (vision, planning, budgeting, operations, design, etc.)
- [x] Add Moltbot/Clawdbot top 10 commands and integration guide
- [x] Add design workflow: floor plan → isometric → mixboard → notebooklm
- [x] Add page: AI agent team overview and task assignment

### Phase 3: Property & Inspection
- [x] Page: Area/location analysis (Lewis, Thurston, Pierce supply/demand)
- [x] Page: Property search (listings placeholder + criteria for 6-bed AFH)
- [x] Page: Inspection checklists (WABO/local, DSHS 10-695, 15-604) with requirements
- [x] Page: As-is vs to-be floor plan comparison (6-bed AFH, WAC/IRC)

### Phase 4: Design & Permit Workflow
- [x] Page: Floor plan workflow (steps: floorplan → isometric → mixboard → notebooklm)
- [x] Page: 2D→3D tools (Nano Banana / AI) and permit-ready output
- [x] Content: WABO/WAC/IRC requirements for drawings (grab bars, egress, alarms)

### Phase 5: Curriculum & Training
- [x] Curriculum: 8 modules (intro, supply/demand, listings, floor plan, inspection prep, documents, AI orchestration, Q&A)
- [x] Top 100 Q&A for AFH initial inspection prep (with WAC/RCW/code refs)
- [x] Page: Consultant curriculum index and module content

### Phase 6: Case Study & Permit Docs
- [x] Case study: 2606 Cooks Hill Rd, Centralia – as-is analysis, to-be 6-bed layout
- [x] Permit documents: City of Centralia / Lewis County forms and checklist
- [x] Exportable permit package (floor plan description, specs, proposal)

### Phase 7: Polish & Review
- [x] README with run instructions and project overview
- [x] Review section in this file with summary of changes

---
## Review: Summary of Changes

- **Next.js project:** App Router, TypeScript, Tailwind; `src/app` layout, Nav, home page with links to all sections.
- **AI Agents page:** Department ↔ agent mapping (vision, planning, design, documents, operations, etc.); Top 10 Moltbot/Clawdbot commands; design workflow (floor plan → isometric → mixboard → notebooklm).
- **Property page:** Area/location for Lewis, Thurston, Pierce (supply/demand); listings criteria for 6-bed AFH; inspection checklists (WABO, DSHS 10-695, 15-604) with links.
- **Floor Plan page:** Processing order (floor plan → isometric → mixboard → notebooklm); WAC/IRC requirements for drawings; 2D→3D tools (Nano Banana).
- **Curriculum page:** 8 modules from `src/data/curriculum.ts` (intro, supply/demand, listings, floor plan, inspection prep, documents, AI orchestration, Q&A).
- **Top 100 Q&A page:** Client-side filter by category; expandable Q&A from `src/data/qa.ts` with WAC/RCW/code refs.
- **Case Study page:** 2606 Cooks Hill Rd – as-is analysis, to-be 6-bed WABO layout (text summary), permit documents for City of Centralia / Lewis County (checklist, forms, specs).
- **tasks/todo.md:** Phases 1–7 reflected; review section added.
- **README:** Setup, Moltbot prereqs, page index, build commands.
