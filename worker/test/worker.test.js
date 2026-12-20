import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import worker from '../src/index.js';

const ORIGIN = 'https://bryanfrisco.github.io';

function kv() {
    const m = new Map();
    return {
        data: m,
        async get(k, type) {
            const v = m.get(k);
            if (v === undefined) return null;
            return type === 'arrayBuffer' ? v : v;
        },
        async put(k, v) { m.set(k, v); },
    };
}

let env;
let sentMail;
let turnstileAnswer;

beforeEach(() => {
    sentMail = [];
    turnstileAnswer = { success: true, hostname: 'bryanfrisco.github.io', action: 'contact' };
    env = {
        ALLOWED_ORIGINS: ORIGIN,
        ALLOWED_HOSTNAMES: 'bryanfrisco.github.io',
        TURNSTILE_SECRET: '0x4AAAAreal-secret',
        SIGNING_SECRET: 'a-long-random-signing-secret-for-tests',
        CONTACT_TO: 'inbox@example.com',
        CONTACT_EMAIL: 'me@example.com',
        CONTACT_WHATSAPP: '6281234567890',
        RESEND_API_KEY: 're_test',
        STORE: kv(),
    };
    globalThis.fetch = async (url, init) => {
        if (String(url).includes('siteverify')) {
            return new Response(JSON.stringify(turnstileAnswer), { status: 200 });
        }
        if (String(url).includes('api.resend.com')) {
            sentMail.push(JSON.parse(init.body));
            return new Response('{"id":"x"}', { status: 200 });
        }
        throw new Error('unexpected fetch ' + url);
    };
});

function post(path, body, { origin = ORIGIN, ip = '1.2.3.4' } = {}) {
    return worker.fetch(new Request('https://w.example.workers.dev' + path, {
        method: 'POST',
        headers: { Origin: origin, 'Content-Type': 'application/json', 'CF-Connecting-IP': ip },
        body: JSON.stringify(body),
    }), env);
}

const good = () => ({ name: 'Rina', email: 'rina@company.com', message: 'Hello, we have a backend role.', website: '', elapsed: 8000, token: 'tok-1234567890' });

test('valid message is delivered with reply-to set to the visitor', async () => {
    const res = await post('/contact', good());
    assert.equal(res.status, 200);
    assert.equal(res.headers.get('Access-Control-Allow-Origin'), ORIGIN);
    assert.equal(sentMail.length, 1);
    assert.equal(sentMail[0].reply_to, 'rina@company.com');
    assert.deepEqual(sentMail[0].to, ['inbox@example.com']);
});

test('fourth message from the same IP within the hour is rejected', async () => {
    for (let i = 0; i < 3; i++) assert.equal((await post('/contact', good())).status, 200);
    const res = await post('/contact', good());
    assert.equal(res.status, 429);
    assert.equal(sentMail.length, 3);
    assert.equal((await post('/contact', good(), { ip: '5.6.7.8' })).status, 200);
});

test('daily cap applies across IPs', async () => {
    for (let i = 0; i < 40; i++) assert.equal((await post('/contact', good(), { ip: `10.0.0.${i}` })).status, 200);
    assert.equal((await post('/contact', good(), { ip: '10.0.1.1' })).status, 429);
});

test('honeypot and instant submits get a silent fake success', async () => {
    assert.equal((await post('/contact', { ...good(), website: 'spam.biz' })).status, 200);
    assert.equal((await post('/contact', { ...good(), elapsed: 500 })).status, 200);
    assert.equal(sentMail.length, 0);
});

test('failed Turnstile is rejected and does not count toward limits', async () => {
    turnstileAnswer = { success: false };
    for (let i = 0; i < 5; i++) assert.equal((await post('/contact', good())).status, 400);
    turnstileAnswer = { success: true, hostname: 'bryanfrisco.github.io', action: 'contact' };
    assert.equal((await post('/contact', good())).status, 200);
});

test('Turnstile token from another hostname or action is rejected', async () => {
    turnstileAnswer = { success: true, hostname: 'evil.example', action: 'contact' };
    assert.equal((await post('/contact', good())).status, 400);
    turnstileAnswer = { success: true, hostname: 'bryanfrisco.github.io', action: 'reveal' };
    assert.equal((await post('/contact', good())).status, 400);
});

test('invalid input and foreign origins are rejected', async () => {
    assert.equal((await post('/contact', { ...good(), email: 'nope' })).status, 400);
    assert.equal((await post('/contact', { ...good(), message: 'short' })).status, 400);
    assert.equal((await post('/contact', good(), { origin: 'https://evil.example' })).status, 403);
    const big = await post('/contact', { ...good(), message: 'x'.repeat(20000) });
    assert.equal(big.status, 400);
    assert.equal(sentMail.length, 0);
});

test('reveal returns contacts and a CV link that downloads, then expires when tampered', async () => {
    turnstileAnswer = { success: true, hostname: 'bryanfrisco.github.io', action: 'reveal' };
    env.STORE.data.set('file:cv', new Uint8Array([37, 80, 68, 70]).buffer);
    const res = await post('/reveal', { token: 'tok-1234567890' });
    assert.equal(res.status, 200);
    const d = await res.json();
    assert.equal(d.email, 'me@example.com');
    assert.equal(d.whatsapp, '6281234567890');
    assert.match(d.cvUrl, /^https:\/\/w\.example\.workers\.dev\/cv\?t=\d+\./);

    const cv = await worker.fetch(new Request(d.cvUrl, { headers: { 'CF-Connecting-IP': '1.2.3.4' } }), env);
    assert.equal(cv.status, 200);
    assert.equal(cv.headers.get('Content-Type'), 'application/pdf');

    const tampered = d.cvUrl.replace(/t=(\d+)/, (m, n) => 't=' + (Number(n) - 1));
    assert.equal((await worker.fetch(new Request(tampered), env)).status, 403);
    assert.equal((await worker.fetch(new Request('https://w.example.workers.dev/cv?t=1.abc'), env)).status, 410);
});

test('CORS preflight is allowed only for the site origin', async () => {
    const ok = await worker.fetch(new Request('https://w.example.workers.dev/contact', { method: 'OPTIONS', headers: { Origin: ORIGIN } }), env);
    assert.equal(ok.status, 204);
    const bad = await worker.fetch(new Request('https://w.example.workers.dev/contact', { method: 'OPTIONS', headers: { Origin: 'https://evil.example' } }), env);
    assert.equal(bad.status, 403);
});
