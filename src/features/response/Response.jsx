import Hop from '../../components/Hop/Hop.jsx';
import CopyButton from '../../components/CopyButton/CopyButton.jsx';
import ContactForm from './ContactForm/ContactForm.jsx';
import { useInView } from '../../hooks/useInView.js';
import { PROFILE, TOTAL_MS } from '../../data/profile.js';
import s from './Response.module.css';

const LINKS = [
  { key: 'mailto', value: PROFILE.email, href: `mailto:${PROFILE.email}`, copy: PROFILE.email },
  { key: 'github', value: PROFILE.githubHandle, href: PROFILE.github, copy: PROFILE.github },
  { key: 'linkedin', value: PROFILE.linkedinHandle, href: PROFILE.linkedin, copy: PROFILE.linkedin },
  { key: 'blog', value: 'parasar33.github.io/blog', href: PROFILE.blog, copy: PROFILE.blog },
  { key: 'resume', value: 'download .pdf', href: PROFILE.resume },
];

export default function Response() {
  const [ref, inView] = useInView(0.15);

  return (
    <Hop
      id="response"
      index={4}
      kicker="edge.gateway · response ready"
      title={
        <>
          Let’s build something <em>that stays up.</em>
        </>
      }
    >
      <div ref={ref} className={`${s.grid} ${inView ? s.in : ''}`}>
        <div className={s.left}>
          <pre className={s.headers}>
            <span className={s.status}>
              HTTP/1.1 <b>200 OK</b>
            </span>
            {'\n'}content-type: text/human
            {'\n'}x-served-by: {PROFILE.name.toLowerCase().replace(' ', '-')}
            {'\n'}x-location: {PROFILE.location}
            {'\n'}x-response-time: {TOTAL_MS}ms
            {'\n'}x-reply-within: 24h
          </pre>

          <ul className={s.links}>
            {LINKS.map((l, i) => (
              <li key={l.key} className={s.item} style={{ '--i': i }}>
                <a
                  href={l.href}
                  className={s.link}
                  {...(l.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  <span className={s.key}>{l.key}</span>
                  <span className={s.value}>{l.value}</span>
                  <span className={s.go}>→</span>
                </a>
                {l.copy ? <CopyButton text={l.copy} /> : <span />}
              </li>
            ))}
          </ul>
        </div>

        <div className={s.right}>
          <ContactForm />
        </div>
      </div>
    </Hop>
  );
}
