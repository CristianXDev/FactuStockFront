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
  const toastIconEl = document.getElementById('dashToastIcon');
  const bsToast = toastEl && typeof bootstrap !== 'undefined' ? new bootstrap.Toast(toastEl, { delay: 2600 }) : null;

  function showToast(message, iconClass) {
    if (!bsToast || !toastTextEl) return;
    toastTextEl.textContent = message;
    if (toastIconEl) {
      toastIconEl.className = 'bi ' + (iconClass || 'bi-check2-circle');
    }
    bsToast.show();
  }

  document.querySelectorAll('[data-toast]').forEach((el) => {
    el.addEventListener('click', (e) => {
      const href = el.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
      }
      showToast(el.getAttribute('data-toast'), el.getAttribute('data-toast-icon'));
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

  /* -----------------------------
     8. Bootstrap Tooltips & Popovers
  ------------------------------ */
  if (typeof bootstrap !== 'undefined') {
    document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach((el) => {
      new bootstrap.Tooltip(el);
    });
    document.querySelectorAll('[data-bs-toggle="popover"]').forEach((el) => {
      new bootstrap.Popover(el);
    });
  }

  /* -----------------------------
     9. Component Library Documentation (Copy & Code Toggle)
  ------------------------------ */
  function dedentHtml(raw) {
    const lines = raw.replace(/^\n+|\s+$/g, '').split('\n');
    const indents = lines
      .filter((l) => l.trim().length > 0)
      .map((l) => l.match(/^(\s*)/)[1].length);
    const min = indents.length ? Math.min(...indents) : 0;
    return lines.map((l) => l.slice(min)).join('\n');
  }

  function fallbackCopy(text, cb) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      cb();
    } catch (e) {
      showToast('No se pudo copiar automáticamente', 'bi-exclamation-circle');
    }
    document.body.removeChild(ta);
  }

  function copyText(text, btn) {
    const onDone = () => {
      if (btn) {
        const orig = btn.innerHTML;
        btn.classList.add('copied');
        btn.innerHTML = '<i class="bi bi-check2"></i><span>Copiado</span>';
        setTimeout(() => {
          btn.classList.remove('copied');
          btn.innerHTML = orig;
        }, 1600);
      }
      showToast('Código copiado al portapapeles', 'bi-clipboard-check');
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(onDone).catch(() => fallbackCopy(text, onDone));
    } else {
      fallbackCopy(text, onDone);
    }
  }

  const docCards = document.querySelectorAll('.fs-doc-card');
  docCards.forEach((card, idx) => {
    const preview = card.querySelector('.fs-doc-preview');
    const actions = card.querySelector('.fs-doc-actions');
    if (!preview || !actions) return;

    const customHtmlTpl = card.querySelector('template[data-code="html"]');
    const customCssTpl = card.querySelector('template[data-code="css"]');
    const customJsTpl = card.querySelector('template[data-code="js"]');

    const snippets = {
      html: dedentHtml(customHtmlTpl ? customHtmlTpl.innerHTML : preview.innerHTML),
    };
    if (customCssTpl) snippets.css = dedentHtml(customCssTpl.innerHTML);
    if (customJsTpl) snippets.js = dedentHtml(customJsTpl.innerHTML);

    const collapseId = `docCodePanel-${idx}`;

    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.className = 'fs-doc-tool-btn';
    toggleBtn.setAttribute('data-bs-toggle', 'collapse');
    toggleBtn.setAttribute('data-bs-target', `#${collapseId}`);
    toggleBtn.setAttribute('aria-expanded', 'false');
    toggleBtn.innerHTML = '<i class="bi bi-code-slash"></i><span>Código</span>';

    const quickCopyBtn = document.createElement('button');
    quickCopyBtn.type = 'button';
    quickCopyBtn.className = 'fs-doc-tool-btn';
    quickCopyBtn.innerHTML = '<i class="bi bi-clipboard"></i><span>Copiar</span>';

    actions.appendChild(toggleBtn);
    actions.appendChild(quickCopyBtn);

    const keys = Object.keys(snippets);
    let activeKey = keys[0];

    const wrap = document.createElement('div');
    wrap.className = 'collapse fs-doc-code-wrap';
    wrap.id = collapseId;

    const tabsHtml = keys
      .map(
        (k, i) =>
          `<button type="button" class="fs-doc-code-tab${i === 0 ? ' active' : ''}" data-lang="${k}">${k.toUpperCase()}</button>`
      )
      .join('');

    wrap.innerHTML = `
      <div class="fs-doc-code-bar">
        <div class="fs-doc-code-tabs">${tabsHtml}</div>
        <button type="button" class="fs-doc-tool-btn" style="height:24px;font-size:0.7rem;" data-copy-active>
          <i class="bi bi-clipboard"></i><span>Copiar ${activeKey.toUpperCase()}</span>
        </button>
      </div>
      <pre class="fs-doc-pre"><code></code></pre>
    `;

    const codeEl = wrap.querySelector('code');
    const copyActiveBtn = wrap.querySelector('[data-copy-active]');
    codeEl.textContent = snippets[activeKey];

    wrap.querySelectorAll('.fs-doc-code-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        activeKey = tab.getAttribute('data-lang');
        wrap.querySelectorAll('.fs-doc-code-tab').forEach((t) => t.classList.toggle('active', t === tab));
        codeEl.textContent = snippets[activeKey];
        copyActiveBtn.innerHTML = `<i class="bi bi-clipboard"></i><span>Copiar ${activeKey.toUpperCase()}</span>`;
      });
    });

    copyActiveBtn.addEventListener('click', () => copyText(snippets[activeKey], copyActiveBtn));
    quickCopyBtn.addEventListener('click', () => copyText(snippets[activeKey], quickCopyBtn));

    card.appendChild(wrap);
  });

  const toggleAllCodeBtn = document.getElementById('toggleAllCodeBtn');
  let allExpanded = false;
  if (toggleAllCodeBtn) {
    toggleAllCodeBtn.addEventListener('click', () => {
      allExpanded = !allExpanded;
      document.querySelectorAll('.fs-doc-code-wrap').forEach((panel) => {
        if (typeof bootstrap !== 'undefined') {
          const instance = bootstrap.Collapse.getOrCreateInstance(panel, { toggle: false });
          allExpanded ? instance.show() : instance.hide();
        }
      });
      toggleAllCodeBtn.innerHTML = allExpanded
        ? '<i class="bi bi-arrows-collapse me-1"></i>Contraer código'
        : '<i class="bi bi-code-square me-1"></i>Expandir código';
    });
  }

  /* -----------------------------
     10. Live Search for Components Page
  ------------------------------ */
  const compSearchDesktop = document.getElementById('compSearch');
  const compSearchMobile = document.getElementById('compSearchMobile');
  const compNoMatchEl = document.getElementById('compNoMatch');
  const visibleCountEl = document.getElementById('visibleCompCount');

  if (visibleCountEl) visibleCountEl.textContent = docCards.length;

  function filterComponents(raw) {
    const q = raw.trim().toLowerCase();
    let visibleTotal = 0;

    document.querySelectorAll('.fs-doc-section').forEach((sec) => {
      let secVisible = 0;
      sec.querySelectorAll('.fs-doc-card').forEach((card) => {
        const hay =
          (card.getAttribute('data-keywords') || '') +
          ' ' +
          (card.querySelector('.fs-doc-card-head')?.textContent.toLowerCase() || '');
        const match = !q || hay.includes(q);
        card.classList.toggle('d-none', !match);
        if (match) {
          secVisible++;
          visibleTotal++;
        }
      });
      sec.classList.toggle('d-none', secVisible === 0);
    });

    if (visibleCountEl) visibleCountEl.textContent = visibleTotal;
    if (compNoMatchEl) compNoMatchEl.classList.toggle('d-none', visibleTotal > 0);
  }

  [compSearchDesktop, compSearchMobile].forEach((input) => {
    if (!input) return;
    input.addEventListener('input', (e) => {
      const val = e.target.value;
      if (compSearchDesktop && e.target !== compSearchDesktop) compSearchDesktop.value = val;
      if (compSearchMobile && e.target !== compSearchMobile) compSearchMobile.value = val;
      filterComponents(val);
    });
  });

  document.querySelectorAll('.fs-sidebar-link[href^="#sec-"]').forEach((link) => {
    link.addEventListener('click', () => {
      document.querySelectorAll('.fs-sidebar-link[href^="#sec-"]').forEach((l) => l.classList.remove('active'));
      link.classList.add('active');
      closeMobileSidebar();
    });
  });

  /* -----------------------------
     11. Segmented Controls
  ------------------------------ */
  document.querySelectorAll('.fs-segmented').forEach((group) => {
    group.querySelectorAll('.fs-segmented-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        group.querySelectorAll('.fs-segmented-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });
  });

  /* -----------------------------
     12. Additional Charts (Bar Showcase, Heatmap, Donut Hover)
  ------------------------------ */
  const miniBarsEl = document.getElementById('compBarChart');
  const miniTooltip = document.getElementById('compBarTooltip');
  const miniData = [
    { label: 'Lun', value: 4200 },
    { label: 'Mar', value: 6800 },
    { label: 'Mié', value: 5100 },
    { label: 'Jue', value: 8900 },
    { label: 'Vie', value: 9400 },
    { label: 'Sáb', value: 6200 },
    { label: 'Dom', value: 3800 },
  ];
  if (miniBarsEl) {
    const maxVal = Math.max(...miniData.map((d) => d.value), 1);
    miniData.forEach((item) => {
      const pct = Math.max(12, Math.round((item.value / maxVal) * 90));
      const col = document.createElement('div');
      col.className = 'fs-bar-col';
      col.innerHTML = `<div class="fs-bar-track"><div class="fs-bar-fill" style="height:${pct}%"></div></div><span class="fs-bar-label">${item.label}</span>`;
      col.addEventListener('mouseenter', () => {
        if (!miniTooltip) return;
        const wrapRect = miniBarsEl.parentElement.getBoundingClientRect();
        const colRect = col.getBoundingClientRect();
        miniTooltip.textContent = `${item.label}: $${item.value.toLocaleString('es-ES')}`;
        miniTooltip.style.left = `${colRect.left - wrapRect.left + colRect.width / 2}px`;
        miniTooltip.style.top = `${Math.max(22, colRect.top - wrapRect.top + 10)}px`;
        miniTooltip.classList.add('visible');
      });
      col.addEventListener('mouseleave', () => miniTooltip && miniTooltip.classList.remove('visible'));
      miniBarsEl.appendChild(col);
    });
  }

  const heatmapEl = document.getElementById('compHeatmapGrid');
  if (heatmapEl) {
    const pattern = [0, 1, 2, 1, 3, 4, 2, 1, 0, 2, 3, 2, 1, 4];
    for (let i = 0; i < 14 * 7; i++) {
      const lvl = (pattern[i % pattern.length] + Math.floor(i / 11)) % 5;
      const cell = document.createElement('div');
      cell.className = `fs-heat-cell fs-heat-${lvl}`;
      cell.title = `${lvl * 6} facturas emitidas`;
      heatmapEl.appendChild(cell);
    }
  }

  const donutTotal = document.getElementById('compDonutTotal');
  const donutSub = document.getElementById('compDonutSub');
  document.querySelectorAll('[data-donut-val]').forEach((seg) => {
    seg.addEventListener('mouseenter', () => {
      if (donutTotal) donutTotal.textContent = seg.getAttribute('data-donut-val');
      if (donutSub) donutSub.textContent = seg.getAttribute('data-donut-label');
    });
    seg.addEventListener('mouseleave', () => {
      if (donutTotal) donutTotal.textContent = '$24.8k';
      if (donutSub) donutSub.textContent = 'Total mes';
    });
  });

  /* -----------------------------
     13. Data Table Controls (Sort, Columns, Chips, Skeleton, Empty)
  ------------------------------ */
  const tableBody = document.getElementById('demoDataTableBody');
  const demoTable = document.getElementById('demoDataTable');
  const demoSkeleton = document.getElementById('demoTableSkeleton');
  const demoEmpty = document.getElementById('demoTableEmpty');
  const toggleSkeletonBtn = document.getElementById('toggleSkeletonBtn');
  const toggleEmptyBtn = document.getElementById('toggleEmptyBtn');

  if (toggleSkeletonBtn && demoTable && demoSkeleton) {
    toggleSkeletonBtn.addEventListener('click', () => {
      const showingSkel = !demoSkeleton.classList.contains('d-none');
      demoSkeleton.classList.toggle('d-none', showingSkel);
      demoTable.classList.toggle('d-none', !showingSkel);
      if (demoEmpty) demoEmpty.classList.add('d-none');
    });
  }

  if (toggleEmptyBtn && demoTable && demoEmpty) {
    toggleEmptyBtn.addEventListener('click', () => {
      const showingEmpty = !demoEmpty.classList.contains('d-none');
      demoEmpty.classList.toggle('d-none', showingEmpty);
      demoTable.classList.toggle('d-none', !showingEmpty);
      if (demoSkeleton) demoSkeleton.classList.add('d-none');
    });
  }

  document.querySelectorAll('[data-toggle-col]').forEach((cb) => {
    cb.addEventListener('change', () => {
      const colIdx = parseInt(cb.getAttribute('data-toggle-col'), 10);
      if (!demoTable) return;
      demoTable.querySelectorAll('tr').forEach((tr) => {
        const cell = tr.children[colIdx];
        if (cell) cell.classList.toggle('d-none', !cb.checked);
      });
    });
  });

  document.querySelectorAll('.fs-sort-btn[data-sort-col]').forEach((btn) => {
    let asc = true;
    btn.addEventListener('click', () => {
      if (!tableBody) return;
      const colIdx = parseInt(btn.getAttribute('data-sort-col'), 10);
      const isNum = btn.getAttribute('data-sort-type') === 'num';
      const rows = Array.from(tableBody.querySelectorAll('tr'));
      rows.sort((a, b) => {
        const ta = a.children[colIdx].textContent.trim();
        const tb = b.children[colIdx].textContent.trim();
        if (isNum) {
          const na = parseFloat(ta.replace(/[^0-9.-]/g, '')) || 0;
          const nb = parseFloat(tb.replace(/[^0-9.-]/g, '')) || 0;
          return asc ? na - nb : nb - na;
        }
        return asc ? ta.localeCompare(tb, 'es') : tb.localeCompare(ta, 'es');
      });
      asc = !asc;
      rows.forEach((r) => tableBody.appendChild(r));
      document.querySelectorAll('.fs-sort-btn').forEach((b) => b.classList.remove('is-sorted'));
      btn.classList.add('is-sorted');
    });
  });

  document.querySelectorAll('.fs-filter-chip-remove').forEach((btn) => {
    btn.addEventListener('click', () => {
      const chip = btn.closest('.fs-filter-chip');
      if (chip) chip.remove();
    });
  });

  /* -----------------------------
     14. Form Controls (Clear Search, Counter, Combobox, Stepper, Dropzone)
  ------------------------------ */
  const demoSearchInput = document.getElementById('demoClearSearch');
  const demoSearchClearBtn = document.getElementById('demoClearSearchBtn');
  if (demoSearchInput && demoSearchClearBtn) {
    demoSearchInput.addEventListener('input', () => {
      demoSearchClearBtn.classList.toggle('d-none', !demoSearchInput.value);
    });
    demoSearchClearBtn.addEventListener('click', () => {
      demoSearchInput.value = '';
      demoSearchClearBtn.classList.add('d-none');
      demoSearchInput.focus();
    });
  }

  const demoTextarea = document.getElementById('demoTextarea');
  const demoCharCount = document.getElementById('demoCharCount');
  if (demoTextarea && demoCharCount) {
    demoTextarea.addEventListener('input', () => {
      demoCharCount.textContent = `${demoTextarea.value.length}/160`;
    });
  }

  const comboInput = document.getElementById('demoComboInput');
  const comboList = document.getElementById('demoComboList');
  if (comboInput && comboList) {
    const options = Array.from(comboList.querySelectorAll('.fs-combobox-option'));
    comboInput.addEventListener('focus', () => comboList.classList.remove('d-none'));
    comboInput.addEventListener('input', () => {
      const q = comboInput.value.trim().toLowerCase();
      comboList.classList.remove('d-none');
      options.forEach((opt) => {
        opt.classList.toggle('d-none', !opt.textContent.toLowerCase().includes(q));
      });
    });
    options.forEach((opt) => {
      opt.addEventListener('mousedown', (e) => {
        e.preventDefault();
        comboInput.value = opt.getAttribute('data-value') || opt.textContent.trim();
        options.forEach((o) => o.classList.toggle('active', o === opt));
        comboList.classList.add('d-none');
      });
    });
    comboInput.addEventListener('blur', () => {
      setTimeout(() => comboList.classList.add('d-none'), 120);
    });
  }

  document.querySelectorAll('.fs-num-stepper').forEach((stepper) => {
    const input = stepper.querySelector('.fs-num-stepper-input');
    const dec = stepper.querySelector('[data-step="-1"]');
    const inc = stepper.querySelector('[data-step="1"]');
    const min = parseInt(input?.min || '0', 10);
    const max = parseInt(input?.max || '999', 10);

    if (dec && input) {
      dec.addEventListener('click', () => {
        input.value = Math.max(min, (parseInt(input.value, 10) || 0) - 1);
      });
    }
    if (inc && input) {
      inc.addEventListener('click', () => {
        input.value = Math.min(max, (parseInt(input.value, 10) || 0) + 1);
      });
    }
  });

  const dropzone = document.getElementById('demoDropzone');
  const fileInput = document.getElementById('demoFileInput');
  const fileList = document.getElementById('demoFileList');
  if (dropzone && fileInput && fileList) {
    const renderFiles = (files) => {
      Array.from(files).forEach((f) => {
        const item = document.createElement('div');
        item.className = 'fs-file-item';
        const kb = Math.max(1, Math.round(f.size / 1024));
        item.innerHTML = `<span class="text-truncate"><i class="bi bi-file-earmark-text me-2"></i>${f.name}</span><span class="text-muted">${kb} KB</span>`;
        fileList.appendChild(item);
      });
    };
    dropzone.addEventListener('click', () => fileInput.click());
    dropzone.addEventListener('dragover', (e) => {
      e.preventDefault();
      dropzone.classList.add('is-dragover');
    });
    dropzone.addEventListener('dragleave', () => dropzone.classList.remove('is-dragover'));
    dropzone.addEventListener('drop', (e) => {
      e.preventDefault();
      dropzone.classList.remove('is-dragover');
      if (e.dataTransfer.files.length) renderFiles(e.dataTransfer.files);
    });
    fileInput.addEventListener('change', () => {
      if (fileInput.files.length) renderFiles(fileInput.files);
    });
  }
})();
