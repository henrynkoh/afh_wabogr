'use client'

import { useState } from 'react'
import { top100QA, type QACategory } from '@/data/qa'
import { PageContainer } from '@/components/PageContainer'

const categories: QACategory[] = ['General', 'Postings', 'Bedrooms', 'Bathrooms', 'Safety', 'Environment']

export default function QAPage() {
  const [filter, setFilter] = useState<QACategory | 'All'>('All')
  const [openId, setOpenId] = useState<number | null>(null)

  const filtered = filter === 'All'
    ? top100QA
    : top100QA.filter((q) => q.category === filter)

  return (
    <PageContainer>
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-slate-800">Top 100 Q&A for AFH Initial Inspection Prep</h1>
      <p className="text-slate-600 max-w-2xl">
        Select answers based on WAC/RCW/code references and best practices. Use Moltbot to generate flashcards (e.g. <code className="bg-slate-100 px-1 rounded">moltbot agent --message &quot;Create flashcard Q1&quot;</code>).
      </p>

      <section>
        <div className="flex flex-wrap gap-2 mb-4">
          <button
            onClick={() => setFilter('All')}
            className={`px-3 py-1.5 rounded text-sm ${filter === 'All' ? 'bg-slate-800 text-white' : 'bg-slate-200 text-slate-700'}`}
          >
            All
          </button>
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`px-3 py-1.5 rounded text-sm ${filter === c ? 'bg-slate-800 text-white' : 'bg-slate-200 text-slate-700'}`}
            >
              {c}
            </button>
          ))}
        </div>

        <ol className="list-decimal list-inside space-y-4">
          {filtered.map((q) => (
            <li key={q.id} className="border border-slate-200 rounded-lg p-4 bg-white">
              <button
                onClick={() => setOpenId(openId === q.id ? null : q.id)}
                className="text-left w-full"
              >
                <span className="font-medium text-slate-800">{q.question}</span>
                {q.ref && <span className="ml-2 text-xs text-slate-500">({q.ref})</span>}
              </button>
              {openId === q.id && (
                <p className="mt-3 pl-6 text-slate-600 text-sm border-t border-slate-100 pt-3">
                  {q.answer}
                </p>
              )}
            </li>
          ))}
        </ol>
      </section>
    </div>
    </PageContainer>
  )
}
