document.addEventListener('DOMContentLoaded', () => {
  // Mobile menu toggle
  const navToggle = document.getElementById('navToggle');
  const menu = document.getElementById('menu');
  if (navToggle && menu) {
    navToggle.addEventListener('click', () => {
      const open = menu.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(open));
    });
  }

  // Smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      const target = id && document.querySelector(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        menu && menu.classList.remove('open');
        navToggle && navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  });

  // Pricing billing toggle
  const toggles = document.querySelectorAll('.billing-toggle .toggle');
  const priceEls = document.querySelectorAll('.price');
  function setBilling(mode) {
    toggles.forEach(t => t.classList.toggle('active', t.dataset.billing === mode));
    priceEls.forEach(el => {
      const val = el.getAttribute(mode === 'annual' ? 'data-annual' : 'data-monthly');
      if (val) el.textContent = val;
    });
  }
  toggles.forEach(btn => btn.addEventListener('click', () => setBilling(btn.dataset.billing)));
  // default monthly
  setBilling('monthly');

  // CTA form
  const ctaForm = document.querySelector('.cta-form');
  if (ctaForm) {
    ctaForm.addEventListener('submit', () => {
      const btn = ctaForm.querySelector('button[type="submit"]');
      const email = ctaForm.querySelector('input[type="email"]');
      if (btn) { btn.disabled = true; btn.textContent = 'Submitting...'; }
      setTimeout(() => {
        if (btn) { btn.disabled = false; btn.textContent = 'Book a demo'; }
        if (email) email.value = '';
        alert('Thank you! We\'ll contact you shortly.');
      }, 800);
    });
  }

  // Footer year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
