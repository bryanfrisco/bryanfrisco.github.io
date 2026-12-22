# bryanfrisco.github.io

Portfolio of Bryan Frisco Peraira, full-stack developer for ERP, backend and mobile. Live at **https://bryanfrisco.github.io**.

## Stack

- Next.js (static export), TypeScript, Tailwind CSS
- GSAP with ScrollTrigger for the scroll animations, with a reduced-motion fallback
- English and Indonesian content in `lib/content.ts`
- Contact form and CV download behind Cloudflare Turnstile, served by a small Cloudflare Worker in `worker/`

## Run locally

```bash
npm install
npm run dev
```

`npm run build` writes the static site to `out/`. Pushing to `main` builds and deploys it to GitHub Pages through `.github/workflows/deploy.yml`.
