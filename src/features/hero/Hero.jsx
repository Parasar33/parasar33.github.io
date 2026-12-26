import { useEffect, useRef } from 'react';
import { useTypewriter } from '../../hooks/useTypewriter.js';
import CopyButton from '../../components/CopyButton/CopyButton.jsx';
import { PROFILE } from '../../data/profile.js';
import s from './Hero.module.css';

const COMMAND = 'curl -i https://parasar33.github.io';

// Name drifts up slower than the page and fades, so the hero peels away in layers.
function useHeroParallax(nameRef, rowRef) {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      const h = window.innerHeight;
      if (y > h * 1.2) return;
      const fade = Math.max(0, 1 - y / (h * 0.85));
      if (nameRef.current) {
        nameRef.current.style.transform = `translate3d(0, ${y * 0.2}px, 0)`;
        nameRef.current.style.opacity = fade;
      }
      if (rowRef.current) rowRef.current.style.transform = `translate3d(0, ${y * 0.1}px, 0)`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, [nameRef, rowRef]);
}

export default function Hero() {
  const typed = useTypewriter(COMMAND, 45, 700);
  const done = typed.length === COMMAND.length;
  const today = new Date().toISOString().slice(0, 10);
  const nameRef = useRef(null);
  const rowRef = useRef(null);
  useHeroParallax(nameRef, rowRef);

  return (
    <section id="client" className={s.hero}>
      <div className={s.meta}>
        <span>REQ #0001</span>
        <span>GET /</span>
        <span>origin: you</span>
        <span>{today}</span>
      </div>

      <h1 ref={nameRef} className={s.name}>
        <span className={s.first}>{PROFILE.first}</span>
        <span className={s.last}>
          <em>{PROFILE.last}</em>
          <span className={s.period}>.</span>
        </span>
      </h1>

      <div ref={rowRef} className={s.row}>
        <p className={s.lede}>
          Backend engineer. I build the parts of software you never see — the APIs, services and data paths that
          keep everything else standing up.
        </p>

        <dl className={s.facts}>
          <div>
            <dt>now</dt>
            <dd>
              {PROFILE.role} @ {PROFILE.company}
            </dd>
          </div>
          <div>
            <dt>based</dt>
            <dd>Pune, IN</dd>
          </div>
          <div>
            <dt>runtime</dt>
            <dd>C# · ASP.NET Core · AWS</dd>
          </div>
          <div>
            <dt>also</dt>
            <dd>Java · Python · ML</dd>
          </div>
        </dl>
      </div>

      <div className={s.foot}>
        <div className={s.cmd}>
          <span className={s.prompt}>$</span>
          <span className={s.typed}>{typed}</span>
          <span className={s.caret} />
          <CopyButton text={COMMAND} tone="term" className={`${s.copy} ${done ? s.copyReady : ''}`} />
        </div>
        <a href="#services" className={`${s.send} ${done ? s.ready : ''}`}>
          <span>scroll to send the request</span>
          <span className={s.arrow}>↓</span>
        </a>
      </div>
    </section>
  );
}
