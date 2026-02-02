'use client'

import { useEffect, useState } from 'react'

const sections = [
  { id: 'overview', label: 'Overview' },
  { id: 'permit-portal', label: 'Permit Portal' },
  { id: 'ai-agents', label: 'AI Agents' },
  { id: 'property', label: 'Property & Inspection' },
  { id: 'floor-plan', label: 'Floor Plan' },
  { id: 'curriculum', label: 'Curriculum' },
  { id: 'qa', label: 'Top 100 Q&A' },
  { id: 'case-study', label: 'Case Study' },
]

export function LandingSidebar() {
  const [activeId, setActiveId] = useState<string>(sections[0].id)

  useEffect(() => {
    const el = document.getElementById('landing-main')
    if (!el) return

    const onScroll = () => {
      const scrollTop = el.scrollTop
      const offset = 120
      let current = sections[0].id
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i].id)
        if (section && section.offsetTop - offset <= scrollTop) {
          current = sections[i].id
          break
        }
      }
      setActiveId(current)
    }

    el.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => el.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <aside
      className="hidden lg:flex flex-col w-56 shrink-0 border-r border-slate-200 bg-white/95 backdrop-blur sticky top-0 h-screen overflow-y-auto"
      aria-label="Page sections"
    >
      <div className="p-4 space-y-1">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 px-3 py-2">
          Sections
        </p>
        {sections.map((s) => (
          <button
            key={s.id}
            onClick={() => scrollTo(s.id)}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
              activeId === s.id
                ? 'bg-brand-100 text-brand-700 font-medium'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>
    </aside>
  )
}
