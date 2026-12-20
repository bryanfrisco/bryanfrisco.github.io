'use client';

import { useRef } from 'react';
import { useLang } from '@/lib/i18n';
import { gsap, useGSAP, MOTION_OK } from '@/lib/gsap';

export default function Stack() {
  const { c, lang } = useLang();
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const q = gsap.utils.selector(root);
        (q('.stack-group') as HTMLElement[]).forEach((g) => {
          gsap.from(g.querySelectorAll('.chip'), {
            autoAlpha: 0,
            y: 14,
            stagger: 0.04,
            duration: 0.6,
            ease: 'power3.out',
            scrollTrigger: { trigger: g, start: 'top 85%' },
          });
        });
      });
    },
    { scope: root, dependencies: [lang], revertOnUpdate: true },
  );

  return (
    <section ref={root} aria-labelledby="stack-title" className="relative border-t border-line">
      <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-x-5 px-5 py-24 md:px-10 md:py-32">
        <div className="col-span-12 md:col-span-4">
          <p className="label">{c.stack.label}</p>
          <h2 id="stack-title" className="heading mt-6 text-[clamp(2rem,4vw,3.6rem)]">{c.stack.title}</h2>
        </div>

        <div className="col-span-12 mt-12 grid gap-px border border-line bg-line sm:grid-cols-2 md:col-span-8 md:mt-0 lg:grid-cols-3">
          {c.stack.groups.map((g) => (
            <div key={g.name} className="stack-group bg-ink p-6">
              <h3 className="text-sm font-semibold text-lime">{g.name}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {g.items.map((it) => (
                  <li key={it} className="chip">{it}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
