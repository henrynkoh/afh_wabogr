import type { Metadata } from 'next'
import { curriculumModules } from '@/data/curriculum'
import { PageContainer } from '@/components/PageContainer'

export const metadata: Metadata = {
  title: 'Consultant Curriculum | AFH WABO-Ready',
  description: '8-module curriculum for prospective AFH consultants: initial inspection preparation using AI agents.',
}

export default function CurriculumPage() {
  return (
    <PageContainer>
    <div className="space-y-10">
      <h1 className="text-3xl font-bold text-slate-800">Consultant Curriculum</h1>
      <p className="text-slate-600 max-w-2xl">
        Training for prospective consultants/advisors/concierges: walk clients from start to finish
        until the initial inspection is approved, using Moltbot/Clawdbot and design agents to handle
        most time-consuming tasks. Emphasize WAC/RCW and best practices when selecting answers.
      </p>

      <section>
        <h2 className="text-xl font-semibold text-slate-800 mb-4">8 Modules (4–6 weeks, 2–3 sessions/week)</h2>
        <div className="space-y-6">
          {curriculumModules.map((m) => (
            <article key={m.id} className="border border-slate-200 rounded-lg p-5 bg-white">
              <h3 className="font-semibold text-slate-800">Module {m.id}: {m.title}</h3>
              <p className="mt-2 text-sm text-slate-600"><strong>Objectives:</strong> {m.objectives}</p>
              <p className="mt-2 text-sm text-slate-600"><strong>Key tasks:</strong> {m.tasks.join('; ')}</p>
              <p className="mt-2 text-sm text-slate-600"><strong>AI integration:</strong> {m.aiIntegration}</p>
              <p className="mt-2 text-sm text-slate-600"><strong>Best practices:</strong> {m.bestPractices}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
    </PageContainer>
  )
}
