import { useState } from 'react';
import './Experience.css';

const JOBS = [
  {
    company: 'RBL Bank',
    role: 'Deputy Manager — Treasury IT Production Support',
    period: 'Jul 2025 — Present',
    tag: 'Calypso Treasury Platform · Front/Middle/Back Office · 24×7',
    points: [
      'Provide end-to-end production support for the Calypso Treasury Platform, managing trade lifecycle across equity derivatives, FX, fixed income, IRD, and commodities.',
      'Manage complete trade operations: capture, pricing, confirmations, settlements, risk processing, regulatory reporting, and reconciliation across all asset classes.',
      'Execute SOD/EOD/BOD processes — supervising daily batch jobs, running health checks, and proactively catching issues before they become incidents.',
      'Resolve high-severity production incidents: market data feed failures, order rejections, trade reprocessing errors, settlement breaks, SWIFT exceptions, and valuation issues.',
      'Coordinate production deployments — patch management, environment configuration, and CI/CD integration — with zero critical business disruptions.',
      'Run complex SQL operations for data validation, trade reconciliation, settlement break analysis, and system diagnostics.',
      'Collaborate across QA, Development, Business, Trading, Operations, and external vendors (exchanges, brokers, SWIFT counterparties) to resolve issues.',
      'Maintain static/reference data, workflow exceptions, and audit compliance; author runbooks, SOPs, and knowledge base articles.',
      'Participate in 24×7 on-call rotations, including weekend support, to hit SLA targets and keep system availability high.',
    ],
  },
  {
    company: 'Pioneer Infotech',
    role: 'Senior Support Engineer',
    period: 'Oct 2022 — Jul 2025',
    tag: 'Finacle L2/L3 · Multi-platform treasury & banking · 24×7 shift-based',
    points: [
      'Delivered Level 2/3 application support for the Finacle Core Banking System, managing EOD/BOD processes and monitoring batch jobs across the full processing cycle.',
      'Supported a multi-platform treasury stack: METAGRID, CASHTECH, Calypso, LMS, Glems, Ultra GBM, Collection, SWIFT, MILES, CCIL, NGRTGS, and NEFT.',
      'Managed CCIL/NGRTGS/NEFT operations, ensuring timely settlement, payment processing, and regulatory compliance.',
      'Diagnosed and resolved application issues via backend SQL updates, parameter relaxation, data corrections, and on-request SQL reporting.',
      'Monitored EOD/BOD logs, escalated to Finacle teams, and maintained detailed incident tracking in ServiceNow and BMC Remedy.',
      'Maintained audit checklists, compliance records, and governance documentation.',
      'Worked 24×7 shift support — proactive monitoring, SLA adherence, patching, and performance optimization.',
    ],
  },
  {
    company: 'Botree Software',
    role: 'IT Support Technician',
    period: 'Oct 2021 — Aug 2022',
    tag: 'Level 1 technical support · Desktop/application · Client-facing',
    points: [
      'Provided LAN/WAN technical support, troubleshooting hardware and software issues with a 15-minute average resolution time.',
      'Resolved application issues via phone, email, and remote tools (AnyDesk, Quick Support), averaging 15+ cases a day.',
      'Prepared requirement documents, ran daily application health checks, and trained users on system navigation.',
      'Used SQL — joins, subqueries, constraints, views, set operators — for application data analysis and issue investigation.',
    ],
  },
];

export default function Experience() {
  const [active, setActive] = useState(0);
  const job = JOBS[active];

  return (
    <section className="experience" id="experience">
      <div className="experience__inner">
        <p className="section-eyebrow">02 · Deployments</p>
        <h2 className="section-title">Where I've kept the lights on</h2>

        <div className="experience__layout">
          <div className="experience__tabs" role="tablist" aria-label="Companies">
            {JOBS.map((j, i) => (
              <button
                key={j.company}
                role="tab"
                aria-selected={i === active}
                className={`experience__tab ${i === active ? 'experience__tab--active' : ''}`}
                onClick={() => setActive(i)}
              >
                {j.company}
              </button>
            ))}
          </div>

          <div className="experience__panel">
            <div className="experience__panel-head">
              <h3 className="experience__role">{job.role}</h3>
              <span className="experience__period">{job.period}</span>
            </div>
            <p className="experience__tag">{job.tag}</p>
            <ul className="experience__points">
              {job.points.map((p, idx) => (
                <li key={idx}>
                  <span className="experience__bullet" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
