'use client';

import { useRef } from 'react';
import { useLang } from '@/lib/i18n';
import { gsap, useGSAP, MOTION_OK } from '@/lib/gsap';

export default function About() {
  const { c, lang } = useLang();
  const root = useRef<HTMLElement>(null);
  const words = c.about.statement.split(' ');

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const q = gsap.utils.selector(root);
        // Words light up one by one as the statement scrolls through the viewport.
        gsap.fromTo(
          q('.word'),
          { opacity: 0.14 },
          {
            opacity: 1,
            stagger: 0.08,
            ease: 'none',
            scrollTrigger: { trigger: q('.statement')[0], start: 'top 80%', end: 'bottom 45%', scrub: true },
          },
        );
        gsap.from(q('.fact'), {
          autoAlpha: 0,
          y: 20,
          stagger: 0.08,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: { trigger: q('.facts')[0], start: 'top 85%' },
        });
      });
    },
    { scope: root, dependencies: [lang], revertOnUpdate: true },
  );

  return (
    <section id="about" ref={root} aria-labelledby="about-label" className="relative border-t border-line">
      <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-x-5 gap-y-12 px-5 py-24 md:px-10 md:py-36">
        <div className="col-span-12 md:col-span-4 lg:col-span-3">
          <p id="about-label" className="label">{c.about.label}</p>
        </div>

        <div className="col-span-12 md:col-span-8 lg:col-span-9">
          <p className="statement heading text-[clamp(2rem,4.6vw,4.4rem)]" aria-label={c.about.statement}>
            {words.map((w, i) => (
              <span key={`${lang}-${i}`} className="word" aria-hidden="true">
                {w}{' '}
              </span>
            ))}
          </p>
        </div>

        <div className="col-span-12 md:col-span-6 md:col-start-5 lg:col-span-5 lg:col-start-4">
          <p className="prose-measure text-paper/75">{c.about.body}</p>
        </div>

        <dl className="facts col-span-12 grid content-start border-t border-line md:col-span-4 md:col-start-9 md:border-t-0 md:border-l md:pl-8 lg:col-span-4 lg:col-start-9">
          {c.about.facts.map((f) => (
            <div key={f.k} className="fact border-b border-line py-4 last:border-b-0">
              <dt className="text-sm text-muted">{f.k}</dt>
              <dd className="mt-1 font-medium">{f.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
