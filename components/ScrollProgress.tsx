'use client';

import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';

// Thin lime bar along the top edge that fills as the page is read.
// It also fixes links such as /#contact: pinned sections add scroll space
// after the browser has already jumped, so we jump again once layout settles.
export default function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.to(bar.current, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: { start: 0, end: 'max', scrub: 0.3 },
    });
  });

  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    const go = () => document.getElementById(id)?.scrollIntoView({ behavior: 'instant', block: 'start' });
    const onRefresh = () => requestAnimationFrame(go);
    ScrollTrigger.addEventListener('refresh', onRefresh);
    ScrollTrigger.refresh();
    const onLoad = () => ScrollTrigger.refresh();
    if (document.readyState === 'complete') onLoad(); else window.addEventListener('load', onLoad, { once: true });
    // Stop correcting once the visitor starts scrolling on their own.
    const stop = () => ScrollTrigger.removeEventListener('refresh', onRefresh);
    const timer = window.setTimeout(stop, 4000);
    window.addEventListener('wheel', stop, { once: true, passive: true });
    window.addEventListener('touchstart', stop, { once: true, passive: true });
    return () => {
      stop();
      window.clearTimeout(timer);
      window.removeEventListener('load', onLoad);
    };
  }, []);

  return (
    <div aria-hidden="true" className="fixed inset-x-0 top-0 z-[60] h-[2px]">
      <div ref={bar} className="h-full origin-left scale-x-0 bg-lime" />
    </div>
  );
}
