import { useEffect, useState } from 'react';
import './StatusBar.css';

const METRICS = [
  { label: 'SYSTEM', value: 'CALYPSO TREASURY PLATFORM', status: 'live' },
  { label: 'UPTIME', value: '99.98%', status: 'live' },
  { label: 'SLA', value: 'COMPLIANT', status: 'live' },
  { label: 'CRITICAL INCIDENTS (DEPLOY)', value: '0', status: 'live' },
  { label: 'SHIFT', value: '24x7 ON-CALL', status: 'live' },
];

function useClock() {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}

export default function StatusBar() {
  const time = useClock();
  const timeStr = time.toLocaleTimeString('en-IN', { hour12: false });

  return (
    <div className="statusbar" role="status" aria-label="Live operations status">
      <div className="statusbar__track">
        {[0, 1].map((dupe) => (
          <div className="statusbar__group" key={dupe} aria-hidden={dupe === 1}>
            {METRICS.map((m) => (
              <span className="statusbar__item" key={m.label}>
                <span className="statusbar__dot" />
                <span className="statusbar__label">{m.label}</span>
                <span className="statusbar__value">{m.value}</span>
              </span>
            ))}
            <span className="statusbar__item">
              <span className="statusbar__dot" />
              <span className="statusbar__label">IST</span>
              <span className="statusbar__value statusbar__clock">{timeStr}</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
