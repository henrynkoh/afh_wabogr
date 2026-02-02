import Link from 'next/link'
import { LandingSidebar } from '@/components/LandingSidebar'

const GITHUB_URL = process.env.NEXT_PUBLIC_GITHUB_URL || 'https://github.com/henrynkoh/afh_wabogr'

const sectionCards = [
  { id: 'permit-portal', href: '/permit-portal', title: 'Permit Portal', desc: 'Apply, check status, schedule inspections, pay fees (MBP-style).', color: 'brand' },
  { id: 'ai-agents', href: '/ai-agents', title: 'AI Agent Team', desc: 'Orchestrate Moltbot/Clawdbot and design agents by task.', color: 'violet' },
  { id: 'property', href: '/property', title: 'Property & Inspection', desc: 'Area analysis, listings, checklists (WABO, DSHS 10-695, 15-604).', color: 'emerald' },
  { id: 'floor-plan', href: '/floor-plan', title: 'Floor Plan Workflow', desc: 'Floor plan → isometric → mixboard → notebooklm for permit.', color: 'amber' },
  { id: 'curriculum', href: '/curriculum', title: 'Consultant Curriculum', desc: '8 modules from intro to initial inspection pass.', color: 'brand' },
  { id: 'qa', href: '/qa', title: 'Top 100 Q&A', desc: 'AFH initial inspection prep with WAC/RCW references.', color: 'violet' },
  { id: 'case-study', href: '/case-study', title: 'Case Study: 2606 Cooks Hill Rd', desc: 'Centralia permit docs and WABO-ready layout.', color: 'emerald' },
]

const colorClasses: Record<string, string> = {
  brand: 'bg-gradient-to-br from-brand-500 to-brand-700 border-brand-200 hover:border-brand-400 hover:shadow-lg',
  violet: 'bg-gradient-to-br from-violet-500 to-violet-700 border-violet-200 hover:border-violet-400 hover:shadow-lg',
  emerald: 'bg-gradient-to-br from-emerald-500 to-emerald-700 border-emerald-200 hover:border-emerald-400 hover:shadow-lg',
  amber: 'bg-gradient-to-br from-amber-500 to-amber-600 border-amber-200 hover:border-amber-400 hover:shadow-lg',
}

export default function Home() {
  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-50 via-white to-brand-50">
      <LandingSidebar />

      <div
        id="landing-main"
        className="flex-1 overflow-y-auto h-screen overscroll-y-contain scroll-smooth"
      >
        <div className="max-w-4xl mx-auto px-6 lg:px-10 py-10 lg:py-14">
          {/* Hero */}
          <section className="relative rounded-2xl bg-gradient-to-br from-brand-500 via-brand-600 to-brand-800 text-white p-8 lg:p-12 shadow-xl overflow-hidden">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyem0wLTQuODM0di0ySDI0djJoMTJ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-30" aria-hidden />
            <div className="relative">
              <h1 className="text-3xl lg:text-4xl font-bold tracking-tight">
                AFH WABO-Ready
              </h1>
              <p className="mt-4 text-lg text-brand-100 max-w-2xl">
                Find the right single-family home in Lewis, Thurston, and Pierce counties (WA),
                convert it to WABO-ready, and pass the initial inspection for your DSHS AFH license.
                Use AI agents as your team from property search to permit-ready drawings.
              </p>
              <Link
                href="/permit-portal"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-brand-700 font-semibold shadow-lg hover:bg-brand-50 transition"
              >
                Open Permit Portal
                <span className="text-brand-500" aria-hidden>→</span>
              </Link>
            </div>
          </section>

          {/* Overview */}
          <section id="overview" className="scroll-mt-8 pt-12 lg:pt-14">
            <h2 className="text-2xl font-bold text-slate-800">Overview</h2>
            <p className="mt-3 text-slate-600 max-w-2xl">
              One-stop flow for development service applications, inspection scheduling, permit status,
              and tip sheets—aligned with{' '}
              <a href="https://www.mybuildingpermit.com/" target="_blank" rel="noopener noreferrer" className="text-brand-600 font-medium hover:underline">
                MyBuildingPermit (MBP)
              </a>
              . For Lewis, Thurston, and Pierce counties, use our Permit Portal to prepare AFH building applications and inspection checklists, then submit via your local jurisdiction.
            </p>
          </section>

          {/* Permit Portal */}
          <section id="permit-portal" className="scroll-mt-8 pt-12 lg:pt-14">
            <h2 className="text-2xl font-bold text-slate-800">Permit Portal</h2>
            <p className="mt-3 text-slate-600 max-w-2xl">
              Apply for permits, check status, schedule inspections, pay fees, and access training in one place.
            </p>
            <Link
              href="/permit-portal"
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-2.5 text-white font-medium hover:bg-brand-700 transition"
            >
              Open Permit Portal
              <span aria-hidden>→</span>
            </Link>
          </section>

          {/* AI Agents */}
          <section id="ai-agents" className="scroll-mt-8 pt-12 lg:pt-14">
            <h2 className="text-2xl font-bold text-slate-800">AI Agent Team</h2>
            <p className="mt-3 text-slate-600 max-w-2xl">
              Department ↔ agent mapping; Top 10 Moltbot/Clawdbot commands; design workflow (floor plan → isometric → mixboard → notebooklm).
            </p>
            <Link href="/ai-agents" className="mt-4 inline-block text-brand-600 font-medium hover:underline">
              Go to AI Agents →
            </Link>
          </section>

          {/* Property */}
          <section id="property" className="scroll-mt-8 pt-12 lg:pt-14">
            <h2 className="text-2xl font-bold text-slate-800">Property & Inspection</h2>
            <p className="mt-3 text-slate-600 max-w-2xl">
              Area analysis (Lewis, Thurston, Pierce); listings criteria; inspection checklists (WABO, DSHS 10-695, 15-604); schedule inspections.
            </p>
            <Link href="/property" className="mt-4 inline-block text-brand-600 font-medium hover:underline">
              Go to Property →
            </Link>
          </section>

          {/* Floor Plan */}
          <section id="floor-plan" className="scroll-mt-8 pt-12 lg:pt-14">
            <h2 className="text-2xl font-bold text-slate-800">Floor Plan Workflow</h2>
            <p className="mt-3 text-slate-600 max-w-2xl">
              Processing order: floor plan → isometric → mixboard → notebooklm. WAC/IRC requirements; 2D→3D tools (e.g. Nano Banana).
            </p>
            <Link href="/floor-plan" className="mt-4 inline-block text-brand-600 font-medium hover:underline">
              Go to Floor Plan →
            </Link>
          </section>

          {/* Curriculum */}
          <section id="curriculum" className="scroll-mt-8 pt-12 lg:pt-14">
            <h2 className="text-2xl font-bold text-slate-800">Consultant Curriculum</h2>
            <p className="mt-3 text-slate-600 max-w-2xl">
              8 modules from intro to initial inspection pass. Objectives, tasks, AI integration, best practices per module.
            </p>
            <Link href="/curriculum" className="mt-4 inline-block text-brand-600 font-medium hover:underline">
              Go to Curriculum →
            </Link>
          </section>

          {/* Top 100 Q&A */}
          <section id="qa" className="scroll-mt-8 pt-12 lg:pt-14">
            <h2 className="text-2xl font-bold text-slate-800">Top 100 Q&A</h2>
            <p className="mt-3 text-slate-600 max-w-2xl">
              AFH initial inspection prep Q&A with WAC/RCW/code refs. Filter by category; expand for answers.
            </p>
            <Link href="/qa" className="mt-4 inline-block text-brand-600 font-medium hover:underline">
              Go to Top 100 Q&A →
            </Link>
          </section>

          {/* Case Study */}
          <section id="case-study" className="scroll-mt-8 pt-12 lg:pt-14 pb-20">
            <h2 className="text-2xl font-bold text-slate-800">Case Study: 2606 Cooks Hill Rd</h2>
            <p className="mt-3 text-slate-600 max-w-2xl">
              Centralia permit docs and WABO-ready 6-bed layout. As-is analysis, to-be modifications, permit documents for City of Centralia and Lewis County.
            </p>
            <Link href="/case-study" className="mt-4 inline-block text-brand-600 font-medium hover:underline">
              Go to Case Study →
            </Link>
          </section>

          {/* Card grid - visual summary */}
          <section className="pt-8 pb-16">
            <h2 className="text-xl font-bold text-slate-800 mb-6">All sections at a glance</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {sectionCards.map((card) => (
                <Link
                  key={card.id}
                  href={card.href}
                  className={`rounded-xl border-2 ${colorClasses[card.color]} p-5 shadow-sm hover:shadow-md transition text-white`}
                >
                  <h3 className="font-semibold">{card.title}</h3>
                  <p className="mt-1 text-sm opacity-90">{card.desc}</p>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* Bottom-right GitHub link */}
      <a
        href={GITHUB_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-slate-800 px-4 py-2.5 text-sm font-medium text-white shadow-lg hover:bg-slate-700 transition"
        aria-label="View on GitHub"
      >
        <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
          <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
        </svg>
        View on GitHub
      </a>
    </div>
  )
}
