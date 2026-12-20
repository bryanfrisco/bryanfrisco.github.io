import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Page not found | Bryan Frisco Peraira',
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-svh max-w-5xl flex-col justify-center px-6">
      <p className="label">404</p>
      <h1 className="display mt-6 text-[clamp(3.5rem,14vw,10rem)]">
        Not <span className="text-lime">here.</span>
      </h1>
      <p className="mt-8 max-w-md text-muted">This page doesn’t exist. Halaman ini tidak ada.</p>
      <a href="/" className="btn btn-lime mt-10 w-fit">Back to the portfolio</a>
    </main>
  );
}
