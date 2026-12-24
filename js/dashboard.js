/* ============================================================
   FactuStock — Dashboard JavaScript Interactions
   1. Light / Dark Theme Toggle (synced with index.html)
   2. Collapsible Desktop Sidebar & Mobile Drawer
   3. Dropdown State Handlers (Branch, Period, Notifications)
   4. Interactive Monochrome Bar Chart with Tooltip
   5. Live Search Filtering on Operations Table
   6. Subtle Toast Notifications for Actions
   ============================================================ */

(function () {
  'use strict';

  const STORAGE_KEY = 'factustock-theme';
  const htmlEl = document.documentElement;
  const themeButtons = document.querySelectorAll('.theme-toggle-btn');

  /* -----------------------------
     1. Theme Toggle (Light / Dark)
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

  function toggleTheme() {
    const current = htmlEl.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    setTheme(current === 'dark' ? 'light' : 'dark');
  }

  themeButtons.forEach((btn) => btn.addEventListener('click', toggleTheme));
  setTheme(htmlEl.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');

  /* -----------------------------
     2. Toast Helper
  ------------------------------ */
  const toastEl = document.getElementById('dashToast');
  const toastTextEl = document.getElementById('dashToastText');
  const bsToast = toastEl && typeof bootstrap !== 'undefined' ? new bootstrap.Toast(toastEl, { delay: 2600 }) : null;

  function showToast(message) {
    if (!bsToast || !toastTextEl) return;
    toastTextEl.textContent = message;
    bsToast.show();
  }

  document.querySelectorAll('[data-toast]').forEach((el) => {
    el.addEventListener('click', (e) => {
      const href = el.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
      }
      showToast(el.getAttribute('data-toast'));
    });
  });

  /* -----------------------------
     3. Sidebar Collapse & Mobile Drawer
  ------------------------------ */
  const shell = document.getElementById('dashShell');
  const sidebar = document.getElementById('dashSidebar');
  const backdrop = document.getElementById('sidebarBackdrop');
  const collapseBtn = document.getElementById('sidebarCollapseBtn');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const sidebarCloseBtn = document.getElementById('sidebarCloseBtn');

  function openMobileSidebar() {
    if (!sidebar || !backdrop) return;
    sidebar.classList.add('mobile-open');
    backdrop.classList.add('show');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileSidebar() {
    if (!sidebar || !backdrop) return;
    sidebar.classList.remove('mobile-open');
    backdrop.classList.remove('show');
    document.body.style.overflow = '';
  }

  if (collapseBtn && shell) {
    collapseBtn.addEventListener('click', () => {
      shell.classList.toggle('sidebar-collapsed');
    });
  }

  if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', openMobileSidebar);
  if (sidebarCloseBtn) sidebarCloseBtn.addEventListener('click', closeMobileSidebar);
  if (backdrop) backdrop.addEventListener('click', closeMobileSidebar);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && sidebar && sidebar.classList.contains('mobile-open')) {
      closeMobileSidebar();
    }
  });

  // Auto-expand collapsed desktop sidebar when clicking a submenu toggle
  const submenuToggles = document.querySelectorAll('.fs-sidebar-toggle');
  submenuToggles.forEach((toggle) => {
    toggle.addEventListener('click', () => {
      if (shell && shell.classList.contains('sidebar-collapsed')) {
        shell.classList.remove('sidebar-collapsed');
      }
    });
  });

  // Active sidebar link & sublink handling
  const sidebarLinks = document.querySelectorAll('.fs-sidebar-link[data-section]');
  const sidebarSublinks = document.querySelectorAll('.fs-sidebar-sublink');

  function clearAllActiveNav() {
    sidebarLinks.forEach((item) => item.classList.remove('active'));
    sidebarSublinks.forEach((item) => item.classList.remove('active'));
  }

  sidebarLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      clearAllActiveNav();
      link.classList.add('active');
      closeMobileSidebar();
      const section = link.getAttribute('data-section');
      if (section && section !== 'Resumen') {
        showToast(`Sección seleccionada: ${section}`);
      }
    });
  });

  sidebarSublinks.forEach((sublink) => {
    sublink.addEventListener('click', (e) => {
      e.preventDefault();
      clearAllActiveNav();
      sublink.classList.add('active');
      closeMobileSidebar();
      const section = sublink.getAttribute('data-section');
      if (section) {
        showToast(`Sección seleccionada: ${section}`);
      }
    });
  });

  /* -----------------------------
     4. Branch Dropdown Selector
  ------------------------------ */
  const branchLabel = document.getElementById('currentBranchLabel');
  const branchItems = document.querySelectorAll('[data-branch]');

  branchItems.forEach((item) => {
    item.addEventListener('click', () => {
      const selected = item.getAttribute('data-branch');
      if (branchLabel) branchLabel.textContent = selected;
      branchItems.forEach((btn) => {
        const icon = btn.querySelector('.bi-check2');
        const isActive = btn === item;
        btn.classList.toggle('active', isActive);
        if (icon) icon.classList.toggle('opacity-0', !isActive);
      });
      showToast(`Sucursal activa: ${selected}`);
    });
  });

  /* -----------------------------
     5. Notifications Mark Read
  ------------------------------ */
  const markReadBtn = document.getElementById('markNotifsRead');
  const notifDot = document.querySelector('.fs-notif-dot');

  if (markReadBtn && notifDot) {
    markReadBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      notifDot.classList.add('read');
      showToast('Todas las notificaciones marcadas como leídas');
    });
  }

  /* -----------------------------
     6. Interactive Monochrome Bar Chart
  ------------------------------ */
  const chartData = {
    monthly: [
      { label: 'Ene', value: 14200 },
      { label: 'Feb', value: 23800 },
      { label: 'Mar', value: 14500 },
      { label: 'Abr', value: 18100 },
      { label: 'May', value: 12400 },
      { label: 'Jun', value: 16900 },
      { label: 'Jul', value: 22900 },
      { label: 'Ago', value: 11200 },
      { label: 'Sep', value: 15100 },
      { label: 'Oct', value: 20400 },
      { label: 'Nov', value: 9800 },
      { label: 'Dic', value: 18900 },
    ],
    quarterly: [
      { label: 'T1', value: 52500 },
      { label: 'T2', value: 47400 },
      { label: 'T3', value: 49200 },
      { label: 'T4', value: 49100 },
    ],
    yearly: [
      { label: '2022', value: 142000 },
      { label: '2023', value: 168500 },
      { label: '2024', value: 189200 },
      { label: '2025', value: 214800 },
      { label: '2026', value: 248500 },
    ],
  };

  const chartBarsEl = document.getElementById('revenueChartBars');
  const chartTooltip = document.getElementById('chartTooltip');
  const periodLabelEl = document.getElementById('chartPeriodLabel');
  const periodButtons = document.querySelectorAll('[data-period]');

  function formatCurrency(num) {
    return '$' + num.toLocaleString('es-ES');
  }

  function renderChart(periodKey) {
    if (!chartBarsEl) return;
    const data = chartData[periodKey] || chartData.monthly;
    const maxVal = Math.max(...data.map((d) => d.value), 1);

    chartBarsEl.innerHTML = '';

    data.forEach((item) => {
      const pct = Math.max(12, Math.round((item.value / maxVal) * 92));
      const col = document.createElement('div');
      col.className = 'fs-bar-col';
      col.setAttribute('tabindex', '0');
      col.setAttribute('aria-label', `${item.label}: ${formatCurrency(item.value)}`);

      col.innerHTML = `
        <div class="fs-bar-track">
          <div class="fs-bar-fill" style="height: 0%"></div>
        </div>
        <span class="fs-bar-label">${item.label}</span>
      `;

      const fill = col.querySelector('.fs-bar-fill');
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          fill.style.height = `${pct}%`;
        });
      });

      function showTooltip() {
        if (!chartTooltip || !chartBarsEl) return;
        const wrapRect = chartBarsEl.parentElement.getBoundingClientRect();
        const colRect = col.getBoundingClientRect();
        const barTop = colRect.bottom - 30 - (colRect.height - 30) * (pct / 100);
        chartTooltip.textContent = `${item.label}: ${formatCurrency(item.value)}`;
        chartTooltip.style.left = `${colRect.left - wrapRect.left + colRect.width / 2}px`;
        chartTooltip.style.top = `${Math.max(24, barTop - wrapRect.top - 8)}px`;
        chartTooltip.classList.add('visible');
      }

      function hideTooltip() {
        if (chartTooltip) chartTooltip.classList.remove('visible');
      }

      col.addEventListener('mouseenter', showTooltip);
      col.addEventListener('mouseleave', hideTooltip);
      col.addEventListener('focus', showTooltip);
      col.addEventListener('blur', hideTooltip);

      chartBarsEl.appendChild(col);
    });
  }

  periodButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const period = btn.getAttribute('data-period');
      periodButtons.forEach((b) => b.classList.toggle('active', b === btn));
      if (periodLabelEl) periodLabelEl.textContent = btn.textContent.trim();
      renderChart(period);
    });
  });

  renderChart('monthly');

  /* -----------------------------
     7. Live Search Filter on Tables
  ------------------------------ */
  const searchDesktop = document.getElementById('globalSearch');
  const searchMobile = document.getElementById('globalSearchMobile');
  const tableRows = document.querySelectorAll('#ongoingTableBody tr, #reviewTableBody tr');
  const emptyState = document.getElementById('tableEmptyState');
  const reviewCollapseEl = document.getElementById('groupReview');

  function applyFilter(rawQuery) {
    const query = rawQuery.trim().toLowerCase();
    let totalVisible = 0;
    let reviewVisible = 0;

    tableRows.forEach((row) => {
      const haystack = (row.getAttribute('data-search') || '') + ' ' + row.textContent.toLowerCase();
      const match = !query || haystack.includes(query);
      row.style.display = match ? '' : 'none';
      if (match) {
        totalVisible++;
        if (row.closest('#reviewTableBody')) reviewVisible++;
      }
    });

    if (query && reviewVisible > 0 && reviewCollapseEl && !reviewCollapseEl.classList.contains('show') && typeof bootstrap !== 'undefined') {
      new bootstrap.Collapse(reviewCollapseEl, { toggle: false }).show();
    }

    if (emptyState) {
      emptyState.classList.toggle('d-none', totalVisible > 0);
    }
  }

  [searchDesktop, searchMobile].forEach((input) => {
    if (!input) return;
    input.addEventListener('input', (e) => {
      const val = e.target.value;
      if (searchDesktop && e.target !== searchDesktop) searchDesktop.value = val;
      if (searchMobile && e.target !== searchMobile) searchMobile.value = val;
      applyFilter(val);
    });
  });
})();
