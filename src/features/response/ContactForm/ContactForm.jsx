import { useState } from 'react';
import s from './ContactForm.module.css';

const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY;

const STATUS_TEXT = {
  idle: 'awaiting body…',
  sending: 'sending…',
  ok: '202 Accepted — I’ll get back to you within a day.',
  error: '500 Internal Error — something broke. Email me directly.',
  offline: '503 Unavailable — form not configured. Use email instead.',
};

const EMPTY = { name: '', email: '', message: '' };

export default function ContactForm() {
  const [fields, setFields] = useState(EMPTY);
  const [status, setStatus] = useState('idle');

  const update = (key) => (e) => setFields((f) => ({ ...f, [key]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (!ACCESS_KEY) {
      setStatus('offline');
      return;
    }
    setStatus('sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: ACCESS_KEY, ...fields }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message);
      setFields(EMPTY);
      setStatus('ok');
    } catch {
      setStatus('error');
    }
  };

  return (
    <form className={s.form} onSubmit={submit}>
      <div className={s.reqline}>
        <span className={s.method}>POST</span>
        <span>/contact</span>
        <span className={s.ct}>application/json</span>
      </div>

      <div className={s.body}>
        <span className={s.brace}>{'{'}</span>

        <label className={s.field}>
          <span className={s.key}>"name"</span>
          <input required value={fields.name} onChange={update('name')} placeholder="your name" autoComplete="name" />
        </label>

        <label className={s.field}>
          <span className={s.key}>"email"</span>
          <input
            required
            type="email"
            value={fields.email}
            onChange={update('email')}
            placeholder="you@company.com"
            autoComplete="email"
          />
        </label>

        <label className={`${s.field} ${s.area}`}>
          <span className={s.key}>"message"</span>
          <textarea
            required
            rows={5}
            value={fields.message}
            onChange={update('message')}
            placeholder="what are we building?"
          />
        </label>

        <span className={s.brace}>{'}'}</span>
      </div>

      <div className={s.footer}>
        <output className={`${s.out} ${s[status]}`} aria-live="polite">
          {STATUS_TEXT[status]}
        </output>
        <button type="submit" className={s.send} disabled={status === 'sending'}>
          send request <span>→</span>
        </button>
      </div>
    </form>
  );
}
