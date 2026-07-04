import './Education.css';

export default function Education() {
  return (
    <section className="education">
      <div className="education__inner">
        <div className="education__item">
          <span className="education__label">Education</span>
          <span className="education__value">
            M.Sc. Computer Science — Ramniranjan Jhunjhunwala College, Mumbai (2022–2024)
          </span>
        </div>
        <div className="education__divider" />
        <div className="education__item">
          <span className="education__label">Languages</span>
          <span className="education__value">English (Professional) · Hindi (Native)</span>
        </div>
      </div>
    </section>
  );
}
