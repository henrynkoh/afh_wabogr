import type { Metadata } from 'next'
import Link from 'next/link'
import { PageContainer } from '@/components/PageContainer'

export const metadata: Metadata = {
  title: 'Case Study: 2606 Cooks Hill Rd | AFH WABO-Ready',
  description: 'Centralia permit docs and WABO-ready layout for 2606 Cooks Hill Rd.',
}

export default function CaseStudyPage() {
  return (
    <PageContainer>
    <div className="space-y-10">
      <h1 className="text-3xl font-bold text-slate-800">Case Study: 2606 Cooks Hill Rd, Centralia 98531</h1>
      <p className="text-slate-600 max-w-2xl">
        Single-family home (example: 4 beds, 3 baths, ~2836 sq ft, 1948 build). As-is analysis and to-be 6-bed WABO-ready layout for City of Centralia and Lewis County permit submission.
      </p>

      <section>
        <h2 className="text-xl font-semibold text-slate-800 mb-4">As-Is Analysis</h2>
        <ul className="list-disc list-inside text-slate-600 space-y-2">
          <li>Rambler with basement; good size but needs 2 more beds and accessibility mods.</li>
          <li>Evaluate grade-level egress and ramp feasibility for NS1/NS2 bedroom classification.</li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-slate-800 mb-4">To-Be Modifications (6-Bed WABO-Ready)</h2>
        <ul className="list-disc list-inside text-slate-600 space-y-2">
          <li>Add partitions for 6 beds (all Type NS1 with ramps or grade-level egress where required).</li>
          <li>Install grab bars (33–36{"\""} per WABO R330.8); 250 lb strength; 1½{"\""} clearance.</li>
          <li>Add interconnected smoke/CO alarms (R314/R315); one 2A:10B-C extinguisher per floor.</li>
          <li>Ensure escape windows per IRC R310 (sill ≤44{"\""}, clear opening ≥5.7 sq ft).</li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-slate-800 mb-4">Modified AFH Floor Plan (Text Summary)</h2>
        <div className="bg-slate-50 border border-slate-200 rounded-lg p-5 font-mono text-sm whitespace-pre">
{`Modified AFH Floor Plan for 2606 Cooks Hill Rd (6 Beds, WABO Compliant)
Scale: 1/4" = 1 ft (scale notation)

Main Level (~2000 sq ft):
- Entry: Ramp access (1:12 slope per IRC R330.9)
- Living: 20x15 ft, smoke alarm
- Kitchen: 15x12 ft, extinguisher
- Bed 1–4: 12x10 ft each, windows/egress, grab bars in adj. baths
Basement (~836 sq ft):
- Bed 5–6: 12x10 ft, Type NS2 egress
- Bath: Accessible (36 in. doors, bars per R330.8)

Total: Meets WAC 388-76-10655 min. sizes (70 sq ft/occupant; best practice 120 sq ft single).`}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-slate-800 mb-4">Permit Documents for City of Centralia / Lewis County</h2>
        <p className="text-slate-600 mb-4">
          Submit via local portal (e.g. iWorQ or jurisdiction-specific). Include:
        </p>
        <ul className="list-disc list-inside text-slate-600 space-y-2">
          <li>Building Permit Application (jurisdiction form).</li>
          <li>DSHS Form 15-604 (AFH Local Building Inspection Checklist) completed by local building official.</li>
          <li>Floor plan PDF (each level, room sizes, bedroom designations, egress types NS1/NS2).</li>
          <li>Proof of fees (e.g. ~$450/bed or per local fee schedule).</li>
          <li>Specs: grab bars (1.25–2 in. diam., 250 lb strength), alarms (audible throughout).</li>
          <li>1-page proposal sheet with 3D renders if using Nano Banana or design agent output.</li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-slate-800 mb-4">Centralia / Lewis County Required Forms (Templates)</h2>
        <p className="text-slate-600 mb-4">
          Contact City of Centralia and Lewis County Building Department for current application forms. Typical items:
        </p>
        <div className="border border-slate-200 rounded-lg p-5 bg-white">
          <ul className="space-y-2 text-sm text-slate-700">
            <li>• <strong>Building Permit Application</strong> – project address, use (AFH), scope of work.</li>
            <li>• <strong>AFH Building Inspection Checklist</strong> (WABO/DSHS 15-604) – completed by local building official.</li>
            <li>• <strong>Floor plans</strong> – each level, room labels, dimensions, egress routes, grab bar locations.</li>
            <li>• <strong>Site plan</strong> – if required by jurisdiction.</li>
            <li><strong>Specifications</strong> – grab bars, alarms, extinguishers, ramps per WAC 51-51-0330 / IRC R330.</li>
          </ul>
        </div>
      </section>

      <section>
        <p className="text-slate-600">
          Use design agents (Moltbot + Nano Banana or Claude Artifacts) to generate the actual PDF floor plan and isometric/mixboard visuals from this summary. Always verify with the latest City of Centralia and Lewis County requirements and WABO checklist (<a href="https://www.wabo.org" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">www.wabo.org</a>).
        </p>
        <p className="mt-4">
          <Link href="/floor-plan" className="text-blue-600 hover:underline">Floor plan workflow</Link> and <Link href="/curriculum" className="text-blue-600 hover:underline">curriculum</Link> for full process.
        </p>
      </section>
    </div>
    </PageContainer>
  )
}
