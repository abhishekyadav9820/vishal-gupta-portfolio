import { useEffect, useState } from 'react';
import './Nav.css';

const LINKS = [
  { id: 'about', label: '01', name: 'Profile' },
  { id: 'experience', label: '02', name: 'Deployments' },
  { id: 'systems', label: '03', name: 'Systems' },
  { id: 'contact', label: '04', name: 'Contact' },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleClick = (id) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="nav__inner">
        <a className="nav__brand" href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
          <span className="nav__brand-mark">VG</span>
          <span className="nav__brand-text">vishal<span className="nav__brand-accent">.</span>gupta</span>
        </a>

        <nav className="nav__links">
          {LINKS.map((l) => (
            <button key={l.id} className="nav__link" onClick={() => handleClick(l.id)}>
              <span className="nav__link-num">{l.label}</span>
              {l.name}
            </button>
          ))}
        </nav>

        <a className="nav__cta" href="#contact" onClick={(e) => { e.preventDefault(); handleClick('contact'); }}>
          Get in touch
        </a>

        <button
          className={`nav__burger ${open ? 'nav__burger--open' : ''}`}
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div className={`nav__mobile ${open ? 'nav__mobile--open' : ''}`}>
        {LINKS.map((l) => (
          <button key={l.id} className="nav__mobile-link" onClick={() => handleClick(l.id)}>
            <span className="nav__link-num">{l.label}</span>
            {l.name}
          </button>
        ))}
        <a className="nav__mobile-cta" href="#contact" onClick={(e) => { e.preventDefault(); handleClick('contact'); }}>
          Get in touch
        </a>
      </div>
    </header>
  );
}
