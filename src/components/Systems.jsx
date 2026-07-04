import { Activity, GitBranch, Database, ShieldCheck } from 'lucide-react';
import './Systems.css';

const SYSTEMS = [
  {
    icon: Activity,
    name: 'Calypso Treasury Platform',
    role: 'Primary system of record',
    desc: 'End-to-end trade lifecycle support across Front, Middle, and Back Office — capture, pricing, confirmations, settlement, risk, and regulatory reporting for equity derivatives, FX, fixed income, IRD, and commodities.',
    tags: ['Trade Lifecycle', 'EOD/BOD', 'Risk Processing'],
  },
  {
    icon: Database,
    name: 'Finacle Core Banking',
    role: 'L2/L3 application support',
    desc: 'Owned EOD/BOD batch monitoring and backend issue resolution across a multi-platform treasury stack — METAGRID, CASHTECH, LMS, Glems, Ultra GBM — with SQL-level diagnosis and parameter fixes.',
    tags: ['Batch Processing', 'SQL Diagnostics', 'METAGRID · Glems'],
  },
  {
    icon: GitBranch,
    name: 'Settlement Rails',
    role: 'SWIFT · NGRTGS · NEFT · CCIL',
    desc: 'Kept payment and settlement processing on time and compliant — chasing down SWIFT exceptions, settlement breaks, and reconciliation gaps before they hit SLA.',
    tags: ['Settlement Processing', 'Reconciliation', 'Compliance'],
  },
  {
    icon: ShieldCheck,
    name: 'Incident & Change Management',
    role: 'ServiceNow · BMC Remedy · ITIL',
    desc: 'Ran root-cause analysis, coordinated deployments and patch management with zero critical disruptions, and authored the runbooks and SOPs the next on-call shift relies on.',
    tags: ['ITIL', 'Runbooks & SOPs', 'CI/CD'],
  },
];

export default function Systems() {
  return (
    <section className="systems" id="systems">
      <div className="systems__inner">
        <p className="section-eyebrow">03 · Systems</p>
        <h2 className="section-title">What I keep running</h2>
        <p className="systems__intro">
          Not projects in the shipped-feature sense — these are the live platforms and
          processes I'm accountable for staying up, every shift.
        </p>

        <div className="systems__grid">
          {SYSTEMS.map((s) => {
            const Icon = s.icon;
            return (
              <div className="systems__card" key={s.name}>
                <div className="systems__card-top">
                  <span className="systems__icon"><Icon size={18} strokeWidth={2} /></span>
                  <span className="systems__status">
                    <span className="systems__status-dot" /> ACTIVE
                  </span>
                </div>
                <h3 className="systems__name">{s.name}</h3>
                <p className="systems__role">{s.role}</p>
                <p className="systems__desc">{s.desc}</p>
                <div className="systems__tags">
                  {s.tags.map((t) => (
                    <span className="systems__tag" key={t}>{t}</span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
