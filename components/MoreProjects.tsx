'use client';

import { useRef } from 'react';
import { ArrowUpRight, Lock } from 'lucide-react';
import { useLang } from '@/lib/i18n';
import { gsap, useGSAP, MOTION_OK } from '@/lib/gsap';

export default function MoreProjects() {
  const { c, lang } = useLang();
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      // Desktop: the row of cards travels sideways while the section is pinned.
      mm.add(`${MOTION_OK} and (min-width: 1024px) and (min-height: 640px)`, () => {
        const q = gsap.utils.selector(root);
        const track = q('.more-track')[0] as HTMLElement;
        const viewport = q('.more-viewport')[0] as HTMLElement;
        gsap.set(viewport, { overflowX: 'visible' });
        const distance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);
        gsap.to(track, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: q('.more-pin')[0],
            start: 'center center',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });
      });
    },
    { scope: root, dependencies: [lang], revertOnUpdate: true },
  );

  return (
    <section ref={root} aria-labelledby="more-title" className="relative overflow-hidden border-t border-line">
      <div className="more-pin mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-32">
        <div className="grid grid-cols-12 gap-x-5">
          <p className="label col-span-12 md:col-span-3">{c.more.label}</p>
          <div className="col-span-12 mt-6 flex flex-wrap items-end justify-between gap-4 md:col-span-9 md:mt-0">
            <h2 id="more-title" className="heading text-[clamp(2rem,4vw,3.6rem)]">{c.more.title}</h2>
            <p className="text-sm text-muted lg:hidden">{c.more.hint}</p>
          </div>
        </div>

        <div className="more-viewport hscroll -mx-5 mt-12 snap-x snap-mandatory overflow-x-auto px-5 pb-4 md:-mx-10 md:px-10">
          <ul className="more-track flex w-max gap-4 md:gap-5">
            {c.more.items.map((p) => (
              <li key={p.title} className="snap-start">
                <article className="group flex h-full w-[78vw] max-w-[22rem] flex-col border border-line bg-raise p-6 transition-colors hover:border-line-strong sm:w-[20rem]">
                  {p.image && (
                    <img src={p.image.src} width={p.image.w} height={p.image.h} alt={p.image.alt} loading="lazy" className="-mx-6 -mt-6 mb-6 aspect-[2/1] w-[calc(100%+3rem)] max-w-none object-cover grayscale transition-[filter] duration-500 group-hover:grayscale-0" />
                  )}
                  <p className="text-sm text-muted">{p.kind}</p>
                  <h3 className="mt-2 text-2xl font-extrabold tracking-tight" style={{ fontVariationSettings: "'wdth' 108" }}>{p.title}</h3>
                  <p className="mt-3 text-[0.95rem] text-paper/70">{p.summary}</p>
                  <div className="mt-auto pt-6">
                    <p className="text-sm text-paper/90">{p.stack}</p>
                    <p className="mt-4 border-t border-line pt-4 text-sm">
                      {p.href ? (
                        <a href={p.href} target="_blank" rel="noopener" className="link-line inline-flex items-center gap-1.5 font-semibold">
                          {c.ui.source} <ArrowUpRight size={15} aria-hidden="true" />
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-muted">
                          <Lock size={14} aria-hidden="true" /> {c.ui.privateRepo}
                        </span>
                      )}
                    </p>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
