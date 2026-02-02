import type { Metadata } from 'next'
import { PageContainer } from '@/components/PageContainer'

export const metadata: Metadata = {
  title: 'Floor Plan Workflow | AFH WABO-Ready',
  description: 'Floor plan → isometric → mixboard → notebooklm for city permit application.',
}

const steps = [
  { order: 1, name: 'Floor plan', desc: 'As-is dimensions; then to-be 6-bed layout with room labels, egress types (NS1/NS2), exits.' },
  { order: 2, name: 'Isometric', desc: '3D view for permit review; use design agent or Nano Banana for 2D→3D.' },
  { order: 3, name: 'Mixboard', desc: 'Style/materials board if needed for permit or client.' },
  { order: 4, name: 'NotebookLM', desc: 'Synthesize permit docs, specs, and proposal text from plans and WAC/IRC refs.' },
]

const codeRefs = [
  'WAC 51-51-0330 (IRC R330 – Adult Family Homes): bedrooms, egress, grab bars, alarms.',
  'IRC R310: Emergency escape and rescue openings (sill ≤44", clear opening ≥5.7 sq ft).',
  'R330.8: Grab bars – 33–36" height, 250 lb strength, 1½" clearance; toilet, tub, shower.',
  'R314/R315: Smoke and CO alarms; interconnected, audible throughout.',
]

export default function FloorPlanPage() {
  return (
    <PageContainer>
    <div className="space-y-10">
      <h1 className="text-3xl font-bold text-slate-800">Floor Plan Workflow</h1>
      <p className="text-slate-600 max-w-2xl">
        Process order for permit-ready drawings: floor plan → isometric → mixboard → notebooklm.
        ~80% of drawing work should be done by design agents (Moltbot orchestration + Nano Banana or similar for 2D→3D).
      </p>

      <section>
        <h2 className="text-xl font-semibold text-slate-800 mb-4">Processing Order</h2>
        <ol className="list-decimal list-inside space-y-4">
          {steps.map((s) => (
            <li key={s.order} className="flex flex-col gap-1">
              <span className="font-medium">{s.name}</span>
              <span className="text-slate-600 text-sm pl-6">{s.desc}</span>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-slate-800 mb-4">WABO / WAC / IRC Requirements for Drawings</h2>
        <p className="text-slate-600 mb-4">
          Every drawing component must meet local building official (WABO) checklist and:
        </p>
        <ul className="list-disc list-inside space-y-2 text-slate-600">
          {codeRefs.map((r, i) => (
            <li key={i}>{r}</li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-slate-800 mb-4">2D → 3D Tools</h2>
        <p className="text-slate-600">
          Use Nano Banana (Google AI) or other AI-powered tools to turn 2D floor plan + dimensions into a functioning 3D model for City of Centralia, Chehalis, Lacey, Tumwater, Olympia. Entry: basic floor plan data and dimension data; output: DIY-ready for permit application without a third-party architect.
        </p>
      </section>
    </div>
    </PageContainer>
  )
}
