(function () {
  const STORAGE_KEY = 'aquachem_prep_v1';
  const THEME_KEY = 'aquachem_theme_v1';

  const defaultState = {
    lessonsDone: {},
    cardRating: {},
    exSolved: {},
    mockHistory: []
  };

  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return clone(defaultState);
      return Object.assign(clone(defaultState), JSON.parse(raw));
    } catch (e) { return clone(defaultState); }
  }
  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
    updateBadges();
  }

  let state = loadState();
  let currentView = 'dashboard';
  let activeTheoryMod = 'ch1';
  let activeLessonId = 'ch1-1';
  let activeMmId = 'mm-all';
  let theoryQuery = '';
  let activeFcMod = 'all';
  let activeFcStatus = 'all';
  let fcDeck = [];
  let fcIndex = 0;
  let fcRevealed = false;
  let activeExId = 'vd1';
  let activeExMode = 'orig';
  let activeExInstance = null;
  let activeLabId = 'carbonate';
  let activeFormulaGroup = 'ALL';
  let formulaQuery = '';
  let mockSession = null;
  let tocMobileOpen = false;
  let exListMobileOpen = false;

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  let toastTimer = null;
  function showToast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2400);
  }

  function escapeHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function allLessons() {
    const out = [];
    window.THEORY_MODULES.forEach(m => {
      m.lessons.forEach(l => out.push(Object.assign({}, l, { mod: m })));
    });
    return out;
  }

  function coreExercises() {
    return window.EXERCISE_TEMPLATES.filter(e => !e.bonus);
  }

  function parseUserNum(str) {
    if (typeof str !== 'string') return NaN;
    const cleaned = str.trim().replace(/\s+/g, '').replace(',', '.');
    return cleaned === '' ? NaN : Number(cleaned);
  }

  function isFieldCorrect(field, userVal) {
    if (Number.isNaN(userVal)) return false;
    const tol = Math.max(field.tolAbs || 0.01, Math.abs(field.expected) * (field.tolRel || 0.01));
    return Math.abs(userVal - field.expected) <= tol;
  }

  function modMeta(modId) {
    return window.THEORY_MODULES.find(m => m.id === modId) || { short: modId, color: '#0284C7', bg: '#E0F2FE', icon: '📘' };
  }

  function calcStats() {
    const lessons = allLessons();
    const lDone = lessons.filter(l => state.lessonsDone[l.id]).length;
    const cTotal = window.FLASHCARDS_DATA.length;
    const cGood = window.FLASHCARDS_DATA.filter(c => state.cardRating[c.id] === 'good').length;
    const cWeak = window.FLASHCARDS_DATA.filter(c => state.cardRating[c.id] === 'again' || state.cardRating[c.id] === 'hard').length;
    const core = coreExercises();
    const eTotal = core.length;
    const eDone = core.filter(e => state.exSolved[e.id]).length;
    const totalUnits = lessons.length + cTotal + eTotal;
    const doneUnits = lDone + cGood + eDone;
    const pct = totalUnits ? Math.round((doneUnits / totalUnits) * 100) : 0;
    return { lDone, lTotal: lessons.length, cGood, cWeak, cTotal, eDone, eTotal, pct };
  }

  /* ===================== THEME ===================== */
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const icon = $('#themeIcon'), label = $('#themeLabel');
    if (icon) icon.textContent = theme === 'dark' ? '☀️' : '🌙';
    if (label) label.textContent = theme === 'dark' ? 'Chế độ sáng' : 'Chế độ tối';
    try { localStorage.setItem(THEME_KEY, theme); } catch (e) {}
  }
  function toggleTheme() {
    const cur = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    applyTheme(cur === 'dark' ? 'light' : 'dark');
  }

  /* ===================== NAVIGATION & BADGES ===================== */
  function updateBadges() {
    const st = calcStats();
    $('#navTheoryBadge').textContent = `${st.lDone}/${st.lTotal}`;
    $('#navCardBadge').textContent = `${st.cGood}/${st.cTotal}`;
    $('#navExBadge').textContent = `${st.eDone}/${st.eTotal}`;
    $('#overallPct').textContent = `${st.pct}%`;
    $('#overallFill').style.width = `${st.pct}%`;
  }

  function setSidebarOpen(open) {
    const sb = $('#sidebar');
    const ov = $('#sidebarOverlay');
    const btn = $('#menuToggleBtn');
    if (sb) sb.classList.toggle('open', open);
    if (ov) ov.classList.toggle('open', open);
    if (btn) {
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.setAttribute('aria-label', open ? 'Đóng mục lục' : 'Mở mục lục');
    }
    document.body.classList.toggle('drawer-open', open);
  }
  function closeSidebar() { setSidebarOpen(false); }

  function switchView(viewId) {
    currentView = viewId;
    $$('.view').forEach(v => v.classList.toggle('active', v.id === `view-${viewId}`));
    $$('.nav-item').forEach(b => b.classList.toggle('active', b.dataset.view === viewId));
    closeSidebar();
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (viewId === 'dashboard') renderDashboard();
    else if (viewId === 'theory') renderTheory();
    else if (viewId === 'mindmaps') renderMindMapsView();
    else if (viewId === 'flashcards') { rebuildFcDeck(false); renderFlashcards(); }
    else if (viewId === 'exercises') renderExercises();
    else if (viewId === 'mock') renderMock();
    else if (viewId === 'labs') renderLabs();
    else if (viewId === 'formulas') renderFormulas();
  }

  /* ===================== 1. DASHBOARD ===================== */
  function renderDashboard() {
    const st = calcStats();
    const circ = 2 * Math.PI * 52;
    const offset = circ * (1 - st.pct / 100);
    $('#heroReadiness').innerHTML = `
      <svg viewBox="0 0 130 130" width="126" height="126">
        <circle cx="65" cy="65" r="52" fill="none" stroke="rgba(255,255,255,0.14)" stroke-width="11"/>
        <circle cx="65" cy="65" r="52" fill="none" stroke="url(#ringG)" stroke-width="11" stroke-linecap="round"
          stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}" transform="rotate(-90 65 65)"/>
        <defs><linearGradient id="ringG" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#38BDF8"/><stop offset="100%" stop-color="#34D399"/></linearGradient></defs>
        <text x="65" y="61" text-anchor="middle" font-size="25" font-weight="800" fill="#fff" font-family="JetBrains Mono, monospace">${st.pct}%</text>
        <text x="65" y="80" text-anchor="middle" font-size="10.5" fill="#CBD5E1" font-weight="600">Sẵn sàng thi</text>
      </svg>
      <div class="hero-ring-meta">
        <div><strong>${st.lDone}/${st.lTotal}</strong> bài · <strong>${st.cGood}/${st.cTotal}</strong> thẻ · <strong>${st.eDone}/${st.eTotal}</strong> dạng BT</div>
        <div style="margin-top:3px;color:#7DD3FC">${st.pct >= 80 ? 'Rất vững vàng — vào thi thôi!' : st.pct >= 40 ? 'Tiến độ tốt, tiếp tục luyện nhé!' : 'Bắt đầu từ Chương 2 &amp; Chuyên đề 6!'}</div>
      </div>`;

    const mockCount = state.mockHistory.length;
    const avgMock = mockCount
      ? (state.mockHistory.reduce((s, h) => s + h.score, 0) / mockCount).toFixed(1).replace('.', ',')
      : '—';

    $('#dashboardKpis').innerHTML = `
      <div class="kpi-card">
        <div class="kpi-icon" style="background:var(--accent-soft)">📖</div>
        <div><div class="kpi-label">Bài lý thuyết đã hiểu</div><div class="kpi-value">${st.lDone}/${st.lTotal}</div><div class="kpi-sub">Kèm 22 sơ đồ minh họa</div></div>
      </div>
      <div class="kpi-card">
        <div class="kpi-icon" style="background:var(--indigo-soft)">🗂️</div>
        <div><div class="kpi-label">Thẻ vấn đáp đã thuộc</div><div class="kpi-value">${st.cGood}/${st.cTotal}</div><div class="kpi-sub">Gồm 18 câu ôn gốc của thầy</div></div>
      </div>
      <div class="kpi-card">
        <div class="kpi-icon" style="background:var(--teal-soft)">🧮</div>
        <div><div class="kpi-label">Dạng bài tập trọng tâm</div><div class="kpi-value">${st.eDone}/${st.eTotal}</div><div class="kpi-sub">VD1–VD6, VD8–VD19 (+6 phụ)</div></div>
      </div>
      <div class="kpi-card">
        <div class="kpi-icon" style="background:var(--emerald-soft)">🏆</div>
        <div><div class="kpi-label">Điểm TB thi thử</div><div class="kpi-value">${avgMock}${mockCount ? '/10' : ''}</div><div class="kpi-sub">${mockCount} lượt thi đã lưu</div></div>
      </div>`;

    $('#dashboardModules').innerHTML = window.THEORY_MODULES.map(m => {
      const done = m.lessons.filter(l => state.lessonsDone[l.id]).length;
      const pct = Math.round((done / m.lessons.length) * 100);
      return `
        <button class="module-card" data-open-mod="${m.id}">
          <div class="module-stripe" style="background:${m.color}"></div>
          <div class="module-card-body">
            <div class="module-card-top">
              <div class="module-icon" style="background:${m.bg}">${m.icon}</div>
              <span class="tag ${pct === 100 ? 'tag-emerald' : 'tag-slate'}">${m.short} · ${m.lessons.length} bài</span>
            </div>
            <h3>${m.title}</h3>
            <p>${m.desc}</p>
            <div class="module-tags">${(m.tags || []).slice(0, 4).map(t => `<span>${t}</span>`).join('')}</div>
            <div style="margin-top:4px">
              <div class="module-meta"><span>${done}/${m.lessons.length} đã hiểu</span><span>${pct}%</span></div>
              <div class="progress-track light" style="margin-top:4px"><div class="progress-fill" style="width:${pct}%"></div></div>
            </div>
          </div>
        </button>`;
    }).join('');

    $$('[data-open-mod]').forEach(btn => btn.addEventListener('click', () => {
      activeTheoryMod = btn.dataset.openMod;
      const mod = window.THEORY_MODULES.find(m => m.id === activeTheoryMod);
      activeLessonId = mod.lessons[0].id;
      theoryQuery = '';
      $('#theorySearch').value = '';
      switchView('theory');
    }));

    // Smart "Focus now" row
    const weakCards = window.FLASHCARDS_DATA.filter(c => state.cardRating[c.id] === 'again' || state.cardRating[c.id] === 'hard').slice(0, 4);
    const todoEx = coreExercises().filter(e => !state.exSolved[e.id]).slice(0, 4);
    $('#dashboardFocusRow').innerHTML = `
      <div class="card">
        <div class="card-head">
          <h3>🔥 Gợi ý bài tập trọng tâm làm tiếp</h3>
          <button class="btn btn-ghost btn-xs" data-goto="exercises">Xem tất cả →</button>
        </div>
        <div class="focus-list">
          ${todoEx.length ? todoEx.map(e => `
            <button class="focus-item" data-jump-ex="${e.id}">
              <span><strong>${e.code}</strong> · ${e.title}</span>
              <span class="tag tag-blue">Luyện ngay</span>
            </button>`).join('') : '<div class="muted" style="padding:8px 0">🎉 Tuyệt vời! Bạn đã giải đúng cả 18 dạng bài tập trọng tâm!</div>'}
        </div>
      </div>
      <div class="card">
        <div class="card-head">
          <h3>🧠 Thẻ vấn đáp cần ôn lại</h3>
          <button class="btn btn-ghost btn-xs" id="jumpOrigCardsBtn">18 câu ôn gốc →</button>
        </div>
        <div class="focus-list">
          ${weakCards.length ? weakCards.map(c => `
            <button class="focus-item" data-jump-fc="${c.id}">
              <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escapeHtml(c.q.replace(/<[^>]+>/g, ''))}</span>
              <span class="tag ${state.cardRating[c.id] === 'again' ? 'tag-rose' : 'tag-amber'}">${state.cardRating[c.id] === 'again' ? 'Quên' : 'Lơ mơ'}</span>
            </button>`).join('') : '<div class="muted" style="padding:8px 0">Chưa có thẻ bị đánh dấu yếu. Hãy bắt đầu ôn <strong>18 câu ôn gốc của thầy</strong> hoặc lật thẻ ngẫu nhiên!</div>'}
        </div>
      </div>`;

    $$('[data-goto]', $('#dashboardFocusRow')).forEach(b => b.addEventListener('click', () => switchView(b.dataset.goto)));
    $$('[data-jump-ex]').forEach(b => b.addEventListener('click', () => {
      activeExId = b.dataset.jumpEx;
      buildActiveExercise('orig');
      switchView('exercises');
    }));
    $$('[data-jump-fc]').forEach(b => b.addEventListener('click', () => {
      activeFcMod = 'all'; activeFcStatus = 'all'; $('#fcStatusFilter').value = 'all';
      rebuildFcDeck(false);
      const idx = fcDeck.findIndex(c => c.id === b.dataset.jumpFc);
      if (idx >= 0) fcIndex = idx;
      switchView('flashcards');
    }));
    const joc = $('#jumpOrigCardsBtn');
    if (joc) joc.addEventListener('click', () => {
      activeFcMod = 'all'; activeFcStatus = 'orig'; $('#fcStatusFilter').value = 'orig';
      switchView('flashcards');
    });

    $('#dashboardErrata').innerHTML = window.ERRATA_LIST.map(e => `
      <div class="errata-item"><strong>${e.where}:</strong> ${e.text}</div>`).join('');
  }

  /* ===================== 2. 2-COLUMN TEXTBOOK READER ===================== */
  function renderTheory() {
    $('#theoryTabs').innerHTML = window.THEORY_MODULES.map(m => {
      const done = m.lessons.filter(l => state.lessonsDone[l.id]).length;
      return `<button class="pill ${m.id === activeTheoryMod && !theoryQuery ? 'active' : ''}" data-tmod="${m.id}">${m.icon} ${m.short} (${done}/${m.lessons.length})</button>`;
    }).join('');
    $$('[data-tmod]').forEach(b => b.addEventListener('click', () => {
      activeTheoryMod = b.dataset.tmod;
      const mod = window.THEORY_MODULES.find(m => m.id === activeTheoryMod);
      activeLessonId = mod.lessons[0].id;
      theoryQuery = '';
      $('#theorySearch').value = '';
      renderTheory();
    }));

    const q = theoryQuery.trim().toLowerCase();
    if (q) {
      const hits = allLessons().filter(l => {
        const hay = `${l.title} ${l.sub} ${l.core} ${l.deep || ''} ${l.trap || ''}`.replace(/<[^>]+>/g, ' ').toLowerCase();
        return hay.includes(q);
      });
      $('#theoryReader').style.display = 'none';
      const box = $('#theorySearchResults');
      box.style.display = 'block';
      box.innerHTML = hits.length
        ? `<p class="muted" style="margin-bottom:12px">Tìm thấy <strong>${hits.length}</strong> bài học khớp "<em>${escapeHtml(theoryQuery)}</em>". Bấm để mở bài:</p>
           <div class="search-hit-grid">${hits.map(l => `
             <button class="search-hit-card" data-hit-mod="${l.mod.id}" data-hit-lid="${l.id}">
               <div style="display:flex;justify-content:space-between;gap:8px;margin-bottom:6px">
                 <span class="tag tag-blue">${l.mod.short} · Bài ${l.num}</span>
                 ${l.hot ? '<span class="tag tag-amber">★ Trọng tâm</span>' : ''}
               </div>
               <h3>${l.title}</h3>
               <p class="muted" style="font-size:0.82rem;margin-top:4px">${l.sub}</p>
             </button>`).join('')}</div>`
        : `<div class="empty-state">Không tìm thấy bài nào khớp từ khóa "<em>${escapeHtml(theoryQuery)}</em>".</div>`;
      $$('[data-hit-lid]').forEach(b => b.addEventListener('click', () => {
        activeTheoryMod = b.dataset.hitMod;
        activeLessonId = b.dataset.hitLid;
        theoryQuery = '';
        $('#theorySearch').value = '';
        renderTheory();
      }));
      return;
    }

    $('#theorySearchResults').style.display = 'none';
    $('#theoryReader').style.display = 'grid';

    const mod = window.THEORY_MODULES.find(m => m.id === activeTheoryMod) || window.THEORY_MODULES[0];
    let lesson = mod.lessons.find(l => l.id === activeLessonId);
    if (!lesson) { lesson = mod.lessons[0]; activeLessonId = lesson.id; }

    // Render left sticky TOC (collapsible on tablet/mobile <= 1080px)
    const doneMod = mod.lessons.filter(l => state.lessonsDone[l.id]).length;
    const tocEl = $('#theoryToc');
    tocEl.classList.toggle('is-open', tocMobileOpen);
    tocEl.innerHTML = `
      <button type="button" class="toc-header-btn" id="tocToggleBtn" aria-expanded="${tocMobileOpen ? 'true' : 'false'}">
        <div style="min-width:0;flex:1;">
          <div style="display:flex;align-items:center;gap:8px;">
            <span style="font-size:1.1rem">${mod.icon}</span>
            <strong style="color:var(--navy);font-size:0.93rem">${mod.short} (${doneMod}/${mod.lessons.length})</strong>
          </div>
          <div class="toc-source">${mod.source}</div>
          <div class="toc-current-sub">Đang đọc: Bài ${lesson.num} · ${lesson.title}</div>
        </div>
        <span class="toc-chevron" aria-hidden="true">▾</span>
      </button>
      <div class="toc-list">
        ${mod.lessons.map(l => `
          <button class="toc-item ${l.id === lesson.id ? 'active' : ''} ${state.lessonsDone[l.id] ? 'done' : ''}" data-lid="${l.id}">
            <span class="toc-num">${l.num}</span>
            <span style="flex:1;line-height:1.35">${l.title}</span>
            <span class="toc-dot" title="${state.lessonsDone[l.id] ? 'Đã hiểu' : 'Chưa đánh dấu'}"></span>
          </button>`).join('')}
      </div>`;
    const tocToggle = $('#tocToggleBtn');
    if (tocToggle) tocToggle.addEventListener('click', () => {
      if (window.innerWidth > 1080) return;
      tocMobileOpen = !tocMobileOpen;
      tocEl.classList.toggle('is-open', tocMobileOpen);
      tocToggle.setAttribute('aria-expanded', tocMobileOpen ? 'true' : 'false');
    });
    $$('.toc-item').forEach(b => b.addEventListener('click', () => {
      activeLessonId = b.dataset.lid;
      tocMobileOpen = false;
      renderTheory();
      $('#theoryArticle').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }));

    // Prev / Next lesson across full curriculum
    const flat = allLessons();
    const curIdx = flat.findIndex(x => x.id === lesson.id);
    const prev = curIdx > 0 ? flat[curIdx - 1] : null;
    const next = curIdx < flat.length - 1 ? flat[curIdx + 1] : null;
    const isDone = !!state.lessonsDone[lesson.id];

    $('#theoryArticle').innerHTML = `
      <div class="article-banner">
        <div class="article-badges">
          <span class="tag tag-blue">${mod.short} · Bài ${lesson.num}</span>
          ${lesson.hot ? '<span class="tag tag-amber">★ Trọng tâm thi vấn đáp</span>' : ''}
          ${isDone ? '<span class="tag tag-emerald">✓ Đã hiểu</span>' : ''}
          <div style="margin-left:auto;display:flex;gap:6px;flex-wrap:wrap;">
            <button class="btn btn-secondary btn-xs" id="openMmInlineBtn">🧠 Sơ đồ tư duy chương này</button>
            ${lesson.labLink ? `<button class="btn btn-secondary btn-xs" id="openLabInlineBtn">🔬 Mở mô phỏng →</button>` : ''}
          </div>
        </div>
        <h2>${lesson.title}</h2>
        <p class="muted" style="margin-bottom:0">${lesson.sub}</p>
      </div>

      <div class="article-body">
        ${lesson.core}
        ${lesson.deep ? `<div class="callout callout-deep"><div class="callout-title">💡 Giải thích sâu dễ hiểu (để trả lời "Vì sao?")</div>${lesson.deep}</div>` : ''}
        ${lesson.trap ? `<div class="callout callout-trap"><div class="callout-title">⚠️ Bẫy vấn đáp / Lưu ý tài liệu gốc</div>${lesson.trap}</div>` : ''}
        ${lesson.oral && lesson.oral.length ? `<div class="callout callout-oral"><div class="callout-title">🗣️ Dàn ý trả lời vấn đáp 30 giây</div><ul>${lesson.oral.map(x => `<li>${x}</li>`).join('')}</ul></div>` : ''}
        ${lesson.recall ? `
          <div class="recall-box">
            <div class="recall-q">❓ Tự kiểm tra nhanh: ${lesson.recall.q}</div>
            <button class="btn btn-secondary btn-xs" id="recallToggleBtn">Xem đáp án</button>
            <div class="recall-ans" id="recallAnsEl">${lesson.recall.a}</div>
          </div>` : ''}
      </div>

      <div class="article-nav-footer">
        <button class="btn btn-secondary btn-sm" id="prevLessonBtn" ${!prev ? 'disabled' : ''}>← ${prev ? prev.num : 'Đầu'}</button>
        <button class="check-done-btn ${isDone ? 'is-done' : ''}" id="toggleLessonDoneBtn">
          ${isDone ? '✓ Đã đánh dấu hiểu bài' : '○ Đánh dấu đã hiểu bài này'}
        </button>
        <button class="btn btn-primary btn-sm" id="nextLessonBtn" ${!next ? 'disabled' : ''}>${next ? 'Bài ' + next.num : 'Hết'} →</button>
      </div>`;

    const mmBtn = $('#openMmInlineBtn');
    if (mmBtn) mmBtn.addEventListener('click', () => { activeMmId = 'mm-' + mod.id; switchView('mindmaps'); });
    const labBtn = $('#openLabInlineBtn');
    if (labBtn) labBtn.addEventListener('click', () => { activeLabId = lesson.labLink; switchView('labs'); });
    const recBtn = $('#recallToggleBtn');
    if (recBtn) recBtn.addEventListener('click', () => {
      const a = $('#recallAnsEl');
      const open = a.classList.toggle('open');
      recBtn.textContent = open ? 'Ẩn đáp án' : 'Xem đáp án';
    });
    $('#toggleLessonDoneBtn').addEventListener('click', () => {
      if (state.lessonsDone[lesson.id]) delete state.lessonsDone[lesson.id];
      else state.lessonsDone[lesson.id] = true;
      saveState();
      renderTheory();
      showToast(state.lessonsDone[lesson.id] ? '✓ Đã lưu tiến độ bài này!' : 'Đã bỏ đánh dấu.');
    });
    if (prev) $('#prevLessonBtn').addEventListener('click', () => { activeTheoryMod = prev.mod.id; activeLessonId = prev.id; renderTheory(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
    if (next) $('#nextLessonBtn').addEventListener('click', () => { activeTheoryMod = next.mod.id; activeLessonId = next.id; renderTheory(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
  }

  /* ===================== 3. 3D FLASHCARDS ===================== */
  function rebuildFcDeck(shuffle) {
    fcDeck = window.FLASHCARDS_DATA.filter(c => {
      if (activeFcMod !== 'all' && c.mod !== activeFcMod) return false;
      const r = state.cardRating[c.id];
      if (activeFcStatus === 'unseen') return !r;
      if (activeFcStatus === 'again') return r === 'again';
      if (activeFcStatus === 'hard') return r === 'hard';
      if (activeFcStatus === 'good') return r === 'good';
      if (activeFcStatus === 'orig') return !!c.orig;
      return true;
    });
    if (shuffle) {
      for (let i = fcDeck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = fcDeck[i]; fcDeck[i] = fcDeck[j]; fcDeck[j] = tmp;
      }
    }
    fcIndex = 0;
    fcRevealed = false;
  }

  function renderFlashcards() {
    const mods = [{ id: 'all', short: 'Tất cả' }].concat(window.THEORY_MODULES);
    $('#fcModuleTabs').innerHTML = mods.map(m =>
      `<button class="pill ${m.id === activeFcMod ? 'active' : ''}" data-fcmod="${m.id}">${m.short}</button>`
    ).join('');
    $$('[data-fcmod]').forEach(b => b.addEventListener('click', () => {
      activeFcMod = b.dataset.fcmod; rebuildFcDeck(false); renderFlashcards();
    }));

    if (!fcDeck.length) {
      $('#fcStage').innerHTML = `<div class="empty-state">Không có thẻ nào khớp bộ lọc hiện tại. Hãy đổi sang <strong>Mọi trạng thái</strong>.</div>`;
      return;
    }

    const card = fcDeck[fcIndex];
    const meta = modMeta(card.mod);
    const rating = state.cardRating[card.id];
    const ratingTag = rating === 'good' ? '<span class="tag tag-emerald">✓ Đã thuộc</span>'
      : rating === 'hard' ? '<span class="tag tag-amber">Còn lơ mơ</span>'
        : rating === 'again' ? '<span class="tag tag-rose">Cần ôn gấp</span>'
          : '<span class="tag tag-slate">Chưa học</span>';
    const deckPct = Math.round(((fcIndex + 1) / fcDeck.length) * 100);

    $('#fcStage').innerHTML = `
      <div class="fc-meta-bar">
        <span>Thẻ ${fcIndex + 1} / ${fcDeck.length} (${deckPct}%)</span>
        <span>${meta.short}${card.ref ? ' · ' + card.ref : ''}</span>
      </div>
      <div class="fc-deck-bar"><div class="fc-deck-fill" style="width:${deckPct}%"></div></div>
      <div class="fc-scene">
        <div class="fc-flipper ${fcRevealed ? 'flipped' : ''}" id="fcFlipper">
          <div class="fc-face fc-front" id="fcFront">
            <div>
              <div class="fc-card-badges">
                <span class="tag tag-blue">${meta.short}</span>
                ${card.orig ? '<span class="tag tag-indigo">★ Đề ôn gốc của thầy</span>' : ''}
                ${ratingTag}
              </div>
              <div class="fc-question">${card.q}</div>
            </div>
            <div class="fc-hint-line">💡 Tự trả lời thành lời trước, rồi <strong>bấm vào thẻ</strong> (hoặc nhấn <code>Space</code>) để lật xem đáp án</div>
          </div>
          <div class="fc-face fc-back">
            <div>
              <div class="fc-card-badges">
                <span class="tag tag-teal">Đáp án chuẩn vấn đáp</span>
                <span class="tag tag-slate">${meta.short}</span>
                ${ratingTag}
              </div>
              <div style="font-size:0.9rem;color:var(--muted);margin-bottom:10px;font-weight:600">${card.q}</div>
              <ul style="font-size:0.94rem;color:var(--ink-2)">${card.rubric.map(r => `<li>${r}</li>`).join('')}</ul>
              ${card.followUp ? `<div class="fc-followup"><strong>💬 Câu hỏi phụ / Lưu ý:</strong> ${card.followUp}</div>` : ''}
            </div>
            <div style="text-align:right;margin-top:12px">
              <button class="btn btn-ghost btn-xs" id="fcFlipBackBtn">↺ Lật lại mặt trước</button>
            </div>
          </div>
        </div>
      </div>
      <div class="fc-actions" id="fcActionsBar">
        ${fcActionsHtml()}
      </div>
      <div class="fc-kbd-note">Phím tắt: <code>Space</code> lật thẻ · <code>1 / 2 / 3</code> chấm mức độ · <code>← / →</code> chuyển thẻ</div>`;

    $('#fcFront').addEventListener('click', () => setFcFlipped(true));
    const fb = $('#fcFlipBackBtn'); if (fb) fb.addEventListener('click', () => setFcFlipped(false));
    bindFcActions();
  }

  function fcActionsHtml() {
    return `
      <button class="btn btn-secondary" id="fcPrevBtn" ${fcIndex === 0 ? 'disabled' : ''}>← Trước</button>
      ${fcRevealed ? `
        <div class="fc-rate-group">
          <button class="btn btn-rose btn-sm" data-rate="again">1 · Quên rồi</button>
          <button class="btn btn-amber btn-sm" data-rate="hard">2 · Lơ mơ</button>
          <button class="btn btn-emerald btn-sm" data-rate="good">3 · Trôi chảy ✓</button>
        </div>` : `<button class="btn btn-primary" id="fcFlipBtn">Lật xem đáp án</button>`}
      <button class="btn btn-secondary" id="fcNextBtn" ${fcIndex === fcDeck.length - 1 ? 'disabled' : ''}>Sau →</button>`;
  }

  function bindFcActions() {
    const fl = $('#fcFlipBtn'); if (fl) fl.addEventListener('click', () => setFcFlipped(true));
    const prev = $('#fcPrevBtn'); if (prev) prev.addEventListener('click', () => { if (fcIndex > 0) { fcIndex--; fcRevealed = false; renderFlashcards(); } });
    const next = $('#fcNextBtn'); if (next) next.addEventListener('click', () => { if (fcIndex < fcDeck.length - 1) { fcIndex++; fcRevealed = false; renderFlashcards(); } });
    $$('[data-rate]').forEach(b => b.addEventListener('click', () => rateCurrentCard(b.dataset.rate)));
  }

  function setFcFlipped(val) {
    fcRevealed = val;
    const flipper = $('#fcFlipper');
    if (flipper) flipper.classList.toggle('flipped', val);
    const bar = $('#fcActionsBar');
    if (bar) { bar.innerHTML = fcActionsHtml(); bindFcActions(); }
  }

  function rateCurrentCard(level) {
    if (!fcDeck.length) return;
    state.cardRating[fcDeck[fcIndex].id] = level;
    saveState();
    if (fcIndex < fcDeck.length - 1) { fcIndex++; fcRevealed = false; }
    renderFlashcards();
  }

  /* ===================== 4. EXERCISES ===================== */
  function buildActiveExercise(mode) {
    activeExMode = mode;
    const tpl = window.EXERCISE_TEMPLATES.find(e => e.id === activeExId) || window.EXERCISE_TEMPLATES[0];
    activeExInstance = tpl.build(mode === 'orig');
  }

  function renderExercises() {
    if (!activeExInstance) buildActiveExercise('orig');
    const groups = [], map = {};
    window.EXERCISE_TEMPLATES.forEach(t => {
      if (!map[t.group]) { map[t.group] = { label: t.groupLabel, items: [] }; groups.push(map[t.group]); }
      map[t.group].items.push(t);
    });

    const tpl = window.EXERCISE_TEMPLATES.find(e => e.id === activeExId) || window.EXERCISE_TEMPLATES[0];
    const exListEl = $('#exerciseList');
    exListEl.classList.toggle('is-open', exListMobileOpen);
    exListEl.innerHTML = `
      <button type="button" class="ex-list-header-btn" id="exListToggleBtn" aria-expanded="${exListMobileOpen ? 'true' : 'false'}">
        <span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">📋 Chọn dạng bài · <span style="color:var(--accent)">${tpl.code}</span></span>
        <span class="toc-chevron" aria-hidden="true">▾</span>
      </button>
      <div class="ex-list-body">
        ${groups.map(g => `
          <div class="ex-group-label">${g.label}</div>
          ${g.items.map(t => `
            <button class="ex-item-btn ${t.id === activeExId ? 'active' : ''}" data-exid="${t.id}">
              <span class="ex-code">${t.code}</span>
              <span>${t.title}</span>
              ${state.exSolved[t.id] ? '<span class="ex-check">✓</span>' : ''}
            </button>`).join('')}`).join('')}
      </div>`;

    const exToggle = $('#exListToggleBtn');
    if (exToggle) exToggle.addEventListener('click', () => {
      exListMobileOpen = !exListMobileOpen;
      exListEl.classList.toggle('is-open', exListMobileOpen);
      exToggle.setAttribute('aria-expanded', exListMobileOpen ? 'true' : 'false');
    });

    $$('[data-exid]').forEach(b => b.addEventListener('click', () => {
      activeExId = b.dataset.exid;
      exListMobileOpen = false;
      buildActiveExercise('orig');
      renderExercises();
    }));

    const inst = activeExInstance;

    $('#exerciseWorkspace').innerHTML = `
      <div class="ex-card">
        <div class="ex-head">
          <div>
            <div style="display:flex;gap:7px;align-items:center;margin-bottom:5px;flex-wrap:wrap;">
              <span class="tag ${tpl.bonus ? 'tag-slate' : 'tag-blue'}">${tpl.code}${tpl.bonus ? ' · Mở rộng' : ' · Trọng tâm'}</span>
              <span class="tag ${activeExMode === 'orig' ? 'tag-indigo' : 'tag-teal'}">${activeExMode === 'orig' ? 'Số liệu đề gốc' : 'Số liệu ngẫu nhiên mới'}</span>
              ${state.exSolved[tpl.id] ? '<span class="tag tag-emerald">✓ Đã chinh phục</span>' : ''}
            </div>
            <h2>${tpl.title}</h2>
          </div>
          <div style="display:flex;gap:7px;flex-wrap:wrap;">
            <button class="btn btn-primary btn-sm" id="exNewNumBtn">🎲 Đổi số liệu mới</button>
            <button class="btn btn-secondary btn-sm" id="exOrigBtn">Đề gốc của thầy</button>
          </div>
        </div>
        <div class="ex-prompt">${inst.prompt}</div>
        <form id="exForm">
          <div class="ex-inputs-grid">
            ${inst.fields.map(f => `
              <div class="ex-field" data-fid="${f.id}">
                <label for="in_${f.id}">${f.label}</label>
                <div class="ex-input-row">
                  <input id="in_${f.id}" type="text" inputmode="decimal" autocomplete="off" placeholder="Nhập số..." />
                  <span class="ex-unit">${f.unit}</span>
                </div>
                <div class="ex-field-msg" id="msg_${f.id}"></div>
              </div>`).join('')}
          </div>
          <div class="ex-actions">
            <button type="submit" class="btn btn-emerald">Kiểm tra đáp án</button>
            <button type="button" class="btn btn-secondary" id="exHintBtn">💡 Gợi ý công thức</button>
            <button type="button" class="btn btn-ghost" id="exSolBtn">Xem lời giải chi tiết</button>
          </div>
        </form>
        <div id="exBanner"></div>
        <div id="exHintWrap" style="display:none" class="ex-hint-box">${inst.hint}</div>
        <div id="exSolWrap" style="display:none" class="ex-solution-box">
          <h4>Lời giải chi tiết từng bước</h4>
          ${inst.solution}
          ${inst.note ? `<div class="callout callout-trap" style="margin-top:10px;font-size:0.86rem">${inst.note}</div>` : ''}
        </div>
      </div>`;

    $('#exNewNumBtn').addEventListener('click', () => { buildActiveExercise('random'); renderExercises(); });
    $('#exOrigBtn').addEventListener('click', () => { buildActiveExercise('orig'); renderExercises(); });
    $('#exHintBtn').addEventListener('click', () => { const w = $('#exHintWrap'); w.style.display = w.style.display === 'none' ? 'block' : 'none'; });
    $('#exSolBtn').addEventListener('click', () => { const w = $('#exSolWrap'); w.style.display = w.style.display === 'none' ? 'block' : 'none'; });
    $('#exForm').addEventListener('submit', (e) => {
      e.preventDefault();
      let allOk = true;
      inst.fields.forEach(f => {
        const box = $(`.ex-field[data-fid="${f.id}"]`), msg = $(`#msg_${f.id}`);
        const val = parseUserNum($(`#in_${f.id}`).value);
        box.classList.remove('correct', 'wrong');
        if (isFieldCorrect(f, val)) {
          box.classList.add('correct'); msg.textContent = `✓ Chính xác! (Chuẩn: ${f.display})`;
        } else {
          allOk = false; box.classList.add('wrong');
          msg.textContent = Number.isNaN(val) ? '✗ Chưa nhập số hợp lệ.' : '✗ Chưa đúng (kiểm tra công thức/đơn vị/làm tròn).';
        }
      });
      if (allOk) {
        state.exSolved[tpl.id] = true; saveState();
        $('#exBanner').innerHTML = `<div class="ex-banner ok">🎉 Xuất sắc! Bạn đã giải đúng toàn bộ ${tpl.code}. Bấm <strong>Đổi số liệu mới</strong> để luyện thêm nhé!</div>`;
        const btn = $(`.ex-item-btn[data-exid="${tpl.id}"]`);
        if (btn && !btn.querySelector('.ex-check')) btn.insertAdjacentHTML('beforeend', '<span class="ex-check">✓</span>');
      } else {
        $('#exBanner').innerHTML = `<div class="ex-banner err">Còn ô chưa đúng. Hãy bấm <strong>Gợi ý công thức</strong> hoặc <strong>Xem lời giải chi tiết</strong>.</div>`;
      }
    });
  }

  /* ===================== 5. MOCK ORAL EXAM ===================== */
  function clearMockTimer() {
    if (mockSession && mockSession.timerId) { clearInterval(mockSession.timerId); mockSession.timerId = null; }
  }
  function formatTimer(sec) {
    if (sec === null) return '∞';
    return `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;
  }
  function updateTimerVisual() {
    const el = $('#mockTimerEl');
    if (!el || !mockSession) return;
    el.textContent = formatTimer(mockSession.remainSec);
    el.classList.remove('warn', 'danger');
    if (mockSession.remainSec !== null) {
      if (mockSession.remainSec <= 60) el.classList.add('danger');
      else if (mockSession.remainSec <= 180) el.classList.add('warn');
    }
  }

  function renderMock() {
    if (!mockSession) return renderMockSetup();
    const s = mockSession, meta = modMeta(s.card.mod);
    let scoreHtml = '';
    if (s.submitted) {
      const total = s.theoryPts + s.exPts;
      const grade = total >= 8.5 ? 'Xuất sắc (A)' : total >= 7.0 ? 'Khá – Giỏi (B)' : total >= 5.5 ? 'Đạt (C)' : 'Cần ôn thêm!';
      scoreHtml = `
        <div class="score-summary">
          <div>
            <div style="font-size:0.78rem;opacity:0.85;font-weight:700;letter-spacing:0.05em">KẾT QUẢ BÀI THI THỬ</div>
            <div style="display:flex;align-items:baseline;gap:12px;margin-top:4px;flex-wrap:wrap;">
              <span class="score-big">${total.toFixed(1).replace('.', ',')} / 10</span>
              <span class="tag tag-amber">${grade}</span>
            </div>
            <div style="font-size:0.88rem;margin-top:6px;opacity:0.92">Lý thuyết: <strong>${s.theoryPts.toFixed(1).replace('.', ',')}/5</strong> · Bài tập: <strong>${s.exPts.toFixed(1).replace('.', ',')}/5</strong></div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-primary" id="mockNewBtn">🎲 Bốc đề mới</button>
            <button class="btn btn-glass" id="mockBackSetupBtn">Về cài đặt</button>
          </div>
        </div>`;
    }
    $('#mockContainer').innerHTML = `
      <div class="mock-topbar">
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
          <strong>Đề thi vấn đáp thử</strong>
          <span class="tag tag-blue">LT: ${meta.short}</span>
          <span class="tag tag-teal">BT: ${s.exTpl.code}</span>
        </div>
        <div style="display:flex;align-items:center;gap:10px;">
          <span class="timer-badge" id="mockTimerEl">${formatTimer(s.remainSec)}</span>
          ${!s.submitted ? '<button class="btn btn-amber btn-sm" id="mockSubmitBtn">Nộp bài &amp; Chấm</button>' : ''}
          <button class="btn btn-glass btn-sm" id="mockExitBtn">Thoát</button>
        </div>
      </div>
      ${scoreHtml}
      <div class="two-col-grid">
        <div class="card">
          <div class="card-head"><h3>Phần 1: Lý thuyết vấn đáp</h3><span class="tag tag-indigo">5,0 điểm</span></div>
          <div class="ex-prompt" style="font-weight:700;color:var(--navy)">${s.card.q}</div>
          <label for="mockScratch" style="font-size:0.82rem;font-weight:700;color:var(--muted)">Giấy nháp / Dàn ý trước khi trình bày miệng:</label>
          <textarea id="mockScratch" class="scratchpad" placeholder="Gạch nhanh các ý chính, công thức, phương trình phản ứng...">${escapeHtml(s.scratch || '')}</textarea>
          ${s.submitted ? `
            <div style="margin-top:16px;padding-top:14px;border-top:2px dashed var(--border-strong);">
              <h4>Tự chấm thang điểm (tích các ý bạn đã nói đúng):</h4>
              <div class="rubric-list">${s.card.rubric.map((r, i) => `
                <label class="rubric-item">
                  <input type="checkbox" class="mock-rubric-cb" data-ridx="${i}" ${s.theoryChecked[i] ? 'checked' : ''}/>
                  <span>${r}</span>
                </label>`).join('')}</div>
              ${s.card.followUp ? `<div class="fc-followup"><strong>💬 Câu hỏi phụ thầy có thể vặn thêm:</strong> ${s.card.followUp}</div>` : ''}
            </div>` : ''}
        </div>
        <div class="card">
          <div class="card-head"><h3>Phần 2: Bài tập đổi số (${s.exTpl.code})</h3><span class="tag tag-teal">5,0 điểm</span></div>
          <div class="ex-prompt">${s.exInst.prompt}</div>
          <div class="ex-inputs-grid" style="grid-template-columns:1fr;">
            ${s.exInst.fields.map(f => {
              const saved = s.answers[f.id] || '';
              let cls = '', msg = '';
              if (s.submitted) {
                const ok = isFieldCorrect(f, parseUserNum(saved));
                cls = ok ? 'correct' : 'wrong';
                msg = ok ? `✓ Đúng (Chuẩn: ${f.display})` : `✗ Sai — Đáp án đúng: ${f.display} ${f.unit}`;
              }
              return `<div class="ex-field ${cls}">
                <label for="mk_${f.id}">${f.label}</label>
                <div class="ex-input-row">
                  <input id="mk_${f.id}" type="text" inputmode="decimal" value="${escapeHtml(saved)}" ${s.submitted ? 'disabled' : ''} placeholder="Nhập kết quả..."/>
                  <span class="ex-unit">${f.unit}</span>
                </div>
                ${msg ? `<div class="ex-field-msg">${msg}</div>` : ''}
              </div>`;
            }).join('')}
          </div>
          ${s.submitted ? `<div class="ex-solution-box"><h4>Lời giải chi tiết</h4>${s.exInst.solution}${s.exInst.note ? `<div class="callout callout-trap" style="margin-top:8px;font-size:0.84rem">${s.exInst.note}</div>` : ''}</div>` : ''}
        </div>
      </div>`;

    $('#mockScratch').addEventListener('input', e => { s.scratch = e.target.value; });
    if (!s.submitted) {
      s.exInst.fields.forEach(f => { $(`#mk_${f.id}`).addEventListener('input', e => { s.answers[f.id] = e.target.value; }); });
      $('#mockSubmitBtn').addEventListener('click', submitMockExam);
    } else {
      $$('.mock-rubric-cb').forEach(cb => cb.addEventListener('change', () => {
        s.theoryChecked[parseInt(cb.dataset.ridx, 10)] = cb.checked;
        let cnt = 0;
        for (const k in s.theoryChecked) { if (s.theoryChecked[k]) cnt++; }
        s.theoryPts = (cnt / s.card.rubric.length) * 5;
        if (s.historyIdx !== undefined && state.mockHistory[s.historyIdx]) {
          state.mockHistory[s.historyIdx].theoryPts = Number(s.theoryPts.toFixed(1));
          state.mockHistory[s.historyIdx].score = Number((s.theoryPts + s.exPts).toFixed(1));
          saveState();
        }
        renderMock();
      }));
      $('#mockNewBtn').addEventListener('click', () => startMockExam(s.opts));
      $('#mockBackSetupBtn').addEventListener('click', () => { clearMockTimer(); mockSession = null; renderMock(); });
    }
    $('#mockExitBtn').addEventListener('click', () => { clearMockTimer(); mockSession = null; renderMock(); });
    updateTimerVisual();
  }

  function submitMockExam() {
    const s = mockSession;
    if (!s || s.submitted) return;
    clearMockTimer();
    s.submitted = true;
    const okCnt = s.exInst.fields.filter(f => isFieldCorrect(f, parseUserNum(s.answers[f.id] || ''))).length;
    s.exPts = (okCnt / s.exInst.fields.length) * 5;
    s.theoryPts = 0;
    if (okCnt === s.exInst.fields.length) state.exSolved[s.exTpl.id] = true;
    const now = new Date();
    const dateStr = `${String(now.getDate()).padStart(2, '0')}/${String(now.getMonth() + 1).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    state.mockHistory.unshift({
      date: dateStr, score: Number(s.exPts.toFixed(1)), theoryPts: 0,
      exPts: Number(s.exPts.toFixed(1)), modShort: modMeta(s.card.mod).short, exCode: s.exTpl.code
    });
    if (state.mockHistory.length > 15) state.mockHistory.pop();
    s.historyIdx = 0;
    saveState();
    renderMock();
    showToast('Đã chấm bài tập! Hãy tích các ý lý thuyết bạn nói đúng.');
  }

  function startMockExam(opts) {
    clearMockTimer();
    const poolCards = window.FLASHCARDS_DATA.filter(c => opts.mods.includes(c.mod));
    const poolEx = window.EXERCISE_TEMPLATES.filter(e => opts.exGroups.includes(e.group));
    if (!poolCards.length || !poolEx.length) { showToast('Chọn ít nhất 1 chương lý thuyết và 1 nhóm bài tập!'); return; }
    const card = poolCards[Math.floor(Math.random() * poolCards.length)];
    const exTpl = poolEx[Math.floor(Math.random() * poolEx.length)];
    const dur = opts.minutes > 0 ? opts.minutes * 60 : null;
    mockSession = {
      opts, card, exTpl, exInst: exTpl.build(false),
      remainSec: dur, timerId: null, submitted: false,
      scratch: '', answers: {}, theoryChecked: {}, theoryPts: 0, exPts: 0
    };
    if (dur !== null) {
      mockSession.timerId = setInterval(() => {
        if (!mockSession || mockSession.submitted) return clearMockTimer();
        mockSession.remainSec--; updateTimerVisual();
        if (mockSession.remainSec <= 0) { showToast('⏰ Hết giờ chuẩn bị!'); submitMockExam(); }
      }, 1000);
    }
    renderMock();
  }

  function renderMockSetup() {
    const exGroups = [
      { id: 'DO', label: 'DO & So màu (VD1–8)', def: true },
      { id: 'BOD', label: 'BOD₅ (VD9–11)', def: true },
      { id: 'COD', label: 'COD (VD12–13)', def: true },
      { id: 'N', label: 'Nitơ (VD14–16)', def: true },
      { id: 'P', label: 'Photpho (VD17–18)', def: true },
      { id: 'CL', label: 'Clorua (VD19)', def: true },
      { id: 'BONUS', label: 'Mở rộng Ch.2–5 (phụ)', def: false }
    ];
    $('#mockContainer').innerHTML = `
      <div class="mock-setup-grid">
        <div class="card">
          <h3>Cấu hình bốc đề</h3>
          <p class="muted" style="margin-top:4px">Phạm vi câu hỏi lý thuyết (5 điểm):</p>
          <div class="check-grid">${window.THEORY_MODULES.map(m => `<label class="check-pill"><input type="checkbox" class="mk-mod" value="${m.id}" checked/> ${m.icon} ${m.short}</label>`).join('')}</div>
          <p class="muted">Phạm vi bài tập đổi số (5 điểm — mặc định 18 dạng file bài tập):</p>
          <div class="check-grid">${exGroups.map(g => `<label class="check-pill"><input type="checkbox" class="mk-exg" value="${g.id}" ${g.def ? 'checked' : ''}/> ${g.label}</label>`).join('')}</div>
          <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-top:6px;">
            <label for="mkTime" style="font-size:0.86rem;font-weight:700;color:var(--navy)">Thời gian:</label>
            <select id="mkTime" class="select-input">
              <option value="10">10 phút</option>
              <option value="15" selected>15 phút (khuyến nghị)</option>
              <option value="20">20 phút</option>
              <option value="0">Không giới hạn</option>
            </select>
            <button class="btn btn-primary btn-lg" id="startMockBtn" style="margin-left:auto">🎲 Bốc đề ngay</button>
          </div>
        </div>
        <div class="card">
          <div class="card-head"><h3>Lịch sử thi thử</h3>${state.mockHistory.length ? '<button class="btn btn-ghost btn-xs" id="clearHistBtn">Xóa</button>' : ''}</div>
          ${state.mockHistory.length ? `<div class="history-list">${state.mockHistory.map(h => `
            <div class="history-row">
              <div><strong>${h.modShort} + ${h.exCode}</strong><div class="muted" style="font-size:0.75rem">${h.date} · LT ${h.theoryPts.toFixed(1)} · BT ${h.exPts.toFixed(1)}</div></div>
              <span class="tag ${h.score >= 8 ? 'tag-emerald' : h.score >= 5.5 ? 'tag-blue' : 'tag-rose'}">${h.score.toFixed(1).replace('.', ',')}/10</span>
            </div>`).join('')}</div>` : '<div class="empty-state" style="padding:28px 14px">Chưa có lượt thi thử nào. Bấm <strong>Bốc đề ngay</strong>!</div>'}
        </div>
      </div>`;
    $('#startMockBtn').addEventListener('click', () => {
      startMockExam({
        mods: $$('.mk-mod:checked').map(c => c.value),
        exGroups: $$('.mk-exg:checked').map(c => c.value),
        minutes: parseInt($('#mkTime').value, 10)
      });
    });
    const clr = $('#clearHistBtn');
    if (clr) clr.addEventListener('click', () => { state.mockHistory = []; saveState(); renderMock(); });
  }

  /* ===================== 2B. MIND MAPS ===================== */
  function renderMindMapsView() {
    if (!window.MINDMAPS_DATA || !window.renderMindMap) return;
    $('#mmTabs').innerHTML = window.MINDMAPS_DATA.map(m =>
      `<button class="pill ${m.id === activeMmId ? 'active' : ''}" data-mm="${m.id}">${m.short}</button>`
    ).join('');
    $$('[data-mm]').forEach(b => b.addEventListener('click', () => {
      activeMmId = b.dataset.mm;
      renderMindMapsView();
    }));
    window.renderMindMap(activeMmId, $('#mmStage'), {
      openLesson: function (lessonId) {
        const hit = allLessons().find(l => l.id === lessonId);
        if (hit) {
          activeTheoryMod = hit.mod.id;
          activeLessonId = hit.id;
          theoryQuery = '';
          const inp = $('#theorySearch');
          if (inp) inp.value = '';
          switchView('theory');
        }
      },
      openLab: function (labId) {
        activeLabId = labId;
        switchView('labs');
      }
    });
  }

  /* ===================== 6. LABS ===================== */
  function renderLabs() {
    $('#labTabs').innerHTML = window.LAB_DEFINITIONS.map(l =>
      `<button class="pill ${l.id === activeLabId ? 'active' : ''}" data-lab="${l.id}">${l.label}</button>`
    ).join('');
    $$('[data-lab]').forEach(b => b.addEventListener('click', () => { activeLabId = b.dataset.lab; renderLabs(); }));
    window.renderLab(activeLabId, $('#labStage'));
  }

  /* ===================== 7. FORMULAS ===================== */
  function renderFormulas() {
    const groups = [
      { id: 'ALL', label: 'Tất cả' }, { id: 'DO', label: 'DO' }, { id: 'SO_MAU', label: 'So màu' },
      { id: 'BOD', label: 'BOD₅' }, { id: 'COD', label: 'COD' }, { id: 'N', label: 'Nitơ' },
      { id: 'P', label: 'Photpho' }, { id: 'CL', label: 'Clorua' }, { id: 'CH2', label: 'Ch.2–5' }
    ];
    $('#formulaTabs').innerHTML = groups.map(g =>
      `<button class="pill ${g.id === activeFormulaGroup ? 'active' : ''}" data-fg="${g.id}">${g.label}</button>`
    ).join('');
    $$('[data-fg]').forEach(b => b.addEventListener('click', () => { activeFormulaGroup = b.dataset.fg; renderFormulas(); }));

    const q = formulaQuery.trim().toLowerCase();
    const items = window.FORMULAS_DATA.filter(f => {
      if (activeFormulaGroup !== 'ALL' && f.group !== activeFormulaGroup) return false;
      if (!q) return true;
      return `${f.title} ${f.ref} ${f.expr} ${f.apply} ${f.vars.map(v => v.join(' ')).join(' ')}`.replace(/<[^>]+>/g, ' ').toLowerCase().includes(q);
    });

    let html = items.map(f => `
      <div class="formula-card">
        <div class="formula-card-head"><h3>${f.title}</h3><span class="tag tag-slate">${f.ref}</span></div>
        <div class="eq-box">${f.expr}</div>
        <div class="data-table-wrap"><table class="data-table">
          <thead><tr><th style="width:18%">Ký hiệu</th><th>Ý nghĩa đại lượng</th><th style="width:24%">Đơn vị chuẩn</th></tr></thead>
          <tbody>${f.vars.map(v => `<tr><td><strong>${v[0]}</strong></td><td>${v[1]}</td><td>${v[2]}</td></tr>`).join('')}</tbody>
        </table></div>
        <div class="formula-apply"><strong>Trường hợp áp dụng:</strong> ${f.apply}</div>
      </div>`).join('');

    if (!q && activeFormulaGroup === 'ALL') {
      html += `
        <div class="formula-card">
          <div class="formula-card-head"><h3>⭐ Bảng tra nhanh 12 "hằng số vàng" hay dùng khi thi</h3><span class="tag tag-amber">Nên thuộc</span></div>
          <div class="data-table-wrap" style="margin-top:10px"><table class="data-table">
            <thead><tr><th>Hằng số</th><th>Nguồn gốc hóa học</th><th>Áp dụng</th></tr></thead>
            <tbody>${window.GOLDEN_CONSTANTS.map(r => `<tr><td><strong>${r[0]}</strong></td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</tbody>
          </table></div>
        </div>`;
    }
    $('#formulaList').innerHTML = html || '<div class="empty-state">Không tìm thấy công thức khớp từ khóa.</div>';
  }

  /* ===================== INIT ===================== */
  function init() {
    let savedTheme = 'light';
    try { savedTheme = localStorage.getItem(THEME_KEY) || 'light'; } catch (e) {}
    applyTheme(savedTheme);

    $$('.nav-item').forEach(b => b.addEventListener('click', () => switchView(b.dataset.view)));
    $$('[data-goto]').forEach(b => b.addEventListener('click', () => switchView(b.dataset.goto)));
    $('#menuToggleBtn').addEventListener('click', () => {
      const isOpen = $('#sidebar').classList.contains('open');
      setSidebarOpen(!isOpen);
    });
    const sbClose = $('#sidebarCloseBtn');
    if (sbClose) sbClose.addEventListener('click', closeSidebar);
    $('#sidebarOverlay').addEventListener('click', closeSidebar);
    const topExam = $('#topbarExamBtn');
    if (topExam) topExam.addEventListener('click', () => switchView('mock'));
    $('#themeToggleBtn').addEventListener('click', toggleTheme);
    const topTheme = $('#topbarThemeBtn');
    if (topTheme) topTheme.addEventListener('click', toggleTheme);

    // Swipe-left to close sidebar drawer on touch devices
    let sbTouchX = 0, sbTouchY = 0;
    const sbEl = $('#sidebar');
    if (sbEl) {
      sbEl.addEventListener('touchstart', e => {
        if (e.touches && e.touches.length === 1) {
          sbTouchX = e.touches[0].clientX; sbTouchY = e.touches[0].clientY;
        }
      }, { passive: true });
      sbEl.addEventListener('touchend', e => {
        if (!sbEl.classList.contains('open') || !e.changedTouches || !e.changedTouches.length) return;
        const dx = e.changedTouches[0].clientX - sbTouchX;
        const dy = e.changedTouches[0].clientY - sbTouchY;
        if (dx < -60 && Math.abs(dy) < 55) closeSidebar();
      }, { passive: true });
    }

    // Re-fit mind map on viewport width change (e.g. phone rotation / window resize)
    let lastWinW = window.innerWidth;
    let resizeTimer = null;
    window.addEventListener('resize', () => {
      if (window.innerWidth === lastWinW) return;
      lastWinW = window.innerWidth;
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (currentView === 'mindmaps') {
          const fitBtn = $('#mmFitBtn');
          if (fitBtn) fitBtn.click();
        }
      }, 180);
    });

    $('#theorySearch').addEventListener('input', e => { theoryQuery = e.target.value; renderTheory(); });
    $('#fcStatusFilter').addEventListener('change', e => { activeFcStatus = e.target.value; rebuildFcDeck(false); renderFlashcards(); });
    $('#fcShuffleBtn').addEventListener('click', () => { rebuildFcDeck(true); renderFlashcards(); showToast('Đã trộn ngẫu nhiên bộ thẻ!'); });
    $('#formulaSearch').addEventListener('input', e => { formulaQuery = e.target.value; renderFormulas(); });
    $('#printFormulasBtn').addEventListener('click', () => window.print());

    $('#resetProgressBtn').addEventListener('click', () => {
      if (confirm('Xóa toàn bộ tiến độ học và lịch sử thi thử đã lưu?')) {
        state = clone(defaultState); saveState(); switchView(currentView); showToast('Đã đặt lại tiến độ.');
      }
    });

    // Lightbox zoom for .figure-box diagrams
    const lb = $('#figLightbox');
    const lbBody = $('#figLightboxBody');
    const lbClose = $('#figLightboxClose');
    function closeLightbox() {
      if (!lb) return;
      lb.classList.remove('open');
      if (lbBody) lbBody.innerHTML = '';
    }
    document.addEventListener('click', e => {
      const fig = e.target.closest ? e.target.closest('.figure-box') : null;
      if (!fig || (lbBody && lbBody.contains(fig)) || !lb || !lbBody) return;
      const svg = fig.querySelector('svg');
      if (!svg) return;
      lbBody.innerHTML = '';
      const svgClone = svg.cloneNode(true);
      svgClone.style.maxWidth = 'none';
      lbBody.appendChild(svgClone);
      const cap = fig.querySelector('figcaption');
      if (cap) {
        const capClone = cap.cloneNode(true);
        const hint = capClone.querySelector('.fig-zoom-hint');
        if (hint) hint.parentNode.removeChild(hint);
        lbBody.appendChild(capClone);
      }
      lb.classList.add('open');
    });
    if (lbClose) lbClose.addEventListener('click', closeLightbox);
    if (lb) lb.addEventListener('click', e => { if (e.target === lb) closeLightbox(); });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        if (lb && lb.classList.contains('open')) { closeLightbox(); return; }
        const sb = $('#sidebar');
        if (sb && sb.classList.contains('open')) { closeSidebar(); return; }
      }
      if (currentView !== 'flashcards') return;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
      if (e.code === 'Space') { e.preventDefault(); setFcFlipped(!fcRevealed); }
      else if (e.key === 'ArrowRight' && fcIndex < fcDeck.length - 1) { fcIndex++; fcRevealed = false; renderFlashcards(); }
      else if (e.key === 'ArrowLeft' && fcIndex > 0) { fcIndex--; fcRevealed = false; renderFlashcards(); }
      else if (fcRevealed && e.key === '1') rateCurrentCard('again');
      else if (fcRevealed && e.key === '2') rateCurrentCard('hard');
      else if (fcRevealed && e.key === '3') rateCurrentCard('good');
    });

    updateBadges();
    renderDashboard();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
