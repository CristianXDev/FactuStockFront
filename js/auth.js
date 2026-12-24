/* ============================================================
   FactuStock — Auth JavaScript (Login & Register)
   1. Light / Dark Theme Toggle (synced with index & dashboard)
   2. Password Visibility Toggle
   3. Client-side Form Validation & Redirect to dashboard.html
   4. Animated Monochrome Halftone Dot-Matrix Canvas
   ============================================================ */

(function () {
  'use strict';

  const STORAGE_KEY = 'factustock-theme';
  const htmlEl = document.documentElement;
  const themeButtons = document.querySelectorAll('.theme-toggle-btn');

  /* -----------------------------
     1. Theme Toggle
  ------------------------------ */
  function setTheme(theme) {
    htmlEl.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch (err) {
      // Ignore storage errors
    }
    themeButtons.forEach((btn) => {
      const label = theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro';
      btn.setAttribute('title', label);
      btn.setAttribute('aria-label', label);
    });
  }

  themeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const current = htmlEl.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      setTheme(current === 'dark' ? 'light' : 'dark');
    });
  });

  setTheme(htmlEl.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');

  /* -----------------------------
     2. Password Visibility Toggle
  ------------------------------ */
  document.querySelectorAll('.fs-pwd-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');
      const input = document.getElementById(targetId);
      const icon = btn.querySelector('i');
      if (!input) return;

      const isPwd = input.type === 'password';
      input.type = isPwd ? 'text' : 'password';
      if (icon) {
        icon.classList.toggle('bi-eye', !isPwd);
        icon.classList.toggle('bi-eye-slash', isPwd);
      }
    });
  });

  /* -----------------------------
     3. Form Validation & Feedback
  ------------------------------ */
  const feedbackEl = document.getElementById('authFeedback');
  const feedbackTextEl = document.getElementById('authFeedbackText');

  function showFeedback(message) {
    if (!feedbackEl || !feedbackTextEl) return;
    feedbackTextEl.textContent = message;
    feedbackEl.classList.add('show');
  }

  const forgotLink = document.getElementById('forgotPwdLink');
  if (forgotLink) {
    forgotLink.addEventListener('click', (e) => {
      e.preventDefault();
      showFeedback('Ingresa tu correo electrónico y contacta al administrador para restablecer tu clave.');
    });
  }

  document.querySelectorAll('[data-oauth]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const provider = btn.getAttribute('data-oauth');
      showFeedback(`Conectando con ${provider}...`);
      setTimeout(() => {
        window.location.href = 'dashboard.html';
      }, 650);
    });
  });

  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('loginEmail').value.trim();
      const password = document.getElementById('loginPassword').value;

      if (!email || !email.includes('@')) {
        showFeedback('Por favor, ingresa un correo electrónico válido.');
        return;
      }
      if (!password || password.length < 4) {
        showFeedback('Por favor, ingresa tu contraseña.');
        return;
      }

      showFeedback('Iniciando sesión, redirigiendo al panel...');
      setTimeout(() => {
        window.location.href = 'dashboard.html';
      }, 550);
    });
  }

  const registerForm = document.getElementById('registerForm');
  if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('regName').value.trim();
      const email = document.getElementById('regEmail').value.trim();
      const password = document.getElementById('regPassword').value;
      const confirm = document.getElementById('regConfirm').value;
      const terms = document.getElementById('acceptTerms').checked;

      if (!name) {
        showFeedback('Por favor, ingresa tu nombre completo.');
        return;
      }
      if (!email || !email.includes('@')) {
        showFeedback('Por favor, ingresa un correo electrónico válido.');
        return;
      }
      if (password.length < 8) {
        showFeedback('La contraseña debe tener al menos 8 caracteres.');
        return;
      }
      if (password !== confirm) {
        showFeedback('Las contraseñas no coinciden.');
        return;
      }
      if (!terms) {
        showFeedback('Debes aceptar los términos y condiciones para continuar.');
        return;
      }

      showFeedback('Cuenta creada con éxito, redirigiendo al panel...');
      setTimeout(() => {
        window.location.href = 'dashboard.html';
      }, 650);
    });
  }

  /* -----------------------------
     4. Monochrome Halftone Canvas
  ------------------------------ */
  const canvas = document.getElementById('halftoneCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let time = 0;
  let rafId = null;
  const pointer = { x: 0.5, y: 0.5, targetX: 0.5, targetY: 0.5 };

  function resize() {
    const parent = canvas.parentElement;
    if (!parent) return;
    const rect = parent.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  canvas.parentElement.addEventListener('mousemove', (e) => {
    const rect = canvas.parentElement.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointer.targetX = (e.clientX - rect.left) / rect.width;
    pointer.targetY = (e.clientY - rect.top) / rect.height;
  }, { passive: true });

  canvas.parentElement.addEventListener('mouseleave', () => {
    pointer.targetX = 0.5;
    pointer.targetY = 0.5;
  }, { passive: true });

  function draw() {
    if (width === 0 || height === 0) return;

    const isMobile = window.innerWidth <= 991;
    const isDark = htmlEl.getAttribute('data-theme') === 'dark';

    pointer.x += (pointer.targetX - pointer.x) * (isMobile ? 0.03 : 0.09);
    pointer.y += (pointer.targetY - pointer.y) * (isMobile ? 0.03 : 0.09);

    if (isMobile) {
      ctx.fillStyle = isDark ? '#09090b' : '#ffffff';
    } else {
      ctx.fillStyle = '#09090b';
    }
    ctx.fillRect(0, 0, width, height);

    const step = isMobile ? 20 : 14;
    const cols = Math.ceil(width / step) + 1;
    const rows = Math.ceil(height / step) + 1;
    const cx = width * pointer.x;
    const cy = height * pointer.y;
    const maxRadius = isMobile ? step * 0.24 : step * 0.44;
    const dotRgb = isMobile && !isDark ? '15, 15, 18' : '255, 255, 255';

    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const px = x * step;
        const py = y * step;
        const dx = (px - cx) / Math.max(width, 1);
        const dy = (py - cy) / Math.max(height, 1);
        const dist = Math.sqrt(dx * dx + dy * dy);

        const wave1 = Math.sin((x * 0.2) + (y * 0.14) + time * 1.45);
        const wave2 = Math.cos((x * 0.11) - (y * 0.18) - time * 1.05);
        const radial = Math.sin(dist * 15 - time * 2.1);
        const sweep = Math.sin(((x + y) * 0.1) - time * 0.9);

        let energy = (wave1 * 0.34 + wave2 * 0.24 + radial * 0.28 + sweep * 0.14 + 1) * 0.5;
        energy = Math.max(0, Math.min(1, energy));

        // Stronger contrast curve on desktop so peaks pop clearly
        const contrast = isMobile ? Math.pow(energy, 1.3) : Math.pow(energy, 1.75);
        const radius = Math.max(isMobile ? 0.9 : 1.0, contrast * maxRadius);
        const alpha = isMobile
          ? (isDark ? 0.06 + contrast * 0.26 : 0.05 + contrast * 0.2)
          : (0.1 + contrast * 0.88);

        ctx.fillStyle = `rgba(${dotRgb}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(px, py, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    time += isMobile ? 0.011 : 0.03;
    rafId = window.requestAnimationFrame(draw);
  }

  resize();
  draw();

  window.addEventListener('resize', resize, { passive: true });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    } else if (!document.hidden && !rafId) {
      draw();
    }
  });
})();
