import type { Metadata } from 'next'
import Link from 'next/link'
import { PageContainer } from '@/components/PageContainer'

export const metadata: Metadata = {
  title: 'Property & Inspection | AFH WABO-Ready',
  description: 'Area analysis, listings, and inspection checklists for Lewis, Thurston, Pierce WA.',
}

const counties = [
  { name: 'Lewis', demand: '~25% unmet demand for AFH beds (reference); Centralia/Chehalis.', codes: 'Centralia, Chehalis; WABO local official.' },
  { name: 'Thurston', demand: 'Olympia area ~20% senior growth (projections); strong demand.', codes: 'Olympia, Lacey, Tumwater.' },
  { name: 'Pierce', demand: 'Tacoma high competition; check supply/demand ratios per RCW 70.128.140.', codes: 'Tacoma, local jurisdictions.' },
]

const checklists = [
  { name: 'DSHS Form 10-695', purpose: 'AFH Initial Inspection Preparation Checklist (self-prep).', url: 'https://www.dshs.wa.gov/sites/default/files/forms/pdf/10-695.pdf' },
  { name: 'DSHS Form 15-604', purpose: 'AFH Local Building Inspection Checklist (completed by local building official).', url: 'DSHS forms site' },
  { name: 'WABO', purpose: 'Washington Association of Building Officials; local building official uses WAC 51-51-0330 / IRC R330.', url: 'https://www.wabo.org' },
]

function ChecklistItem({ name, purpose, url }: { name: string; purpose: string; url: string }) {
  return (
    <li className="flex flex-col gap-1">
      <span className="font-medium">{name}</span>
      <span className="text-slate-600 text-sm">{purpose}</span>
      {url.startsWith('http') ? (
        <a href={url} target="_blank" rel="noopener noreferrer" className="text-sm text-blue-600 hover:underline">{url}</a>
      ) : (
        <span className="text-sm text-slate-500">{url}</span>
      )}
    </li>
  )
}

export default function PropertyPage() {
  return (
    <PageContainer>
    <div className="space-y-10">
      <h1 className="text-3xl font-bold text-slate-800">Property and Inspection</h1>
      <p className="text-slate-600 max-w-2xl">
        Find single-family homes in Lewis, Thurston, and Pierce counties; evaluate for 6-bed AFH conversion;
        prioritize local inspection checklists (WABO, city/county) to pass the initial physical inspection.
      </p>

      <section>
        <h2 className="text-xl font-semibold text-slate-800 mb-4">Area / Location (Supply and Demand)</h2>
        <div className="overflow-x-auto">
          <table className="w-full border border-slate-200 text-sm">
            <thead>
              <tr className="bg-slate-100">
                <th className="border-b border-slate-200 p-3 text-left">County</th>
                <th className="border-b border-slate-200 p-3 text-left">Demand / Notes</th>
                <th className="border-b border-slate-200 p-3 text-left">Jurisdictions / Codes</th>
              </tr>
            </thead>
            <tbody>
              {counties.map((c) => (
                <tr key={c.name} className="border-b border-slate-100">
                  <td className="p-3 font-medium">{c.name}</td>
                  <td className="p-3 text-slate-600">{c.demand}</td>
                  <td className="p-3 text-slate-600">{c.codes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-slate-800 mb-4">Search Listings</h2>
        <p className="text-slate-600 mb-4">
          Use Zillow, Redfin, or local MLS for single-family homes. Criteria: suitable for 6-bed AFH; grade-level egress or ramp possible; min bedroom sizes per WAC 388-76-10690 (70 sq ft per occupant; best practice 120 sq ft single). Budget for conversion (e.g. $50K–$100K). Reject if no grade-level egress for assisted residents (WAC 51-51-0330 Type NS1/NS2).
        </p>
      </section>

      <section id="inspections">
        <h2 className="text-xl font-semibold text-slate-800 mb-4">Schedule Inspections</h2>
        <p className="text-slate-600 mb-4">
          Use your local building department or, where available,{' '}
          <a href="https://www.mybuildingpermit.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">MyBuildingPermit</a> to schedule inspections and see today&apos;s scheduled inspections. Lewis, Thurston, and Pierce may use city/county portals or iWorQ.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-slate-800 mb-4">Inspection Checklists (Prioritized)</h2>
        <p className="text-slate-600 mb-4">
          Local building inspector (WABO checklist) is prioritized; complete Form 15-604 with jurisdiction. Use Form 10-695 for DSHS self-prep (postings, safety, docs). For general permitting resources (why permits matter, getting started, plan review, construction tip sheet), see{' '}
          <a href="https://www.mybuildingpermit.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">MyBuildingPermit Resources</a> and our <Link href="/permit-portal" className="text-blue-600 hover:underline">Permit Portal</Link>.
        </p>
        <ul className="space-y-3">
          {checklists.map((c) => (
            <ChecklistItem key={c.name} name={c.name} purpose={c.purpose} url={c.url} />
          ))}
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-slate-800 mb-4">More Information on Permitting</h2>
        <p className="text-slate-600 mb-4">
          Additional information: Why Permits are Important, Getting Started, Plan Review Thresholds, Inspection Checklist, and tip sheets are available on{' '}
          <a href="https://www.mybuildingpermit.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">MyBuildingPermit (MBP)</a>. Use our <Link href="/permit-portal" className="text-blue-600 hover:underline">Permit Portal</Link> for a one-stop flow tailored to AFH building permits.
        </p>
      </section>
    </div>
    </PageContainer>
  )
}
