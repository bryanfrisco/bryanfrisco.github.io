'use client';

import { useRef } from 'react';
import { ArrowUpRight, Lock, Check } from 'lucide-react';
import { useLang } from '@/lib/i18n';
import type { Project } from '@/lib/content';
import { gsap, useGSAP, MOTION_OK } from '@/lib/gsap';

function Media({ p }: { p: Project }) {
  const m = p.media;
  if (m.kind === 'list') {
    return (
      <div className="work-media-frame p-6 md:p-10">
        <p className="label">{m.heading}</p>
        <ul className="mt-6">
          {m.items.map((it) => (
            <li key={it} className="flex items-start gap-3 border-b border-line py-3.5 text-[clamp(1rem,1.5vw,1.3rem)] font-medium last:border-b-0">
              <Check size={18} className="mt-1 shrink-0 text-lime" aria-hidden="true" />
              {it}
            </li>
          ))}
        </ul>
      </div>
    );
  }
  if (m.kind === 'phones') {
    return (
      <figure>
        <div className="phones mx-auto max-w-[30rem]">
          {m.items.map((it, i) => (
            <img key={it.src} src={it.src} width={it.w} height={it.h} alt={it.alt} loading="lazy" className={`max-h-[64vh] w-full object-cover object-top ${i === 1 ? 'translate-y-8' : ''}`} />
          ))}
        </div>
        <figcaption className="mt-12 text-sm text-muted">{m.caption}</figcaption>
      </figure>
    );
  }
  if (m.items.length === 2) {
    const [a, b] = m.items;
    return (
      <figure>
        <div className="relative">
          <div className="work-media-frame w-[86%]">
            <img src={a.src} width={a.w} height={a.h} alt={a.alt} loading="lazy" className="w-full" />
          </div>
          <div className="work-media-frame relative -mt-[6%] ml-auto w-[92%] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.9)]">
            <img src={b.src} width={b.w} height={b.h} alt={b.alt} loading="lazy" className="w-full" />
          </div>
        </div>
        <figcaption className="mt-4 text-sm text-muted">{m.caption}</figcaption>
      </figure>
    );
  }
  const it = m.items[0];
  return (
    <figure>
      <div className="work-media-frame">
        <img src={it.src} width={it.w} height={it.h} alt={it.alt} loading="lazy" className="max-h-[62vh] w-full object-cover object-top" />
      </div>
      <figcaption className="mt-4 text-sm text-muted">{m.caption}</figcaption>
    </figure>
  );
}

export default function Work() {
  const { c, lang } = useLang();
  const root = useRef<HTMLElement>(null);
  const projects = c.work.projects;
  const n = projects.length;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${MOTION_OK} and (min-width: 1024px) and (min-height: 640px)`, () => {
        const q = gsap.utils.selector(root);
        const pin = q('.work-pin')[0] as HTMLElement;
        const items = q('.work-item') as HTMLElement[];
        const counter = q('.work-count')[0] as HTMLElement;
        const bar = q('.work-bar')[0] as HTMLElement;

        gsap.set(pin, { height: '100svh' });
        gsap.set(items, { position: 'absolute', top: 0, bottom: 0, left: '2.5rem', right: '2.5rem', paddingTop: '6rem', paddingBottom: '3rem', alignContent: 'center', borderBottomWidth: 0 });
        items.forEach((el, i) => {
          if (i === 0) return;
          gsap.set(el.querySelector('.work-text'), { autoAlpha: 0, y: 40 });
          gsap.set(el.querySelector('.work-media'), { clipPath: 'inset(100% 0% 0% 0%)' });
        });

        const tl = gsap.timeline({
          defaults: { ease: 'power2.inOut', duration: 1 },
          scrollTrigger: {
            trigger: pin,
            start: 'top top',
            end: () => `+=${(n - 1) * window.innerHeight}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const idx = Math.round(self.progress * (n - 1));
              counter.textContent = String(idx + 1).padStart(2, '0');
              gsap.set(bar, { scaleY: (idx + 1) / n });
              items.forEach((el, i) => el.setAttribute('aria-hidden', i === idx ? 'false' : 'true'));
            },
          },
        });

        for (let i = 1; i < n; i++) {
          const prev = items[i - 1];
          const next = items[i];
          const at = i - 1;
          tl.to(prev.querySelector('.work-text'), { autoAlpha: 0, y: -40 }, at)
            .to(prev.querySelector('.work-media'), { scale: 0.92, autoAlpha: 0 }, at)
            .to(next.querySelector('.work-media'), { clipPath: 'inset(0% 0% 0% 0%)' }, at + 0.1)
            .to(next.querySelector('.work-text'), { autoAlpha: 1, y: 0 }, at + 0.35);
        }

        return () => items.forEach((el) => el.removeAttribute('aria-hidden'));
      });

      mm.add(`${MOTION_OK} and (max-width: 1023px)`, () => {
        const q = gsap.utils.selector(root);
        (q('.work-media') as HTMLElement[]).forEach((el) => {
          gsap.from(el, {
            clipPath: 'inset(18% 0% 18% 0%)',
            duration: 1.1,
            ease: 'expo.out',
            scrollTrigger: { trigger: el, start: 'top 85%' },
          });
        });
      });
    },
    { scope: root, dependencies: [lang], revertOnUpdate: true },
  );

  return (
    <section id="work" ref={root} aria-labelledby="work-title" className="relative border-t border-line">
      <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-x-5 px-5 pt-24 md:px-10 md:pt-36">
        <p className="label col-span-12 md:col-span-3">{c.work.label}</p>
        <h2 id="work-title" className="heading col-span-12 mt-6 text-[clamp(2.2rem,5.2vw,5rem)] md:col-span-9 md:mt-0">
          {c.work.title}
        </h2>
      </div>

      <div className="work-pin relative mx-auto max-w-[1440px] px-5 md:px-10">
        {/* Position indicator, desktop only */}
        <div className="pointer-events-none absolute bottom-10 left-10 z-10 hidden items-end gap-4 lg:flex" aria-hidden="true">
          <div className="relative h-24 w-px bg-line-strong">
            <span className="work-bar absolute inset-0 origin-top scale-y-[0.2] bg-lime" />
          </div>
          <p className="font-black leading-none" style={{ fontVariationSettings: "'wdth' 118" }}>
            <span className="work-count text-4xl">01</span>
            <span className="text-muted"> / {String(n).padStart(2, '0')}</span>
          </p>
        </div>

        {projects.map((p, i) => (
          <article
            key={p.id}
            className="work-item grid grid-cols-12 items-center gap-x-5 gap-y-8 border-b border-line py-16 last:border-b-0 lg:py-20"
            aria-labelledby={`p-${p.id}`}
          >
            <div className="work-text col-span-12 lg:col-span-5 lg:pb-16 lg:pr-6">
              <p className="mb-4 text-sm text-muted lg:hidden">
                {String(i + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}
              </p>
              <p className="text-sm font-medium text-lime">{p.status}</p>
              <h3 id={`p-${p.id}`} className="heading mt-3 text-[clamp(2.2rem,4.4vw,4.2rem)]">
                {p.title}
              </h3>
              <p className="mt-5 max-w-[46ch] text-paper/75">{p.summary}</p>

              <p className="mt-7 text-sm text-muted">{c.work.contributionLabel}</p>
              <ul className="mt-2 space-y-1.5">
                {p.contribution.map((x) => (
                  <li key={x} className="flex gap-3 text-[0.98rem]">
                    <span className="mt-[0.7em] h-px w-3 shrink-0 bg-lime" aria-hidden="true" />
                    {x}
                  </li>
                ))}
              </ul>

              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tech stack">
                {p.stack.map((s) => (
                  <li key={s} className="chip">{s}</li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap items-center gap-5 text-sm">
                {p.links.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noopener" className="link-line inline-flex items-center gap-1.5 font-semibold">
                    {l.label} <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                ))}
                {p.privateNote && (
                  <span className="inline-flex items-center gap-1.5 text-muted">
                    <Lock size={14} aria-hidden="true" /> {p.privateNote}
                  </span>
                )}
              </div>
            </div>

            <div className="work-media col-span-12 lg:col-span-7 lg:col-start-6">
              <Media p={p} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
