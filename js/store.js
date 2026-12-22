// Quản lý trạng thái tách biệt tuyệt đối cho 2 giáo trình (không dùng chung biến trạng thái)
window.AppStore = (function () {
  const KEYS = {
    activeBook: 'mech_active_book_v1',
    clt: 'mech_state_clt_v1',
    sbvl: 'mech_state_sbvl_v1',
    vlu: 'mech_state_vlu_v1'
  };

  function defaultBookState() {
    return {
      activeSubTab: 'ly-thuyet', // 'ly-thuyet' | 'tom-tat' | 'bai-tap-mau' | 'bai-tap-tu-giai' | 'giai-bai-tap' | 'bai-da-giai'
      activeChapterId: 'ch01',
      scrollY: { 'ly-thuyet': 0, 'tom-tat': 0, 'bai-tap-mau': 0, 'bai-tap-tu-giai': 0, 'giai-bai-tap': 0, 'bai-da-giai': 0 },
      searchQuery: '',
      exampleChapter: 'all',
      selfStudyGroup: 'all',
      selfStudyLimit: 12,
      solvedGalleryItem: 'bai2',
      completedChapters: [],
      solverConfig: {
        problemType: 'bending',
        beamType: 'simple',
        sectionType: 't-section',
        L: 4, a: 2, q: 10, P: 20, M0: 0,
        bf: 14, tf: 2.5, tw: 2.5, hw: 15, D: 8, dIn: 5,
        sigmaK: 16, sigmaN: 16, tauAllow: 8,
        alpha: 30, mu: 0.3, theta: 20,
        powerKw: 0, rpm: 0, thetaAllow: 1, A2: 0, D2: 0
      }
    };
  }

  function loadBookState(bookId) {
    const base = defaultBookState();
    try {
      const raw = localStorage.getItem(KEYS[bookId]);
      if (!raw) return base;
      const parsed = JSON.parse(raw);
      const validSubTabs = ['ly-thuyet', 'tom-tat', 'bai-tap-mau', 'bai-tap-tu-giai', 'giai-bai-tap', 'bai-da-giai'];
      const subTab = validSubTabs.includes(parsed.activeSubTab) ? parsed.activeSubTab : 'ly-thuyet';
      return {
        ...base,
        ...parsed,
        activeSubTab: subTab,
        scrollY: { ...base.scrollY, ...(parsed.scrollY || {}) },
        solverConfig: { ...base.solverConfig, ...(parsed.solverConfig || {}) },
        completedChapters: Array.isArray(parsed.completedChapters) ? parsed.completedChapters : []
      };
    } catch (_) {
      return base;
    }
  }

  function saveBookState(bookId, stateObj) {
    try {
      localStorage.setItem(KEYS[bookId], JSON.stringify(stateObj));
    } catch (_) {
      // Ignore private-mode storage quota errors
    }
  }

  let activeBook = 'clt';
  try {
    const saved = localStorage.getItem(KEYS.activeBook);
    if (saved === 'clt' || saved === 'sbvl' || saved === 'vlu') activeBook = saved;
  } catch (_) {}

  const books = {
    clt: loadBookState('clt'),
    sbvl: loadBookState('sbvl'),
    vlu: loadBookState('vlu')
  };

  return {
    getActiveBook: () => activeBook,
    getState: (bookId) => books[bookId || activeBook],

    switchBook(nextBook) {
      if (nextBook !== 'clt' && nextBook !== 'sbvl' && nextBook !== 'vlu') return;
      if (nextBook === activeBook) return;
      // Save current scroll position of current book & subtab before leaving
      const cur = books[activeBook];
      cur.scrollY[cur.activeSubTab] = window.scrollY || 0;
      saveBookState(activeBook, cur);

      activeBook = nextBook;
      try { localStorage.setItem(KEYS.activeBook, activeBook); } catch (_) {}
    },

    update(patch) {
      const s = books[activeBook];
      Object.assign(s, patch);
      saveBookState(activeBook, s);
    },

    saveScroll() {
      const s = books[activeBook];
      s.scrollY[s.activeSubTab] = window.scrollY || 0;
      saveBookState(activeBook, s);
    },

    toggleChapterDone(chId) {
      const s = books[activeBook];
      const idx = s.completedChapters.indexOf(chId);
      if (idx >= 0) s.completedChapters.splice(idx, 1);
      else s.completedChapters.push(chId);
      saveBookState(activeBook, s);
      return idx < 0;
    }
  };
})();
