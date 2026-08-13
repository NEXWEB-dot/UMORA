/* ============================================================
   UMORA — JavaScript v2
   Hero switcher, filters, scroll reveal, nav, interactions
   ============================================================ */

'use strict';

// ── NAV SCROLL ────────────────────────────────────────────────
const nav = document.getElementById('main-nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

// ── HAMBURGER / MOBILE NAV ────────────────────────────────────
const hamburger  = document.getElementById('hamburger');
const mobileNav  = document.getElementById('mobile-nav');
const mobileClose = document.getElementById('mobile-close');

function openMobileNav() {
  hamburger.classList.add('open');
  mobileNav.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeMobileNav() {
  hamburger.classList.remove('open');
  mobileNav.classList.remove('open');
  document.body.style.overflow = '';
}

hamburger.addEventListener('click', () => {
  mobileNav.classList.contains('open') ? closeMobileNav() : openMobileNav();
});
mobileClose.addEventListener('click', closeMobileNav);
document.querySelectorAll('.mobile-nav-link').forEach(l => l.addEventListener('click', closeMobileNav));

// ── HERO IMAGE SWITCHER ───────────────────────────────────────
const heroImg     = document.getElementById('hero-img');
const heroTagName = document.querySelector('.hit-name');
const thumbBtns   = document.querySelectorAll('.thumb-btn');

thumbBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    if (btn.classList.contains('active')) return;

    // Fade out
    heroImg.classList.add('switching');

    setTimeout(() => {
      heroImg.src = btn.dataset.img;
      heroImg.alt = btn.dataset.name + ' — UMORA';
      if (heroTagName) heroTagName.textContent = btn.dataset.name;
      heroImg.classList.remove('switching');
    }, 300);

    thumbBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  });
});

// ── PRODUCT FILTER TABS ───────────────────────────────────────
const filterTabs  = document.querySelectorAll('.filter-tab');
const productCards = document.querySelectorAll('.product-card');

filterTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    filterTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    const filter = tab.dataset.filter;

    productCards.forEach(card => {
      const cat = card.dataset.cat;
      if (filter === 'all' || cat === filter) {
        card.classList.remove('hidden');
        // Re-trigger reveal animation
        card.classList.remove('visible');
        setTimeout(() => card.classList.add('visible'), 30);
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// ── SCROLL REVEAL ─────────────────────────────────────────────
const revealObserver = new IntersectionObserver(
  entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        revealObserver.unobserve(e.target);
      }
    });
  },
  { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
);

// Sections to auto-reveal
const revealSelectors = [
  '.hero-eyebrow', '.hero-title', '.hero-desc',
  '.hero-ctas', '.hero-trust', '.hero-right',
  '.section-header', '.coll-card', '.product-card',
  '.process-step', '.about-visual', '.about-text',
  '.af-item', '.cw-swatch', '.bn-block',
  '.oc-content', '.quote-section .qs-inner',
];

revealSelectors.forEach(sel => {
  document.querySelectorAll(sel).forEach((el, i) => {
    el.classList.add('reveal');
    // Stagger cards
    if (sel === '.product-card' || sel === '.coll-card' || sel === '.cw-swatch') {
      el.style.transitionDelay = `${i * 0.08}s`;
    }
    revealObserver.observe(el);
  });
});

// ── HERO PARALLAX ────────────────────────────────────────────
const heroBgText = document.querySelector('.hero-bg-text');
if (heroBgText) {
  window.addEventListener('scroll', () => {
    heroBgText.style.transform = `translateY(${window.scrollY * 0.22}px)`;
  }, { passive: true });
}

// ── PRODUCT CARD TILT ────────────────────────────────────────
if (window.matchMedia('(pointer: fine)').matches) {
  document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r  = card.getBoundingClientRect();
      const dx = ((e.clientX - r.left) / r.width  - 0.5) * 6;
      const dy = ((e.clientY - r.top)  / r.height - 0.5) * 6;
      card.style.transform = `translateY(-4px) rotateX(${-dy}deg) rotateY(${dx}deg)`;
      card.style.perspective = '800px';
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.perspective = '';
    });
  });
}

// ── SMOOTH SCROLL ─────────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 72;
    window.scrollTo({ top: target.offsetTop - navH, behavior: 'smooth' });
  });
});

// ── AUTO-CYCLE HERO IMAGES ────────────────────────────────────
let heroIndex = 0;
setInterval(() => {
  heroIndex = (heroIndex + 1) % thumbBtns.length;
  thumbBtns[heroIndex].click();
}, 4000);
