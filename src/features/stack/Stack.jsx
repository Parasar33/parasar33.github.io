import { useState } from 'react';
import Hop from '../../components/Hop/Hop.jsx';
import { useInView } from '../../hooks/useInView.js';
import { NAMESPACES, STACK } from '../../data/stack.js';
import s from './Stack.module.css';

const STATUS = {
  daily: { label: 'Running', meter: '███' },
  regular: { label: 'Ready', meter: '██░' },
  past: { label: 'Idle', meter: '█░░' },
};

export default function Stack() {
  const [ns, setNs] = useState('all');
  const [ref, inView] = useInView(0.2);
  const rows = ns === 'all' ? STACK : STACK.filter((r) => r.ns === ns);
  const running = rows.filter((r) => r.usage === 'daily').length;

  return (
    <Hop
      id="stack"
      index={2}
      kicker="stack.registry · what the services run on"
      title={
        <>
          The <em>runtime.</em>
        </>
      }
    >
      <div ref={ref} className={`${s.term} ${inView ? s.in : ''}`}>
        <div className={s.chrome}>
          <span>tty0 — rishav@prod</span>
          <span>{rows.length} resources</span>
        </div>

        <div className={s.prompt}>
          <span className={s.dollar}>$</span>
          <span>kubectl get skills -n</span>
          <span className={s.switch} role="group" aria-label="Filter by namespace">
            {NAMESPACES.map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={ns === name}
                className={ns === name ? s.on : ''}
                onClick={() => setNs(name)}
              >
                {name}
              </button>
            ))}
          </span>
        </div>

        <table className={s.table}>
          <thead>
            <tr>
              <th>NAME</th>
              <th>NAMESPACE</th>
              <th>STATUS</th>
              <th className={s.hideSm}>USAGE</th>
            </tr>
          </thead>
          <tbody key={ns}>
            {rows.map((r, i) => (
              <tr key={r.name} style={{ '--i': i }}>
                <td>
                  <span className={s.label}>{r.label}</span>
                </td>
                <td className={s.mute}>{r.ns}</td>
                <td>
                  <span className={`${s.status} ${s[r.usage]}`}>{STATUS[r.usage].label}</span>
                </td>
                <td className={`${s.meter} ${s.hideSm}`}>{STATUS[r.usage].meter}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className={s.summary}>
          {running}/{rows.length} running · 0 crashloops · last restart: never
        </div>
      </div>
    </Hop>
  );
}
