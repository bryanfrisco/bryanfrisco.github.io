'use client';

import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowUpRight, Download, Mail, MessageCircle } from 'lucide-react';
import GithubMark from './GithubMark';
import { useLang } from '@/lib/i18n';
import { SITE } from '@/lib/site';
import { gsap, useGSAP, MOTION_OK } from '@/lib/gsap';

type TurnstileApi = {
  render: (el: HTMLElement, opts: Record<string, unknown>) => string;
  remove: (id: string) => void;
  reset: (id: string) => void;
};
declare global {
  interface Window { turnstile?: TurnstileApi; onTurnstileReady?: () => void }
}

type Status = { text: string; kind?: 'ok' | 'error' };

const API = SITE.contactApi.replace(/\/+$/, '');
const CONFIGURED = /^https:\/\//.test(API) && SITE.turnstileSiteKey.length > 0;

function formatPhone(digits: string) {
  const m = digits.match(/^(62)(\d{3})(\d{4})(\d+)$/);
  return m ? `+${m[1]} ${m[2]} ${m[3]} ${m[4]}` : `+${digits}`;
}

function postJSON(path: string, body: unknown) {
  return fetch(API + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
}

export default function Contact() {
  const { c, lang } = useLang();
  const root = useRef<HTMLElement>(null);
  const revealBox = useRef<HTMLDivElement>(null);
  const formBox = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const ids = useRef<{ reveal: string | null; form: string | null }>({ reveal: null, form: null });
  const formToken = useRef('');
  const seenAt = useRef(0);
  const langRef = useRef(lang);
  langRef.current = lang;

  const [ready, setReady] = useState(false);
  const [revealed, setRevealed] = useState<{ email: string; wa: string; cv: string } | null>(null);
  const [revealStatus, setRevealStatus] = useState<Status>({ text: '' });
  const [formStatus, setFormStatus] = useState<Status>({ text: '' });
  const [sending, setSending] = useState(false);
  const [invalid, setInvalid] = useState<Record<string, boolean>>({});
  const msgRef = useRef(c.msg);
  msgRef.current = c.msg;

  // Load Turnstile only when the contact section comes near the viewport.
  useEffect(() => {
    if (!CONFIGURED || !root.current) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        io.disconnect();
        seenAt.current = Date.now();
        if (window.turnstile) { setReady(true); return; }
        window.onTurnstileReady = () => setReady(true);
        const s = document.createElement('script');
        s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=onTurnstileReady';
        s.async = true;
        s.onerror = () => {
          setRevealStatus({ text: msgRef.current.checkFailed, kind: 'error' });
          setFormStatus({ text: msgRef.current.checkFailed, kind: 'error' });
        };
        document.head.appendChild(s);
      },
      { rootMargin: '800px 0px' },
    );
    io.observe(root.current);
    return () => io.disconnect();
  }, []);

  const reveal = useCallback((token: string) => {
    setRevealStatus({ text: msgRef.current.revealing });
    postJSON('/reveal', { token })
      .then((r) => {
        if (r.status === 429) throw new Error('tooMany');
        if (!r.ok) throw new Error('failed');
        return r.json();
      })
      .then((d: { email?: string; whatsapp?: string; cvUrl?: string }) => {
        const email = String(d.email || '');
        const wa = String(d.whatsapp || '').replace(/\D/g, '');
        const cv = String(d.cvUrl || '');
        setRevealed({
          email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : '',
          wa,
          cv: cv.indexOf(`${API}/cv?`) === 0 ? cv : '',
        });
        if (window.turnstile && ids.current.reveal) { window.turnstile.remove(ids.current.reveal); ids.current.reveal = null; }
        setRevealStatus({ text: '' });
      })
      .catch((err: Error) => {
        setRevealStatus({ text: err.message === 'tooMany' ? msgRef.current.tooMany : msgRef.current.revealFailed, kind: 'error' });
        if (window.turnstile && ids.current.reveal) window.turnstile.reset(ids.current.reveal);
      });
  }, []);

  // (Re)render both widgets once Turnstile is ready, and again when the language changes.
  useEffect(() => {
    const ts = window.turnstile;
    if (!ready || !ts) return;
    const base = { sitekey: SITE.turnstileSiteKey, theme: 'dark', language: lang, appearance: 'always' };
    if (!revealed && revealBox.current) {
      if (ids.current.reveal) ts.remove(ids.current.reveal);
      ids.current.reveal = ts.render(revealBox.current, {
        ...base,
        action: 'reveal',
        callback: reveal,
        'error-callback': () => setRevealStatus({ text: msgRef.current.checkFailed, kind: 'error' }),
      });
    }
    if (formBox.current) {
      if (ids.current.form) ts.remove(ids.current.form);
      formToken.current = '';
      ids.current.form = ts.render(formBox.current, {
        ...base,
        action: 'contact',
        callback: (t: string) => { formToken.current = t; },
        'expired-callback': () => { formToken.current = ''; },
        'error-callback': () => { formToken.current = ''; },
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, lang]);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const m = msgRef.current;
    if (!CONFIGURED) { setFormStatus({ text: c.contact.setup, kind: 'error' }); return; }
    const f = e.currentTarget.elements as unknown as Record<string, HTMLInputElement>;
    const name = f.name.value.trim();
    const email = f.email.value.trim();
    const message = f.message.value.trim();
    const bad = {
      name: name.length < 1 || name.length > 100,
      email: !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 200,
      message: message.length < 10 || message.length > 4000,
    };
    setInvalid(bad);
    if (bad.name || bad.email || bad.message) { setFormStatus({ text: m.invalid, kind: 'error' }); return; }
    if (!formToken.current) { setFormStatus({ text: m.needCheck, kind: 'error' }); return; }

    setSending(true);
    setFormStatus({ text: '' });
    postJSON('/contact', {
      name, email, message,
      website: f.website.value,
      elapsed: seenAt.current ? Date.now() - seenAt.current : 0,
      lang: langRef.current,
      token: formToken.current,
    })
      .then((r) => {
        if (r.ok) { setFormStatus({ text: m.sent, kind: 'ok' }); formRef.current?.reset(); return; }
        setFormStatus({ text: r.status === 429 ? m.tooMany : r.status === 400 ? m.invalid : m.failed, kind: 'error' });
      })
      .catch(() => setFormStatus({ text: m.failed, kind: 'error' }))
      .finally(() => {
        setSending(false);
        formToken.current = '';
        if (window.turnstile && ids.current.form) window.turnstile.reset(ids.current.form);
      });
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const q = gsap.utils.selector(root);
        gsap.from(q('.cta-line > span'), {
          yPercent: 105,
          stagger: 0.1,
          duration: 1.2,
          ease: 'expo.out',
          scrollTrigger: { trigger: q('.cta-title')[0], start: 'top 80%' },
        });
      });
    },
    { scope: root, dependencies: [lang], revertOnUpdate: true },
  );

  const statusClass = (s: Status) => (s.kind === 'ok' ? 'status-ok' : s.kind === 'error' ? 'status-error' : 'text-muted');

  return (
    <section id="contact" ref={root} aria-labelledby="contact-title" className="relative overflow-hidden border-t border-line">
      <div className="relative mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-36">
        <p className="label">{c.contact.label}</p>
        <h2 id="contact-title" className="cta-title display mt-8 text-[clamp(3.2rem,10.5vw,10rem)]">
          {c.contact.title.map((line, i) => (
            <span key={`${lang}-${i}`} className="cta-line block overflow-hidden pb-[0.04em]">
              <span className={`block ${i === c.contact.title.length - 1 ? 'text-lime' : ''}`}>{line}</span>
            </span>
          ))}
        </h2>
        <p className="mt-10 max-w-[52ch] text-lg text-paper/75">{c.contact.lede}</p>

        {!CONFIGURED && <p className="mt-6 text-muted">{c.contact.setup}</p>}

        <div className="mt-16 grid grid-cols-12 gap-x-5 gap-y-10">
          {/* Reveal panel */}
          <div className="col-span-12 self-start border border-line p-6 md:p-8 lg:col-span-5">
            <h3 className="text-xl font-bold">{c.contact.revealTitle}</h3>
            {!revealed ? (
              <>
                <p className="mt-2 text-[0.95rem] text-paper/70">{c.contact.revealText}</p>
                <div ref={revealBox} className="mt-6 min-h-[65px]" />
              </>
            ) : (
              <ul className="mt-6 space-y-4">
                {revealed.cv && (
                  <li>
                    <a href={revealed.cv} download className="btn btn-lime">
                      <Download size={18} aria-hidden="true" /> {c.contact.cv}
                    </a>
                  </li>
                )}
                {revealed.email && (
                  <li>
                    <a href={`mailto:${revealed.email}`} className="link-line inline-flex items-center gap-3 text-lg">
                      <Mail size={18} className="text-lime" aria-hidden="true" /> {revealed.email}
                    </a>
                  </li>
                )}
                {revealed.wa && (
                  <li>
                    <a href={`https://wa.me/${revealed.wa}`} target="_blank" rel="noopener" className="link-line inline-flex items-center gap-3 text-lg">
                      <MessageCircle size={18} className="text-lime" aria-hidden="true" /> {formatPhone(revealed.wa)}
                    </a>
                  </li>
                )}
              </ul>
            )}
            <p role="status" className={`mt-3 min-h-6 text-sm ${statusClass(revealStatus)}`}>{revealStatus.text}</p>
            <p className="mt-6 border-t border-line pt-6">
              <a href={SITE.github} target="_blank" rel="noopener" className="link-line inline-flex items-center gap-3">
                <GithubMark size={18} /> github.com/bryanfrisco <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </p>
          </div>

          {/* Message form */}
          <form ref={formRef} onSubmit={onSubmit} noValidate className="relative col-span-12 lg:col-span-6 lg:col-start-7">
            <h3 className="text-xl font-bold">{c.contact.formTitle}</h3>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <div className="field">
                <label htmlFor="f-name">{c.contact.name}</label>
                <input id="f-name" name="name" type="text" autoComplete="name" maxLength={100} required aria-invalid={invalid.name || undefined} />
              </div>
              <div className="field">
                <label htmlFor="f-email">{c.contact.yourEmail}</label>
                <input id="f-email" name="email" type="email" autoComplete="email" maxLength={200} required aria-invalid={invalid.email || undefined} />
              </div>
            </div>
            <div className="field mt-6">
              <label htmlFor="f-message">{c.contact.message}</label>
              <textarea id="f-message" name="message" rows={5} minLength={10} maxLength={4000} required aria-invalid={invalid.message || undefined} />
            </div>
            <div className="hp" aria-hidden="true">
              <label htmlFor="f-website">Website</label>
              <input id="f-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
            </div>
            <div ref={formBox} className="mt-6 min-h-[65px]" />
            <div className="mt-4 flex flex-wrap items-center gap-5">
              <button type="submit" className="btn btn-lime" disabled={sending}>
                {sending ? c.msg.sending : c.contact.send} {!sending && <ArrowUpRight size={18} aria-hidden="true" />}
              </button>
              <p role="status" className={`text-sm ${statusClass(formStatus)}`}>{formStatus.text}</p>
            </div>
            <p className="mt-4 text-sm text-muted">{c.contact.limit}</p>
          </form>
        </div>
      </div>
    </section>
  );
}
