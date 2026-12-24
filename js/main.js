/* ============================================================
   FactuStock — Main JavaScript Interactions
   1. Sticky Navbar Semi-Transparency on Scroll
   2. Light / Dark Theme Toggle (persisted in localStorage)
   3. Subtle Scroll Reveal Animations
   4. Auto-collapse Mobile Nav on Link Click
   ============================================================ */

(function () {
  'use strict';

  const STORAGE_KEY = 'factustock-theme';
  const htmlEl = document.documentElement;
  const navbar = document.getElementById('siteNavbar');
  const themeButtons = document.querySelectorAll('.theme-toggle-btn');

  /* -----------------------------
     1. Sticky Navbar Scroll Effect
  ------------------------------ */
  function handleNavbarScroll() {
    if (!navbar) return;
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  handleNavbarScroll();

  /* -----------------------------
     2. Theme Toggle (Light / Dark)
  ------------------------------ */
  function setTheme(theme) {
    htmlEl.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch (err) {
      // Ignore storage errors (e.g. private mode restrictions)
    }
    themeButtons.forEach((btn) => {
      const nextLabel = theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro';
      btn.setAttribute('title', nextLabel);
      btn.setAttribute('aria-label', nextLabel);
    });
  }

  function toggleTheme() {
    const current = htmlEl.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    setTheme(current === 'dark' ? 'light' : 'dark');
  }

  themeButtons.forEach((btn) => {
    btn.addEventListener('click', toggleTheme);
  });

  // Sync labels on initial load
  setTheme(htmlEl.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');

  /* -----------------------------
     3. Reveal on Scroll Observer
  ------------------------------ */
  const revealEls = document.querySelectorAll('.reveal-on-scroll');

  if ('IntersectionObserver' in window && revealEls.length > 0) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* -----------------------------
     4. Close Mobile Menu on Click
  ------------------------------ */
  const navCollapseEl = document.getElementById('navbarNav');
  if (navCollapseEl && typeof bootstrap !== 'undefined') {
    const navLinks = navCollapseEl.querySelectorAll('a.nav-link, a.btn');
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        if (navCollapseEl.classList.contains('show')) {
          const instance = bootstrap.Collapse.getInstance(navCollapseEl) || new bootstrap.Collapse(navCollapseEl, { toggle: false });
          instance.hide();
        }
      });
    });
  }
})();
