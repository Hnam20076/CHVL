// Điều khiển ứng dụng 2 tầng tab độc lập: Cơ Lý Thuyết & Sức Bền Vật Liệu (4 tab con mỗi giáo trình)
(function () {
  const DATASETS = {
    clt: window.CLT_DATA,
    sbvl: window.SBVL_DATA,
    vlu: window.VLU_DATA
  };
  const EXAMPLES = {
    clt: window.CLT_EXAMPLES || [],
    sbvl: window.SBVL_EXAMPLES || [],
    vlu: window.VLU_EXAMPLES || []
  };
  const SVG_VLU = {
    'vlu-01': window.SVG_CLT && window.SVG_CLT['clt-ch01'],
    'vlu-02': window.SVG_CLT && window.SVG_CLT['clt-ch02'],
    'vlu-03': window.SVG_CLT && window.SVG_CLT['clt-ch05'],
    'vlu-07': window.SVG_SBVL && window.SVG_SBVL['sbvl-ch02'],
    'vlu-09': window.SVG_SBVL && window.SVG_SBVL['sbvl-ch06'],
    'vlu-10': window.SVG_SBVL && window.SVG_SBVL['sbvl-ch09'],
    'vlu-11': window.SVG_SBVL && window.SVG_SBVL['sbvl-ch07']
  };
  const SVGS = {
    clt: window.SVG_CLT,
    sbvl: window.SVG_SBVL,
    vlu: SVG_VLU
  };
  const MANIFEST = window.FIGURES_MANIFEST || { clt: [], sbvl: [], vlu: [] };
  const EX_PAGES = window.EXERCISES_MANIFEST || { clt: [], sbvl: [], vlu: [] };

  const el = {
    bookTabs: document.querySelectorAll('[data-book-tab]'),
    subTabs: document.querySelectorAll('[data-subtab]'),
    exMauBadge: document.getElementById('examples-count-badge'),
    selfStudyBadge: document.getElementById('selfstudy-count-badge'),
    progressText: document.getElementById('progress-text'),
    sidebarTitle: document.getElementById('sidebar-book-title'),
    sidebarAuthor: document.getElementById('sidebar-book-author'),
    searchInput: document.getElementById('chapter-search'),
    chapterList: document.getElementById('chapter-list'),
    main: document.getElementById('main-content'),
    sidebar: document.getElementById('sidebar'),
    backdrop: document.getElementById('sidebar-backdrop'),
    mobileBtn: document.getElementById('mobile-menu-btn'),
    lightbox: document.getElementById('lightbox'),
    lbImg: document.getElementById('lightbox-img'),
    lbCaption: document.getElementById('lightbox-caption'),
    lbPrev: document.getElementById('lb-prev'),
    lbNext: document.getElementById('lb-next')
  };

  let lbItems = [];
  let lbIndex = 0;

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderMath(latex, displayMode) {
    if (window.katex) {
      try {
        return window.katex
          .renderToString(latex, { displayMode: !!displayMode, throwOnError: false })
          .replace(/\u2212/g, '-')
          .replace(/\u00b7/g, '.');
      } catch (_) {}
    }
    return `<code>${esc(latex)}</code>`;
  }

  // Render inline $...$ and display $$...$$ LaTeX safely inside Vietnamese prose
  function renderRichText(text) {
    const parts = String(text || '').split(/(\$\$[\s\S]+?\$\$|\$[^$]+\$)/g);
    return parts.map((p) => {
      if (p.startsWith('$$') && p.endsWith('$$') && p.length > 4) {
        return renderMath(p.slice(2, -2), true);
      }
      if (p.startsWith('$') && p.endsWith('$') && p.length > 2) {
        return renderMath(p.slice(1, -1), false);
      }
      return esc(p);
    }).join('');
  }

  // Render HTML blocks containing $...$ / $$...$$ (for solver textbook output)
  function renderSolverHtml(htmlStr) {
    return String(htmlStr || '')
      .replace(/\$\$([\s\S]+?)\$\$/g, (_, m) => renderMath(m, true))
      .replace(/\$([^$]+)\$/g, (_, m) => renderMath(m, false));
  }

  function closeMobileDrawer() {
    el.sidebar.classList.remove('is-open');
    el.backdrop.classList.remove('is-open');
    el.mobileBtn.setAttribute('aria-expanded', 'false');
  }

  function getFilteredChapters(bookId, query) {
    const data = DATASETS[bookId];
    const q = (query || '').trim().toLowerCase();
    if (!q) return data.chapters;
    return data.chapters.filter((ch) => {
      const hay = [
        ch.number, ch.title, ch.part,
        ...ch.coreSummary,
        ...ch.formulas.map((f) => f.label + ' ' + f.note)
      ].join(' ').toLowerCase();
      return hay.includes(q);
    });
  }

  function renderHeaderAndSidebar() {
    const bookId = AppStore.getActiveBook();
    const state = AppStore.getState(bookId);
    const data = DATASETS[bookId];

    document.documentElement.setAttribute('data-book', bookId);

    el.bookTabs.forEach((btn) => {
      const active = btn.dataset.bookTab === bookId;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    const vluOnlyTabs = ['ly-thuyet', 'tom-tat', 'bai-tap-mau'];
    if (bookId === 'vlu' && !vluOnlyTabs.includes(state.activeSubTab)) {
      AppStore.update({ activeSubTab: 'ly-thuyet' });
    }

    el.subTabs.forEach((btn) => {
      const st = btn.dataset.subtab;
      const hideForVlu = bookId === 'vlu' && !vluOnlyTabs.includes(st);
      btn.hidden = hideForVlu;
      const active = st === state.activeSubTab;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    el.exMauBadge.textContent = `${(EXAMPLES[bookId] || []).length} bài`;
    el.selfStudyBadge.textContent = `${(EX_PAGES[bookId] || []).length} trang`;
    el.progressText.textContent = `Đã ôn ${state.completedChapters.length}/${data.chapters.length} chương`;

    el.sidebarTitle.textContent = data.title;
    el.sidebarAuthor.textContent = data.author;
    if (el.searchInput.value !== state.searchQuery) {
      el.searchInput.value = state.searchQuery;
    }

    const filtered = getFilteredChapters(bookId, state.searchQuery);
    let lastPart = '';
    const html = filtered.map((ch) => {
      let partHtml = '';
      if (ch.part !== lastPart) {
        lastPart = ch.part;
        partHtml = `<div class="part-label">${esc(ch.part)}</div>`;
      }
      const isActive = ch.id === state.activeChapterId && (state.activeSubTab === 'ly-thuyet' || state.activeSubTab === 'tom-tat');
      const isDone = state.completedChapters.includes(ch.id);
      return `${partHtml}
        <button type="button" class="ch-item ${isActive ? 'is-active' : ''}" data-ch-id="${ch.id}">
          <span class="ch-num">${esc(ch.number.replace('Chương ', 'C'))}</span>
          <span class="ch-title-wrap">
            <span class="ch-title">${esc(ch.title)}</span>
            <span class="ch-pages">${esc(ch.pages)}</span>
          </span>
          ${isDone ? '<span class="ch-done-dot" title="Đã ôn xong"></span>' : ''}
        </button>`;
    }).join('');

    el.chapterList.innerHTML = html || `<p style="padding:14px;font-size:0.85rem;color:var(--text-soft)">Không tìm thấy chương khớp từ khóa.</p>`;
  }

  function renderTheorySubtab(bookId, state) {
    const data = DATASETS[bookId];
    const chapters = data.chapters;
    const idx = Math.max(0, chapters.findIndex((c) => c.id === state.activeChapterId));
    const ch = chapters[idx] || chapters[0];
    const isDone = state.completedChapters.includes(ch.id);
    const svgMarkup = (SVGS[bookId] && SVGS[bookId][ch.svgId]) || '';
    const chFigs = (MANIFEST[bookId] || []).filter((f) => f.chapter === ch.id && f.kind === 'ly-thuyet').slice(0, 8);

    const prevCh = idx > 0 ? chapters[idx - 1] : null;
    const nextCh = idx < chapters.length - 1 ? chapters[idx + 1] : null;

    el.main.innerHTML = `
      <div class="content-container">
        <div class="chapter-header">
          <div>
            <div class="chapter-kicker">
              <span>${esc(ch.part)}</span>
              <span class="page-chip">${esc(ch.pages)}</span>
            </div>
            <h1>${esc(ch.number)}: ${esc(ch.title)}</h1>
          </div>
          <button type="button" class="done-toggle ${isDone ? 'is-done' : ''}" id="toggle-done-btn" data-ch="${ch.id}">
            ${isDone ? '✓ Đã ôn xong chương này' : 'Đánh dấu đã ôn'}
          </button>
        </div>

        <section class="card">
          <h2 class="card-title">Trọng tâm cần nắm chắc</h2>
          <ul class="summary-list">
            ${ch.coreSummary.map((item) => `<li>${esc(item)}</li>`).join('')}
          </ul>
        </section>

        <section class="card">
          <h2 class="card-title">Minh họa thực tế &amp; Sơ đồ kỹ thuật chuẩn</h2>
          <div class="svg-wrap">${svgMarkup}</div>
          <p class="figure-caption"><strong>${esc(ch.realWorldTitle)}:</strong> ${esc(ch.realWorldCaption)}</p>
        </section>

        <section class="card">
          <h2 class="card-title">Phân tích lý thuyết dễ hiểu</h2>
          ${ch.theorySections.map((sec) => `
            <div class="theory-block">
              <h4>${esc(sec.heading)}</h4>
              <p>${esc(sec.body)}</p>
            </div>`).join('')}
        </section>

        <section class="card">
          <h2 class="card-title">Công thức &amp; Quy ước dấu theo giáo trình</h2>
          <div class="formula-grid">
            ${ch.formulas.map((f) => `
              <div class="formula-card">
                <div class="formula-label">${esc(f.label)}</div>
                <div class="formula-math">${renderMath(f.latex, false)}</div>
                <div class="formula-note">${esc(f.note)}</div>
              </div>`).join('')}
          </div>
        </section>

        <section class="card mistakes-card">
          <h2 class="card-title">Lỗi sinh viên hay mắc khi làm bài thi</h2>
          <ul class="summary-list">
            ${ch.commonMistakes.map((m) => `<li>${esc(m)}</li>`).join('')}
          </ul>
          ${ch.bookNote ? `<div class="book-note">${esc(ch.bookNote)}</div>` : ''}
        </section>

        ${chFigs.length ? `
          <section class="card">
            <h2 class="card-title">Hình vẽ gốc cắt trực tiếp từ giáo trình (${chFigs.length} hình đã làm nét)</h2>
            <div class="ref-strip">
              ${chFigs.map((f, i) => `
                <button type="button" class="ref-thumb" data-open-lb="${i}">
                  <img src="${esc(f.file)}" alt="Hình trang ${f.bookPage}" loading="lazy">
                  <span>Trang ${f.bookPage} • Bấm phóng to</span>
                </button>`).join('')}
            </div>
          </section>` : ''}

        <div class="chapter-pager">
          <button type="button" class="pager-btn" ${prevCh ? `data-jump-ch="${prevCh.id}"` : 'disabled'}>
            ← ${prevCh ? esc(prevCh.number + ': ' + prevCh.title) : 'Đầu giáo trình'}
          </button>
          <button type="button" class="pager-btn" ${nextCh ? `data-jump-ch="${nextCh.id}"` : 'disabled'}>
            ${nextCh ? esc(nextCh.number + ': ' + nextCh.title) : 'Cuối giáo trình'} →
          </button>
        </div>
      </div>`;

    el.main.querySelectorAll('[data-open-lb]').forEach((btn) => {
      btn.addEventListener('click', () => openLightbox(chFigs.map((f) => ({
        file: f.file,
        caption: `${f.chapterTitle} • Trang ${f.bookPage}`
      })), Number(btn.dataset.openLb)));
    });
  }

  function renderSummarySubtab(bookId, state) {
    const filtered = getFilteredChapters(bookId, state.searchQuery);
    const data = DATASETS[bookId];

    el.main.innerHTML = `
      <div class="content-container">
        <div class="chapter-header">
          <div>
            <div class="chapter-kicker"><span>Tóm tắt ôn thi cấp tốc • ${esc(data.title)}</span></div>
            <h1>Bảng tổng hợp nhanh ${filtered.length} chương</h1>
          </div>
        </div>
        <div class="summary-grid">
          ${filtered.map((ch) => `
            <article class="cheat-card">
              <div class="cheat-head">
                <h3>${esc(ch.number)}: ${esc(ch.title)} <span class="page-chip">${esc(ch.pages)}</span></h3>
                <button type="button" class="link-btn" data-goto-theory="${ch.id}">Xem đầy đủ + SVG →</button>
              </div>
              <ul class="summary-list" style="margin-bottom:12px">
                ${ch.coreSummary.map((s) => `<li>${esc(s)}</li>`).join('')}
              </ul>
              <div class="formula-grid">
                ${ch.formulas.slice(0, 2).map((f) => `
                  <div class="formula-card">
                    <div class="formula-label">${esc(f.label)}</div>
                    <div class="formula-math">${renderMath(f.latex, false)}</div>
                  </div>`).join('')}
              </div>
              ${ch.bookNote ? `<div class="book-note">${esc(ch.bookNote)}</div>` : ''}
            </article>`).join('')}
        </div>
      </div>`;
  }

  // Tab con 3: Bài tập mẫu có lời giải chi tiết 100% theo giáo trình + hình vẽ gốc
  function renderExamplesSubtab(bookId, state) {
    const data = DATASETS[bookId];
    const allEx = EXAMPLES[bookId] || [];
    const figs = MANIFEST[bookId] || [];

    const visible = state.exampleChapter === 'all'
      ? allEx
      : allEx.filter((ex) => ex.chapter === state.exampleChapter);

    const chOptions = [];
    const seen = new Set();
    allEx.forEach((ex) => {
      if (!seen.has(ex.chapter)) {
        seen.add(ex.chapter);
        chOptions.push({ id: ex.chapter, label: ex.chapterLabel });
      }
    });

    // Attach matching original enhanced figures from manifest for each example
    const exWithFigs = visible.map((ex) => {
      let matched = figs.filter((f) => f.chapter === ex.chapter && f.bookPage >= ex.pageStart && f.bookPage <= ex.pageEnd);
      if (!matched.length) {
        matched = figs.filter((f) => f.chapter === ex.chapter && f.bookPage >= ex.pageStart - 1 && f.bookPage <= ex.pageEnd + 1);
      }
      return { ...ex, matchedFigs: matched.slice(0, 4) };
    });

    el.main.innerHTML = `
      <div class="content-container">
        <div class="chapter-header">
          <div>
            <div class="chapter-kicker"><span>Đề + Hình vẽ gốc đã làm nét + Lời giải viết lại 100% theo sách</span></div>
            <h1>Bài tập mẫu có lời giải — ${esc(data.title)}</h1>
          </div>
        </div>

        <div class="exercise-toolbar">
          <div class="filter-group">
            <label for="ex-mau-select" style="font-size:0.86rem;font-weight:600;color:var(--text-muted)">Lọc theo chương:</label>
            <select id="ex-mau-select" class="filter-select">
              <option value="all" ${state.exampleChapter === 'all' ? 'selected' : ''}>Tất cả (${allEx.length} bài tập mẫu)</option>
              ${chOptions.map((o) => `<option value="${esc(o.id)}" ${state.exampleChapter === o.id ? 'selected' : ''}>${esc(o.label)}</option>`).join('')}
            </select>
          </div>
          <div class="page-chip">Hiển thị ${exWithFigs.length} bài có lời giải chi tiết</div>
        </div>

        ${exWithFigs.map((ex, exIdx) => `
          <article class="example-card">
            <div class="example-head">
              <div>
                <div class="chapter-kicker" style="margin-bottom:2px">
                  <span>${esc(ex.chapterLabel)}</span>
                  <span class="page-chip">Sách tr. ${esc(ex.bookPage)}</span>
                </div>
                <h3>${esc(ex.title)}</h3>
              </div>
            </div>

            <div class="example-problem">
              <strong>Đề bài:</strong> ${renderRichText(ex.problem)}
            </div>

            ${ex.matchedFigs.length ? `
              <div class="example-figs">
                ${ex.matchedFigs.map((f, fIdx) => `
                  <button type="button" class="example-fig-btn" data-ex-lb="${exIdx}:${fIdx}">
                    <img src="${esc(f.file)}" alt="Hình gốc trang ${f.bookPage}" loading="lazy">
                    <span>Hình gốc sách trang ${f.bookPage} • Bấm phóng to</span>
                  </button>`).join('')}
              </div>` : ''}

            <div class="solution-box">
              <h4 class="solution-heading">Lời giải chi tiết theo giáo trình</h4>
              ${ex.steps.map((st) => `
                <div class="sol-step">
                  <div class="sol-step-title">${renderRichText(st.title)}</div>
                  <div class="sol-step-body">${renderRichText(st.body)}</div>
                  ${st.math ? `<div class="sol-step-math">${renderMath(st.math, true)}</div>` : ''}
                </div>`).join('')}
              <div class="answer-banner">
                <strong>Kết luận / Đáp số:</strong> ${renderRichText(ex.answer)}
              </div>
            </div>
          </article>`).join('')}
      </div>`;

    const sel = document.getElementById('ex-mau-select');
    if (sel) {
      sel.addEventListener('change', () => {
        AppStore.update({ exampleChapter: sel.value });
        renderAll(false);
      });
    }

    el.main.querySelectorAll('[data-ex-lb]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [exIdx, fIdx] = btn.dataset.exLb.split(':').map(Number);
        const list = exWithFigs[exIdx].matchedFigs.map((f) => ({
          file: f.file,
          caption: `${exWithFigs[exIdx].title} • Trang ${f.bookPage}`
        }));
        openLightbox(list, fIdx);
      });
    });
  }

  // Tab con 4: Bài tập tự giải (trọn bộ trang đề + hình ảnh chi tiết + đáp số gốc đã làm nét)
  function renderSelfStudySubtab(bookId, state) {
    const data = DATASETS[bookId];
    const allPages = EX_PAGES[bookId] || [];

    const groups = [];
    const seen = new Set();
    allPages.forEach((p) => {
      if (!seen.has(p.group)) {
        seen.add(p.group);
        groups.push({ id: p.group, title: p.groupTitle });
      }
    });

    const visibleAll = state.selfStudyGroup === 'all'
      ? allPages
      : allPages.filter((p) => p.group === state.selfStudyGroup);

    const shown = visibleAll.slice(0, state.selfStudyLimit);

    el.main.innerHTML = `
      <div class="content-container" style="max-width:1120px">
        <div class="chapter-header">
          <div>
            <div class="chapter-kicker"><span>Đầy đủ Đề bài + Hình vẽ chi tiết + Đáp số gốc đã làm nét</span></div>
            <h1>Bài tập tự giải — ${esc(data.title)}</h1>
          </div>
        </div>

        <div class="exercise-toolbar">
          <div class="filter-group">
            <label for="selfstudy-select" style="font-size:0.86rem;font-weight:600;color:var(--text-muted)">Chọn phần / chương:</label>
            <select id="selfstudy-select" class="filter-select">
              <option value="all" ${state.selfStudyGroup === 'all' ? 'selected' : ''}>Tất cả (${allPages.length} trang bài tập)</option>
              ${groups.map((g) => `<option value="${esc(g.id)}" ${state.selfStudyGroup === g.id ? 'selected' : ''}>${esc(g.title)}</option>`).join('')}
            </select>
          </div>
          <div class="page-chip">Hiển thị ${shown.length} / ${visibleAll.length} trang • Bấm vào trang để phóng to toàn màn hình</div>
        </div>

        <div class="selfstudy-grid">
          ${shown.map((p, i) => `
            <button type="button" class="page-sheet-card" data-open-ss="${i}">
              <div class="page-sheet-head">
                <span class="fig-ch">${esc(p.groupTitle)}</span>
                <span class="fig-page">Trang ${p.bookPage}</span>
              </div>
              <div class="page-sheet-img">
                <img src="${esc(p.file)}" alt="${esc(p.groupTitle)} — Trang ${p.bookPage}" loading="lazy">
              </div>
            </button>`).join('')}
        </div>

        ${shown.length < visibleAll.length ? `
          <div class="load-more-wrap">
            <button type="button" class="load-more-btn" id="load-more-ss">
              Tải thêm trang bài tập (${visibleAll.length - shown.length} trang còn lại)
            </button>
          </div>` : ''}
      </div>`;

    const sel = document.getElementById('selfstudy-select');
    if (sel) {
      sel.addEventListener('change', () => {
        AppStore.update({ selfStudyGroup: sel.value, selfStudyLimit: 12 });
        renderAll(false);
      });
    }

    const moreBtn = document.getElementById('load-more-ss');
    if (moreBtn) {
      moreBtn.addEventListener('click', () => {
        AppStore.update({ selfStudyLimit: state.selfStudyLimit + 16 });
        renderAll(false);
      });
    }

    el.main.querySelectorAll('[data-open-ss]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const list = visibleAll.map((p) => ({
          file: p.file,
          caption: `${p.groupTitle} • Trang ${p.bookPage}`
        }));
        openLightbox(list, Number(btn.dataset.openSs));
      });
    });
  }

  // Per-book in-memory upload cache (strictly isolated between clt and sbvl)
  const uploadCache = { clt: null, sbvl: null };

  // Tab con 5: Giải bài tập từ file tải lên (PDF, Word, JPG, PNG, ... mọi định dạng)
  function renderSolverSubtab(bookId, state) {
    const data = DATASETS[bookId];
    const cfg = state.solverConfig;
    const up = uploadCache[bookId];
    const sec = up ? window.MechanicsSolver.computeSection(cfg, up) : null;
    const res = up ? window.MechanicsSolver.solveStructure(cfg, sec) : null;
    const internalSvg = up ? window.MechanicsSolver.renderInternalForceSVG(cfg, res) : '';
    const stressSvg = up ? window.MechanicsSolver.renderCrossSectionAndStressSVG(cfg, sec, res, up) : '';
    const solBlocks = up ? window.MechanicsSolver.buildTextbookSolution(cfg, sec, res, up) : [];
    const crops = (up && up.diagramCrops) || [];
    const loadCrop = crops.find((c) => c.kind === 'load') || crops[0] || (up && up.previews && up.previews[0]) || null;
    const sectionCrop = crops.find((c) => c.kind === 'section') || (crops.length > 1 ? crops[1] : null);

    const isCircular = cfg.sectionType === 'circle' || cfg.sectionType === 'hollow-circle';

    const resultsHtml = !up ? `
        <section class="card" style="text-align:center;padding:34px 24px">
          <div style="font-size:1.02rem;font-weight:700;color:var(--text-main);margin-bottom:8px">Chưa có tệp đề bài nào được tải lên</div>
          <p style="font-size:0.9rem;color:var(--text-muted);max-width:600px;margin:0 auto">
            Hãy kéo thả hoặc chọn tệp đề bài (PDF, Word, JPG, PNG...) ở khung phía trên. Hệ thống sẽ tự động đọc số liệu trong ảnh, vẽ lại 2D sơ đồ chịu lực &amp; mặt cắt ngang theo đúng hình bạn cung cấp, rồi trình bày lời giải chi tiết chuẩn giáo trình.
          </p>
        </section>` : `
        <section class="card">
          <h2 class="card-title">2. Kiểm chứng &amp; hiệu chỉnh thông số bài toán (tự động đọc từ hình ảnh &amp; đổi đơn vị cm, m, kN/cm²)</h2>
          ${up && up.detectedDetails && up.detectedDetails.length ? `
            <div class="auto-detect-panel">
              <div class="auto-detect-title">Đã tự động phân tích ${up.detectedDetails.length} thông số trực tiếp từ hình ảnh / đề bài (ô viền xanh là số liệu đọc tự động, ô nhãn vàng là mặc định để bạn kiểm tra):</div>
              <div class="detect-chips">
                ${up.detectedDetails.map((d) => `<span class="detect-chip"><strong>${esc(d.field)} = ${esc(d.value)}</strong> — ${esc(d.note)}</span>`).join('')}
              </div>
            </div>` : ''}
          <form id="solver-form">
            <div class="solver-grid">
              ${(() => {
                const src = (up && up.fieldSources) || {};
                const tag = (k) => up ? (src[k] === 'detected' ? '<span class="field-badge badge-auto">Từ hình</span>' : '<span class="field-badge badge-def">Mặc định</span>') : '';
                const cls = (k) => (up && src[k] === 'detected') ? 'field-item is-detected' : 'field-item';
                return `
              <div class="${cls('problemType')}">
                <label for="sv-ptype">Dạng bài toán ${tag('problemType')}</label>
                <select id="sv-ptype" name="problemType">
                  <option value="statics" ${cfg.problemType === 'statics' ? 'selected' : ''}>Ch.1-2: Tĩnh học phẳng (phản lực lực xiên)</option>
                  <option value="friction" ${cfg.problemType === 'friction' ? 'selected' : ''}>Ch.3: Cân bằng có ma sát trượt</option>
                  <option value="bending" ${cfg.problemType === 'bending' ? 'selected' : ''}>Ch.7, 9, 11: Uốn phẳng thanh thẳng</option>
                  <option value="axial" ${cfg.problemType === 'axial' ? 'selected' : ''}>Ch.8: Kéo - nén đúng tâm (thanh bậc)</option>
                  <option value="torsion" ${cfg.problemType === 'torsion' ? 'selected' : ''}>Ch.10: Xoắn thuần túy thanh tròn</option>
                </select>
              </div>
              ${cfg.problemType === 'bending' ? `
                <div class="${cls('beamType')}">
                  <label for="sv-btype">Sơ đồ liên kết ${tag('beamType')}</label>
                  <select id="sv-btype" name="beamType">
                    <option value="simple" ${cfg.beamType === 'simple' ? 'selected' : ''}>Dầm đơn giản (A cố định, B di động)</option>
                    <option value="cantilever" ${cfg.beamType === 'cantilever' ? 'selected' : ''}>Dầm công-xôn (ngàm A, tự do B)</option>
                  </select>
                </div>` : ''}
              ${cfg.problemType !== 'statics' && cfg.problemType !== 'friction' ? `
              <div class="${cls('sectionType')}">
                <label for="sv-stype">Loại mặt cắt ngang (Ch.9) ${tag('sectionType')}</label>
                <select id="sv-stype" name="sectionType">
                  <option value="t-section" ${cfg.sectionType === 't-section' ? 'selected' : ''}>Chữ T</option>
                  <option value="inv-t-section" ${cfg.sectionType === 'inv-t-section' ? 'selected' : ''}>Chữ T ngược (Ch.11)</option>
                  <option value="l-section" ${cfg.sectionType === 'l-section' ? 'selected' : ''}>Chữ L bất đối xứng (xoay trục Ch.9)</option>
                  <option value="i-section" ${cfg.sectionType === 'i-section' ? 'selected' : ''}>Chữ I đối xứng</option>
                  <option value="rect" ${cfg.sectionType === 'rect' ? 'selected' : ''}>Chữ nhật</option>
                  <option value="box" ${cfg.sectionType === 'box' ? 'selected' : ''}>Hộp chữ nhật rỗng</option>
                  <option value="circle" ${cfg.sectionType === 'circle' ? 'selected' : ''}>Tròn đặc</option>
                  <option value="hollow-circle" ${cfg.sectionType === 'hollow-circle' ? 'selected' : ''}>Vành khăn (tròn rỗng)</option>
                </select>
              </div>` : ''}
              ${cfg.problemType === 'friction' ? `
                <div class="${cls('P')}"><label>Trọng lượng vật P (kN) ${tag('P')}</label><input type="number" step="0.5" name="P" value="${cfg.P}"></div>
                <div class="${cls('theta')}"><label>Góc mặt nghiêng θ (độ) ${tag('theta')}</label><input type="number" step="1" name="theta" value="${cfg.theta}"></div>
                <div class="${cls('mu')}"><label>Hệ số ma sát trượt tĩnh μ ${tag('mu')}</label><input type="number" step="0.05" name="mu" value="${cfg.mu}"></div>
                <div class="${cls('M0')}"><label>Lực kéo dọc mặt nghiêng F (kN) ${tag('M0')}</label><input type="number" step="0.5" name="M0" value="${cfg.M0}"></div>
              ` : `
              <div class="${cls('L')}"><label>Chiều dài L (m) ${tag('L')}</label><input type="number" step="0.1" name="L" value="${cfg.L}"></div>
              <div class="${cls('a')}"><label>Vị trí a / L1 (m) ${tag('a')}</label><input type="number" step="0.1" name="a" value="${cfg.a}"></div>
              ${cfg.problemType === 'statics' ? `
                <div class="${cls('P')}"><label>Lực xiên P (kN) ${tag('P')}</label><input type="number" step="0.5" name="P" value="${cfg.P}"></div>
                <div class="${cls('alpha')}"><label>Góc nghiêng α so với phương ngang (độ) ${tag('alpha')}</label><input type="number" step="1" name="alpha" value="${cfg.alpha}"></div>
                <div class="${cls('q')}"><label>Tải phân bố q (kN/m) ${tag('q')}</label><input type="number" step="0.5" name="q" value="${cfg.q}"></div>
                <div class="${cls('M0')}"><label>Mômen tập trung M0 (kN.m) ${tag('M0')}</label><input type="number" step="0.5" name="M0" value="${cfg.M0}"></div>
              ` : cfg.problemType === 'bending' ? `
                <div class="${cls('q')}"><label>Tải phân bố q (kN/m) ${tag('q')}</label><input type="number" step="0.5" name="q" value="${cfg.q}"></div>
                <div class="${cls('P')}"><label>Lực tập trung P (kN, + xuống) ${tag('P')}</label><input type="number" step="0.5" name="P" value="${cfg.P}"></div>
                <div class="${cls('M0')}"><label>Mômen đầu phải M0 (kN.m) ${tag('M0')}</label><input type="number" step="0.5" name="M0" value="${cfg.M0}"></div>
              ` : cfg.problemType === 'torsion' ? `
                <div class="${cls('P')}"><label>Mômen M1 tại B (kN.m) ${tag('P')}</label><input type="number" step="0.5" name="P" value="${cfg.P}"></div>
                <div class="${cls('M0')}"><label>Mômen M2 tại C (kN.m) ${tag('M0')}</label><input type="number" step="0.5" name="M0" value="${cfg.M0}"></div>
                <div class="${cls('powerKw')}"><label>Công suất W (kW, tuỳ chọn) ${tag('powerKw')}</label><input type="number" step="1" name="powerKw" value="${cfg.powerKw}"></div>
                <div class="${cls('rpm')}"><label>Số vòng quay n (vòng/phút) ${tag('rpm')}</label><input type="number" step="10" name="rpm" value="${cfg.rpm}"></div>
                <div class="${cls('thetaAllow')}"><label>Góc xoắn cho phép [θ] (độ/m) ${tag('thetaAllow')}</label><input type="number" step="0.1" name="thetaAllow" value="${cfg.thetaAllow}"></div>
                <div class="${cls('D2')}"><label>Đường kính đoạn BC D2 (cm, 0=như D1)</label><input type="number" step="0.5" name="D2" value="${cfg.D2}"></div>
              ` : `
                <div class="${cls('P')}"><label>Lực P1 tại B (kN, + kéo) ${tag('P')}</label><input type="number" step="0.5" name="P" value="${cfg.P}"></div>
                <div class="${cls('M0')}"><label>Lực P2 tại C (kN, + kéo) ${tag('M0')}</label><input type="number" step="0.5" name="M0" value="${cfg.M0}"></div>
                <div class="${cls('A2')}"><label>Diện tích đoạn BC A2 (cm², 0=như A1)</label><input type="number" step="0.5" name="A2" value="${cfg.A2}"></div>
              `}
              ${cfg.problemType !== 'statics' ? (isCircular ? `
                <div class="${cls('D')}"><label>Đường kính ngoài D (cm) ${tag('D')}</label><input type="number" step="0.5" name="D" value="${cfg.D}"></div>
                ${cfg.sectionType === 'hollow-circle' ? `<div class="${cls('dIn')}"><label>Đường kính trong d (cm) ${tag('dIn')}</label><input type="number" step="0.5" name="dIn" value="${cfg.dIn}"></div>` : ''}
              ` : `
                ${cfg.sectionType !== 'rect' ? `
                  <div class="${cls('bf')}"><label>Bề rộng cánh bf / B (cm) ${tag('bf')}</label><input type="number" step="0.5" name="bf" value="${cfg.bf}"></div>
                  <div class="${cls('tf')}"><label>Bề dày cánh tf / t (cm) ${tag('tf')}</label><input type="number" step="0.2" name="tf" value="${cfg.tf}"></div>
                ` : ''}
                <div class="${cls('tw')}"><label>${cfg.sectionType === 'rect' ? 'Bề rộng b (cm)' : 'Bề dày bụng tw (cm)'} ${tag('tw')}</label><input type="number" step="0.2" name="tw" value="${cfg.tw}"></div>
                <div class="${cls('hw')}"><label>${cfg.sectionType === 'rect' || cfg.sectionType === 'box' ? 'Chiều cao H (cm)' : 'Chiều cao bụng hw (cm)'} ${tag('hw')}</label><input type="number" step="0.5" name="hw" value="${cfg.hw}"></div>
              `) : ''}
              ${cfg.problemType !== 'statics' ? `
              <div class="${cls('sigmaK')}"><label>[σ] kéo (kN/cm²) ${tag('sigmaK')}</label><input type="number" step="0.5" name="sigmaK" value="${cfg.sigmaK}"></div>
              <div class="${cls('sigmaN')}"><label>[σ] nén (kN/cm²) ${tag('sigmaN')}</label><input type="number" step="0.5" name="sigmaN" value="${cfg.sigmaN}"></div>
              <div class="${cls('tauAllow')}"><label>[τ] cho phép (kN/cm²) ${tag('tauAllow')}</label><input type="number" step="0.5" name="tauAllow" value="${cfg.tauAllow}"></div>` : ''}
              `}`;
              })()}
            </div>
            <div style="margin-top:16px">
              <button type="submit" class="load-more-btn">Tính toán, vẽ biểu đồ &amp; Trình bày lời giải chuẩn SGK</button>
            </div>
          </form>
        </section>

        <section class="card">
          <h2 class="card-title">3. Sơ đồ chịu lực &amp; Biểu đồ nội lực (vẽ lại từ file cung cấp theo chuẩn SGK)</h2>
          ${loadCrop ? `
            <div class="compare-source-box">
              <img src="${loadCrop.dataUrl}" alt="${esc(loadCrop.label)}" data-crop-lb="0">
              <div class="compare-source-meta">
                <strong>Hình đề gốc tách tự động từ tệp "${esc(up.filename)}" (${esc(loadCrop.label)})</strong>
                Sơ đồ chịu lực và biểu đồ nội lực phía dưới được dựng lại bằng vector chuẩn SGK dựa trên chính số liệu và chiều tải của hình gốc này (bấm vào ảnh để phóng to đối chiếu).
              </div>
            </div>` : ''}
          <div class="svg-wrap">${internalSvg}</div>
        </section>

        ${cfg.problemType !== 'statics' && cfg.problemType !== 'friction' ? `
        <section class="card">
          <h2 class="card-title">4. Mặt cắt ngang tỉ lệ thực (theo ảnh cung cấp) &amp; Biểu đồ phân bố ứng suất (σz, τzy)</h2>
          ${sectionCrop ? `
            <div class="compare-source-box">
              <img src="${sectionCrop.dataUrl}" alt="${esc(sectionCrop.label)}" data-crop-lb="1">
              <div class="compare-source-meta">
                <strong>Hình mặt cắt ngang gốc tách từ tệp "${esc(up.filename)}"</strong>
                Mặt cắt ngang tỉ lệ thực bên dưới được dựng lại theo đúng hình dạng, trục quán tính chính trung tâm Cxy (ĐTH) và phân bố ứng suất σz, τzy tương ứng.
              </div>
            </div>` : ''}
          <div class="svg-wrap">${stressSvg}</div>
        </section>` : ''}

        <section class="card">
          <h2 class="card-title">5. Lời giải chi tiết theo chuẩn trình bày SGK &amp; đúng yêu cầu đề bài</h2>
          ${solBlocks.map((b) => `
            <div class="sol-step" style="margin-bottom:20px">
              <div class="sol-step-title" style="font-size:0.98rem;margin-bottom:8px">${esc(b.title)}</div>
              <div class="sol-step-body">${renderSolverHtml(b.html)}</div>
            </div>`).join('')}
        </section>`;

    el.main.innerHTML = `
      <div class="content-container" style="max-width:1040px">
        <div class="chapter-header">
          <div>
            <div class="chapter-kicker"><span>Nhận PDF, Word (.docx), JPG, PNG, WEBP, TXT... • Chuẩn SGK &amp; CLO 1-2</span></div>
            <h1>Giải bài tập từ file tải lên — ${esc(data.title)}</h1>
          </div>
          ${up ? '<button type="button" class="link-btn" id="clear-upload-btn">Xóa tệp &amp; làm mới</button>' : ''}
        </div>

        <section class="card">
          <h2 class="card-title">1. Tải đề bài lên (PDF, Word, JPG, PNG, ...)</h2>
          <label class="upload-zone" id="upload-zone">
            <input type="file" id="problem-file-input" accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.webp,.bmp,.tif,.tiff,.txt,.md,*/*">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
            <div class="upload-title">Kéo thả hoặc bấm để chọn tệp đề bài (PDF, Word, JPG, PNG, ...)</div>
            <p class="upload-sub" id="upload-status">${up ? `Đã nạp tệp: ${esc(up.filename)} (${esc(up.method)}) — hệ thống đã tự trích xuất số liệu, vẽ lại 2D và trình bày lời giải bên dưới.` : 'Khi chưa tải tệp lên, phần lời giải và hình vẽ sẽ để trống. Tải tệp đề bài lên để hệ thống tự động phân tích và giải.'}</p>
          </label>

          ${up ? `
            <div class="extract-box">
              <div>
                <div style="font-size:0.8rem;font-weight:700;margin-bottom:6px;color:var(--text-muted)">Nội dung trích xuất từ tệp (${esc(up.filename)}):</div>
                <textarea class="extract-text" readonly>${esc(up.extractedText || '(Không có chữ đọc được — hãy đối chiếu ảnh đề bên cạnh để nhập số liệu chính xác)')}</textarea>
              </div>
              <div>
                <div style="font-size:0.8rem;font-weight:700;margin-bottom:6px;color:var(--text-muted)">Ảnh đề bài đối chiếu (bấm để phóng to):</div>
                <div class="extract-previews">
                  ${(up.previews || []).map((p, idx) => `<img src="${p.dataUrl}" alt="${esc(p.label)}" data-up-lb="${idx}">`).join('') || '<span class="page-chip">Tệp văn bản thuần (không có ảnh đính kèm)</span>'}
                </div>
              </div>
            </div>` : ''}
        </section>

        ${resultsHtml}
      </div>`;

    const clearBtn = document.getElementById('clear-upload-btn');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        uploadCache[bookId] = null;
        renderAll(false);
      });
    }

    // Bind upload handler
    const fileInput = document.getElementById('problem-file-input');
    const zone = document.getElementById('upload-zone');
    const statusEl = document.getElementById('upload-status');

    async function handleFile(file) {
      if (!file) return;
      statusEl.textContent = `Đang đọc và trích xuất tệp "${file.name}"...`;
      try {
        const b64 = await new Promise((resolve, reject) => {
          const fr = new FileReader();
          fr.onload = () => resolve(fr.result);
          fr.onerror = reject;
          fr.readAsDataURL(file);
        });
        const resp = await fetch('/api/extract-problem', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ filename: file.name, dataBase64: b64 })
        });
        const dataJson = await resp.json();
        if (!dataJson.ok) throw new Error(dataJson.error || 'Không thể đọc tệp');
        uploadCache[bookId] = dataJson;
        if (dataJson.hints) {
          AppStore.update({ solverConfig: { ...cfg, ...dataJson.hints, _manualSectionOverride: false } });
        }
        renderAll(false);
      } catch (err) {
        statusEl.textContent = `Không kết nối được máy chủ trích xuất (${err.message}). Hãy mở trang qua http://127.0.0.1:8765 (chạy server.py) để đọc PDF/Word/ảnh tự động, hoặc nhập trực tiếp số liệu bên dưới.`;
      }
    }

    if (fileInput) {
      fileInput.addEventListener('change', () => handleFile(fileInput.files[0]));
    }
    if (zone) {
      zone.addEventListener('dragover', (e) => { e.preventDefault(); zone.classList.add('is-drag'); });
      zone.addEventListener('dragleave', () => zone.classList.remove('is-drag'));
      zone.addEventListener('drop', (e) => {
        e.preventDefault();
        zone.classList.remove('is-drag');
        if (e.dataTransfer.files && e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0]);
      });
    }

    el.main.querySelectorAll('[data-up-lb]').forEach((img) => {
      img.addEventListener('click', () => {
        const list = (up.previews || []).map((p) => ({ file: p.dataUrl, caption: p.label }));
        openLightbox(list, Number(img.dataset.upLb));
      });
    });

    el.main.querySelectorAll('[data-crop-lb]').forEach((img) => {
      img.addEventListener('click', () => {
        const list = (crops.length ? crops : (up.previews || [])).map((c) => ({ file: c.dataUrl, caption: c.label }));
        openLightbox(list, Math.min(Number(img.dataset.cropLb), list.length - 1));
      });
    });

    // Presets (chuẩn 8 chương bài giảng Cơ học vật liệu: Ch. 1, 2, 3, 7, 8, 9, 10, 11)
    const PRESETS = {
      'statics-inclined': { problemType: 'statics', beamType: 'simple', L: 5, a: 2, q: 4, P: 25, alpha: 30, M0: 10 },
      'friction-slope': { problemType: 'friction', P: 20, theta: 25, mu: 0.35, M0: 4 },
      't-beam': { problemType: 'bending', beamType: 'simple', sectionType: 't-section', L: 4, a: 2, q: 10, P: 20, M0: 0, bf: 14, tf: 2.5, tw: 2.5, hw: 15, sigmaK: 16, sigmaN: 16, tauAllow: 8 },
      'inv-t-beam': { problemType: 'bending', beamType: 'simple', sectionType: 'inv-t-section', L: 3.6, a: 1.2, q: 0, P: 15, M0: 0, bf: 16, tf: 2, tw: 2, hw: 14, sigmaK: 16, sigmaN: 16, tauAllow: 8 },
      'l-beam': { problemType: 'bending', beamType: 'cantilever', sectionType: 'l-section', L: 2.5, a: 2.5, q: 6, P: 10, M0: 0, bf: 12, tf: 2, tw: 2, hw: 14, sigmaK: 16, sigmaN: 16, tauAllow: 8 },
      'bar-axial': { problemType: 'axial', beamType: 'cantilever', sectionType: 'rect', L: 2, a: 1, q: 0, P: 40, M0: -20, tw: 2, hw: 2, A2: 2, sigmaK: 16, sigmaN: 16, tauAllow: 8 },
      'shaft-torsion': { problemType: 'torsion', beamType: 'cantilever', sectionType: 'circle', L: 1.6, a: 0.8, q: 0, P: 0, M0: -0.6, powerKw: 30, rpm: 200, thetaAllow: 1, D: 6, D2: 4.5, dIn: 3, sigmaK: 16, sigmaN: 16, tauAllow: 8 }
    };
    el.main.querySelectorAll('[data-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        AppStore.update({ solverConfig: { ...cfg, ...PRESETS[btn.dataset.preset] } });
        renderAll(false);
      });
    });

    const form = document.getElementById('solver-form');
    if (form) {
      const syncForm = (evt) => {
        const fd = new FormData(form);
        const next = { ...cfg };
        for (const [k, v] of fd.entries()) {
          next[k] = (k === 'problemType' || k === 'beamType' || k === 'sectionType') ? v : (Number(v) || 0);
        }
        if (evt && evt.target && evt.target.name === 'sectionType') {
          next._manualSectionOverride = true;
        }
        AppStore.update({ solverConfig: next });
        renderAll(false);
      };
      form.addEventListener('submit', (e) => { e.preventDefault(); syncForm(e); });
      form.querySelectorAll('select').forEach((s) => s.addEventListener('change', (e) => syncForm(e)));
    }
  }

  // Tab con 6: Quá trình giải chi tiết từ thư mục "Ảnh đã giải" & đề gốc Đề 3
  function renderSolvedGallerySubtab(bookId, state) {
    const activeKey = state.solvedGalleryItem || 'bai2';
    el.main.innerHTML = window.SolvedGallery.render(activeKey, renderSolverHtml);

    el.main.querySelectorAll('[data-sg-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        AppStore.update({ solvedGalleryItem: btn.dataset.sgTab });
        renderAll(false);
      });
    });

    el.main.querySelectorAll('[data-sg-lb]').forEach((node) => {
      node.addEventListener('click', () => {
        const list = window.SolvedGallery.BOARD_IMGS[activeKey] || [];
        openLightbox(list, Number(node.dataset.sgLb) || 0);
      });
    });
  }

  function renderAll(restoreScroll) {
    const bookId = AppStore.getActiveBook();
    const state = AppStore.getState(bookId);
    renderHeaderAndSidebar();

    if (state.activeSubTab === 'ly-thuyet') renderTheorySubtab(bookId, state);
    else if (state.activeSubTab === 'tom-tat') renderSummarySubtab(bookId, state);
    else if (state.activeSubTab === 'bai-tap-mau') renderExamplesSubtab(bookId, state);
    else if (state.activeSubTab === 'bai-tap-tu-giai') renderSelfStudySubtab(bookId, state);
    else if (state.activeSubTab === 'bai-da-giai') renderSolvedGallerySubtab(bookId, state);
    else renderSolverSubtab(bookId, state);

    if (restoreScroll) {
      const targetY = state.scrollY[state.activeSubTab] || 0;
      requestAnimationFrame(() => window.scrollTo(0, targetY));
    }
  }

  // Lightbox logic
  function openLightbox(items, index) {
    if (!items || !items.length) return;
    lbItems = items;
    lbIndex = index;
    updateLightbox();
    el.lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    el.lightbox.hidden = true;
    document.body.style.overflow = '';
  }

  function updateLightbox() {
    const item = lbItems[lbIndex];
    if (!item) return;
    el.lbImg.src = item.file;
    el.lbImg.alt = item.caption;
    el.lbCaption.textContent = `${item.caption} (${lbIndex + 1}/${lbItems.length})`;
    el.lbPrev.disabled = lbIndex <= 0;
    el.lbNext.disabled = lbIndex >= lbItems.length - 1;
  }

  // Event bindings
  el.bookTabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      AppStore.switchBook(btn.dataset.bookTab);
      closeMobileDrawer();
      renderAll(true);
    });
  });

  el.subTabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      AppStore.saveScroll();
      AppStore.update({ activeSubTab: btn.dataset.subtab });
      renderAll(true);
    });
  });

  el.searchInput.addEventListener('input', (e) => {
    AppStore.update({ searchQuery: e.target.value });
    renderHeaderAndSidebar();
    if (AppStore.getState().activeSubTab === 'tom-tat') renderAll(false);
  });

  el.chapterList.addEventListener('click', (e) => {
    const item = e.target.closest('[data-ch-id]');
    if (!item) return;
    const chId = item.dataset.chId;
    const st = AppStore.getState();
    const nextSub = (st.activeSubTab === 'bai-tap-mau' || st.activeSubTab === 'bai-tap-tu-giai' || st.activeSubTab === 'giai-bai-tap')
      ? 'ly-thuyet'
      : st.activeSubTab;
    AppStore.update({ activeChapterId: chId, activeSubTab: nextSub });
    closeMobileDrawer();
    renderAll(false);
    window.scrollTo(0, 0);
  });

  el.main.addEventListener('click', (e) => {
    const doneBtn = e.target.closest('#toggle-done-btn');
    if (doneBtn) {
      AppStore.toggleChapterDone(doneBtn.dataset.ch);
      renderAll(false);
      return;
    }
    const jumpBtn = e.target.closest('[data-jump-ch]');
    if (jumpBtn) {
      AppStore.update({ activeChapterId: jumpBtn.dataset.jumpCh });
      renderAll(false);
      window.scrollTo(0, 0);
      return;
    }
    const gotoTheory = e.target.closest('[data-goto-theory]');
    if (gotoTheory) {
      AppStore.update({ activeChapterId: gotoTheory.dataset.gotoTheory, activeSubTab: 'ly-thuyet' });
      renderAll(false);
      window.scrollTo(0, 0);
    }
  });

  el.mobileBtn.addEventListener('click', () => {
    const open = el.sidebar.classList.toggle('is-open');
    el.backdrop.classList.toggle('is-open', open);
    el.mobileBtn.setAttribute('aria-expanded', String(open));
  });
  el.backdrop.addEventListener('click', closeMobileDrawer);

  document.querySelectorAll('[data-lb-close]').forEach((n) => n.addEventListener('click', closeLightbox));
  el.lbPrev.addEventListener('click', () => { if (lbIndex > 0) { lbIndex--; updateLightbox(); } });
  el.lbNext.addEventListener('click', () => { if (lbIndex < lbItems.length - 1) { lbIndex++; updateLightbox(); } });
  document.addEventListener('keydown', (e) => {
    if (el.lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft' && lbIndex > 0) { lbIndex--; updateLightbox(); }
    if (e.key === 'ArrowRight' && lbIndex < lbItems.length - 1) { lbIndex++; updateLightbox(); }
  });

  let scrollTimer = null;
  window.addEventListener('scroll', () => {
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(() => AppStore.saveScroll(), 120);
  }, { passive: true });

  window.addEventListener('DOMContentLoaded', () => renderAll(true));
  window.addEventListener('load', () => renderAll(false));
})();
