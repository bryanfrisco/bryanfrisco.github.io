/**
 * Contact API for bryanfrisco.github.io, running on Cloudflare Workers.
 *
 * POST /contact  Send a message from the form (Turnstile + per-IP and daily limits).
 * POST /reveal   Return email, WhatsApp and a short-lived CV link after a Turnstile check.
 * GET  /cv?t=…   Download the CV with a signed link that expires after 15 minutes.
 *
 * Bindings and secrets are listed in wrangler.toml and README.md.
 */

const LIMITS = {
    contactPerIp: { max: 3, ttl: 3600 },
    contactPerDay: { max: 40, ttl: 86400 },
    revealPerIp: { max: 10, ttl: 3600 },
    cvPerIp: { max: 10, ttl: 3600 },
};
const CV_LINK_TTL = 15 * 60;
const MIN_FILL_MS = 3000;
const MAX_BODY = 10 * 1024;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default {
    async fetch(request, env) {
        const url = new URL(request.url);
        const origin = request.headers.get('Origin') || '';
        const allowedOrigins = list(env.ALLOWED_ORIGINS);
        const originOk = allowedOrigins.includes(origin);
        const cors = originOk
            ? {
                'Access-Control-Allow-Origin': origin,
                'Access-Control-Allow-Methods': 'POST, OPTIONS',
                'Access-Control-Allow-Headers': 'Content-Type',
                'Access-Control-Max-Age': '86400',
                Vary: 'Origin',
            }
            : { Vary: 'Origin' };

        try {
            if (request.method === 'OPTIONS') {
                return new Response(null, { status: originOk ? 204 : 403, headers: cors });
            }
            if (url.pathname === '/contact' && request.method === 'POST') {
                if (!originOk) return json({ error: 'origin' }, 403, cors);
                return await handleContact(request, env, cors);
            }
            if (url.pathname === '/reveal' && request.method === 'POST') {
                if (!originOk) return json({ error: 'origin' }, 403, cors);
                return await handleReveal(request, env, cors, url);
            }
            if (url.pathname === '/cv' && request.method === 'GET') {
                return await handleCv(request, env, url);
            }
            return json({ error: 'not_found' }, 404, cors);
        } catch (err) {
            console.error('unhandled', err && err.stack ? err.stack : err);
            return json({ error: 'server' }, 500, cors);
        }
    },
};

async function handleContact(request, env, cors) {
    const body = await readJson(request);
    if (!body) return json({ error: 'invalid' }, 400, cors);

    const name = clean(body.name, 100);
    const email = clean(body.email, 200);
    const message = typeof body.message === 'string' ? body.message.trim() : '';
    const honeypot = typeof body.website === 'string' ? body.website : '';
    const elapsed = Number(body.elapsed) || 0;

    // Bots that fill the hidden field or submit instantly get a fake success, so they learn nothing.
    if (honeypot || elapsed < MIN_FILL_MS) return json({ ok: true }, 200, cors);

    if (!name || !EMAIL_RE.test(email) || message.length < 10 || message.length > 4000) {
        return json({ error: 'invalid' }, 400, cors);
    }

    const ip = clientIp(request);
    const ipKey = `rl:contact:${ip}`;
    const dayKey = `rl:contact-day:${new Date().toISOString().slice(0, 10)}`;
    if (!(await underLimit(env, ipKey, LIMITS.contactPerIp))) return json({ error: 'rate_limited' }, 429, cors);
    if (!(await underLimit(env, dayKey, LIMITS.contactPerDay))) return json({ error: 'rate_limited' }, 429, cors);

    if (!(await verifyTurnstile(body.token, ip, env, 'contact'))) return json({ error: 'turnstile' }, 400, cors);

    // Count only verified submissions, so failed or forged requests can't use up the daily quota.
    await bump(env, ipKey, LIMITS.contactPerIp);
    await bump(env, dayKey, LIMITS.contactPerDay);

    const sent = await deliver(env, { name, email, message, lang: body.lang === 'id' ? 'id' : 'en', ip });
    if (!sent) return json({ error: 'delivery' }, 502, cors);
    return json({ ok: true }, 200, cors);
}

async function handleReveal(request, env, cors, url) {
    const body = await readJson(request);
    if (!body) return json({ error: 'invalid' }, 400, cors);

    const ip = clientIp(request);
    const ipKey = `rl:reveal:${ip}`;
    if (!(await underLimit(env, ipKey, LIMITS.revealPerIp))) return json({ error: 'rate_limited' }, 429, cors);
    if (!(await verifyTurnstile(body.token, ip, env, 'reveal'))) return json({ error: 'turnstile' }, 400, cors);
    await bump(env, ipKey, LIMITS.revealPerIp);

    const expires = Math.floor(Date.now() / 1000) + CV_LINK_TTL;
    const sig = await sign(env, String(expires));
    return json({
        email: env.CONTACT_EMAIL || '',
        whatsapp: env.CONTACT_WHATSAPP || '',
        cvUrl: `${url.origin}/cv?t=${expires}.${sig}`,
    }, 200, { ...cors, 'Cache-Control': 'no-store' });
}

async function handleCv(request, env, url) {
    const headers = { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' };
    const token = url.searchParams.get('t') || '';
    const [expires, sig] = token.split('.');
    const now = Math.floor(Date.now() / 1000);
    if (!expires || !sig || !/^\d+$/.test(expires) || Number(expires) < now || Number(expires) > now + CV_LINK_TTL) {
        return new Response('This download link has expired. Go back to the portfolio and open it again.', { status: 410, headers });
    }
    if (!(await verifySignature(env, expires, sig))) {
        return new Response('This download link is not valid.', { status: 403, headers });
    }

    const ip = clientIp(request);
    const ipKey = `rl:cv:${ip}`;
    if (!(await underLimit(env, ipKey, LIMITS.cvPerIp))) {
        return new Response('Too many downloads from your network. Try again in an hour.', { status: 429, headers });
    }
    await bump(env, ipKey, LIMITS.cvPerIp);

    const pdf = await env.STORE.get('file:cv', 'arrayBuffer');
    if (!pdf) return new Response('The CV is not available right now.', { status: 404, headers });
    return new Response(pdf, {
        status: 200,
        headers: {
            ...headers,
            'Content-Type': 'application/pdf',
            'Content-Disposition': 'attachment; filename="CV_Bryan_Frisco_Peraira.pdf"',
        },
    });
}

/* ---------- Turnstile ---------- */

function isTestSecret(secret) {
    return /^[123]x0{20,}/.test(secret || '');
}

async function verifyTurnstile(token, ip, env, action) {
    if (typeof token !== 'string' || token.length < 10 || token.length > 2048) return false;
    const form = new FormData();
    form.append('secret', env.TURNSTILE_SECRET || '');
    form.append('response', token);
    if (ip && ip !== 'unknown') form.append('remoteip', ip);
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body: form });
    if (!res.ok) return false;
    const data = await res.json();
    if (!data.success) return false;
    // Cloudflare's test keys answer for "example.com" with no action, so only check real keys.
    if (isTestSecret(env.TURNSTILE_SECRET)) return true;
    const hosts = list(env.ALLOWED_HOSTNAMES);
    if (hosts.length && !hosts.includes(data.hostname)) return false;
    if (action && data.action !== action) return false;
    return true;
}

/* ---------- Rate limits (Workers KV) ---------- */

async function underLimit(env, key, limit) {
    const count = parseInt((await env.STORE.get(key)) || '0', 10);
    return count < limit.max;
}

async function bump(env, key, limit) {
    const count = parseInt((await env.STORE.get(key)) || '0', 10);
    await env.STORE.put(key, String(count + 1), { expirationTtl: limit.ttl });
}

/* ---------- Delivery ---------- */

async function deliver(env, { name, email, message, lang, ip }) {
    const subject = `Portfolio message from ${name}`.replace(/[\r\n]+/g, ' ');
    const text = [
        message,
        '',
        '---',
        `From: ${name} <${email}>`,
        `Page language: ${lang}`,
        `IP: ${ip}`,
        `Sent: ${new Date().toISOString()}`,
    ].join('\n');

    if (env.RESEND_API_KEY) {
        const res = await fetch('https://api.resend.com/emails', {
            method: 'POST',
            headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
            body: JSON.stringify({
                from: env.MAIL_FROM || 'Portfolio <onboarding@resend.dev>',
                to: [env.CONTACT_TO],
                reply_to: email,
                subject,
                text,
            }),
        });
        if (!res.ok) console.error('resend', res.status, await res.text());
        return res.ok;
    }

    if (env.FORMSPREE_ENDPOINT) {
        const res = await fetch(env.FORMSPREE_ENDPOINT, {
            method: 'POST',
            headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, message, _replyto: email, _subject: subject }),
        });
        if (!res.ok) console.error('formspree', res.status, await res.text());
        return res.ok;
    }

    console.error('No delivery method configured: set RESEND_API_KEY or FORMSPREE_ENDPOINT.');
    return false;
}

/* ---------- Signing for CV links ---------- */

async function hmacKey(env) {
    if (!env.SIGNING_SECRET || env.SIGNING_SECRET.length < 16) throw new Error('SIGNING_SECRET missing or too short');
    return crypto.subtle.importKey('raw', new TextEncoder().encode(env.SIGNING_SECRET), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']);
}

async function sign(env, value) {
    const key = await hmacKey(env);
    const mac = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(value));
    return b64url(new Uint8Array(mac));
}

async function verifySignature(env, value, sig) {
    let bytes;
    try { bytes = fromB64url(sig); } catch { return false; }
    const key = await hmacKey(env);
    return crypto.subtle.verify('HMAC', key, bytes, new TextEncoder().encode(value));
}

function b64url(bytes) {
    let s = '';
    for (const b of bytes) s += String.fromCharCode(b);
    return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromB64url(str) {
    const s = atob(str.replace(/-/g, '+').replace(/_/g, '/'));
    return Uint8Array.from(s, (c) => c.charCodeAt(0));
}

/* ---------- Helpers ---------- */

async function readJson(request) {
    const len = Number(request.headers.get('Content-Length') || 0);
    if (len > MAX_BODY) return null;
    const raw = await request.text();
    if (raw.length > MAX_BODY) return null;
    try {
        const data = JSON.parse(raw);
        return data && typeof data === 'object' && !Array.isArray(data) ? data : null;
    } catch {
        return null;
    }
}

function clean(value, max) {
    if (typeof value !== 'string') return '';
    const v = value.replace(/[\u0000-\u001f\u007f]+/g, ' ').trim();
    return v.length > max ? '' : v;
}

function clientIp(request) {
    return request.headers.get('CF-Connecting-IP') || 'unknown';
}

function list(value) {
    return String(value || '').split(',').map((s) => s.trim()).filter(Boolean);
}

function json(data, status, headers) {
    return new Response(JSON.stringify(data), {
        status,
        headers: { 'Content-Type': 'application/json; charset=utf-8', ...headers },
    });
}
