// script.js — Albert Venture Design (performance-tuned)
'use strict';

const navLinks      = document.querySelectorAll('.nav-pill a');
const serviceCards  = document.querySelectorAll('.service-card');
const magneticItems = document.querySelectorAll('.magnetic, .button, .see-work, .about-pill');
const reduceMotion  = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

document.documentElement.classList.add('has-js');

// ─── Utility ──────────────────────────────────────────────────────────────────
const getNumberParts = (text) => {
  const match = String(text).trim().match(/^([0-9]+(?:\.[0-9]+)?)(.*)$/);
  if (!match) return null;
  return { value: Number(match[1]), suffix: match[2] || '', decimals: match[1].includes('.') ? 1 : 0 };
};

// ─── Counter fallback (no GSAP) ───────────────────────────────────────────────
const animateCountersFallback = () => {
  const counters = document.querySelectorAll('[data-count], .metric-line strong, .glass-card > strong, .case-metrics strong');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting || entry.target.dataset.done) return;
      entry.target.dataset.done = 'true';
      const explicit = entry.target.dataset.count;
      const parts = explicit
        ? { value: Number(explicit), suffix: '', decimals: 0 }
        : getNumberParts(entry.target.textContent);
      if (!parts || Number.isNaN(parts.value)) return;
      const t0 = performance.now();
      const dur = 1200;
      const tick = (now) => {
        const p = Math.min((now - t0) / dur, 1);
        const e = 1 - Math.pow(1 - p, 3);
        entry.target.textContent = `${(parts.value * e).toFixed(parts.decimals)}${parts.suffix}`;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }, { threshold: 0.45 });
  counters.forEach((c) => io.observe(c));
};

// ─── Magnetic — RAF-throttled (was firing on EVERY pointermove) ───────────────
const initMagnetic = () => {
  if (reduceMotion) return;
  magneticItems.forEach((item) => {
    let raf = null;
    let latestEvent = null;

    item.addEventListener('pointermove', (e) => {
      latestEvent = e;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = null;
        const ev = latestEvent;
        const r = item.getBoundingClientRect();
        const x = (ev.clientX - r.left - r.width  / 2) * 0.16;
        const y = (ev.clientY - r.top  - r.height / 2) * 0.16;
        item.style.transform = `translate3d(${x}px,${y}px,0)`;
        if (item.classList.contains('button-hot')) {
          item.style.boxShadow = '0 0 46px rgba(255,74,24,.5),inset 0 1px 0 rgba(255,255,255,.24)';
        }
      });
    });

    item.addEventListener('pointerleave', () => {
      if (raf) { cancelAnimationFrame(raf); raf = null; }
      item.style.transform = 'translate3d(0,0,0)';
      item.style.boxShadow = '';
    });
  });
};

// ─── Card cursor glow — RAF-throttled ────────────────────────────────────────
const initCursorGlow = () => {
  serviceCards.forEach((card) => {
    let raf = null;
    let lx = 0, ly = 0;
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      lx = ((e.clientX - r.left) / r.width)  * 100;
      ly = ((e.clientY - r.top)  / r.height) * 100;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = null;
        card.style.setProperty('--mx', `${lx}%`);
        card.style.setProperty('--my', `${ly}%`);
      });
    });
  });
};

// ─── Background videos ────────────────────────────────────────────────────────
const initBackgroundVideos = () => {
  document.querySelectorAll('video[autoplay]').forEach((video) => {
    video.muted = true;
    video.setAttribute('muted', '');
    const play = () => video.play().catch(() => {});
    if (video.readyState >= 2) play();
    else video.addEventListener('canplay', play, { once: true });
  });
};

// ─── Consultation form ────────────────────────────────────────────────────────
const initConsultationForm = () => {
  const form         = document.querySelector('.consultation-form');
  const confirmation = document.querySelector('.booking-confirmation');
  if (!form || !confirmation) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd   = new FormData(form);
    const name = fd.get('name') || 'there';
    const date = fd.get('date');
    const time = fd.get('time');
    const slot = date && time ? ` for ${date} at ${time}` : '';
    confirmation.textContent = `Thanks, ${name}. Your consultation request is booked${slot}. Our team will call you shortly.`;
    confirmation.classList.add('is-visible');
    form.reset();
    confirmation.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
  });
};

// ─── Smooth scroll — distance-adaptive duration, expo-out easing ─────────────
// Short jumps (< 400px) feel instant; long jumps feel cinematic.
const easeOutExpo = (t) => t === 1 ? 1 : 1 - Math.pow(2, -10 * t);

const smoothScrollTo = (targetTop, dur) => {
  if (reduceMotion) { window.scrollTo(0, targetTop); return; }
  const startTop = window.scrollY;
  const dist     = Math.abs(targetTop - startTop);
  // Auto-duration: 600ms minimum, scales with distance up to 1000ms
  const duration = dur ?? Math.min(600 + dist * 0.18, 1000);
  const t0       = performance.now();
  const step = (now) => {
    const p = Math.min((now - t0) / duration, 1);
    window.scrollTo(0, startTop + (targetTop - startTop) * easeOutExpo(p));
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
};

const getScrollTopForTarget = (el) => {
  if (!el) return 0;
  if (el.id === 'home') return 0;
  return Math.max(0, el.getBoundingClientRect().top + window.scrollY);
};

// ─── Navigation ───────────────────────────────────────────────────────────────
const initNavigation = () => {
  navLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      const id     = link.getAttribute('href');
      const target = id && document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      // No explicit duration — adaptive auto-duration kicks in
      smoothScrollTo(getScrollTopForTarget(target));
      history.pushState(null, '', id);
    });
  });

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) =>
          link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`)
        );
      });
    },
    { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
  );
  document.querySelectorAll('main[id], section[id]').forEach((s) => io.observe(s));
};

// ─── Reveal fallback (no GSAP) ────────────────────────────────────────────────
const initFallbackReveals = () => {
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('in-view'); }),
    { threshold: 0.12 }
  );
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
};

// ─── GSAP animations — performance-tuned ─────────────────────────────────────
// KEY CHANGES vs original:
//   • filter:blur() removed from ALL animations (most expensive property — forced layout+paint)
//   • CSS-variable scrub animations removed (--section-glow, --footer-glow, --hero-glow)
//     They ran on EVERY scroll tick and triggered full style-recalculation across the page
//   • repeat:-1 hero-glow removed (replaced by CSS animation in styles.css)
//   • clipPath removed from case card (forces repaint)
//   • pointermove RAF-throttled (see initMagnetic / initCursorGlow)
//   • Single ScrollTrigger.refresh() at load
//   • limitCallbacks + ignoreMobileResize enabled
const initGsapAnimations = () => {
  if (!window.gsap || !window.ScrollTrigger || reduceMotion) {
    initFallbackReveals();
    animateCountersFallback();
    return;
  }

  const gsap          = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;

  gsap.config({ nullTargetWarn: false });
  ScrollTrigger.config({ limitCallbacks: true, ignoreMobileResize: true });
  gsap.registerPlugin(ScrollTrigger);

  // Normalise scroll across browsers/devices — eliminates mobile stutter
  // and makes scroll-triggered animations advance at a consistent rate.
  ScrollTrigger.normalizeScroll({ allowNestedScroll: true, momentum: (self) => Math.min(4, self.velocityY / 1000) });

  // Word splits — hero + section titles
  if (window.SplitType) {
    document.querySelectorAll('#hero-title, .section-title, .footer-inner h2').forEach((el) =>
      new window.SplitType(el, { types: 'words', wordClass: 'split-word' })
    );
  }

  // ── Hero entrance (opacity + y only — no blur)
  const heroWords = document.querySelectorAll('#hero-title .split-word');
  gsap.timeline({ defaults: { ease: 'power3.out' } })
    .from('.brand, .nav-pill, .menu-button',
      { y: -20, opacity: 0, duration: 0.65, stagger: 0.07 })
    .from('.eyebrow',
      { y: 16, opacity: 0, duration: 0.6 }, '-=0.34')
    .from(heroWords.length ? heroWords : '#hero-title',
      { y: 40, opacity: 0, duration: 0.85, stagger: 0.036 }, '-=0.26')
    .from('.title-lockup > p, .intro',
      { y: 22, opacity: 0, duration: 0.65, stagger: 0.07 }, '-=0.48')
    .from('.cta-row .button',
      { y: 18, opacity: 0, duration: 0.6,  stagger: 0.07 }, '-=0.38')
    .from('.metric-card, .side-panel > *, .social-stack a, .manifesto',
      { y: 24, opacity: 0, duration: 0.7,  stagger: 0.042 }, '-=0.32');

  // ── Hero video parallax (compositor-only: transform)
  gsap.to('.hero-video', {
    yPercent: -6,
    ease: 'none',
    scrollTrigger: { trigger: '.hero-shell', start: 'top top', end: 'bottom top', scrub: 1.5 },
  });

  // ── Section reveals — NO blur, NO CSS-variable scrub
  document.querySelectorAll('.section').forEach((section) => {
    const titleWords  = section.querySelectorAll('.section-title .split-word');
    const revealItems = section.querySelectorAll(
      '.section-kicker, .lead, .mini-proof span, .showcase-copy, .service-card, .process-step, .case-copy > p, .case-copy .button, .testimonial-card, .planner-card'
    );

    gsap.from(titleWords.length ? titleWords : section.querySelectorAll('.section-title'), {
      y: 36, opacity: 0, duration: 0.8, stagger: 0.028, ease: 'power3.out', immediateRender: false,
      scrollTrigger: { trigger: section, start: 'top 76%', once: true },
    });

    if (revealItems.length) {
      gsap.from(revealItems, {
        y: 32, opacity: 0, duration: 0.72, stagger: 0.05, ease: 'power3.out', immediateRender: false,
        scrollTrigger: { trigger: section, start: 'top 73%', once: true },
      });
    }
    // --section-glow scrub intentionally removed
  });

  // ── About image (scale + opacity only)
  gsap.from('.about-image-frame img', {
    scale: 1.05, opacity: 0, duration: 1.0, ease: 'power3.out', immediateRender: false,
    scrollTrigger: { trigger: '.about-section', start: 'top 74%', once: true },
  });
  gsap.to('.about-image-frame', {
    y: -32, ease: 'none',
    scrollTrigger: { trigger: '.about-section', start: 'top bottom', end: 'bottom top', scrub: 1.2 },
  });

  // ── Services showcase (scale + opacity only)
  gsap.from('.services-showcase img', {
    scale: 1.04, opacity: 0, duration: 0.95, ease: 'power3.out', immediateRender: false,
    scrollTrigger: { trigger: '.services-showcase', start: 'top 80%', once: true },
  });

  // ── Process line
  gsap.to('.process-line span', {
    width: '100%', ease: 'none',
    scrollTrigger: { trigger: '.process-section', start: 'top 72%', end: 'bottom 45%', scrub: 1 },
  });
  document.querySelectorAll('.process-step').forEach((step) => {
    ScrollTrigger.create({
      trigger: step, start: 'top 68%', end: 'bottom 42%',
      toggleClass: { targets: step, className: 'is-active' },
    });
  });

  // ── Case card (opacity + scale only — clipPath removed, forces repaint)
  gsap.from('.case-card', {
    y: 44, opacity: 0, scale: 0.97, duration: 0.95, ease: 'power3.out', immediateRender: false,
    scrollTrigger: { trigger: '.case-section', start: 'top 78%', once: true },
  });
  gsap.from('.dashboard-visual img', {
    opacity: 0, scale: 1.03, duration: 0.95, ease: 'power3.out', immediateRender: false,
    scrollTrigger: { trigger: '.case-card', start: 'top 78%', once: true },
  });

  // ── Footer reveals (no blur)
  gsap.from(
    '.site-footer .footer-hero, .site-footer .footer-column, .site-footer .footer-actions, .site-footer .footer-bottom',
    {
      y: 24, opacity: 0, duration: 0.9, stagger: 0.065, ease: 'expo.out', immediateRender: false,
      scrollTrigger: { trigger: '.site-footer', start: 'top 86%', once: true },
    }
  );
  // --footer-glow scrub intentionally removed

  // ── Counters
  document.querySelectorAll('[data-count], .metric-line strong, .glass-card > strong, .case-metrics strong')
    .forEach((counter) => {
      const explicit = counter.dataset.count;
      const parts = explicit
        ? { value: Number(explicit), suffix: '', decimals: 0 }
        : getNumberParts(counter.textContent);
      if (!parts || Number.isNaN(parts.value)) return;
      const proxy = { value: 0 };
      gsap.to(proxy, {
        value: parts.value, duration: 1.3, ease: 'power2.out',
        snap: { value: parts.decimals ? 0.1 : 1 }, immediateRender: false,
        onStart()    { proxy.value = 0; },
        onUpdate()   { counter.textContent = `${proxy.value.toFixed(parts.decimals)}${parts.suffix}`; },
        onComplete() { counter.textContent = `${parts.value.toFixed(parts.decimals)}${parts.suffix}`; },
        scrollTrigger: { trigger: counter, start: 'top 88%', once: true },
      });
    });

  // ── Single refresh after all assets land
  window.addEventListener('load', () => {
    ScrollTrigger.refresh();
    if (window.location.hash) {
      const target = document.querySelector(window.location.hash);
      if (target) window.scrollTo({ top: getScrollTopForTarget(target), behavior: 'auto' });
    }
  }, { once: true });

  document.querySelectorAll('img').forEach((img) => {
    if (!img.complete) img.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
  });
};

// ─── Boot ─────────────────────────────────────────────────────────────────────
initMagnetic();
initCursorGlow();
initBackgroundVideos();
initConsultationForm();
initNavigation();
initGsapAnimations();
