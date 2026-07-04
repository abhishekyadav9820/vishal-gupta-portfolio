import './Hero.css';

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__grid" aria-hidden="true" />
      <div className="hero__inner">
        <p className="hero__eyebrow">
          <span className="hero__eyebrow-dot" />
          Deputy Manager · RBL Bank · Mumbai
        </p>

        <h1 className="hero__title">
          Vishal Gupta.
          <br />
          <span className="hero__title-accent">I keep treasury systems running.</span>
        </h1>

        <p className="hero__subtitle">
          Treasury IT Production Support Analyst with 4+ years keeping mission-critical
          banking platforms online — Calypso, Finacle, and the SWIFT / NGRTGS / NEFT rails
          that settle trades across equity derivatives, FX, fixed income, IRD, and commodities.
          Zero critical disruptions across every deployment I've shipped.
        </p>

        <div className="hero__actions">
          <a
            className="hero__btn-primary"
            href="#contact"
            onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}
          >
            Get in touch
          </a>
          <a
            className="hero__btn-secondary"
            href="#experience"
            onClick={(e) => { e.preventDefault(); document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' }); }}
          >
            View deployment history
          </a>
        </div>

        <div className="hero__stats">
          <div className="hero__stat">
            <span className="hero__stat-value">4+</span>
            <span className="hero__stat-label">Years in production support</span>
          </div>
          <div className="hero__stat">
            <span className="hero__stat-value">0</span>
            <span className="hero__stat-label">Critical disruptions on deploy</span>
          </div>
          <div className="hero__stat">
            <span className="hero__stat-value">24×7</span>
            <span className="hero__stat-label">On-call coverage, all asset classes</span>
          </div>
        </div>
      </div>
    </section>
  );
}
