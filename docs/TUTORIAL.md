# AFH WABO-Ready — Step-by-Step Tutorial

Follow this tutorial to go from zero to a permit-ready AFH conversion plan and inspection prep in Lewis, Thurston, or Pierce County (WA).

---

## Tutorial 1: Run the app (5 minutes)

**Goal:** Have the app running locally.

1. Open a terminal in the project folder `afh_wabogr`.
2. Run: `npm install`
3. Run: `npm run dev`
4. Open a browser and go to: **http://localhost:3000**
5. Confirm you see the AFH WABO-Ready home page and the “One-stop permit flow” section.

**Done:** You can use the app. Next: understand the permit flow.

---

## Tutorial 2: One-stop permit flow (10 minutes)

**Goal:** Use the Permit Portal like MyBuildingPermit for AFH building permits.

1. On **Home**, click **Open Permit Portal** (or use the nav: **Permit Portal**).
2. Read the intro: one-stop for applications, inspection scheduling, status, tip sheets.
3. Click each **Quick Action** and see where it goes:
   - **Apply for Permit** → Floor Plan workflow.
   - **Check Status** → Case Study (permit status / re-inspection).
   - **View My Dashboard** → Property (area + checklists).
   - **Schedule Inspections** → Property, Schedule Inspections section.
   - **Pay Fees** → Case Study (fee proof).
   - **Visit Training and Seminars** → Curriculum.
4. Scroll to **Available application types**. Note **Building** is marked (AFH).
5. Scroll to **More information on permitting**. Click one MBP link and one in-app link (e.g. Inspection Checklist → Property).
6. Use **Scheduled Inspections (MBP)** if your jurisdiction is on MyBuildingPermit.

**Done:** You know how to use the Permit Portal as your hub. Next: pick an area and checklists.

---

## Tutorial 3: Pick your area and inspection checklists (15 minutes)

**Goal:** Choose Lewis, Thurston, or Pierce and know which checklists to use.

1. In the nav, open **Property**.
2. In **Area / Location (Supply and Demand)**, read the table:
   - **Lewis** — Centralia/Chehalis, WABO local official.
   - **Thurston** — Olympia, Lacey, Tumwater.
   - **Pierce** — Tacoma, local jurisdictions.
3. In **Search Listings**, read the criteria (6-bed AFH, egress, bedroom sizes, budget).
4. Scroll to **Schedule Inspections**. Click the MyBuildingPermit link if it applies; otherwise note “city/county portals or iWorQ.”
5. In **Inspection Checklists**, open each link you need:
   - **DSHS Form 10-695** (PDF) — self-prep checklist.
   - **WABO** — building official checklist.
6. Scroll to **More information on permitting**. Use MBP and **Permit Portal** for “Why Permits,” “Getting Started,” “Inspection Checklist.”

**Done:** You have an area and your checklist set. Next: follow the floor plan workflow.

---

## Tutorial 4: Floor plan workflow for permit (20 minutes)

**Goal:** Apply the floor plan → isometric → mixboard → notebooklm workflow.

1. Open **Floor Plan** from the nav.
2. Read **Processing order:**  
   Step 1 — Floor plan (as-is, then to-be 6-bed).  
   Step 2 — Isometric (3D for permit).  
   Step 3 — Mixboard (styles/materials if needed).  
   Step 4 — NotebookLM (permit docs, specs, proposal).
3. In **WABO / WAC / IRC requirements**, note: bedrooms, egress, grab bars, alarms (with code refs).
4. In **2D → 3D tools**, note Nano Banana or other AI tools; use “basic floor plan data and dimension data” as input.
5. Optional: Open **AI Agents** and see which “department” handles design (Design / Drawings) and which commands support orchestration.

**Done:** You know the drawing workflow and code requirements. Next: use the case study as a template.

---

## Tutorial 5: Case study — 2606 Cooks Hill Rd, Centralia (15 minutes)

**Goal:** Use the case study as a template for Centralia / Lewis County.

1. Open **Case Study** from the nav.
2. Read **As-is analysis** and **To-be modifications** (6-bed, grab bars, alarms, egress).
3. Copy or adapt the **Modified AFH Floor Plan (text summary)** for your own property (scale, main level, basement, bedroom/bath counts).
4. In **Permit documents for City of Centralia / Lewis County**, list what you’ll submit: building permit application, DSHS 15-604, floor plan PDF, fees, specs.
5. In **Centralia / Lewis County required forms**, note: Building Permit Application, AFH Building Inspection Checklist (15-604), floor plans, site plan if required, specifications.

**Done:** You have a permit package outline. Next: prep for inspection with the Top 100 Q&A.

---

## Tutorial 6: Prep for inspection with Top 100 Q&A (20 minutes)

**Goal:** Use the Q&A to prepare for inspector questions and avoid common failures.

1. Open **Top 100 Q&A** from the nav.
2. Click **All** to see every question, then try **General**, **Bedrooms**, **Bathrooms**, **Safety**.
3. Click a question to expand and read the answer and WAC/RCW/code ref.
4. Focus on:
   - Min bedroom size, egress windows, grab bars, smoke/CO alarms, extinguishers, postings, evacuation plan.
5. Use the same refs when explaining choices to clients or inspectors (e.g. “Per WAC 388-76-…”).

**Done:** You’re ready to explain and defend your prep. Next: optional Moltbot setup.

---

## Tutorial 7 (Optional): Moltbot setup (10 minutes)

**Goal:** Install Moltbot and run one agent command.

1. Ensure **Node 22+**: `node -v`
2. Install: `npm install -g moltbot@latest`
3. Run: `moltbot onboard --yes` (or `moltbot onboard --install-daemon` for the gateway service).
4. Open the app → **AI Agents** and run one command from the list, e.g.:  
   `moltbot agent --message "Summarize AFH initial inspection checklist from DSHS" --thinking high`
5. Use **AI Agents** page anytime for the full command list.

**Done:** You can use Moltbot for research and orchestration.

---

## Summary

| Step | What you did |
|------|----------------|
| 1 | Run the app locally. |
| 2 | Use Permit Portal as one-stop (apply, status, schedule, pay, training). |
| 3 | Pick county and checklists (Property + MBP). |
| 4 | Follow floor plan workflow and code requirements (Floor Plan). |
| 5 | Use case study for Centralia/Lewis County permit package. |
| 6 | Study Top 100 Q&A for inspection prep. |
| 7 | (Optional) Install and use Moltbot. |

Next: do the same flow for a real property and your jurisdiction’s forms. Use **Manual** ([MANUAL.md](MANUAL.md)) and **README** for reference.
