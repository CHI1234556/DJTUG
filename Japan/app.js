(function () {
  'use strict';

  const STORAGE_KEY = 'studyflow_djt_kana_v1';
  const DATA = window.KANA_DATA;
  const AudioCtrl = window.KanaAudio;
  const DAY_NAMES = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const SAKURA_LABELS = {
    off: 'ปิด',
    light: 'เบา',
    normal: 'ปกติ',
    heavy: 'เยอะ'
  };
  const SAKURA_ORDER = ['off', 'light', 'normal', 'heavy'];

  function todayKey(offsetDays = 0) {
    const d = new Date();
    d.setDate(d.getDate() + offsetDays);
    return d.toISOString().slice(0, 10);
  }

  function defaultState() {
    return {
      profile: {
        name: 'Kana Learner',
        dailyGoal: 30,
        avatar: ''
      },
      settings: {
        theme: 'light',
        sakura: 'normal',
        autoCheck: true,
        autoPlay: false,
        altRomaji: true,
        rate: 0.9
      },
      checkedCols: [...DATA.defaultChecked],
      masteredCols: [],
      quizMode: 'checked',
      optionsOpen: true,
      stats: {
        totalCorrect: 0,
        totalAttempted: 0,
        streak: 0,
        bestStreak: 0,
        dayStreak: 0,
        lastStudyDate: null,
        daily: {}, // { 'YYYY-MM-DD': { attempted, correct } }
        itemStats: {} // { 'hiragana:あ': { ok, miss } }
      },
      tasks: [
        { id: 't1', text: 'ฝึกจำแถว あ–ま ให้คล่อง', tag: 'Hiragana', done: false },
        { id: 't2', text: 'ติ๊กเพิ่มแถว や, ら, わ, ん', tag: 'Next Row', done: false },
        { id: 't3', text: 'ลองแยกคู่ シ vs ツ และ ソ vs ン', tag: 'Katakana', done: false }
      ],
      notes: ''
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      const base = defaultState();
      return {
        ...base,
        ...parsed,
        profile: { ...base.profile, ...(parsed.profile || {}) },
        settings: { ...base.settings, ...(parsed.settings || {}) },
        stats: {
          ...base.stats,
          ...(parsed.stats || {}),
          daily: (parsed.stats && parsed.stats.daily) || {},
          itemStats: (parsed.stats && parsed.stats.itemStats) || {}
        },
        checkedCols: Array.isArray(parsed.checkedCols) ? parsed.checkedCols.filter(id => DATA.columnMap[id]) : base.checkedCols,
        masteredCols: Array.isArray(parsed.masteredCols) ? parsed.masteredCols.filter(id => DATA.columnMap[id]) : base.masteredCols,
        tasks: Array.isArray(parsed.tasks) ? parsed.tasks : base.tasks
      };
    } catch (e) {
      return defaultState();
    }
  }

  let state = loadState();
  let currentItem = null;
  let lastItemId = null;
  let currentModalItem = null;
  let advanceLock = false;
  let currentPromptMissed = false;
  let toastTimer = null;
  let sakura = null;

  // Timer state
  let timerTotalSec = 25 * 60;
  let timerLeftSec = 25 * 60;
  let timerInterval = null;
  const RING_CIRCUMFERENCE = 2 * Math.PI * 16;

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignore storage quota errors gracefully
    }
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 2400);
  }

  /* Profile picture: resize to a small data URL saved inside state.profile.avatar */
  const AVATAR_MAX_FILE = 8 * 1024 * 1024;
  const AVATAR_MAX_EDGE = 256;

  function applyAvatar() {
    const src = typeof state.profile.avatar === 'string' ? state.profile.avatar : '';
    ['sidebar-avatar-img', 'top-avatar-img', 'setting-avatar-preview'].forEach(id => {
      const img = document.getElementById(id);
      if (!img) return;
      if (src) {
        if (img.getAttribute('src') !== src) img.src = src;
      } else if (img.hasAttribute('src')) {
        img.removeAttribute('src');
      }
      img.closest('.avatar')?.classList.toggle('has-avatar', Boolean(src));
      if (id === 'setting-avatar-preview') img.classList.toggle('hidden', !src);
    });
  }

  function handleAvatarUpload(file) {
    if (!file) return; // user cancelled the file picker
    if (!file.type || !file.type.startsWith('image/')) {
      showToast('กรุณาเลือกไฟล์รูปภาพเท่านั้น');
      return;
    }
    if (file.size > AVATAR_MAX_FILE) {
      showToast('ไฟล์รูปใหญ่เกินไป (สูงสุด 8 MB)');
      return;
    }
    const reader = new FileReader();
    const fail = () => showToast('ไม่สามารถอ่านไฟล์รูปได้');
    reader.onerror = fail;
    reader.onload = () => {
      const img = new Image();
      img.onerror = fail;
      img.onload = () => {
        try {
          const scale = Math.min(1, AVATAR_MAX_EDGE / Math.max(img.naturalWidth, img.naturalHeight));
          const w = Math.max(1, Math.round(img.naturalWidth * scale));
          const h = Math.max(1, Math.round(img.naturalHeight * scale));
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, w, h);
          ctx.drawImage(img, 0, 0, w, h);
          const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
          if (dataUrl.length > 900000) {
            showToast('ไฟล์รูปใหญ่เกินไป (สูงสุด 8 MB)');
            return;
          }
          state.profile.avatar = dataUrl;
          saveState();
          applyAvatar();
          showToast('อัปเดตรูปโปรไฟล์แล้ว ✓');
        } catch (e) {
          fail();
        }
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  }

  function getAcceptedRomaji(it) {
    if (!it) return [];
    if (state.settings.altRomaji) {
      return it.accept.map(s => s.toLowerCase());
    }
    return [it.romaji.toLowerCase()];
  }

  function getMissedItems() {
    return DATA.allItems.filter(it => {
      const s = state.stats.itemStats[it.id];
      return s && s.miss > 0;
    });
  }

  function getActivePool() {
    if (state.quizMode === 'missed') {
      return getMissedItems();
    }
    if (state.quizMode === 'unmastered') {
      const masteredSet = new Set(state.masteredCols);
      return DATA.allItems.filter(it => !masteredSet.has(it.colId));
    }
    return getCheckedPool();
  }

  function getCheckedPool() {
    const checkedSet = new Set(state.checkedCols);
    return DATA.allItems.filter(it => checkedSet.has(it.colId));
  }

  function pickNextItem(forceColId = null) {
    let pool = [];
    if (forceColId && DATA.columnMap[forceColId]) {
      pool = DATA.allItems.filter(it => it.colId === forceColId);
    } else {
      pool = getActivePool();
    }

    if (pool.length === 0) {
      currentItem = null;
      renderPrompt();
      return;
    }

    if (pool.length === 1) {
      currentItem = pool[0];
    } else {
      let candidates = pool.filter(it => it.id !== lastItemId);
      if (candidates.length === 0) candidates = pool;
      currentItem = candidates[Math.floor(Math.random() * candidates.length)];
    }

    lastItemId = currentItem.id;
    currentPromptMissed = false;
    renderPrompt(true);

    if (state.settings.autoPlay && currentItem) {
      AudioCtrl.speak(currentItem.char);
    }
  }

  function renderPrompt(clearInput = false) {
    const charEl = document.getElementById('kana-char');
    const romajiEl = document.getElementById('kana-romaji-reveal');
    const badgeEl = document.getElementById('kana-script-badge');
    const colLabelEl = document.getElementById('current-col-label');
    const wrapEl = document.getElementById('kana-prompt-wrap');
    const inputEl = document.getElementById('kana-input');
    const feedbackEl = document.getElementById('quiz-feedback');
    const masterBtn = document.getElementById('master-and-next-btn');

    wrapEl.classList.remove('revealed');

    if (!currentItem) {
      if (state.quizMode === 'missed') {
        charEl.textContent = '🎉';
        romajiEl.textContent = 'ไม่มีตัวที่พลาดค้างแล้ว';
        badgeEl.textContent = 'โหมดทบทวนตัวที่พลาด';
        colLabelEl.textContent = '—';
        masterBtn.disabled = true;
        inputEl.value = '';
        inputEl.classList.remove('correct', 'wrong');
        feedbackEl.textContent = 'เคลียร์ตัวที่พลาดครบแล้ว! กดปุ่ม "ตามที่ติ๊ก" เพื่อฝึกต่อได้เลย';
        feedbackEl.className = 'quiz-hint ok';
      } else if (state.quizMode === 'unmastered') {
        charEl.textContent = '🏆';
        romajiEl.textContent = 'จำครบทุกแถวแล้ว';
        badgeEl.textContent = 'โหมดแถวที่ยังไม่จำ';
        colLabelEl.textContent = '—';
        masterBtn.disabled = true;
        inputEl.value = '';
        inputEl.classList.remove('correct', 'wrong');
        feedbackEl.textContent = 'คุณมาร์กจำได้ครบทั้ง 56 แถวแล้ว! กด "ตามที่ติ๊ก" หรือรีเซ็ตบางแถวเพื่อทบทวน';
        feedbackEl.className = 'quiz-hint ok';
      } else {
        charEl.textContent = '？';
        romajiEl.textContent = 'เลือกแถวด้านล่าง';
        badgeEl.textContent = 'ยังไม่ได้ติ๊กแถวฝึก';
        colLabelEl.textContent = '—';
        masterBtn.disabled = true;
        feedbackEl.textContent = 'ติ๊กอย่างน้อย 1 แถวในตาราง Options ด้านล่างเพื่อเริ่มฝึก';
        feedbackEl.className = 'quiz-hint';
      }
      return;
    }

    masterBtn.disabled = false;
    const scriptName = currentItem.script === 'hiragana' ? 'Hiragana' : 'Katakana';
    const groupName = currentItem.group === 'combo' ? ' (เสียงผสม)' : '';
    badgeEl.textContent = `${scriptName}${groupName} · แถว ${currentItem.colLabel}`;
    charEl.textContent = currentItem.char;
    romajiEl.textContent = currentItem.romaji;
    colLabelEl.textContent = currentItem.colLabel;

    if (clearInput) {
      inputEl.value = '';
      inputEl.classList.remove('correct', 'wrong');
      feedbackEl.textContent = 'Hover over the kana to show its romanization and type the answer. (ชี้ที่ตัวอักษรเพื่อดูคำอ่าน)';
      feedbackEl.className = 'quiz-hint';
    }
  }

  function recordDayStreak() {
    const today = todayKey();
    if (state.stats.lastStudyDate === today) return;
    const yesterday = todayKey(-1);
    if (state.stats.lastStudyDate === yesterday) {
      state.stats.dayStreak += 1;
    } else {
      state.stats.dayStreak = 1;
    }
    state.stats.lastStudyDate = today;
  }

  function recordAttempt(item, isCorrect) {
    const today = todayKey();
    if (!state.stats.daily[today]) {
      state.stats.daily[today] = { attempted: 0, correct: 0 };
    }
    state.stats.daily[today].attempted += 1;
    state.stats.totalAttempted += 1;

    if (!state.stats.itemStats[item.id]) {
      state.stats.itemStats[item.id] = { ok: 0, miss: 0 };
    }

    if (isCorrect) {
      state.stats.daily[today].correct += 1;
      state.stats.totalCorrect += 1;
      state.stats.streak += 1;
      if (state.stats.streak > state.stats.bestStreak) {
        state.stats.bestStreak = state.stats.streak;
      }
      state.stats.itemStats[item.id].ok += 1;
      // Clear miss badge after answering correctly once
      if (state.stats.itemStats[item.id].miss > 0 && state.quizMode === 'missed') {
        state.stats.itemStats[item.id].miss = Math.max(0, state.stats.itemStats[item.id].miss - 1);
      }
      recordDayStreak();
    } else {
      state.stats.streak = 0;
      state.stats.itemStats[item.id].miss += 1;
    }
    saveState();
  }

  function handleCorrectAnswer(matchedText) {
    if (!currentItem || advanceLock) return;
    advanceLock = true;
    const inputEl = document.getElementById('kana-input');
    const feedbackEl = document.getElementById('quiz-feedback');
    recordAttempt(currentItem, true);

    inputEl.classList.remove('wrong');
    inputEl.classList.add('correct');
    feedbackEl.textContent = `ถูกต้อง! ${currentItem.char} = ${matchedText} 🎉`;
    feedbackEl.className = 'quiz-hint ok';

    updateAllSummaries();
    setTimeout(() => {
      advanceLock = false;
      pickNextItem();
      inputEl.focus();
    }, 340);
  }

  function handleWrongAnswer(typed) {
    if (!currentItem || advanceLock) return;
    const inputEl = document.getElementById('kana-input');
    const feedbackEl = document.getElementById('quiz-feedback');
    const wrapEl = document.getElementById('kana-prompt-wrap');
    if (!currentPromptMissed) {
      recordAttempt(currentItem, false);
      currentPromptMissed = true;
    }

    inputEl.classList.remove('correct');
    void inputEl.offsetWidth;
    inputEl.classList.add('wrong');
    wrapEl.classList.add('revealed');
    const accepted = getAcceptedRomaji(currentItem).join(' / ');
    feedbackEl.textContent = `เกือบถูก! "${typed || '—'}" ไม่ตรง · คำตอบคือ ${currentItem.char} = ${accepted}`;
    feedbackEl.className = 'quiz-hint err';
    inputEl.value = '';
    updateAllSummaries();
    renderAllBoards();
  }

  function tickNextUnmastered(count = 1, markCurrentColId = null) {
    if (markCurrentColId && DATA.columnMap[markCurrentColId]) {
      if (!state.masteredCols.includes(markCurrentColId)) {
        state.masteredCols.push(markCurrentColId);
      }
      // Untick mastered row so the learner moves forward (keep if no other unmastered rows remain)
      const remainingUnmastered = DATA.allColumns.filter(c => !state.masteredCols.includes(c.id));
      if (remainingUnmastered.length > 0) {
        state.checkedCols = state.checkedCols.filter(id => id !== markCurrentColId);
      }
    }

    const masteredSet = new Set(state.masteredCols);
    const checkedSet = new Set(state.checkedCols);
    const candidates = DATA.allColumns.filter(c => !masteredSet.has(c.id) && !checkedSet.has(c.id));
    const added = [];

    for (let i = 0; i < count && i < candidates.length; i++) {
      state.checkedCols.push(candidates[i].id);
      added.push(candidates[i].label);
    }

    if (state.checkedCols.length === 0 && DATA.allColumns.length > 0) {
      state.checkedCols.push(DATA.allColumns[0].id);
    }

    saveState();
    renderAllBoards();
    renderPlanner();
    updateAllSummaries();

    if (markCurrentColId && added.length > 0) {
      showToast(`จำแถว ${DATA.columnMap[markCurrentColId].label} ได้แล้ว ✓ ติ๊กเพิ่มแถว ${added.join(', ')}`);
      pickNextItem(candidates[0].id);
    } else if (added.length > 0) {
      showToast(`ติ๊กเพิ่มแถว ${added.join(', ')} ให้เรียบร้อยแล้ว`);
      pickNextItem(candidates[0].id);
    } else if (markCurrentColId) {
      showToast('สุดยอด! คุณมาร์กครบทุกแถวแล้ว 🎉');
      pickNextItem();
    } else {
      showToast('ทุกแถวที่ยังไม่จำถูกติ๊กครบแล้ว');
    }
  }

  /* ==================== RENDERING BOARDS ==================== */
  function buildSectionMarkup(section, prefix) {
    const masteredSet = new Set(state.masteredCols);
    const checkedSet = new Set(state.checkedCols);
    const isCombo = section.group === 'combo';

    const colsHtml = section.columns.map(col => {
      const isChecked = checkedSet.has(col.id);
      const isMastered = masteredSet.has(col.id);
      const rowsHtml = [];

      for (let r = 0; r < section.rows; r++) {
        const it = col.items.find(x => x.row === r);
        if (!it) {
          rowsHtml.push('<div class="djt-cell empty" aria-hidden="true"></div>');
        } else {
          const itemKey = `${it.script}:${it.char}`;
          const st = state.stats.itemStats[itemKey];
          const missCls = st && st.miss > 0 ? ' has-miss' : '';
          rowsHtml.push(
            `<button type="button" class="djt-cell${missCls}" data-open-kana="${itemKey}" title="${it.char} (${it.romaji}) — คลิกเพื่อดูคำช่วยจำ & ฝึกเขียน">` +
            `<span class="k">${it.char}</span>` +
            `<span class="r">${it.romaji}</span>` +
            `</button>`
          );
        }
      }

      return (
        `<div class="djt-col${isCombo ? ' combo-col' : ''}${isChecked ? ' checked' : ''}${isMastered ? ' mastered' : ''}">` +
          `<div class="djt-col-top">` +
            `<input type="checkbox" data-col-check="${col.id}" ${isChecked ? 'checked' : ''} aria-label="ฝึกแถว ${col.label}" title="ติ๊กเพื่อนำแถว ${col.label} เข้าแบบฝึก" />` +
            `<button type="button" class="master-dot-btn${isMastered ? ' done' : ''}" data-col-master="${col.id}" title="${isMastered ? 'ยกเลิกสถานะจำได้แล้ว' : 'มาร์กว่าจำแถวนี้ได้แล้ว'}">✓</button>` +
          `</div>` +
          rowsHtml.join('') +
        `</div>`
      );
    }).join('');

    return (
      `<div class="kana-section-block" data-sec="${prefix}-${section.id}">` +
        `<div class="kana-sec-head">` +
          `<div><span class="kana-sec-title">${section.title}</span><span class="kana-sec-sub">${section.subtitle}</span></div>` +
          `<div class="kana-sec-controls">` +
            `<button type="button" class="text-link small-link" data-sec-action="all" data-sec-id="${section.id}">check all</button>` +
            `<span>|</span>` +
            `<button type="button" class="text-link small-link" data-sec-action="none" data-sec-id="${section.id}">uncheck all</button>` +
            `<span>|</span>` +
            `<button type="button" class="text-link small-link" data-sec-action="unmastered" data-sec-id="${section.id}">ติ๊กแถวที่ยังไม่จำ</button>` +
          `</div>` +
        `</div>` +
        `<div class="djt-table-scroll"><div class="djt-grid">${colsHtml}</div></div>` +
      `</div>`
    );
  }

  function renderAllBoards() {
    const dashContainer = document.getElementById('djt-grids-container');
    dashContainer.innerHTML = DATA.sections.map(s => buildSectionMarkup(s, 'dash')).join('');

    const hBoard = document.getElementById('hiragana-full-board');
    hBoard.innerHTML = DATA.sections.filter(s => s.script === 'hiragana').map(s => buildSectionMarkup(s, 'hview')).join('');

    const kBoard = document.getElementById('katakana-full-board');
    kBoard.innerHTML = DATA.sections.filter(s => s.script === 'katakana').map(s => buildSectionMarkup(s, 'kview')).join('');
  }

  function renderPlanner() {
    const container = document.getElementById('planner-sections');
    const masteredSet = new Set(state.masteredCols);
    const checkedSet = new Set(state.checkedCols);

    container.innerHTML = DATA.sections.map(section => {
      const cards = section.columns.map(col => {
        const isMastered = masteredSet.has(col.id);
        const isChecked = checkedSet.has(col.id);
        const statusText = isMastered ? 'จำได้แล้ว' : (isChecked ? 'กำลังฝึก' : 'ยังไม่เริ่ม');
        const chars = col.items.map(i => i.char).join(' ');
        return (
          `<div class="planner-col-card${isMastered ? ' mastered' : ''}${isChecked ? ' checked' : ''}">` +
            `<div class="planner-col-head">` +
              `<span class="planner-kana-title">${col.label}</span>` +
              `<span class="status-badge">${statusText}</span>` +
            `</div>` +
            `<div class="planner-chars">${chars}</div>` +
            `<div class="planner-actions">` +
              `<button type="button" class="btn-secondary btn-sm" data-col-check-toggle="${col.id}">${isChecked ? 'เอาออก' : 'ติ๊กฝึก'}</button>` +
              `<button type="button" class="btn-primary btn-sm" data-col-master="${col.id}">${isMastered ? 'ทบทวนใหม่' : 'จำได้แล้ว'}</button>` +
            `</div>` +
          `</div>`
        );
      }).join('');

      return (
        `<div class="card">` +
          `<div class="kana-sec-head" style="margin-bottom:4px;">` +
            `<div><span class="kana-sec-title">${section.title}</span><span class="kana-sec-sub">${section.subtitle}</span></div>` +
          `</div>` +
          `<div class="planner-grid">${cards}</div>` +
        `</div>`
      );
    }).join('');
  }

  /* ==================== SUMMARIES, CHARTS, TASKS ==================== */
  function updateAllSummaries() {
    const totalCols = DATA.allColumns.length;
    const masteredSet = new Set(state.masteredCols);
    const masteredColsCount = state.masteredCols.length;
    const masteredChars = DATA.allItems.filter(it => masteredSet.has(it.colId)).length;
    const pct = Math.round((masteredColsCount / totalCols) * 100);

    // Header & Welcome
    document.getElementById('sidebar-name').textContent = state.profile.name || 'Kana Learner';
    document.getElementById('welcome-title').textContent = `Welcome back, ${state.profile.name || 'Kana Learner'}! 👋`;
    applyAvatar();
    document.getElementById('sidebar-rank').textContent = `Streak ${state.stats.dayStreak} วัน`;

    const today = todayKey();
    const todayData = state.stats.daily[today] || { attempted: 0, correct: 0 };
    document.getElementById('topbar-goal').textContent = `${todayData.correct}/${state.profile.dailyGoal} ข้อ`;

    // Sidebar badges
    const hMastered = DATA.allColumns.filter(c => c.script === 'hiragana' && masteredSet.has(c.id)).length;
    const kMastered = DATA.allColumns.filter(c => c.script === 'katakana' && masteredSet.has(c.id)).length;
    document.getElementById('nav-badge-h').textContent = `${hMastered}/28`;
    document.getElementById('nav-badge-k').textContent = `${kMastered}/28`;

    // Continue Learning card
    document.getElementById('mastery-percent').textContent = `${pct}% Complete`;
    document.getElementById('mastery-summary').textContent = `จำได้แล้ว ${masteredColsCount} / ${totalCols} แถว (${masteredChars} / ${DATA.allItems.length} ตัว)`;
    document.getElementById('mastery-bar').style.width = `${pct}%`;

    const nextUnmastered = DATA.allColumns.find(c => !masteredSet.has(c.id));
    document.getElementById('next-up-text').textContent = nextUnmastered
      ? `Next up: แถว ${nextUnmastered.label} (${nextUnmastered.script === 'hiragana' ? 'Hiragana' : 'Katakana'}${nextUnmastered.group === 'combo' ? ' ผสม' : ''})`
      : 'เก่งมาก! คุณจำครบทุกแถวแล้ว ทบทวนรวมได้เลย';

    // Quiz chips
    const acc = state.stats.totalAttempted > 0
      ? Math.round((state.stats.totalCorrect / state.stats.totalAttempted) * 100) + '%'
      : '—';
    document.getElementById('chip-streak').textContent = `🔥 Streak: ${state.stats.streak}`;
    document.getElementById('chip-accuracy').textContent = `✅ Accuracy: ${acc}`;
    document.getElementById('chip-active').textContent = `📌 กำลังฝึก: ${getActivePool().length} ตัว`;
    document.getElementById('missed-count').textContent = getMissedItems().length;

    // Sakura quick button & theme chip
    document.getElementById('sakura-quick-label').textContent = `ซากุระ: ${SAKURA_LABELS[state.settings.sakura] || 'ปกติ'}`;
    const autoChip = document.getElementById('chip-autocheck');
    if (autoChip) {
      autoChip.textContent = state.settings.autoCheck ? '⚡ ตรวจอัตโนมัติ' : '⌨️ กด Enter เพื่อตรวจ';
      autoChip.classList.toggle('off', !state.settings.autoCheck);
    }

    renderWeeklyChart();
    renderQuickDecks();
    renderTasks();
  }

  function renderWeeklyChart() {
    const chartEl = document.getElementById('weekly-chart');
    const now = new Date();
    const dayIdx = (now.getDay() + 6) % 7; // Mon=0..Sun=6
    const buckets = [];
    let totalWeek = 0;

    for (let i = 0; i < 7; i++) {
      const diff = i - dayIdx;
      const key = todayKey(diff);
      const entry = state.stats.daily[key] || { attempted: 0, correct: 0 };
      totalWeek += entry.attempted;
      buckets.push({ label: DAY_NAMES[i], attempted: entry.attempted, correct: entry.correct });
    }

    document.getElementById('weekly-total').textContent = `${totalWeek} ข้อสัปดาห์นี้`;
    const maxVal = Math.max(10, ...buckets.map(b => b.attempted));

    chartEl.innerHTML = buckets.map(b => {
      const hAtt = b.attempted > 0 ? Math.max(8, Math.round((b.attempted / maxVal) * 120)) : 4;
      const hCor = b.correct > 0 ? Math.max(6, Math.round((b.correct / maxVal) * 120)) : 4;
      return (
        `<div class="bar-group" title="${b.label}: ฝึก ${b.attempted} ข้อ, ถูก ${b.correct} ข้อ">` +
          `<div class="bar-pair">` +
            `<div class="bar indigo" style="height:${hAtt}px"></div>` +
            `<div class="bar teal" style="height:${hCor}px"></div>` +
          `</div>` +
          `<span class="bar-label">${b.label}</span>` +
        `</div>`
      );
    }).join('');
  }

  function renderQuickDecks() {
    const masteredSet = new Set(state.masteredCols);
    const decksEl = document.getElementById('quick-decks');
    const deckDefs = [
      { id: 'h-basic', name: 'Hiragana พื้นฐาน', total: 71 },
      { id: 'h-combo', name: 'Hiragana ผสม', total: 36 },
      { id: 'k-basic', name: 'Katakana พื้นฐาน', total: 71 },
      { id: 'k-combo', name: 'Katakana ผสม', total: 36 }
    ];

    decksEl.innerHTML = deckDefs.map(d => {
      const sec = DATA.sections.find(s => s.id === d.id);
      const done = sec.columns.filter(c => masteredSet.has(c.id)).reduce((sum, c) => sum + c.items.length, 0);
      return (
        `<button type="button" class="deck-card" data-launch-deck="${d.id}">` +
          `<strong>${d.name}</strong>` +
          `<span>${done}/${d.total} mastered</span>` +
        `</button>`
      );
    }).join('');
  }

  function renderTasks() {
    const listEl = document.getElementById('task-list');
    if (state.tasks.length === 0) {
      listEl.innerHTML = '<li class="muted-sm">ยังไม่มีเป้าหมาย กด + เพิ่ม เพื่อสร้างรายการ</li>';
      return;
    }
    listEl.innerHTML = state.tasks.map(t => (
      `<li class="task-item${t.done ? ' done' : ''}">` +
        `<input type="checkbox" data-task-toggle="${t.id}" ${t.done ? 'checked' : ''} />` +
        `<div class="task-body">` +
          `<div class="task-text">${escapeHtml(t.text)}</div>` +
          (t.tag ? `<span class="task-tag">${escapeHtml(t.tag)}</span>` : '') +
        `</div>` +
        `<button type="button" class="task-del" data-task-del="${t.id}" aria-label="ลบรายการ">×</button>` +
      `</li>`
    )).join('');
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, ch => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[ch]);
  }

  /* ==================== FOCUS TIMER ==================== */
  function updateTimerUI() {
    const m = String(Math.floor(timerLeftSec / 60)).padStart(2, '0');
    const s = String(timerLeftSec % 60).padStart(2, '0');
    document.getElementById('timer-display').textContent = `${m}:${s}`;
    const frac = timerTotalSec > 0 ? (timerTotalSec - timerLeftSec) / timerTotalSec : 0;
    document.getElementById('timer-ring-fg').style.strokeDashoffset = String(frac * RING_CIRCUMFERENCE);
  }

  function startTimer() {
    if (timerInterval) return;
    timerInterval = setInterval(() => {
      if (timerLeftSec <= 0) {
        clearInterval(timerInterval);
        timerInterval = null;
        showToast('หมดเวลา Focus Timer แล้ว พักสายตาสักครู่ 🌸');
        return;
      }
      timerLeftSec -= 1;
      updateTimerUI();
    }, 1000);
  }

  function pauseTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function resetTimer(minutes) {
    pauseTimer();
    if (typeof minutes === 'number') timerTotalSec = minutes * 60;
    timerLeftSec = timerTotalSec;
    updateTimerUI();
  }

  /* ==================== NAVIGATION ==================== */
  function switchView(viewName) {
    document.querySelectorAll('.nav-item').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.view === viewName);
    });
    document.querySelectorAll('.view').forEach(sec => {
      sec.classList.toggle('active', sec.id === `view-${viewName}`);
    });
    document.getElementById('sidebar').classList.remove('open');
    if (viewName === 'planner') renderPlanner();
  }

  /* ==================== STROKE ORDER & WRITING PAD ==================== */
  const canvas = document.getElementById('writing-canvas');
  const ctx = canvas.getContext('2d');
  let isDrawing = false;

  function clearWritingPad() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }

  function getPadCoords(evt) {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (evt.clientX - rect.left) * scaleX,
      y: (evt.clientY - rect.top) * scaleY
    };
  }

  canvas.addEventListener('pointerdown', (e) => {
    isDrawing = true;
    const pt = getPadCoords(e);
    ctx.beginPath();
    ctx.moveTo(pt.x, pt.y);
    ctx.strokeStyle = state.settings.theme === 'dark' ? '#eef0fc' : '#272c48';
    ctx.lineWidth = 11;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    canvas.setPointerCapture(e.pointerId);
  });

  canvas.addEventListener('pointermove', (e) => {
    if (!isDrawing) return;
    const pt = getPadCoords(e);
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();
  });

  canvas.addEventListener('pointerup', () => { isDrawing = false; });
  canvas.addEventListener('pointercancel', () => { isDrawing = false; });

  function openStrokeModal(item) {
    if (!item) return;
    currentModalItem = item;
    document.getElementById('stroke-modal-title').textContent = `Stroke & Writing — ${item.char}`;
    document.getElementById('stroke-modal-sub').textContent = `${item.script === 'hiragana' ? 'Hiragana' : 'Katakana'} · แถว ${item.colLabel}`;
    const guide = document.getElementById('writing-guide');
    guide.textContent = item.char;
    guide.classList.remove('hidden');
    document.getElementById('modal-romaji').textContent = item.romaji;
    document.getElementById('modal-strokes').textContent = `${item.strokes} ขีด`;
    document.getElementById('modal-script').textContent = item.script === 'hiragana' ? 'Hiragana' : 'Katakana';
    document.getElementById('modal-mnemonic').textContent = item.mnemonic || 'ฝึกเขียนตามลำดับจากบนลงล่าง ซ้ายไปขวา';
    document.getElementById('modal-accept').textContent = item.accept.join(', ');
    clearWritingPad();
    document.getElementById('stroke-modal').classList.remove('hidden');
  }

  function closeStrokeModal() {
    document.getElementById('stroke-modal').classList.add('hidden');
  }

  /* ==================== VOICE CHECK (SPEECH TO TEXT) ==================== */
  function toHiragana(str) {
    return str.replace(/[\u30a1-\u30f6]/g, ch => String.fromCharCode(ch.charCodeAt(0) - 0x60));
  }

  let activeRecognition = null;

  function runVoiceCheck() {
    if (!currentItem) {
      showToast('ยังไม่มีตัวอักษรให้ฝึกออกเสียง');
      return;
    }
    const statusEl = document.getElementById('voice-status');
    const voiceBtn = document.getElementById('voice-practice-btn');
    statusEl.classList.remove('hidden');

    if (!AudioCtrl.supportsSpeechRecognition()) {
      statusEl.textContent = 'เบราว์เซอร์นี้ยังไม่รองรับไมค์ถอดเสียง (SpeechRecognition) แนะนำใช้ Chrome หรือ Edge';
      return;
    }

    if (activeRecognition) {
      try { activeRecognition.stop(); } catch (e) {}
      activeRecognition = null;
      voiceBtn.textContent = '🎙️ Speak check';
      statusEl.textContent = 'หยุดการฟังเสียงแล้ว';
      return;
    }

    statusEl.textContent = `กำลังเริ่มไมค์... ลองออกเสียง "${currentItem.char}"`;
    activeRecognition = AudioCtrl.listenOnce({
      onStart: () => {
        voiceBtn.textContent = '⏹️ หยุดฟัง';
        statusEl.textContent = `🎙️ กำลังฟัง... พูด "${currentItem.char}" (${currentItem.romaji})`;
      },
      onResult: (alts) => {
        const targetH = toHiragana(currentItem.char);
        const joined = alts.join(' / ');
        const matched = alts.some(t => {
          const low = t.toLowerCase();
          return toHiragana(t).includes(targetH) || getAcceptedRomaji(currentItem).some(r => low.includes(r));
        });
        if (matched) {
          statusEl.textContent = `✅ เยี่ยมมาก! ระบบได้ยิน "${joined}"`;
          handleCorrectAnswer(currentItem.romaji);
        } else {
          statusEl.textContent = `ได้ยิน "${joined || '—'}" ลองออกเสียงอีกครั้งหรือพิมพ์ตอบได้เลย`;
        }
      },
      onError: (msg) => {
        statusEl.textContent = msg;
      },
      onEnd: () => {
        activeRecognition = null;
        voiceBtn.textContent = '🎙️ Speak check';
      }
    });
  }

  /* ==================== GLOBAL SEARCH ==================== */
  function updateSearch(query) {
    const resEl = document.getElementById('search-results');
    const q = query.trim().toLowerCase();
    if (!q) {
      resEl.classList.add('hidden');
      return;
    }

    const hits = DATA.allItems.filter(it =>
      it.char.includes(q) ||
      it.romaji.toLowerCase().includes(q) ||
      it.accept.some(a => a.toLowerCase().includes(q)) ||
      it.colLabel.includes(q) ||
      it.script.includes(q)
    ).slice(0, 12);

    if (hits.length === 0) {
      resEl.innerHTML = '<div class="muted-sm" style="padding:10px 12px;">ไม่พบตัวอักษรที่ค้นหา</div>';
    } else {
      resEl.innerHTML = hits.map(it => (
        `<button type="button" class="search-hit" data-open-kana="${it.id}">` +
          `<span class="search-hit-kana">${it.char}</span>` +
          `<span class="search-hit-meta"><strong>${it.romaji} · ${it.script === 'hiragana' ? 'Hiragana' : 'Katakana'}</strong><span>แถว ${it.colLabel} · ${it.strokes} ขีด</span></span>` +
        `</button>`
      )).join('');
    }
    resEl.classList.remove('hidden');
  }

  function applyTheme() {
    const isDark = state.settings.theme === 'dark';
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    const icon = document.getElementById('theme-quick-icon');
    const label = document.getElementById('theme-quick-label');
    const toggle = document.getElementById('setting-darkmode');
    if (icon) icon.textContent = isDark ? '☀️' : '🌙';
    if (label) label.textContent = isDark ? 'โหมดสว่าง' : 'โหมดมืด';
    if (toggle) toggle.checked = isDark;
    if (sakura && typeof sakura.setTheme === 'function') {
      sakura.setTheme(isDark ? 'dark' : 'light');
    }
  }

  /* ==================== SYNC SETTINGS UI ==================== */
  function syncSettingsUI() {
    document.getElementById('setting-name').value = state.profile.name || 'Kana Learner';
    document.getElementById('setting-goal').value = state.profile.dailyGoal || 30;
    document.getElementById('setting-darkmode').checked = state.settings.theme === 'dark';
    document.getElementById('setting-sakura').value = state.settings.sakura;
    document.getElementById('setting-autocheck').checked = Boolean(state.settings.autoCheck);
    document.getElementById('setting-autoplay').checked = Boolean(state.settings.autoPlay);
    document.getElementById('setting-alt-romaji').checked = Boolean(state.settings.altRomaji);
    document.getElementById('setting-rate').value = state.settings.rate;
    document.getElementById('rate-label').textContent = `${Number(state.settings.rate).toFixed(1)}×`;
    document.getElementById('personal-notes').value = state.notes || '';
    AudioCtrl.rate = Number(state.settings.rate) || 0.9;
    AudioCtrl.autoPlay = Boolean(state.settings.autoPlay);
    applyTheme();
  }

  function applyOptionsVisibility() {
    const body = document.getElementById('options-body');
    const btn = document.getElementById('toggle-options-btn');
    body.classList.toggle('hidden', !state.optionsOpen);
    btn.textContent = state.optionsOpen ? 'hide' : 'show';
  }

  /* ==================== EVENT BINDINGS ==================== */
  function bindEvents() {
    // Sidebar navigation
    document.querySelectorAll('.nav-item').forEach(btn => {
      btn.addEventListener('click', () => switchView(btn.dataset.view));
    });

    // Profile picture picker (sidebar avatar and topbar avatar share one input)
    const avatarInput = document.getElementById('avatar-upload');
    avatarInput?.addEventListener('change', (e) => {
      handleAvatarUpload(e.target.files && e.target.files[0]);
      e.target.value = '';
    });
    document.getElementById('setting-avatar-reset')?.addEventListener('click', () => {
      state.profile.avatar = '';
      saveState();
      applyAvatar();
      showToast('ใช้รูปโปรไฟล์เริ่มต้นแล้ว');
    });

    document.getElementById('mobile-menu-btn').addEventListener('click', () => {
      document.getElementById('sidebar').classList.toggle('open');
    });

    // Global search
    const searchInput = document.getElementById('global-search');
    searchInput.addEventListener('input', () => updateSearch(searchInput.value));
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.search-wrap')) {
        document.getElementById('search-results').classList.add('hidden');
      }
    });

    // Quick theme toggle button
    document.getElementById('theme-quick-btn').addEventListener('click', () => {
      state.settings.theme = state.settings.theme === 'dark' ? 'light' : 'dark';
      applyTheme();
      saveState();
    });

    // Quick sakura cycle button
    document.getElementById('sakura-quick-btn').addEventListener('click', () => {
      const idx = SAKURA_ORDER.indexOf(state.settings.sakura);
      const next = SAKURA_ORDER[(idx + 1) % SAKURA_ORDER.length];
      state.settings.sakura = next;
      sakura.setDensity(next);
      document.getElementById('setting-sakura').value = next;
      saveState();
      updateAllSummaries();
    });

    // Hero & Resume buttons
    document.getElementById('new-session-btn').addEventListener('click', () => {
      switchView('dashboard');
      pickNextItem();
      document.getElementById('djt-practice-card').scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTimeout(() => document.getElementById('kana-input').focus(), 200);
    });

    document.getElementById('resume-study-btn').addEventListener('click', () => {
      document.getElementById('djt-practice-card').scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTimeout(() => document.getElementById('kana-input').focus(), 200);
    });

    document.getElementById('tick-next-btn').addEventListener('click', () => tickNextUnmastered(1));
    document.getElementById('planner-next-btn').addEventListener('click', () => tickNextUnmastered(2));

    // Quiz mode pills
    document.querySelectorAll('[data-quiz-mode]').forEach(btn => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.quizMode;
        state.quizMode = mode;
        document.querySelectorAll('[data-quiz-mode]').forEach(b => b.classList.toggle('active', b === btn));
        saveState();
        pickNextItem();
        updateAllSummaries();
      });
    });

    // Prompt hover/tap reveal
    document.getElementById('kana-prompt-wrap').addEventListener('click', () => {
      document.getElementById('kana-prompt-wrap').classList.toggle('revealed');
    });

    // Quiz typing input (auto-checks both correct match and impossible wrong prefix!)
    const inputEl = document.getElementById('kana-input');
    inputEl.addEventListener('input', () => {
      if (!currentItem || advanceLock || !state.settings.autoCheck) return;
      const val = inputEl.value.trim().toLowerCase();
      const feedbackEl = document.getElementById('quiz-feedback');
      const wrapEl = document.getElementById('kana-prompt-wrap');
      if (!val) {
        inputEl.classList.remove('correct', 'wrong');
        feedbackEl.textContent = 'Hover over the kana to show its romanization and type the answer. (ชี้ที่ตัวอักษรเพื่อดูคำอ่าน)';
        feedbackEl.className = 'quiz-hint';
        return;
      }

      const accepted = getAcceptedRomaji(currentItem);
      if (accepted.includes(val)) {
        handleCorrectAnswer(val);
        return;
      }

      const isPrefix = accepted.some(ans => ans.startsWith(val));
      if (!isPrefix) {
        if (!currentPromptMissed) {
          recordAttempt(currentItem, false);
          currentPromptMissed = true;
          updateAllSummaries();
          renderAllBoards();
        }
        inputEl.classList.remove('correct');
        void inputEl.offsetWidth;
        inputEl.classList.add('wrong');
        wrapEl.classList.add('revealed');
        feedbackEl.textContent = `ยังไม่ตรง · "${val}" · คำตอบคือ ${currentItem.char} = ${accepted.join(' / ')}`;
        feedbackEl.className = 'quiz-hint err';
      } else {
        inputEl.classList.remove('wrong');
        feedbackEl.textContent = 'กำลังพิมพ์...';
        feedbackEl.className = 'quiz-hint';
      }
    });

    document.getElementById('quiz-form').addEventListener('submit', (e) => {
      e.preventDefault();
      if (!currentItem || advanceLock) return;
      const val = inputEl.value.trim().toLowerCase();
      if (getAcceptedRomaji(currentItem).includes(val)) {
        handleCorrectAnswer(val);
      } else {
        handleWrongAnswer(val);
      }
    });

    document.getElementById('skip-btn').addEventListener('click', () => {
      pickNextItem();
      inputEl.focus();
    });

    // Audio, Stroke Order, Voice Check
    document.getElementById('play-sound-btn').addEventListener('click', () => {
      if (!currentItem) return;
      const res = AudioCtrl.speak(currentItem.char);
      if (!res.ok) showToast(res.reason);
      else if (!res.hasJaVoice) showToast('ส่งเสียงอ่านแล้ว (หากไม่ชัด ลองติดตั้งชุดเสียง ja-JP ในระบบ)');
    });

    document.getElementById('stroke-order-btn').addEventListener('click', () => {
      if (currentItem) openStrokeModal(currentItem);
    });

    document.getElementById('voice-practice-btn').addEventListener('click', runVoiceCheck);

    // Master & advance button
    document.getElementById('master-and-next-btn').addEventListener('click', () => {
      if (!currentItem) return;
      tickNextUnmastered(1, currentItem.colId);
      document.getElementById('kana-input').focus();
    });

    // Options toggle
    document.getElementById('toggle-options-btn').addEventListener('click', () => {
      state.optionsOpen = !state.optionsOpen;
      saveState();
      applyOptionsVisibility();
    });

    // Delegated clicks for checkboxes, master badges, kana modals, decks, tasks
    document.body.addEventListener('change', (e) => {
      const colCheck = e.target.closest('[data-col-check]');
      if (colCheck) {
        const colId = colCheck.dataset.colCheck;
        if (colCheck.checked) {
          if (!state.checkedCols.includes(colId)) state.checkedCols.push(colId);
        } else {
          state.checkedCols = state.checkedCols.filter(id => id !== colId);
        }
        saveState();
        renderAllBoards();
        updateAllSummaries();
        if (!currentItem || !getActivePool().some(it => it.id === currentItem.id)) {
          pickNextItem();
        }
      }

      const taskToggle = e.target.closest('[data-task-toggle]');
      if (taskToggle) {
        const task = state.tasks.find(t => t.id === taskToggle.dataset.taskToggle);
        if (task) {
          task.done = taskToggle.checked;
          saveState();
          renderTasks();
        }
      }
    });

    document.body.addEventListener('click', (e) => {
      const masterBtn = e.target.closest('[data-col-master]');
      if (masterBtn) {
        const colId = masterBtn.dataset.colMaster;
        const idx = state.masteredCols.indexOf(colId);
        if (idx >= 0) {
          state.masteredCols.splice(idx, 1);
          showToast(`ยกเลิกสถานะจำได้แล้วของแถว ${DATA.columnMap[colId].label}`);
        } else {
          state.masteredCols.push(colId);
          showToast(`มาร์กแถว ${DATA.columnMap[colId].label} ว่าจำได้แล้ว ✓`);
        }
        saveState();
        renderAllBoards();
        renderPlanner();
        updateAllSummaries();
        return;
      }

      const toggleBtn = e.target.closest('[data-col-check-toggle]');
      if (toggleBtn) {
        const colId = toggleBtn.dataset.colCheckToggle;
        const idx = state.checkedCols.indexOf(colId);
        if (idx >= 0) state.checkedCols.splice(idx, 1);
        else state.checkedCols.push(colId);
        saveState();
        renderAllBoards();
        renderPlanner();
        updateAllSummaries();
        return;
      }

      const secAction = e.target.closest('[data-sec-action]');
      if (secAction) {
        const sec = DATA.sections.find(s => s.id === secAction.dataset.secId);
        if (!sec) return;
        const ids = sec.columns.map(c => c.id);
        const action = secAction.dataset.secAction;
        if (action === 'all') {
          const set = new Set([...state.checkedCols, ...ids]);
          state.checkedCols = [...set];
        } else if (action === 'none') {
          const rm = new Set(ids);
          state.checkedCols = state.checkedCols.filter(id => !rm.has(id));
        } else if (action === 'unmastered') {
          const masteredSet = new Set(state.masteredCols);
          const rm = new Set(ids);
          const keep = state.checkedCols.filter(id => !rm.has(id));
          const add = ids.filter(id => !masteredSet.has(id));
          state.checkedCols = [...keep, ...add];
          showToast(`ติ๊กเฉพาะแถวที่ยังไม่จำใน ${sec.title} (${add.length} แถว)`);
        }
        saveState();
        renderAllBoards();
        updateAllSummaries();
        pickNextItem();
        return;
      }

      const kanaBtn = e.target.closest('[data-open-kana]');
      if (kanaBtn) {
        const it = DATA.itemMap[kanaBtn.dataset.openKana];
        if (it) {
          document.getElementById('search-results').classList.add('hidden');
          openStrokeModal(it);
        }
        return;
      }

      const deckBtn = e.target.closest('[data-launch-deck], [data-jump-quiz]');
      if (deckBtn) {
        const secId = deckBtn.dataset.launchDeck || deckBtn.dataset.jumpQuiz;
        const sec = DATA.sections.find(s => s.id === secId);
        if (sec) {
          state.checkedCols = sec.columns.map(c => c.id);
          state.quizMode = 'checked';
          document.querySelectorAll('[data-quiz-mode]').forEach(b => b.classList.toggle('active', b.dataset.quizMode === 'checked'));
          saveState();
          renderAllBoards();
          updateAllSummaries();
          switchView('dashboard');
          pickNextItem();
          document.getElementById('djt-practice-card').scrollIntoView({ behavior: 'smooth', block: 'start' });
          setTimeout(() => document.getElementById('kana-input').focus(), 200);
        }
        return;
      }

      const delBtn = e.target.closest('[data-task-del]');
      if (delBtn) {
        state.tasks = state.tasks.filter(t => t.id !== delBtn.dataset.taskDel);
        saveState();
        renderTasks();
        return;
      }
    });

    // Custom Mix button
    document.getElementById('custom-mix-btn').addEventListener('click', () => {
      const masteredSet = new Set(state.masteredCols);
      const unmastered = DATA.allColumns.filter(c => !masteredSet.has(c.id));
      const pick = unmastered.slice(0, 6).map(c => c.id);
      if (pick.length === 0) {
        showToast('คุณจำครบทุกแถวแล้ว! ลองรีเซ็ตบางแถวเพื่อทบทวน');
        return;
      }
      state.checkedCols = pick;
      saveState();
      renderAllBoards();
      updateAllSummaries();
      pickNextItem();
      document.getElementById('djt-practice-card').scrollIntoView({ behavior: 'smooth', block: 'start' });
      showToast(`จัดชุดฝึกผสม ${pick.length} แถวที่ยังไม่จำเรียบร้อย`);
    });

    // Tasks add
    document.getElementById('add-task-toggle').addEventListener('click', () => {
      const form = document.getElementById('add-task-form');
      form.classList.toggle('hidden');
      if (!form.classList.contains('hidden')) document.getElementById('new-task-input').focus();
    });

    document.getElementById('add-task-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('new-task-input');
      const text = input.value.trim();
      if (!text) return;
      state.tasks.unshift({ id: 't' + Date.now(), text, tag: 'Goal', done: false });
      input.value = '';
      document.getElementById('add-task-form').classList.add('hidden');
      saveState();
      renderTasks();
    });

    // Focus timer
    document.getElementById('timer-start').addEventListener('click', startTimer);
    document.getElementById('timer-pause').addEventListener('click', pauseTimer);
    document.getElementById('timer-reset').addEventListener('click', () => resetTimer());
    document.querySelectorAll('.mode-link').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.mode-link').forEach(b => b.classList.toggle('active', b === btn));
        resetTimer(Number(btn.dataset.minutes) || 25);
      });
    });

    // Modal controls
    document.getElementById('close-stroke-modal').addEventListener('click', closeStrokeModal);
    document.getElementById('stroke-modal').addEventListener('click', (e) => {
      if (e.target.id === 'stroke-modal') closeStrokeModal();
    });
    document.getElementById('clear-pad-btn').addEventListener('click', clearWritingPad);
    document.getElementById('toggle-guide-btn').addEventListener('click', () => {
      document.getElementById('writing-guide').classList.toggle('hidden');
    });
    document.getElementById('modal-play-sound').addEventListener('click', () => {
      if (currentModalItem) AudioCtrl.speak(currentModalItem.char);
    });

    // Notes autosave
    const notesEl = document.getElementById('personal-notes');
    let noteTimer = null;
    notesEl.addEventListener('input', () => {
      document.getElementById('notes-saved-label').textContent = 'กำลังบันทึก...';
      clearTimeout(noteTimer);
      noteTimer = setTimeout(() => {
        state.notes = notesEl.value;
        saveState();
        document.getElementById('notes-saved-label').textContent = 'บันทึกแล้ว ✓';
      }, 300);
    });

    // Settings
    document.getElementById('setting-name').addEventListener('input', (e) => {
      state.profile.name = e.target.value.trim() || 'Kana Learner';
      saveState();
      updateAllSummaries();
    });
    document.getElementById('setting-goal').addEventListener('change', (e) => {
      state.profile.dailyGoal = Math.max(5, Math.min(300, Number(e.target.value) || 30));
      saveState();
      updateAllSummaries();
    });
    document.getElementById('setting-darkmode').addEventListener('change', (e) => {
      state.settings.theme = e.target.checked ? 'dark' : 'light';
      applyTheme();
      saveState();
    });
    document.getElementById('setting-sakura').addEventListener('change', (e) => {
      state.settings.sakura = e.target.value;
      sakura.setDensity(state.settings.sakura);
      saveState();
      updateAllSummaries();
    });
    document.getElementById('setting-autocheck').addEventListener('change', (e) => {
      state.settings.autoCheck = e.target.checked;
      saveState();
      updateAllSummaries();
    });
    document.getElementById('setting-autoplay').addEventListener('change', (e) => {
      state.settings.autoPlay = e.target.checked;
      AudioCtrl.autoPlay = e.target.checked;
      saveState();
    });
    document.getElementById('setting-alt-romaji').addEventListener('change', (e) => {
      state.settings.altRomaji = e.target.checked;
      saveState();
    });
    document.getElementById('setting-rate').addEventListener('input', (e) => {
      const rate = Number(e.target.value) || 0.9;
      state.settings.rate = rate;
      AudioCtrl.rate = rate;
      document.getElementById('rate-label').textContent = `${rate.toFixed(1)}×`;
      saveState();
    });
    document.getElementById('reset-progress-btn').addEventListener('click', () => {
      if (!confirm('ต้องการรีเซ็ตความคืบหน้า สถิติ และโน้ตทั้งหมดหรือไม่?')) return;
      localStorage.removeItem(STORAGE_KEY);
      state = defaultState();
      saveState();
      sakura.setDensity(state.settings.sakura);
      syncSettingsUI();
      applyOptionsVisibility();
      renderAllBoards();
      renderPlanner();
      updateAllSummaries();
      pickNextItem();
      showToast('รีเซ็ตข้อมูลเรียบร้อยแล้ว');
    });

    // Escape closes modal
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeStrokeModal();
    });
  }

  /* ==================== INIT ==================== */
  function init() {
    sakura = new window.SakuraOverlay(document.getElementById('sakura-canvas'));
    sakura.setDensity(state.settings.sakura);

    syncSettingsUI();
    applyOptionsVisibility();
    renderAllBoards();
    renderPlanner();
    updateAllSummaries();
    updateTimerUI();
    bindEvents();

    // Start with active quiz mode pill synced
    document.querySelectorAll('[data-quiz-mode]').forEach(b => {
      b.classList.toggle('active', b.dataset.quizMode === state.quizMode);
    });

    if (!AudioCtrl.supportsSpeechRecognition()) {
      const vb = document.getElementById('voice-practice-btn');
      vb.title = 'เบราว์เซอร์นี้ยังไม่รองรับ SpeechRecognition (แนะนำ Chrome หรือ Edge)';
      vb.style.opacity = '0.72';
    }

    pickNextItem();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
