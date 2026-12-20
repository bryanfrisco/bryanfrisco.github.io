'use client';

import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useLang } from '@/lib/i18n';
import { gsap, useGSAP, MOTION_OK } from '@/lib/gsap';

export default function Experience() {
  const { c, lang } = useLang();
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const q = gsap.utils.selector(root);
        // The lime line grows with the reader; each entry lights up as the line reaches it.
        gsap.fromTo(
          q('.tl-fill'),
          { scaleY: 0 },
          { scaleY: 1, ease: 'none', scrollTrigger: { trigger: q('.tl')[0], start: 'top 70%', end: 'bottom 60%', scrub: true } },
        );
        (q('.tl-item') as HTMLElement[]).forEach((el) => {
          gsap.from(el, {
            autoAlpha: 0.2,
            x: 24,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 72%', toggleActions: 'play none none reverse' },
          });
          gsap.from(el.querySelector('.tl-dot'), {
            backgroundColor: '#0a0a0a',
            scale: 0.6,
            duration: 0.4,
            scrollTrigger: { trigger: el, start: 'top 68%', toggleActions: 'play none none reverse' },
          });
        });
      });
    },
    { scope: root, dependencies: [lang], revertOnUpdate: true },
  );

  return (
    <section id="experience" ref={root} aria-labelledby="exp-title" className="relative overflow-x-clip border-t border-line">
      <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-x-5 gap-y-14 px-5 py-24 md:px-10 md:py-36">
        <div className="col-span-12 lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <p className="label">{c.experience.label}</p>
            <h2 id="exp-title" className="heading mt-6 text-[clamp(2.4rem,5.4vw,5.2rem)]">{c.experience.title}</h2>

            <div className="mt-10 max-w-md border border-line p-6">
              <p className="flex items-center gap-2.5 text-sm font-semibold">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-lime opacity-60 motion-safe:animate-ping" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-lime" />
                </span>
                {c.experience.nowTitle}
              </p>
              <ul className="mt-4 space-y-2.5 text-[0.95rem] text-paper/80">
                {c.experience.now.map((x) => (
                  <li key={x} className="flex gap-3">
                    <ArrowUpRight size={16} className="mt-1 shrink-0 text-lime" aria-hidden="true" />
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <ol className="tl relative col-span-12 lg:col-span-6 lg:col-start-7">
          <span className="absolute bottom-2 left-[7px] top-2 w-px bg-line-strong" aria-hidden="true" />
          <span className="tl-fill absolute bottom-2 left-[7px] top-2 w-px origin-top bg-lime" aria-hidden="true" />
          {c.experience.items.map((it) => (
            <li key={it.role} className="tl-item relative pb-14 pl-12 last:pb-0">
              <span className="tl-dot absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border border-lime bg-lime" aria-hidden="true" />
              <p className="text-sm font-medium text-lime">{it.when}</p>
              <h3 className="mt-2 text-[clamp(1.4rem,2.4vw,2rem)] font-extrabold leading-tight tracking-tight" style={{ fontVariationSettings: "'wdth' 106" }}>
                {it.role}
              </h3>
              <p className="mt-1 text-muted">{it.org}</p>
              <ul className="mt-4 space-y-2 text-paper/80">
                {it.points.map((pt) => (
                  <li key={pt} className="flex gap-3">
                    <span className="mt-[0.75em] h-px w-3 shrink-0 bg-paper/40" aria-hidden="true" />
                    {pt}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
