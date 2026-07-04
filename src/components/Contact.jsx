import { Mail, Phone, Link2 } from 'lucide-react';
import './Contact.css';

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact__inner">
        <p className="section-eyebrow" style={{ textAlign: 'center' }}>04 · Contact</p>
        <h2 className="contact__title">Open to the next deployment</h2>
        <p className="contact__copy">
          Whether it's a production support role, a Calypso or Finacle-adjacent opening, or
          just a question about how treasury platforms stay up at 2am — my line is open.
        </p>

        <a className="contact__main-cta" href="mailto:vishalgupta8079@gmail.com">
          <Mail size={18} />
          vishalgupta8079@gmail.com
        </a>

        <div className="contact__links">
          <a className="contact__link" href="tel:+918104187343">
            <Phone size={16} />
            +91 81041 87343
          </a>
          <a
            className="contact__link"
            href="https://linkedin.com/in/vishal-gupta-41722a1b8"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Link2 size={16} />
            linkedin.com/in/vishal-gupta-41722a1b8
          </a>
        </div>
      </div>
    </section>
  );
}
