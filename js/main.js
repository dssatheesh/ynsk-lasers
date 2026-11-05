/* ══════════════════════════════════════════════════════════════
   YNSK LASER TECH — site behaviour
   ══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  document.documentElement.classList.remove('no-js');

  /* ────────────────────────────────────────────────────────────
     1. SITE CONFIG — edit here; header, contact block, footer,
        map and RFQ destination all update together.

     ⚠ These details are currently the group manufacturing unit
       (SIXPRO Precision Lasers, Peenya). Replace with YNSK's own
       office address / phone / inboxes before going live.
     ──────────────────────────────────────────────────────────── */
  const SITE = {
    address: [
      'YNSK LASER TECH',
      'Plot No. V30, Property No. 1/V-(30)(AB)',
      'Near SS Weigh Bridge, Chokkasandra',
      'Peenya 2nd Stage, Industrial Area',
      'Bengaluru – 560058, Karnataka, India'
    ],
    phone:     '+91 95385 95335',
    phoneDial: '+919538595335',
    email:     'marketing@sixprolasers.com',   // footer + primary contact
    rfqEmail:  'marketing@sixprolasers.com',   // where quote requests are delivered
    emails: [
      { label: 'Managing Director', addr: 'satheesh_md@sixprolasers.com' },
      { label: 'Design',            addr: 'designs@sixprolasers.com' },
      { label: 'Marketing',         addr: 'marketing@sixprolasers.com' },
      { label: 'Accounts',          addr: 'accounts@sixprolasers.com' }
    ],
    hours:    'Monday – Saturday · 9:00 AM – 7:00 PM',
    mapQuery: '13.0157139,77.5017304',
    mapLink:  'https://maps.app.goo.gl/Wui1opSepR8peHcM9'
  };

  // FormSubmit forwards submissions to SITE.rfqEmail. The first submission
  // from each new origin triggers an activation email that must be clicked.
  const ENDPOINT = 'https://formsubmit.co/ajax/' + SITE.rfqEmail;
  const SEND_TIMEOUT_MS = 12000;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $  = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));
  const esc = (s) => String(s).replace(/[&<>"']/g, c =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* 2. Config → DOM */
  function applyConfig() {
    $$('[data-site="address"]').forEach(el => { el.innerHTML = SITE.address.map(esc).join('<br>'); });
    $$('a[data-site="phone"]').forEach(a => { a.href = 'tel:' + SITE.phoneDial; a.textContent = SITE.phone; });
    $$('a[data-site="email"]').forEach(a => { a.href = 'mailto:' + SITE.email; a.textContent = SITE.email; });
    $$('[data-site="hours"]').forEach(el => { el.textContent = SITE.hours; });
    $$('a[data-site="maplink"]').forEach(a => { a.href = SITE.mapLink; });
    $$('[data-site="emails"]').forEach(el => {
      el.innerHTML = SITE.emails.map(e =>
        '<li><span>' + esc(e.label) + '</span><a href="mailto:' + encodeURI(e.addr) + '">' + esc(e.addr) + '</a></li>'
      ).join('');
    });
    const yr = $('#year');
    if (yr) yr.textContent = new Date().getFullYear();
  }

  /* 3. Header: sticky border, mobile menu, scroll spy */
  function initNav() {
    const hdr = $('#hdr'), burger = $('#burger'), menu = $('#menu');
    const onScroll = () => hdr.classList.toggle('stuck', window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const setOpen = (open) => {
      menu.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    burger.addEventListener('click', () => setOpen(!menu.classList.contains('open')));
    menu.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });

    const links = $$('#menu a[href^="#"]:not(.btn)');
    const secs = links.map(a => document.getElementById(a.hash.slice(1))).filter(Boolean);
    if ('IntersectionObserver' in window) {
      const spy = new IntersectionObserver((ents) => ents.forEach(e => {
        if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.hash === '#' + e.target.id));
      }), { rootMargin: '-45% 0px -50% 0px' });
      secs.forEach(s => spy.observe(s));
    }
  }

  /* 4. Reveal on scroll */
  function initReveal() {
    const items = $$('.reveal');
    items.forEach(el => { if (el.dataset.delay) el.style.setProperty('--d', el.dataset.delay); });
    if (reduced || !('IntersectionObserver' in window)) { items.forEach(el => el.classList.add('in')); return; }
    const io = new IntersectionObserver((ents, obs) => ents.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target); }
    }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    items.forEach(el => io.observe(el));
  }

  /* 5. Counters */
  function initCounters() {
    const run = (el) => {
      const t = parseFloat(el.dataset.count), suf = el.dataset.suffix || '';
      if (reduced) { el.textContent = t + suf; return; }
      const t0 = performance.now(), dur = 1400;
      const step = (now) => {
        const p = Math.min((now - t0) / dur, 1);
        el.textContent = Math.round(t * (1 - Math.pow(1 - p, 4))) + suf;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    const nums = $$('[data-count]');
    if (!('IntersectionObserver' in window)) { nums.forEach(run); return; }
    const io = new IntersectionObserver((ents, obs) => ents.forEach(e => {
      if (e.isIntersecting) { run(e.target); obs.unobserve(e.target); }
    }), { threshold: 0.5 });
    nums.forEach(n => io.observe(n));
  }

  /* 6. Capability tabs (WAI-ARIA tabs pattern) */
  function initTabs() {
    const tabs = $$('[role="tab"]');
    const select = (tab) => {
      tabs.forEach(t => {
        const on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
      });
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => select(t));
      t.addEventListener('keydown', (e) => {
        let n = null;
        if (e.key === 'ArrowRight') n = tabs[(i + 1) % tabs.length];
        if (e.key === 'ArrowLeft')  n = tabs[(i - 1 + tabs.length) % tabs.length];
        if (e.key === 'Home') n = tabs[0];
        if (e.key === 'End')  n = tabs[tabs.length - 1];
        if (n) { e.preventDefault(); select(n); n.focus(); }
      });
    });
  }

  /* 7. Gallery filters + lightbox */
  function initGallery() {
    const tiles = $$('.tile');
    const btns = $$('.filters button');
    btns.forEach(b => b.addEventListener('click', () => {
      btns.forEach(x => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-pressed', String(x === b)); });
      const f = b.dataset.filter;
      tiles.forEach(t => t.classList.toggle('is-hidden', f !== 'all' && t.dataset.cat !== f));
    }));

    const lb = $('#lb'), img = $('#lbImg'), cap = $('#lbCap');
    let list = [], idx = 0, last = null;
    const show = (i) => {
      idx = (i + list.length) % list.length;
      const t = list[idx];
      img.src = t.dataset.full;
      img.alt = t.querySelector('img').alt;
      cap.textContent = t.dataset.cap || '';
    };
    const open = (t) => {
      list = tiles.filter(x => !x.classList.contains('is-hidden'));
      last = document.activeElement;
      show(list.indexOf(t));
      lb.hidden = false;
      requestAnimationFrame(() => lb.classList.add('show'));
      document.body.classList.add('lock');
      $('#lbX').focus();
    };
    const close = () => {
      lb.classList.remove('show');
      document.body.classList.remove('lock');
      setTimeout(() => { lb.hidden = true; img.src = ''; }, reduced ? 0 : 300);
      if (last) last.focus();
    };
    tiles.forEach(t => {
      t.tabIndex = 0;
      t.setAttribute('role', 'button');
      t.setAttribute('aria-label', 'View image: ' + (t.dataset.cap || ''));
      t.addEventListener('click', () => open(t));
      t.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(t); } });
    });
    $('#lbX').addEventListener('click', close);
    $('#lbP').addEventListener('click', () => show(idx - 1));
    $('#lbN').addEventListener('click', () => show(idx + 1));
    lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
    document.addEventListener('keydown', (e) => {
      if (lb.hidden) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') show(idx - 1);
      if (e.key === 'ArrowRight') show(idx + 1);
    });
  }

  /* 8. Testimonial slider */
  function initSlider() {
    const track = $('#slides'), dots = $('#dots');
    if (!track) return;
    const slides = $$('.slide', track);
    let i = 0, timer = null;
    dots.innerHTML = slides.map((_, n) => '<button aria-label="Show testimonial ' + (n + 1) + '"></button>').join('');
    const dotBtns = $$('button', dots);
    const go = (n) => {
      i = (n + slides.length) % slides.length;
      track.style.transform = 'translateX(' + (-100 * i) + '%)';
      dotBtns.forEach((d, k) => d.setAttribute('aria-current', String(k === i)));
      slides.forEach((s, k) => s.setAttribute('aria-hidden', String(k !== i)));
    };
    const auto = () => { if (reduced) return; clearInterval(timer); timer = setInterval(() => go(i + 1), 7000); };
    dotBtns.forEach((d, k) => d.addEventListener('click', () => { go(k); auto(); }));
    $('#prev').addEventListener('click', () => { go(i - 1); auto(); });
    $('#next').addEventListener('click', () => { go(i + 1); auto(); });
    const wrap = track.parentElement;
    wrap.addEventListener('mouseenter', () => clearInterval(timer));
    wrap.addEventListener('mouseleave', auto);
    wrap.addEventListener('focusin', () => clearInterval(timer));
    go(0); auto();
  }

  /* 9. Map — lazy-loaded embed, no API key */
  function initMap() {
    const frame = $('#map');
    if (!frame) return;
    const load = () => { frame.src = 'https://www.google.com/maps?q=' + encodeURIComponent(SITE.mapQuery) + '&output=embed'; };
    if (!('IntersectionObserver' in window)) { load(); return; }
    const io = new IntersectionObserver((ents) => {
      if (ents.some(e => e.isIntersecting)) { load(); io.disconnect(); }
    }, { rootMargin: '300px' });
    io.observe(frame);
  }

  /* 10. RFQ form — validate, POST, fall back to mail client */
  function initForm() {
    const form = $('#rfqForm'), status = $('#status');
    if (!form) return;

    const setErr = (f, msg) => {
      const w = f.closest('.f');
      w.classList.toggle('bad', Boolean(msg));
      const e = $('.err', w); if (e) e.textContent = msg || '';
    };
    const validate = () => {
      let ok = true;
      $$('[required]', form).forEach(f => {
        const v = f.value.trim(); let m = '';
        if (!v) m = 'This field is required.';
        else if (f.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) m = 'Enter a valid email address.';
        else if (f.type === 'tel' && v.replace(/\D/g, '').length < 8) m = 'Enter a valid phone number.';
        setErr(f, m); if (m) ok = false;
      });
      return ok;
    };
    $$('[required]', form).forEach(f => f.addEventListener('input', () => { if (f.value.trim()) setErr(f, ''); }));

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      status.className = 'status'; status.textContent = '';
      if (!validate()) {
        status.className = 'status no';
        status.textContent = 'Please correct the highlighted fields.';
        const bad = $('.f.bad input, .f.bad textarea', form); if (bad) bad.focus();
        return;
      }
      const d = new FormData(form);
      const body = ['name', 'company', 'email', 'phone', 'service', 'material', 'thickness', 'quantity']
        .map(k => k[0].toUpperCase() + k.slice(1) + ': ' + (d.get(k) || '')).join('\n') +
        '\n\nPart details:\n' + (d.get('message') || '');
      const subject = 'YNSK RFQ from ' + (d.get('name') || 'website') + (d.get('company') ? ' (' + d.get('company') + ')' : '');
      const mailto = (note) => {
        window.location.href = 'mailto:' + SITE.rfqEmail + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
        status.className = 'status ok'; status.textContent = note;
      };
      if (location.protocol === 'file:') { mailto('Opening your email app with the enquiry ready to send.'); return; }

      const btn = $('button[type="submit"]', form), html = btn.innerHTML;
      btn.disabled = true; btn.textContent = 'Sending…';
      const ctrl = new AbortController(), timer = setTimeout(() => ctrl.abort(), SEND_TIMEOUT_MS);
      try {
        d.append('_subject', subject);
        d.append('enquiry', body);
        const res = await fetch(ENDPOINT, { method: 'POST', body: d, signal: ctrl.signal, headers: { Accept: 'application/json' } });
        let data = null; try { data = await res.clone().json(); } catch (_) {}
        if (!res.ok) throw new Error('HTTP ' + res.status);
        if (data && String(data.success) === 'false') {
          console.warn('YNSK — RFQ endpoint refused submission:', data.message);
          mailto('Opening your email app with the enquiry ready to send.');
          return;
        }
        form.reset();
        status.className = 'status ok';
        status.textContent = 'Thank you — your request is with our team. We will respond shortly.';
      } catch (err) {
        console.warn('YNSK — RFQ POST failed, falling back to mailto:', err && err.message);
        mailto('We could not reach our server, so your email app has opened with the enquiry ready to send.');
      } finally {
        clearTimeout(timer); btn.disabled = false; btn.innerHTML = html;
      }
    });
  }

  function init() {
    applyConfig(); initNav(); initReveal(); initCounters();
    initTabs(); initGallery(); initSlider(); initMap(); initForm();
  }
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', init) : init();
})();
