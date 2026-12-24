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

    pointer.x += (pointer.targetX - pointer.x) * 0.06;
    pointer.y += (pointer.targetY - pointer.y) * 0.06;

    ctx.fillStyle = '#09090b';
    ctx.fillRect(0, 0, width, height);

    const step = 12;
    const cols = Math.ceil(width / step) + 1;
    const rows = Math.ceil(height / step) + 1;
    const cx = width * pointer.x;
    const cy = height * pointer.y;

    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const px = x * step;
        const py = y * step;
        const dx = (px - cx) / Math.max(width, 1);
        const dy = (py - cy) / Math.max(height, 1);
        const dist = Math.sqrt(dx * dx + dy * dy);

        const wave1 = Math.sin((x * 0.16) + (y * 0.12) + time * 1.15);
        const wave2 = Math.cos((x * 0.09) - (y * 0.15) - time * 0.85);
        const radial = Math.sin(dist * 11 - time * 1.5);
        const sweep = Math.sin(((x + y) * 0.08) - time * 0.7);
        const energy = (wave1 * 0.34 + wave2 * 0.26 + radial * 0.25 + sweep * 0.15 + 1) * 0.5;

        const size = Math.max(1.2, Math.pow(energy, 1.45) * (step - 2.6));
        const alpha = 0.08 + Math.pow(energy, 1.75) * 0.76;

        ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
        ctx.fillRect(px - size / 2, py - size / 2, size, size);
      }
    }

    time += 0.022;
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
