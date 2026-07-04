import './About.css';

const STACK_GROUPS = [
  {
    label: 'Platforms',
    items: ['Calypso Treasury', 'Finacle Core Banking', 'Control-M', 'NACH · LMS'],
  },
  {
    label: 'Settlement & Rails',
    items: ['SWIFT', 'NGRTGS', 'NEFT', 'CCIL'],
  },
  {
    label: 'Asset Classes',
    items: ['Equity Derivatives', 'FX', 'Fixed Income', 'IRD · Commodities'],
  },
  {
    label: 'Ops & Tooling',
    items: ['ServiceNow', 'BMC Remedy', 'ITIL Framework', 'SQL · CI/CD · Shell'],
  },
];

export default function About() {
  return (
    <section className="about" id="about">
      <div className="about__inner">
        <p className="section-eyebrow">01 · Profile</p>

        <div className="about__grid">
          <div className="about__copy">
            <h2 className="section-title">On the desk when it matters</h2>
            <p>
              I'm Vishal, a Treasury IT Production Support Analyst based in Mumbai. My job is the
              one most people never see: making sure the platforms that price, settle, and
              report bank-scale trades stay up — and when they don't, getting them back up fast,
              within SLA, with a clean root-cause trail behind it.
            </p>
            <p>
              I'm currently a Deputy Manager at <strong>RBL Bank</strong>, running 24×7
              production support for the Calypso Treasury Platform across Front, Middle, and
              Back Office — covering trade capture, EOD/BOD batch cycles, settlement breaks,
              and regulatory reporting for every major asset class. Before that, I spent close
              to three years at Pioneer Infotech supporting Finacle Core Banking and a wider
              treasury stack, and started out in Level 1 desktop and application support at
              Botree Software.
            </p>
            <p>
              What ties it together is the same instinct: read the logs, isolate the break,
              fix it without breaking something else, and write it down so the next incident
              moves faster.
            </p>
          </div>

          <div className="about__panel">
            <div className="about__panel-header">
              <span className="about__panel-dot" />
              core_competencies.log
            </div>
            <div className="about__stack">
              {STACK_GROUPS.map((group) => (
                <div className="about__stack-group" key={group.label}>
                  <p className="about__stack-label">{group.label}</p>
                  <ul className="about__stack-items">
                    {group.items.map((item) => (
                      <li key={item}>
                        <span className="about__stack-arrow">›</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
