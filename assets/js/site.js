(function () {
    'use strict';

    var doc = document.documentElement;
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    var ID = window.I18N_ID || {};
    var EN = {
        'ui.langButton': 'ID',
        'ui.langLabel': 'Baca dalam Bahasa Indonesia',
        'ui.themeToDark': 'Switch to dark theme',
        'ui.themeToLight': 'Switch to light theme',
        'contact.setup': 'The contact form is being set up. Until then, you can reach me on GitHub.',
        'msg.sending': 'Sending…',
        'msg.sent': "Message sent. I'll reply to the email you gave.",
        'msg.needCheck': 'Complete the bot check above the button, then send again.',
        'msg.invalid': 'Check your name, email and message (at least 10 characters), then send again.',
        'msg.tooMany': 'Your network has sent several messages already. Try again in an hour.',
        'msg.failed': "The message didn't go through. Email me using the details under CV and direct contact.",
        'msg.revealing': 'Loading contact details…',
        'msg.revealFailed': "Couldn't load the contact details. Refresh the page and try again.",
        'msg.checkFailed': "The bot check didn't load. Refresh the page and try again."
    };

    var lang = 'en';
    var originalTitle = document.title;
    var originals = new Map();

    function t(key) {
        if (lang === 'id' && ID[key]) return ID[key];
        return EN[key] || key;
    }

    /* ---------- Language ---------- */

    var i18nEls = Array.prototype.slice.call(document.querySelectorAll('[data-i18n]'));
    i18nEls.forEach(function (el) { originals.set(el, el.innerHTML); });

    function textFor(el) {
        var key = el.getAttribute('data-i18n');
        return lang === 'id' && ID[key] ? ID[key] : originals.get(el);
    }

    function applyLang(next) {
        lang = next === 'id' ? 'id' : 'en';
        i18nEls.forEach(function (el) { el.innerHTML = textFor(el); });
        doc.lang = lang;
        document.title = lang === 'id' ? (ID['meta.title'] || originalTitle) : originalTitle;
        var btn = document.getElementById('lang-toggle');
        btn.textContent = t('ui.langButton');
        btn.setAttribute('aria-label', t('ui.langLabel'));
        btn.setAttribute('lang', lang === 'id' ? 'en' : 'id');
        updateThemeLabel();
        try { localStorage.setItem('lang', lang); } catch (e) { /* private mode */ }
        document.dispatchEvent(new CustomEvent('site:lang'));
    }

    document.getElementById('lang-toggle').addEventListener('click', function () {
        applyLang(lang === 'id' ? 'en' : 'id');
    });

    /* ---------- Theme ---------- */

    function updateThemeLabel() {
        var dark = doc.getAttribute('data-theme') === 'dark';
        var btn = document.getElementById('theme-toggle');
        btn.setAttribute('aria-label', dark ? t('ui.themeToLight') : t('ui.themeToDark'));
        btn.setAttribute('aria-pressed', String(dark));
    }

    document.getElementById('theme-toggle').addEventListener('click', function () {
        var next = doc.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        doc.setAttribute('data-theme', next);
        try { localStorage.setItem('theme', next); } catch (e) { /* private mode */ }
        updateThemeLabel();
        document.dispatchEvent(new CustomEvent('site:theme'));
    });

    applyLang(doc.getAttribute('data-lang-pending') === 'id' ? 'id' : 'en');
    doc.removeAttribute('data-lang-pending');

    /* ---------- Hero status bar: hand the CSS animation over to classes ---------- */

    var heroBar = document.querySelector('.statusbar-hero');
    function settleHero() {
        var items = heroBar.querySelectorAll('li');
        items.forEach(function (li, i) {
            li.classList.add(i === items.length - 1 ? 'is-done' : 'is-past');
        });
        heroBar.classList.add('settled');
    }
    setTimeout(settleHero, reduceMotion.matches ? 0 : 2400);

    /* ---------- Scroll story ---------- */

    var track = document.getElementById('story-track');
    var steps = Array.prototype.slice.call(track.querySelectorAll('.step'));
    var barList = document.getElementById('story-bar');
    var barItems = Array.prototype.slice.call(barList.querySelectorAll('li'));
    var progress = document.querySelector('.story-progress');
    var tags = Array.prototype.slice.call(document.querySelectorAll('#desk-tags li'));
    var countEl = document.getElementById('desk-count');
    var lastStage = barItems.length - 1;
    var stage = -1;

    function setStage(i) {
        if (i === stage) return;
        stage = i;
        steps.forEach(function (s, n) {
            s.classList.toggle('is-active', n === i);
            s.classList.toggle('is-seen', n < i);
        });
        barItems.forEach(function (b, n) {
            b.classList.toggle('is-past', n < i);
            b.classList.toggle('is-current', n === i && i < lastStage);
            b.classList.toggle('is-done', n === i && i === lastStage);
            if (n === i) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
        });
        var active = barItems[i];
        if (barList.scrollWidth > barList.clientWidth) {
            barList.scrollTo({ left: Math.max(0, active.offsetLeft - 16), behavior: reduceMotion.matches ? 'auto' : 'smooth' });
        }
        var count = 0;
        tags.forEach(function (tag) {
            var st = Number(tag.getAttribute('data-stage'));
            var show = st <= i;
            tag.hidden = !show;
            tag.classList.toggle('is-new', st === i);
            if (show) count++;
        });
        countEl.textContent = count;
    }

    function updateStory(vh) {
        var r = track.getBoundingClientRect();
        var line = vh * 0.55;
        var p = Math.min(1, Math.max(0, (line - r.top) / r.height));
        progress.style.setProperty('--p', p.toFixed(4));
        var idx = 0;
        for (var n = 0; n < steps.length; n++) {
            if (steps[n].getBoundingClientRect().top < line) idx = n;
        }
        setStage(idx);
    }

    /* ---------- Project stack ---------- */

    var cards = Array.prototype.slice.call(document.querySelectorAll('.project'));
    var stickyTops = [];
    function measureCards() {
        stickyTops = cards.map(function (c) { return parseFloat(getComputedStyle(c).top) || 0; });
    }

    function updateStack() {
        var flat = window.innerWidth <= 900 || reduceMotion.matches;
        cards.forEach(function (c, i) {
            var next = cards[i + 1];
            if (flat || !next) { c.style.setProperty('--cover', '0'); return; }
            var h = c.offsetHeight || 1;
            var gap = next.getBoundingClientRect().top - stickyTops[i];
            var p = Math.min(1, Math.max(0, 1 - gap / h));
            c.style.setProperty('--cover', p.toFixed(3));
        });
    }

    /* ---------- Nav state ---------- */

    var nav = document.querySelector('.nav');
    var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-links a'));
    var sectionMap = { work: 'work', helpdesk: 'work', projects: 'projects', now: 'projects', skills: 'about', about: 'about', contact: 'contact' };
    var sections = Array.prototype.slice.call(document.querySelectorAll('main > section[id]'));

    function updateNav() {
        nav.classList.toggle('is-scrolled', window.scrollY > 8);
        var current = null;
        for (var i = 0; i < sections.length; i++) {
            if (sections[i].getBoundingClientRect().top < 140) current = sectionMap[sections[i].id] || null;
        }
        navLinks.forEach(function (a) {
            var on = current && a.getAttribute('href') === '#' + current;
            a.classList.toggle('is-current', !!on);
            if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
        });
    }

    var ticking = false;
    function frame() {
        ticking = false;
        var vh = window.innerHeight;
        updateStory(vh);
        updateStack();
        updateNav();
    }
    function requestFrame() {
        if (!ticking) { ticking = true; window.requestAnimationFrame(frame); }
    }
    window.addEventListener('scroll', requestFrame, { passive: true });
    window.addEventListener('resize', function () { measureCards(); requestFrame(); });
    measureCards();
    frame();

    /* ---------- Certificate lightbox ---------- */

    var lightbox = document.getElementById('lightbox');
    var lightboxImg = document.getElementById('lightbox-img');
    document.querySelectorAll('.cert').forEach(function (btn) {
        btn.addEventListener('click', function () {
            lightboxImg.src = btn.getAttribute('data-full');
            lightboxImg.alt = btn.querySelector('span').textContent;
            if (typeof lightbox.showModal === 'function') lightbox.showModal();
            else window.open(btn.getAttribute('data-full'), '_blank', 'noopener');
        });
    });
    lightbox.addEventListener('click', function (e) { if (e.target === lightbox) lightbox.close(); });

    /* ---------- Contact: Turnstile, reveal and form ---------- */

    var cfg = window.SITE_CONFIG || {};
    var api = String(cfg.contactApi || '').replace(/\/+$/, '');
    var siteKey = String(cfg.turnstileSiteKey || '');
    var contact = document.getElementById('contact');
    var form = document.getElementById('contact-form');
    var sendBtn = document.getElementById('send-btn');
    var formStatus = document.getElementById('form-status');
    var revealStatus = document.getElementById('reveal-status');
    var revealWidget = document.getElementById('reveal-widget');
    var formWidget = document.getElementById('form-widget');
    var revealList = document.getElementById('reveal-list');
    var configured = /^https:\/\//.test(api) && siteKey.length > 0;

    var formToken = '';
    var formSeenAt = 0;
    var revealDone = false;
    var revealId = null;
    var formId = null;

    function setStatus(el, msg, kind) {
        el.textContent = msg || '';
        el.classList.toggle('is-error', kind === 'error');
        el.classList.toggle('is-ok', kind === 'ok');
    }

    if (!configured) {
        contact.classList.add('is-unconfigured');
        document.getElementById('contact-setup').hidden = false;
    }

    new IntersectionObserver(function (entries, obs) {
        if (entries[0].isIntersecting) { formSeenAt = Date.now(); obs.disconnect(); }
    }).observe(form);

    function widgetOptions(extra) {
        var o = {
            sitekey: siteKey,
            theme: doc.getAttribute('data-theme') === 'dark' ? 'dark' : 'light',
            language: lang,
            appearance: 'always'
        };
        for (var k in extra) o[k] = extra[k];
        return o;
    }

    function renderReveal() {
        if (revealDone) return;
        if (revealId !== null) window.turnstile.remove(revealId);
        revealId = window.turnstile.render(revealWidget, widgetOptions({
            action: 'reveal',
            callback: reveal,
            'error-callback': function () { setStatus(revealStatus, t('msg.checkFailed'), 'error'); }
        }));
    }

    function renderForm() {
        if (formId !== null) window.turnstile.remove(formId);
        formToken = '';
        formId = window.turnstile.render(formWidget, widgetOptions({
            action: 'contact',
            callback: function (token) { formToken = token; },
            'expired-callback': function () { formToken = ''; },
            'error-callback': function () { formToken = ''; }
        }));
    }

    function renderWidgets() { renderReveal(); renderForm(); }

    var turnstileRequested = false;
    function loadTurnstile() {
        if (turnstileRequested) return;
        turnstileRequested = true;
        window.onTurnstileReady = renderWidgets;
        var s = document.createElement('script');
        s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=onTurnstileReady';
        s.async = true;
        s.onerror = function () {
            setStatus(revealStatus, t('msg.checkFailed'), 'error');
            setStatus(formStatus, t('msg.checkFailed'), 'error');
        };
        document.head.appendChild(s);
    }

    if (configured) {
        new IntersectionObserver(function (entries, obs) {
            if (entries[0].isIntersecting) { loadTurnstile(); obs.disconnect(); }
        }, { rootMargin: '800px 0px' }).observe(contact);

        var rerender = function () { if (window.turnstile) renderWidgets(); };
        document.addEventListener('site:theme', rerender);
        document.addEventListener('site:lang', rerender);
    }

    function postJSON(path, body) {
        return fetch(api + path, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
        });
    }

    function formatPhone(digits) {
        var m = digits.match(/^(62)(\d{3})(\d{4})(\d+)$/);
        return m ? '+' + m[1] + ' ' + m[2] + ' ' + m[3] + ' ' + m[4] : '+' + digits;
    }

    function reveal(token) {
        setStatus(revealStatus, t('msg.revealing'));
        postJSON('/reveal', { token: token }).then(function (r) {
            if (r.status === 429) throw new Error('tooMany');
            if (!r.ok) throw new Error('failed');
            return r.json();
        }).then(function (d) {
            var email = String(d.email || '');
            var digits = String(d.whatsapp || '').replace(/\D/g, '');
            var cvUrl = String(d.cvUrl || '');
            var emailLink = document.getElementById('email-link');
            var waLink = document.getElementById('wa-link');
            var cvLink = document.getElementById('cv-link');
            if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { emailLink.href = 'mailto:' + email; emailLink.textContent = email; }
            if (digits) { waLink.href = 'https://wa.me/' + digits; waLink.textContent = formatPhone(digits); }
            if (cvUrl.indexOf(api + '/cv?') === 0) cvLink.href = cvUrl; else cvLink.parentNode.hidden = true;
            revealDone = true;
            revealList.hidden = false;
            revealWidget.hidden = true;
            if (revealId !== null) { window.turnstile.remove(revealId); revealId = null; }
            setStatus(revealStatus, '');
        }).catch(function (err) {
            setStatus(revealStatus, t(err.message === 'tooMany' ? 'msg.tooMany' : 'msg.revealFailed'), 'error');
            if (window.turnstile && revealId !== null) window.turnstile.reset(revealId);
        });
    }

    function markInvalid(el, bad) {
        if (bad) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid');
        return bad;
    }

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!configured) { setStatus(formStatus, t('contact.setup'), 'error'); return; }

        var name = form.elements.name.value.trim();
        var email = form.elements.email.value.trim();
        var message = form.elements.message.value.trim();
        var bad = false;
        bad = markInvalid(form.elements.name, name.length < 1 || name.length > 100) || bad;
        bad = markInvalid(form.elements.email, !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 200) || bad;
        bad = markInvalid(form.elements.message, message.length < 10 || message.length > 4000) || bad;
        if (bad) { setStatus(formStatus, t('msg.invalid'), 'error'); return; }
        if (!formToken) { setStatus(formStatus, t('msg.needCheck'), 'error'); return; }

        sendBtn.disabled = true;
        sendBtn.textContent = t('msg.sending');
        setStatus(formStatus, '');

        postJSON('/contact', {
            name: name,
            email: email,
            message: message,
            website: form.elements.website.value,
            elapsed: formSeenAt ? Date.now() - formSeenAt : 0,
            lang: lang,
            token: formToken
        }).then(function (r) {
            if (r.ok) {
                setStatus(formStatus, t('msg.sent'), 'ok');
                form.reset();
                return;
            }
            setStatus(formStatus, t(r.status === 429 ? 'msg.tooMany' : r.status === 400 ? 'msg.invalid' : 'msg.failed'), 'error');
        }).catch(function () {
            setStatus(formStatus, t('msg.failed'), 'error');
        }).then(function () {
            sendBtn.disabled = false;
            sendBtn.innerHTML = textFor(sendBtn);
            formToken = '';
            if (window.turnstile && formId !== null) window.turnstile.reset(formId);
        });
    });
})();
