import type { Metadata } from 'next'
import Link from 'next/link'
import { PageContainer } from '@/components/PageContainer'

export const metadata: Metadata = {
  title: 'Permit Portal | AFH WABO-Ready',
  description: 'One-stop flow for AFH building permit applications, inspection scheduling, and permit status.',
}

const actions = [
  { href: '/floor-plan', label: 'Apply for Permit', desc: 'Prepare drawings and submit building permit (AFH conversion).', icon: '📄' },
  { href: '/case-study', label: 'Check Status', desc: 'Permit status and re-inspection timeline (e.g. Centralia/Lewis).', icon: '🖥️' },
  { href: '/property', label: 'View My Dashboard', desc: 'Area analysis, checklists, and inspection prep.', icon: '📊' },
  { href: '/property#inspections', label: 'Schedule Inspections', desc: 'Local building official inspection (WABO checklist).', icon: '🕐' },
  { href: '/case-study', label: 'Pay Fees', desc: 'Proof of fees (e.g. per-bed or local fee schedule).', icon: '💳' },
  { href: '/curriculum', label: 'Visit Training and Seminars', desc: 'Consultant curriculum and Top 100 Q&A.', icon: '📚' },
]

const applicationTypes = [
  'Building',
  'Clearing and Grading',
  'Electrical',
  'Fire',
  'Land Use',
  'Natural Resources',
  'Mechanical',
  'Plumbing',
  'Right-of-Way',
  'Special Events',
  'Signs',
  'Utilities',
]

const permitResources = [
  { label: 'Why Permits are Important', href: 'https://www.mybuildingpermit.com/', external: true },
  { label: 'Getting Started', href: '/property' },
  { label: 'Plan Review Thresholds', href: '/floor-plan' },
  { label: 'Verify Contractor License', href: 'https://www.mybuildingpermit.com/', external: true },
  { label: 'Electronic Standards General Requirements', href: 'https://www.mybuildingpermit.com/', external: true },
  { label: 'Construction Tip Sheet', href: '/curriculum' },
  { label: 'Inspection Checklist', href: '/property' },
]

export default function PermitPortalPage() {
  return (
    <PageContainer>
    <div className="space-y-10">
      <section className="rounded-xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
        <h1 className="text-3xl font-bold text-slate-800">Permit Portal</h1>
        <p className="mt-2 text-slate-600 max-w-2xl">
          One-stop flow for development service applications, inspection scheduling, permit status,
          and tip sheets—focused on AFH building permits for Lewis, Thurston, and Pierce counties.
        </p>
        <p className="mt-2 text-sm text-slate-600">
          For participating jurisdictions in the Puget Sound area, use the official portal:{' '}
          <a
            href="https://www.mybuildingpermit.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-blue-600 hover:underline"
          >
            MyBuildingPermit (MBP)
          </a>
          —apply for permits, schedule inspections, and check status there when your jurisdiction participates.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-slate-800 mb-4">Quick Actions</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {actions.map((a) => (
            <Link
              key={a.label}
              href={a.href}
              className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm hover:border-blue-200 hover:shadow transition"
            >
              <span className="text-2xl" aria-hidden>{a.icon}</span>
              <h3 className="mt-2 font-semibold text-slate-800">{a.label}</h3>
              <p className="mt-1 text-sm text-slate-600">{a.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-slate-800 mb-4">Available Application Types</h2>
        <p className="text-slate-600 mb-4">
          Customers can submit over-the-counter (no review required) and plan review applications.
          For AFH conversion, the <strong>Building</strong> application type applies.
        </p>
        <div className="grid gap-2 sm:grid-cols-2 md:grid-cols-3 text-sm">
          {applicationTypes.map((t) => (
            <div
              key={t}
              className={`rounded border px-3 py-2 ${t === 'Building' ? 'border-blue-300 bg-blue-50 font-medium text-slate-800' : 'border-slate-200 bg-white text-slate-600'}`}
            >
              {t}
              {t === 'Building' && <span className="ml-1 text-xs text-blue-600">(AFH)</span>}
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-slate-800 mb-4">More Information on Permitting</h2>
        <p className="text-slate-600 mb-4">
          Additional information can be found in Resources or Help on{' '}
          <a href="https://www.mybuildingpermit.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">MyBuildingPermit</a>, and here:
        </p>
        <ul className="grid gap-2 sm:grid-cols-2">
          {permitResources.map((r) => (
            <li key={r.label}>
              {r.external ? (
                <a href={r.href} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                  {r.label}
                </a>
              ) : (
                <Link href={r.href} className="text-blue-600 hover:underline">
                  {r.label}
                </Link>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-lg border border-slate-200 bg-white p-5">
        <h2 className="text-lg font-semibold text-slate-800 mb-2">Today&apos;s Inspections</h2>
        <p className="text-slate-600 text-sm mb-4">
          See scheduled inspections for the current day in your jurisdiction. Use your local portal (e.g. city/county building department or iWorQ) or{' '}
          <a href="https://www.mybuildingpermit.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">MyBuildingPermit</a> where available.
        </p>
        <a
          href="https://www.mybuildingpermit.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block rounded bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          Scheduled Inspections (MBP)
        </a>
      </section>

      <p className="text-sm text-slate-500">
        MyBuildingPermit participating jurisdictions include multiple cities and King County (see{' '}
        <a href="https://www.mybuildingpermit.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">MBP</a> for list).
        Lewis, Thurston, and Pierce counties may use their own portals (e.g. Centralia, Olympia, Tacoma); use this app to prepare AFH documents and checklists, then submit via your jurisdiction.
      </p>
    </div>
    </PageContainer>
  )
}
