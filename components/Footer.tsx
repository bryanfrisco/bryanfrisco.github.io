'use client';

import { ArrowUp } from 'lucide-react';
import { useLang } from '@/lib/i18n';
import { SITE } from '@/lib/site';

export default function Footer() {
  const { c } = useLang();
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-5 py-8 text-sm text-muted md:px-10">
        <p>{c.footer.rights}</p>
        <p className="flex gap-6">
          <a href={SITE.github} target="_blank" rel="noopener" className="link-line hover:text-paper">GitHub</a>
          <a href="#top" className="link-line inline-flex items-center gap-1.5 hover:text-paper">
            {c.ui.top} <ArrowUp size={14} aria-hidden="true" />
          </a>
        </p>
      </div>
    </footer>
  );
}
