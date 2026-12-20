'use client';

import { useRef } from 'react';
import { ArrowUpRight, ArrowDown } from 'lucide-react';
import { useLang } from '@/lib/i18n';
import { gsap, useGSAP, MOTION_OK } from '@/lib/gsap';

function StatusLine({ text, name, className = '' }: { text: string; name: string; className?: string }) {
  return (
    <p className={`flex max-w-[30ch] items-start gap-2.5 text-sm text-paper/80 ${className}`}>
      <span className="mt-1.5 inline-block h-2 w-2 shrink-0 rounded-full bg-lime" aria-hidden="true" />
      <span>
        {text}
        <span className="mt-1 block text-muted">{name}</span>
      </span>
    </p>
  );
}

export default function Hero() {
  const { c } = useLang();
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const q = gsap.utils.selector(root);
        gsap.set(q('[data-hero]'), { visibility: 'visible' });

        const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
        tl.from(q('.hero-name .line > span'), { yPercent: 110, duration: 1.3, stagger: 0.12 })
          .from(q('.hero-photo'), { clipPath: 'polygon(0 100%, 100% 100%, 100% 100%, 0 100%)', duration: 1.4 }, 0.15)
          .from(q('.hero-photo img'), { scale: 1.25, duration: 1.8 }, 0.15)
          .from(q('.crosshair-x'), { scaleX: 0, duration: 1.4, transformOrigin: 'left center' }, 0.5)
          .from(q('.crosshair-y'), { scaleY: 0, duration: 1.4, transformOrigin: 'center top' }, 0.6)
          .from(q('.hero-frame'), { autoAlpha: 0, x: 24, y: -24, duration: 1.2 }, 0.7)
          .from(q('[data-hero-fade]'), { autoAlpha: 0, y: 24, duration: 1, stagger: 0.08 }, 0.6);

        // Gentle parallax as the hero scrolls away.
        const st = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true };
        gsap.to(q('.hero-photo'), { yPercent: -10, ease: 'none', scrollTrigger: st });
        gsap.to(q('.hero-frame'), { yPercent: 18, ease: 'none', scrollTrigger: st });
        gsap.to(q('.name-a'), { xPercent: -6, ease: 'none', scrollTrigger: st });
        gsap.to(q('.name-b'), { xPercent: 5, ease: 'none', scrollTrigger: st });
      });
    },
    { scope: root },
  );

  return (
    <section id="top" ref={root} className="relative isolate overflow-hidden" aria-label="Introduction">
      <div className="relative mx-auto grid min-h-svh max-w-[1440px] grid-cols-12 content-end gap-x-5 px-5 pb-10 pt-24 md:px-10 md:pb-12 md:pt-28">
        {/* Portrait, asymmetric on the right */}
        <div
          data-hero
          className="relative col-span-9 col-start-4 row-start-1 mb-[-18vw] self-start sm:col-span-7 sm:col-start-6 md:col-span-5 md:col-start-8 md:mb-0 md:mt-2 md:row-start-1 md:row-end-3 lg:col-span-4 lg:col-start-8 xl:col-span-4 xl:col-start-8"
        >
          {/* Thin lime crosshair meeting at the frame's top-left corner */}
          <div data-hero aria-hidden="true" className="pointer-events-none absolute inset-0 hidden md:block">
            <span className="crosshair crosshair-x -left-[100vw] -right-[100vw] -top-6 h-px" />
            <span className="crosshair crosshair-y -bottom-[100vh] -top-[100vh] left-6 w-px" />
            <svg className="absolute -top-[2.2rem] left-[0.8rem] text-lime" width="22" height="22" viewBox="0 0 22 22">
              <path d="M11 0 C11.8 7.5 14.5 10.2 22 11 C14.5 11.8 11.8 14.5 11 22 C10.2 14.5 7.5 11.8 0 11 C7.5 10.2 10.2 7.5 11 0Z" fill="currentColor" />
            </svg>
          </div>
          <div className="hero-frame pointer-events-none absolute -right-4 -top-4 h-full w-full border border-lime/70 md:-right-6 md:-top-6" aria-hidden="true" />
          <div className="hero-photo relative aspect-[4/5] overflow-hidden bg-raise">
            <picture>
              <source srcSet="/media/bryan-frisco-peraira.webp" type="image/webp" />
              <img
                src="/media/bryan-frisco-peraira.jpg"
                width={784}
                height={980}
                alt={c.hero.photoAlt}
                fetchPriority="high"
                className="h-full w-full object-cover"
              />
            </picture>
          </div>
        </div>

        {/* Name, overlapping the portrait */}
        <h1 className="hero-name display relative z-10 col-span-12 col-start-1 row-start-2 text-[clamp(4rem,17.5vw,15.5rem)] md:row-start-1 md:self-end md:pb-6 md:text-[clamp(4rem,13vw,13rem)]">
          <span className="line name-a"><span data-hero>Bryan</span></span>
          <span className="line name-b"><span data-hero className="text-lime">Frisco</span></span>
          <span className="sr-only"> Peraira</span>
        </h1>

        <div className="relative z-10 col-span-12 col-start-1 row-start-3 mt-6 grid gap-6 md:row-start-2 md:mt-0 md:grid-cols-12 md:self-end">
          <div className="md:col-span-6 lg:col-span-5">
            <p data-hero data-hero-fade className="text-[clamp(1.4rem,2.6vw,2.1rem)] font-bold leading-tight tracking-tight">
              {c.hero.role}
            </p>
            <p data-hero data-hero-fade className="mt-3 max-w-[46ch] text-paper/70">
              {c.hero.intro}
            </p>
            <div data-hero data-hero-fade className="mt-6 flex flex-wrap gap-3">
              <a href="#work" className="btn btn-lime">
                {c.hero.ctaWork} <ArrowUpRight size={18} aria-hidden="true" />
              </a>
              <a href="#contact" className="btn btn-ghost">
                {c.hero.ctaCv}
              </a>
            </div>
            <div data-hero data-hero-fade className="mt-6">
              <StatusLine text={c.hero.status} name={c.hero.fullName} />
            </div>
          </div>

          <div data-hero data-hero-fade className="flex items-end gap-6 md:col-span-6 md:col-start-7 lg:col-span-7 lg:col-start-6">
            <a href="#about" className="group hidden items-center gap-3 text-sm text-muted md:flex">
              <span className="grid h-10 w-6 place-items-start justify-center rounded-full border border-line-strong pt-2">
                <span className="block h-2 w-px bg-paper transition-transform group-hover:translate-y-2 motion-safe:animate-bounce" />
              </span>
              {c.hero.scroll}
            </a>
          </div>
        </div>

        <a href="#about" aria-label={c.hero.scroll} className="col-span-12 col-start-1 row-start-4 mt-8 flex justify-center text-muted md:hidden">
          <ArrowDown size={20} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
