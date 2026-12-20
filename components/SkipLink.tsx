'use client';

import { useLang } from '@/lib/i18n';

export default function SkipLink() {
  const { c } = useLang();
  return (
    <a
      href="#main"
      className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-full bg-lime px-4 py-2 font-semibold text-ink transition-transform focus:translate-y-0"
    >
      {c.ui.skip}
    </a>
  );
}
