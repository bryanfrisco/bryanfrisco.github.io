'use client';

import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useLang } from '@/lib/i18n';

const LINKS = ['about', 'work', 'experience', 'contact'] as const;

export default function Nav() {
  const { c, toggle } = useLang();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  // The mobile menu sits outside <header>: the header's backdrop blur would
  // otherwise turn it into the containing block for the fixed menu.
  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-300 ${
        open ? 'border-b border-line bg-ink' : scrolled ? 'border-b border-line bg-ink/85 backdrop-blur-md' : 'border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 md:h-20 md:px-10">
        <a href="#top" className="text-xl font-black tracking-tight" aria-label="Bryan Frisco Peraira, back to top" style={{ fontVariationSettings: "'wdth' 118" }}>
          BF<span className="text-lime">/</span>
        </a>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex gap-9 text-[0.95rem]">
            {LINKS.map((k) => (
              <li key={k}>
                <a href={`#${k}`} className="link-line text-paper/80 hover:text-paper">
                  {c.ui.nav[k]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggle}
            aria-label={c.ui.langSwitch}
            className="grid h-10 w-10 place-items-center rounded-full border border-line-strong text-sm font-semibold hover:border-paper"
          >
            {c.ui.langShort}
          </button>
          <a href="#contact" className="btn btn-ghost hidden !min-h-10 !py-2 md:inline-flex">
            {c.ui.talk} <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border border-line-strong md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? c.ui.close : c.ui.menu}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
    </header>

      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-ink px-5 pb-10 pt-6 md:hidden"
      >
        <ul className="flex flex-col">
          {LINKS.map((k) => (
            <li key={k} className="border-b border-line">
              <a
                href={`#${k}`}
                onClick={() => setOpen(false)}
                className="heading flex items-center justify-between py-5 text-5xl"
              >
                {c.ui.nav[k]}
                <ArrowUpRight size={22} className="text-muted" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-muted">{c.hero.status}</p>
      </div>
    </>
  );
}
