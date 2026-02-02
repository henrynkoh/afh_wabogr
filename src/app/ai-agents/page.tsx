import type { Metadata } from 'next'
import { PageContainer } from '@/components/PageContainer'

export const metadata: Metadata = {
  title: 'AI Agent Team | AFH WABO-Ready',
  description: 'Orchestrate Moltbot/Clawdbot and design agents by department and task.',
}

const departments = [
  { role: 'Vision / Strategy', agent: 'Claude or Moltbot agent', tasks: 'Goals, scope, WABO vs DSHS scope.' },
  { role: 'Idea / Research', agent: 'Moltbot agent, NotebookLM', tasks: 'Supply/demand, WAC/RCW lookups, checklist research.' },
  { role: 'Critic / QA', agent: 'Moltbot agent --thinking high', tasks: 'Verify plans against WAC/IRC; catch missing items.' },
  { role: 'Planning', agent: 'Moltbot agent', tasks: 'Action plans, timelines, inspection prep order.' },
  { role: 'Budgeting', agent: 'Moltbot agent', tasks: 'Conversion costs, permit fees, contingency.' },
  { role: 'Design / Drawings', agent: 'Design agent, Nano Banana', tasks: 'Floor plan → isometric → mixboard; 2D→3D; WABO-ready drawings.' },
  { role: 'Documents', agent: 'Moltbot agent, Claude', tasks: 'Permit forms, specs, proposals, DSHS 10-695 self-prep.' },
  { role: 'Operations', agent: 'Moltbot gateway, channels', tasks: 'Reminders, status, logs; optional WhatsApp/email.' },
  { role: 'Marketing', agent: 'Moltbot message send', tasks: 'Outreach, follow-ups (if needed).' },
]

const moltbotCommands = [
  { cmd: 'moltbot onboard --install-daemon', desc: 'Initial setup; install Gateway (launchd/systemd).' },
  { cmd: 'moltbot gateway --port 18789 --verbose', desc: 'Run Gateway (WebSocket control plane).' },
  { cmd: 'moltbot channels login', desc: 'Pair channels (e.g. WhatsApp Web QR).' },
  { cmd: 'moltbot message send --to <target> --message "..."', desc: 'Send a test message.' },
  { cmd: 'moltbot agent --message "..." --thinking high', desc: 'Query AI; route back to channels if desired.' },
  { cmd: 'moltbot doctor --repair', desc: 'Health checks and repair common issues.' },
  { cmd: 'moltbot status --all', desc: 'Gateway/agent snapshot.' },
  { cmd: 'moltbot models status', desc: 'Provider auth and model availability.' },
  { cmd: 'moltbot logs --follow', desc: 'Tail logs for debugging.' },
  { cmd: 'moltbot config set <key> <value>', desc: 'Modify config (~/.clawdbot/moltbot.json).' },
]

export default function AiAgentsPage() {
  return (
    <PageContainer>
    <div className="space-y-10">
      <h1 className="text-3xl font-bold text-slate-800">AI Agent Team</h1>
      <p className="text-slate-600 max-w-2xl">
        Assign tasks to AI agents as you would to departments: vision, research, planning,
        design, documents, operations. Use Moltbot/Clawdbot for orchestration and design
        agents for drawings (≈80% of drawing work).
      </p>

      <section>
        <h2 className="text-xl font-semibold text-slate-800 mb-4">Department ↔ Agent Mapping</h2>
        <div className="overflow-x-auto">
          <table className="w-full border border-slate-200 text-sm">
            <thead>
              <tr className="bg-slate-100">
                <th className="border-b border-slate-200 p-3 text-left">Department / Role</th>
                <th className="border-b border-slate-200 p-3 text-left">Agent / Tool</th>
                <th className="border-b border-slate-200 p-3 text-left">Example Tasks</th>
              </tr>
            </thead>
            <tbody>
              {departments.map((d, i) => (
                <tr key={i} className="border-b border-slate-100">
                  <td className="p-3">{d.role}</td>
                  <td className="p-3 font-mono text-xs">{d.agent}</td>
                  <td className="p-3 text-slate-600">{d.tasks}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-slate-800 mb-4">Top 10 Moltbot / Clawdbot Commands</h2>
        <p className="text-slate-600 mb-4">
          Prerequisite: Node ≥ 22. Install: <code className="bg-slate-100 px-1 rounded">npm install -g moltbot@latest</code> or <code className="bg-slate-100 px-1 rounded">pnpm add -g moltbot@latest</code>. Use <code className="bg-slate-100 px-1 rounded">clawdbot</code> as compatibility alias.
        </p>
        <ul className="space-y-3">
          {moltbotCommands.map((c, i) => (
            <li key={i} className="flex flex-col gap-1">
              <code className="bg-slate-100 px-2 py-1 rounded text-sm break-all">{c.cmd}</code>
              <span className="text-slate-600 text-sm">{c.desc}</span>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-slate-800 mb-4">Design Workflow (Permit-Ready)</h2>
        <p className="text-slate-600 mb-4">
          Order: <strong>Floor plan</strong> → <strong>Isometric</strong> → <strong>Mixboard</strong> → <strong>NotebookLM</strong> (for docs). Use design agents (e.g. Claude Artifacts, Nano Banana) for 2D→3D and WABO-compliant drawings. Each component must meet WAC 51-51-0330, IRC R330, and local inspector checklist.
        </p>
      </section>
    </div>
    </PageContainer>
  )
}
