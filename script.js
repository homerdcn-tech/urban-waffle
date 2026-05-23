/* ============================================================
   LUXE INTERIORS — script.js
   ============================================================ */

'use strict';

/* ---- UTILITY ---- */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

/* ============================================================
   NAVBAR — sticky + active link + mobile toggle
   ============================================================ */
const navbar   = $('#navbar');
const navToggle = $('#navToggle');
const navLinks  = $('#navLinks');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
  backToTop.classList.toggle('visible', window.scrollY > 500);
}, { passive: true });

navToggle.addEventListener('click', () => {
  const open = navToggle.classList.toggle('open');
  navLinks.classList.toggle('open', open);
  navToggle.setAttribute('aria-expanded', open);
});

// Close mobile menu on link click
$$('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navToggle.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// Active nav link on scroll
const sections = $$('section[id]');

const updateActiveLink = () => {
  const scrollY = window.scrollY;
  sections.forEach(section => {
    const top    = section.offsetTop - 100;
    const bottom = top + section.offsetHeight;
    const id     = section.getAttribute('id');
    const link   = $(`.nav-link[href="#${id}"]`);
    if (link) link.classList.toggle('active', scrollY >= top && scrollY < bottom);
  });
};

window.addEventListener('scroll', updateActiveLink, { passive: true });
updateActiveLink();

/* ============================================================
   FADE-IN ON SCROLL — IntersectionObserver
   ============================================================ */
const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger sibling cards (only within grid containers)
      const parent = entry.target.closest('.services-grid, .portfolio-grid, .stats-grid');
      const siblings = parent ? $$('.fade-in', parent) : [];
      const delay = siblings.length ? siblings.indexOf(entry.target) * 80 : 0;
      setTimeout(() => entry.target.classList.add('visible'), delay);
      fadeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

$$('.fade-in').forEach(el => fadeObserver.observe(el));

/* ============================================================
   ANIMATED STATS COUNTER
   ============================================================ */
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el     = entry.target;
    const target = +el.dataset.target;
    const duration = 1800;
    const step   = 16;
    const increment = target / (duration / step);
    let current = 0;

    const tick = () => {
      current = Math.min(current + increment, target);
      el.textContent = Math.round(current);
      if (current < target) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
    counterObserver.unobserve(el);
  });
}, { threshold: 0.5 });

$$('.stat-number').forEach(el => counterObserver.observe(el));

/* ============================================================
   PORTFOLIO FILTER
   ============================================================ */
const filterBtns  = $$('.filter-btn');
const portfolioItems = $$('.portfolio-item');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;

    portfolioItems.forEach(item => {
      const match = filter === 'all' || item.dataset.category === filter;
      item.classList.toggle('hidden', !match);
    });
  });
});

/* ============================================================
   LIGHTBOX
   ============================================================ */
const lightbox      = $('#lightbox');
const lightboxImg   = $('#lightboxImg');
const lightboxCaption = $('#lightboxCaption');
const lightboxClose = $('#lightboxClose');
const lightboxPrev  = $('#lightboxPrev');
const lightboxNext  = $('#lightboxNext');

let lightboxImages  = [];
let lightboxIndex   = 0;

const openLightbox = (index) => {
  lightboxIndex = index;
  const { src, alt } = lightboxImages[index];
  lightboxImg.src  = src;
  lightboxImg.alt  = alt;
  lightboxCaption.textContent = alt;
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
};

const closeLightbox = () => {
  lightbox.classList.remove('active');
  document.body.style.overflow = '';
};

const showLightboxImage = (index) => {
  lightboxIndex = (index + lightboxImages.length) % lightboxImages.length;
  const { src, alt } = lightboxImages[lightboxIndex];
  lightboxImg.style.opacity = '0';
  setTimeout(() => {
    lightboxImg.src = src;
    lightboxImg.alt = alt;
    lightboxCaption.textContent = alt;
    lightboxImg.style.opacity = '1';
  }, 200);
};

// Build image list from visible portfolio items
const buildLightboxImages = () => {
  lightboxImages = portfolioItems
    .filter(item => !item.classList.contains('hidden'))
    .map(item => {
      const img = item.querySelector('img');
      const title = item.querySelector('h4')?.textContent || '';
      return { src: img.src, alt: title };
    });
};

// Attach zoom buttons
portfolioItems.forEach((item, i) => {
  const zoomBtn = item.querySelector('.portfolio-zoom');
  zoomBtn?.addEventListener('click', () => {
    buildLightboxImages();
    const visibleItems = portfolioItems.filter(p => !p.classList.contains('hidden'));
    const idx = visibleItems.indexOf(item);
    openLightbox(idx >= 0 ? idx : 0);
  });
});

lightboxClose.addEventListener('click', closeLightbox);
lightboxPrev.addEventListener('click', () => showLightboxImage(lightboxIndex - 1));
lightboxNext.addEventListener('click', () => showLightboxImage(lightboxIndex + 1));

lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });

document.addEventListener('keydown', e => {
  if (!lightbox.classList.contains('active')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft')  showLightboxImage(lightboxIndex - 1);
  if (e.key === 'ArrowRight') showLightboxImage(lightboxIndex + 1);
});

/* ============================================================
   TESTIMONIALS SLIDER
   ============================================================ */
const track     = $('#testimonialsTrack');
const sliderPrev = $('#sliderPrev');
const sliderNext = $('#sliderNext');
const dotsWrap  = $('#sliderDots');
const cards     = $$('.testimonial-card', track);

let currentSlide = 0;
let autoplayTimer;

// Create dots
cards.forEach((_, i) => {
  const dot = document.createElement('button');
  dot.className = 'slider-dot' + (i === 0 ? ' active' : '');
  dot.setAttribute('aria-label', `Slide ${i + 1}`);
  dot.addEventListener('click', () => goToSlide(i));
  dotsWrap.appendChild(dot);
});

const goToSlide = (n) => {
  currentSlide = (n + cards.length) % cards.length;
  track.style.transform = `translateX(-${currentSlide * 100}%)`;
  $$('.slider-dot', dotsWrap).forEach((d, i) => d.classList.toggle('active', i === currentSlide));
  resetAutoplay();
};

const resetAutoplay = () => {
  clearInterval(autoplayTimer);
  autoplayTimer = setInterval(() => goToSlide(currentSlide + 1), 5500);
};

sliderPrev.addEventListener('click', () => goToSlide(currentSlide - 1));
sliderNext.addEventListener('click', () => goToSlide(currentSlide + 1));
resetAutoplay();

// Pause on hover
track.addEventListener('mouseenter', () => clearInterval(autoplayTimer));
track.addEventListener('mouseleave', resetAutoplay);

// Touch/swipe support
let touchStartX = 0;
track.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].clientX; }, { passive: true });
track.addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(dx) > 40) goToSlide(dx < 0 ? currentSlide + 1 : currentSlide - 1);
}, { passive: true });

/* ============================================================
   CONTACT FORM — FormSubmit + fetch()
   ============================================================ */
const form       = $('#contactForm');
const submitBtn  = $('#submitBtn');
const btnText    = submitBtn.querySelector('.btn-text');
const btnLoader  = submitBtn.querySelector('.btn-loader');
const formMsg    = $('#formMessage');

// FormSubmit endpoint — replace with your email
const FORM_EMAIL = 'homer.decena@gmail.com';

const validateField = (input) => {
  const errorEl = $(`#${input.id}Error`);
  if (!errorEl) return true;

  let msg = '';
  if (!input.value.trim()) {
    msg = 'This field is required.';
  } else if (input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)) {
    msg = 'Please enter a valid email address.';
  }

  errorEl.textContent = msg;
  input.classList.toggle('error', !!msg);
  return !msg;
};

['name', 'email', 'message'].forEach(id => {
  const input = $(`#${id}`);
  if (input) input.addEventListener('blur', () => validateField(input));
  if (input) input.addEventListener('input', () => { if (input.classList.contains('error')) validateField(input); });
});

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  // Validate required fields
  const nameValid    = validateField($('#name'));
  const emailValid   = validateField($('#email'));
  const messageValid = validateField($('#message'));
  if (!nameValid || !emailValid || !messageValid) return;

  // Show loading state
  btnText.hidden = true;
  btnLoader.hidden = false;
  submitBtn.disabled = true;
  formMsg.hidden = true;
  formMsg.className = 'form-message';

  try {
    const data = new FormData(form);
    data.append('_subject', `New Enquiry from ${$('#name').value} — Luxe Interiors`);
    data.append('_captcha', 'false');
    data.append('_template', 'table');

    const res = await fetch(`https://formsubmit.co/${FORM_EMAIL}`, {
      method: 'POST',
      body: data,
      headers: { Accept: 'application/json' },
    });

    if (res.ok) {
      formMsg.textContent = '✓ Thank you! Your enquiry has been sent. We\'ll be in touch within 24 hours.';
      formMsg.classList.add('success');
      form.reset();
    } else {
      throw new Error('Server returned ' + res.status);
    }
  } catch {
    formMsg.textContent = '✕ Something went wrong. Please try again or email us directly at hello@luxeinteriors.co.uk';
    formMsg.classList.add('error');
  } finally {
    btnText.hidden = false;
    btnLoader.hidden = true;
    submitBtn.disabled = false;
    formMsg.hidden = false;
  }
});

/* ============================================================
   BACK TO TOP
   ============================================================ */
const backToTop = $('#backToTop');
backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
