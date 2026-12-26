import { useInView } from '../../hooks/useInView.js';
import s from './Hop.module.css';

// Shared section shell: every hop on the request path renders through this.
export default function Hop({ id, index, kicker, title, children }) {
  const [ref, inView] = useInView(0.12);

  return (
    <section ref={ref} id={id} className={`${s.hop} ${inView ? s.in : ''}`} aria-labelledby={`${id}-title`}>
      <header className={s.head}>
        <span className={s.index}>{String(index).padStart(2, '0')}</span>
        <span className={s.kicker}>{kicker}</span>
      </header>
      <h2 id={`${id}-title`} className={s.title}>
        {title}
      </h2>
      <div className={s.body}>{children}</div>
    </section>
  );
}
