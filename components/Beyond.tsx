'use client';

import { useRef, useState } from 'react';
import { Award, Maximize2, X } from 'lucide-react';
import { useLang } from '@/lib/i18n';

export default function Beyond() {
  const { c } = useLang();
  const dialog = useRef<HTMLDialogElement>(null);
  const [shown, setShown] = useState<{ src: string; title: string } | null>(null);

  const open = (src: string, title: string) => {
    setShown({ src, title });
    dialog.current?.showModal();
  };

  return (
    <section aria-labelledby="beyond-title" className="relative border-t border-line">
      <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-x-5 gap-y-12 px-5 py-24 md:px-10 md:py-32">
        <div className="col-span-12 md:col-span-3">
          <p id="beyond-title" className="label">{c.beyond.label}</p>
        </div>

        <div className="col-span-12 md:col-span-9">
          <h3 className="text-xl font-bold">{c.beyond.certTitle}</h3>
          <ul className="mt-6 grid gap-5 sm:grid-cols-3">
            {c.beyond.certs.map((ct) => (
              <li key={ct.src}>
                <button
                  type="button"
                  onClick={() => open(ct.src, ct.title)}
                  className="group block w-full text-left"
                  aria-label={`${c.beyond.view}: ${ct.title}`}
                >
                  <span className="relative block overflow-hidden border border-line bg-raise">
                    <img src={ct.src} width={1200} height={849} alt="" loading="lazy" className="aspect-[1200/849] w-full object-cover opacity-80 grayscale transition duration-500 group-hover:scale-[1.03] group-hover:opacity-100 group-hover:grayscale-0" />
                    <Maximize2 size={16} className="absolute right-3 top-3 text-paper opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                  </span>
                  <span className="mt-3 block text-[0.95rem] leading-snug">{ct.title}</span>
                  <span className="mt-1 block text-sm text-muted">{ct.year}</span>
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-8 flex items-start gap-3 border-t border-line pt-6">
            <Award size={20} className="mt-0.5 shrink-0 text-lime" aria-hidden="true" />
            {c.beyond.award}
          </p>

          <h3 className="mt-14 text-xl font-bold">{c.beyond.outsideTitle}</h3>
          <p className="prose-measure mt-4 text-paper/75">{c.beyond.outside}</p>
        </div>
      </div>

      <dialog ref={dialog} className="lightbox" aria-label={shown?.title} onClose={() => setShown(null)} onClick={(e) => e.target === dialog.current && dialog.current?.close()}>
        {shown && <img src={shown.src} width={1200} height={849} alt={shown.title} className="max-h-[85vh] w-auto" />}
        <form method="dialog" className="mt-4 flex justify-end">
          <button className="btn btn-ghost" type="submit">
            <X size={16} aria-hidden="true" /> {c.ui.close}
          </button>
        </form>
      </dialog>
    </section>
  );
}
