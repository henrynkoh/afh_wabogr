import Link from 'next/link'

const links = [
  { href: '/', label: 'Home' },
  { href: '/permit-portal', label: 'Permit Portal' },
  { href: '/ai-agents', label: 'AI Agents' },
  { href: '/property', label: 'Property' },
  { href: '/floor-plan', label: 'Floor Plan' },
  { href: '/curriculum', label: 'Curriculum' },
  { href: '/qa', label: 'Top 100 Q&A' },
  { href: '/case-study', label: 'Case Study' },
]

export function Nav() {
  return (
    <nav className="border-b border-slate-200 bg-white">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="flex flex-wrap items-center gap-4 py-3">
          <Link href="/" className="font-semibold text-slate-800">
            AFH WABO-Ready
          </Link>
          {links.filter(l => l.href !== '/').map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm text-slate-600 hover:text-slate-900"
            >
              {l.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  )
}
