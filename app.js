(() => {
  'use strict';

  const STORAGE_KEY = 'gym_routine_state_v1';
  const ROUTINE = window.GYM_ROUTINE;

  const DEFAULT_STATE = {
    selectedDayId: 'dayA',
    preferredVariants: {},
    lastLogs: {},
    history: [],
    activeSession: null,
    settings: {
      unit: 'kg',
      restSec: 75,
      autoStartRest: true,
      sound: true,
      vibrate: true
    }
  };

  let state = loadState();
  let ui = {
    activeTab: 'workout',
    warmupOpen: true,
    openSwapSlot: null,
    openCuesSlot: null,
    expandedHistoryIdx: null,
    modalPain: { elbow: 0, knee: 0, achilles: 0 },
    finisherModeOverride: null
  };

  // Wall-clock timers (stay accurate if screen locks)
  let restTimer = {
    active: false,
    label: 'Rest',
    totalSec: 75,
    endAt: 0,
    intervalId: null
  };

  let finisherTimer = {
    running: false,
    mode: 'steady', // 'steady' | 'intervals'
    totalSec: 15 * 60,
    remainingSec: 15 * 60,
    rounds: 7,
    workSec: 60,
    restSec: 60,
    phase: 'hard', // 'hard' | 'easy'
    round: 1,
    phaseEndAt: 0,
    intervalId: null
  };

  let sessionClockInterval = null;
  let audioCtx = null;
  let wakeLock = null;

  // ---------- Persistence ----------
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(DEFAULT_STATE),
        ...parsed,
        settings: {
          ...DEFAULT_STATE.settings,
          ...(parsed.settings || {})
        }
      };
    } catch {
      return structuredClone(DEFAULT_STATE);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      showToast('Storage full — export a backup in Settings');
    }
  }

  // ---------- Helpers ----------
  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatTime(sec) {
    const clamped = Math.max(0, Math.ceil(sec));
    const m = Math.floor(clamped / 60);
    const s = clamped % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function getDay(dayId) {
    return ROUTINE.days.find((d) => d.id === dayId) || ROUTINE.days[0];
  }

  function getNextRecommendedDayId() {
    if (!state.history.length) return 'dayA';
    const lastId = state.history[0].dayId;
    const order = ROUTINE.days.map((d) => d.id);
    const idx = order.indexOf(lastId);
    return order[(idx + 1) % order.length];
  }

  function getWeekStartTimestamp(now = new Date()) {
    const d = new Date(now);
    const day = d.getDay(); // 0 Sun, 1 Mon
    const diff = (day === 0 ? -6 : 1 - day);
    d.setDate(d.getDate() + diff);
    d.setHours(0, 0, 0, 0);
    return d.getTime();
  }

  function getWorkoutsThisWeek() {
    const start = getWeekStartTimestamp();
    return state.history.filter((h) => new Date(h.date).getTime() >= start).length;
  }

  function getSelectedVariant(ex) {
    const prefId = state.preferredVariants[ex.slotId];
    return ex.variants.find((v) => v.id === prefId) || ex.variants[0];
  }

  function ensureActiveSession(dayId) {
    const day = getDay(dayId);
    if (
      state.activeSession &&
      state.activeSession.dayId === dayId &&
      state.activeSession.routineVersion === (ROUTINE.version || 1)
    ) {
      let valid = true;
      for (const ex of day.exercises) {
        const saved = state.activeSession.exercises?.[ex.slotId];
        if (!saved || !ex.variants.some((v) => v.id === saved.variantId)) {
          valid = false;
          break;
        }
      }
      if (valid) return state.activeSession;
    }

    const exercises = {};
    for (const ex of day.exercises) {
      const variant = getSelectedVariant(ex);
      const last = state.lastLogs[variant.id];
      const sets = [];
      for (let i = 0; i < ex.sets; i++) {
        const lastSet = last?.sets?.[i] || last?.sets?.[last.sets.length - 1];
        sets.push({
          weight: lastSet?.weight ?? '',
          reps: lastSet?.reps ?? '',
          done: false
        });
      }
      exercises[ex.slotId] = {
        variantId: variant.id,
        sets
      };
    }

    state.activeSession = {
      dayId,
      routineVersion: ROUTINE.version || 1,
      startedAt: null,
      warmupDone: {},
      exercises,
      finisherDone: false
    };
    saveState();
    return state.activeSession;
  }

  function markSessionStarted() {
    if (state.activeSession && !state.activeSession.startedAt) {
      state.activeSession.startedAt = Date.now();
      saveState();
      updateSessionClock();
    }
  }

  // ---------- Audio & Haptics ----------
  function ensureAudioContext() {
    if (!state.settings.sound) return null;
    try {
      if (!audioCtx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (Ctx) audioCtx = new Ctx();
      }
      if (audioCtx && audioCtx.state === 'suspended') {
        audioCtx.resume();
      }
      return audioCtx;
    } catch {
      return null;
    }
  }

  function playAlert(kind = 'done') {
    if (state.settings.vibrate && navigator.vibrate) {
      navigator.vibrate(kind === 'phase' ? [120, 60, 120] : [180, 80, 220]);
    }
    if (!state.settings.sound) return;
    const ctx = ensureAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const tones = kind === 'phase' ? [660, 880] : [523.25, 659.25, 783.99];
    tones.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.12);
      gain.gain.setValueAtTime(0.001, now + i * 0.12);
      gain.gain.exponentialRampToValueAtTime(0.18, now + i * 0.12 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.12 + 0.18);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.12);
      osc.stop(now + i * 0.12 + 0.2);
    });
  }

  async function requestWakeLock() {
    try {
      if ('wakeLock' in navigator && !wakeLock) {
        wakeLock = await navigator.wakeLock.request('screen');
        wakeLock.addEventListener('release', () => {
          wakeLock = null;
        });
      }
    } catch {
      // Ignore if unsupported or denied
    }
  }

  function releaseWakeLock() {
    if (wakeLock) {
      wakeLock.release().catch(() => {});
      wakeLock = null;
    }
  }

  // ---------- Toast ----------
  let toastTimeout = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => el.classList.add('hidden'), 2600);
  }

  // ---------- Rest Timer ----------
  function startRestTimer(seconds, label = 'Rest') {
    ensureAudioContext();
    clearInterval(restTimer.intervalId);
    restTimer.active = true;
    restTimer.label = label;
    restTimer.totalSec = seconds;
    restTimer.endAt = Date.now() + seconds * 1000;

    renderRestTimer();
    restTimer.intervalId = setInterval(tickRestTimer, 250);
  }

  function tickRestTimer() {
    if (!restTimer.active) return;
    const remaining = (restTimer.endAt - Date.now()) / 1000;
    if (remaining <= 0) {
      stopRestTimer();
      playAlert('done');
      showToast(`${restTimer.label} finished — ready for next set!`);
      return;
    }
    renderRestTimer();
  }

  function adjustRestTimer(deltaSec) {
    if (!restTimer.active) return;
    const now = Date.now();
    const nextEnd = Math.max(now + 1000, restTimer.endAt + deltaSec * 1000);
    const remaining = (nextEnd - now) / 1000;
    restTimer.endAt = nextEnd;
    if (remaining > restTimer.totalSec) restTimer.totalSec = remaining;
    renderRestTimer();
  }

  function stopRestTimer() {
    clearInterval(restTimer.intervalId);
    restTimer.active = false;
    document.getElementById('restTimerBar').classList.add('hidden');
  }

  function renderRestTimer() {
    const bar = document.getElementById('restTimerBar');
    if (!restTimer.active) {
      bar.classList.add('hidden');
      return;
    }
    bar.classList.remove('hidden');
    const remaining = Math.max(0, (restTimer.endAt - Date.now()) / 1000);
    const pct = Math.max(0, Math.min(100, (remaining / restTimer.totalSec) * 100));
    document.getElementById('restLabel').textContent = restTimer.label;
    document.getElementById('restTimeDisplay').textContent = formatTime(remaining);
    document.getElementById('restProgressFill').style.width = `${pct}%`;
  }

  // ---------- Finisher Timer ----------
  function resetFinisherTimer(day, modeOverride = null) {
    stopFinisherTimer();
    const fin = day.finisher;
    const mode = modeOverride || fin.mode;
    finisherTimer.mode = mode;
    if (mode === 'intervals') {
      finisherTimer.rounds = fin.rounds || 6;
      finisherTimer.workSec = fin.workSec || 60;
      finisherTimer.restSec = fin.restSec || 60;
      finisherTimer.round = 1;
      finisherTimer.phase = 'hard';
      finisherTimer.remainingSec = finisherTimer.workSec;
      finisherTimer.totalSec = finisherTimer.rounds * (finisherTimer.workSec + finisherTimer.restSec);
    } else {
      finisherTimer.totalSec = (fin.totalMin || 14) * 60;
      finisherTimer.remainingSec = finisherTimer.totalSec;
    }
  }

  function startFinisherTimer() {
    ensureAudioContext();
    markSessionStarted();
    requestWakeLock();
    finisherTimer.running = true;
    finisherTimer.phaseEndAt = Date.now() + finisherTimer.remainingSec * 1000;
    clearInterval(finisherTimer.intervalId);
    finisherTimer.intervalId = setInterval(tickFinisherTimer, 250);
    renderFinisher();
  }

  function pauseFinisherTimer() {
    if (!finisherTimer.running) return;
    finisherTimer.remainingSec = Math.max(0, (finisherTimer.phaseEndAt - Date.now()) / 1000);
    stopFinisherTimer();
    renderFinisher();
  }

  function stopFinisherTimer() {
    clearInterval(finisherTimer.intervalId);
    finisherTimer.running = false;
    releaseWakeLock();
  }

  function tickFinisherTimer() {
    if (!finisherTimer.running) return;
    const remaining = (finisherTimer.phaseEndAt - Date.now()) / 1000;

    if (remaining <= 0) {
      if (finisherTimer.mode === 'steady') {
        finisherTimer.remainingSec = 0;
        stopFinisherTimer();
        state.activeSession.finisherDone = true;
        saveState();
        playAlert('done');
        showToast('Finisher complete! Great work!');
        renderWorkoutTab();
        return;
      }

      // Intervals state machine
      if (finisherTimer.phase === 'hard') {
        finisherTimer.phase = 'easy';
        finisherTimer.remainingSec = finisherTimer.restSec;
        finisherTimer.phaseEndAt = Date.now() + finisherTimer.restSec * 1000;
        playAlert('phase');
      } else if (finisherTimer.round < finisherTimer.rounds) {
        finisherTimer.round += 1;
        finisherTimer.phase = 'hard';
        finisherTimer.remainingSec = finisherTimer.workSec;
        finisherTimer.phaseEndAt = Date.now() + finisherTimer.workSec * 1000;
        playAlert('phase');
      } else {
        finisherTimer.remainingSec = 0;
        stopFinisherTimer();
        state.activeSession.finisherDone = true;
        saveState();
        playAlert('done');
        showToast('All intervals done! Great work!');
        renderWorkoutTab();
        return;
      }
    } else {
      finisherTimer.remainingSec = remaining;
    }

    const clockEl = document.getElementById('finisherClock');
    const phaseEl = document.getElementById('finisherPhase');
    const subEl = document.getElementById('finisherSub');
    if (clockEl) clockEl.textContent = formatTime(finisherTimer.remainingSec);
    if (phaseEl && finisherTimer.mode === 'intervals') {
      phaseEl.textContent = finisherTimer.phase === 'hard' ? 'Hard Push' : 'Easy Recovery';
      phaseEl.className = `finisher-phase ${finisherTimer.phase}`;
    }
    if (subEl && finisherTimer.mode === 'intervals') {
      subEl.textContent = `Round ${finisherTimer.round} of ${finisherTimer.rounds}`;
    }
  }

  // ---------- Rendering ----------
  function renderHeader() {
    const count = getWorkoutsThisWeek();
    const dotsEl = document.getElementById('weeklyDots');
    dotsEl.innerHTML = '';
    for (let i = 0; i < ROUTINE.weeklyGoal; i++) {
      const dot = document.createElement('span');
      dot.className = `weekly-dot${i < count ? ' filled' : ''}`;
      dotsEl.appendChild(dot);
    }
    document.getElementById('weeklyText').textContent = `${count}/${ROUTINE.weeklyGoal} wk`;
    updateSessionClock();
  }

  function updateSessionClock() {
    const el = document.getElementById('sessionClock');
    if (state.activeSession && state.activeSession.startedAt) {
      const elapsedSec = Math.floor((Date.now() - state.activeSession.startedAt) / 1000);
      el.textContent = formatTime(elapsedSec);
      el.classList.remove('hidden');
    } else {
      el.classList.add('hidden');
    }
  }

  function renderTendonBanner() {
    const el = document.getElementById('tendonBanner');
    const last = state.history[0];
    if (!last || !last.pain) {
      el.classList.add('hidden');
      return;
    }
    const flagged = ROUTINE.tendonZones
      .map((z) => ({ ...z, val: Number(last.pain[z.id] || 0) }))
      .filter((z) => z.val >= 4);

    if (!flagged.length) {
      el.classList.add('hidden');
      return;
    }

    const high = flagged.some((z) => z.val >= 6);
    el.className = `tendon-banner${high ? ' danger' : ''}`;
    const summary = flagged.map((z) => `${z.label} (${z.val}/10)`).join(', ');
    el.innerHTML = `<span>${high ? '🛑' : '⚠️'}</span><div><strong>Tendon check from last session:</strong> ${escapeHtml(summary)}. ${
      high
        ? 'Keep load very light or swap any movement that irritates it today.'
        : 'Hold or drop weight 10–20% on movements that load it today.'
    }</div>`;
  }

  function renderDayPicker() {
    const picker = document.getElementById('dayPicker');
    const nextId = getNextRecommendedDayId();
    picker.innerHTML = ROUTINE.days
      .map((day) => {
        const active = day.id === state.selectedDayId;
        const isNext = day.id === nextId;
        return `
          <button type="button" class="day-btn${active ? ' active' : ''}" data-day="${day.id}" role="tab" aria-selected="${active}">
            ${isNext ? '<span class="next-tag">Next</span>' : ''}
            <span class="day-btn-name">${escapeHtml(day.shortName)}</span>
            <span class="day-btn-sub">${escapeHtml(day.title.replace('Full Body + ', '+ '))}</span>
          </button>
        `;
      })
      .join('');
  }

  function countSessionProgress(day, session) {
    let totalSets = 0;
    let doneSets = 0;
    for (const ex of day.exercises) {
      const exState = session.exercises[ex.slotId];
      if (!exState) continue;
      totalSets += exState.sets.length;
      doneSets += exState.sets.filter((s) => s.done).length;
    }
    const totalItems = totalSets + 1; // + finisher
    const doneItems = doneSets + (session.finisherDone ? 1 : 0);
    return { totalSets, doneSets, totalItems, doneItems };
  }

  function renderDaySummary(day, session) {
    const { totalSets, doneSets, totalItems, doneItems } = countSessionProgress(day, session);
    const pct = totalItems ? Math.round((doneItems / totalItems) * 100) : 0;
    document.getElementById('daySummaryCard').innerHTML = `
      <div class="summary-top">
        <div>
          <h2 class="summary-title">${escapeHtml(day.shortName)} · ${escapeHtml(day.title)}</h2>
          <p class="summary-sub">${escapeHtml(day.subtitle)}</p>
        </div>
        <span class="time-badge">${escapeHtml(day.estimatedMin)}</span>
      </div>
      <div class="progress-bar-wrap">
        <div class="progress-meta">
          <span>${doneSets}/${totalSets} sets${session.finisherDone ? ' · Finisher done' : ''}</span>
          <span>${pct}%</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width:${pct}%"></div>
        </div>
      </div>
    `;

    const finishBtn = document.getElementById('finishWorkoutBtn');
    finishBtn.textContent =
      doneSets > 0 || session.finisherDone
        ? `Finish Workout (${doneSets}/${totalSets} sets)`
        : 'Finish Workout';

    const hasProgress =
      doneSets > 0 ||
      session.finisherDone ||
      Object.values(session.warmupDone).some(Boolean);
    document.getElementById('discardSessionBtn').classList.toggle('hidden', !hasProgress);
  }

  function renderWarmup(day, session) {
    const doneCount = day.warmup.filter((w) => session.warmupDone[w.id]).length;
    const allDone = doneCount === day.warmup.length;
    const container = document.getElementById('warmupSection');

    container.innerHTML = `
      <div class="warmup-header" id="warmupToggle">
        <div class="warmup-title-group">
          <h2 class="warmup-title">Warm-Up & Tendon Prep</h2>
          <span class="pill-count${allDone ? ' done' : ''}">${doneCount}/${day.warmup.length}</span>
        </div>
        <span class="muted small" style="margin:0">${ui.warmupOpen ? 'Hide' : 'Show'}</span>
      </div>
      <div class="warmup-list${ui.warmupOpen ? '' : ' hidden'}">
        ${day.warmup
          .map((w) => {
            const checked = !!session.warmupDone[w.id];
            const hasIso = w.name.toLowerCase().includes('isometric');
            return `
              <div class="warmup-item${checked ? ' done' : ''}">
                <button type="button" class="check-circle${checked ? ' checked' : ''}" data-warmup="${w.id}" aria-label="Toggle ${escapeHtml(w.name)}">✓</button>
                <div class="warmup-body">
                  <div class="warmup-name">${escapeHtml(w.name)}</div>
                  <div class="warmup-rx">${escapeHtml(w.prescription)}</div>
                  <div class="warmup-note">${escapeHtml(w.note)}</div>
                  ${hasIso ? '<button type="button" class="iso-timer-btn" data-iso="30">Start 30s Hold Timer</button>' : ''}
                </div>
              </div>
            `;
          })
          .join('')}
      </div>
    `;
  }

  function renderExercises(day, session) {
    const unit = state.settings.unit;
    const listEl = document.getElementById('exercisesList');

    listEl.innerHTML = day.exercises
      .map((ex, idx) => {
        const exState = session.exercises[ex.slotId];
        const variant = ex.variants.find((v) => v.id === exState.variantId) || ex.variants[0];
        const lastLog = state.lastLogs[variant.id];
        const allDone = exState.sets.length > 0 && exState.sets.every((s) => s.done);
        const swapOpen = ui.openSwapSlot === ex.slotId;
        const cuesOpen = ui.openCuesSlot === ex.slotId;

        let lastSummary = '';
        if (lastLog && lastLog.sets && lastLog.sets.length) {
          const valid = lastLog.sets.filter((s) => s.weight !== '' || s.reps !== '');
          if (valid.length) {
            const best = valid[0];
            const wText = best.weight !== '' ? `${best.weight} ${unit}` : 'BW';
            lastSummary = `Last: ${wText} × ${best.reps || ex.reps}`;
          }
        }

        const isTimed = /\d+s\b/.test(ex.reps);
        const repHeader = isTimed ? 'Sec' : 'Reps';
        const isBodyweight = ['wide-box-squat', 'push-ups', 'pull-ups', 'plank-shoulder-taps'].includes(variant.id);

        return `
          <article class="exercise-card${allDone ? ' all-done' : ''}" data-slot="${ex.slotId}">
            <div class="ex-top">
              <div>
                <div class="ex-badges">
                  <span class="muscle-pill">${idx + 1}. ${escapeHtml(ex.muscle)}</span>
                  <span class="safety-pill">${escapeHtml(variant.badge)}</span>
                </div>
                <h3 class="ex-name">${escapeHtml(variant.name)}</h3>
                <div class="ex-meta">${exState.sets.length} sets × ${escapeHtml(ex.reps)} · ${escapeHtml(ex.tempo)} · Rest ${ex.restSec}s</div>
              </div>
              <div class="ex-actions">
                ${
                  ex.variants.length > 1
                    ? `<button type="button" class="mini-btn${swapOpen ? ' active' : ''}" data-swap-toggle="${ex.slotId}">Swap</button>`
                    : ''
                }
                <button type="button" class="mini-btn${cuesOpen ? ' active' : ''}" data-cues-toggle="${ex.slotId}">Cues</button>
              </div>
            </div>

            ${
              swapOpen
                ? `<div class="swap-panel">
                    <div class="swap-title">Choose variation (saved for your gym)</div>
                    <div class="swap-options">
                      ${ex.variants
                        .map(
                          (v) => `
                          <button type="button" class="swap-option${v.id === variant.id ? ' selected' : ''}" data-swap-pick="${ex.slotId}|${v.id}">
                            <span class="swap-option-name">${escapeHtml(v.name)}</span>
                            <span class="swap-option-tag">${escapeHtml(v.badge)}</span>
                          </button>`
                        )
                        .join('')}
                    </div>
                  </div>`
                : ''
            }

            ${
              cuesOpen
                ? `<div class="cues-box">
                    <ul>${variant.cues.map((c) => `<li>${escapeHtml(c)}</li>`).join('')}</ul>
                  </div>`
                : ''
            }

            ${lastSummary ? `<div class="last-log-row">${escapeHtml(lastSummary)}</div>` : ''}

            <div class="sets-table">
              <div class="sets-header">
                <span>Set</span>
                <span>Weight (${unit})</span>
                <span></span>
                <span>${repHeader}</span>
                <span>Done</span>
              </div>
              ${exState.sets
                .map(
                  (set, sIdx) => `
                  <div class="set-row${set.done ? ' done' : ''}">
                    <span class="set-num">${sIdx + 1}</span>
                    <input
                      type="text"
                      inputmode="decimal"
                      class="set-input"
                      placeholder="${isBodyweight ? 'BW' : unit}"
                      value="${escapeHtml(set.weight)}"
                      data-field="weight"
                      data-slot="${ex.slotId}"
                      data-set="${sIdx}"
                      aria-label="${escapeHtml(variant.name)} set ${sIdx + 1} weight"
                    />
                    <span class="set-x">×</span>
                    <input
                      type="text"
                      inputmode="numeric"
                      class="set-input"
                      placeholder="${escapeHtml(ex.reps.split('–')[0].replace(/\D/g, '') || '12')}"
                      value="${escapeHtml(set.reps)}"
                      data-field="reps"
                      data-slot="${ex.slotId}"
                      data-set="${sIdx}"
                      aria-label="${escapeHtml(variant.name)} set ${sIdx + 1} ${repHeader.toLowerCase()}"
                    />
                    <button
                      type="button"
                      class="set-check-btn${set.done ? ' checked' : ''}"
                      data-check-set="${ex.slotId}|${sIdx}"
                      aria-label="Complete set ${sIdx + 1}"
                    >✓</button>
                  </div>`
                )
                .join('')}
            </div>

            <div class="add-set-row">
              <button type="button" class="link-btn" data-add-set="${ex.slotId}">+ Add Set</button>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function renderFinisher() {
    const day = getDay(state.selectedDayId);
    const session = ensureActiveSession(day.id);
    const fin = day.finisher;
    const card = document.getElementById('finisherCard');
    card.classList.toggle('done', !!session.finisherDone);

    const isIntervals = finisherTimer.mode === 'intervals';
    const phaseLabel = isIntervals
      ? finisherTimer.phase === 'hard'
        ? 'Hard Push'
        : 'Easy Recovery'
      : 'Steady Zone 2';
    const subLabel = isIntervals
      ? `Round ${finisherTimer.round} of ${finisherTimer.rounds} · ${finisherTimer.workSec}s hard / ${finisherTimer.restSec}s easy`
      : `${fin.totalMin} min low-impact steady pace`;

    card.innerHTML = `
      <div class="finisher-top">
        <div>
          <h3 class="ex-name">${escapeHtml(fin.name)}</h3>
          <div class="ex-meta">Alternative: ${escapeHtml(fin.swapName)}</div>
        </div>
        <button type="button" class="set-check-btn${session.finisherDone ? ' checked' : ''}" id="finisherDoneBtn" aria-label="Mark finisher complete">✓</button>
      </div>

      <div class="finisher-mode-toggle">
        <button type="button" class="mini-btn${!isIntervals ? ' active' : ''}" data-fin-mode="steady">Steady (${fin.totalMin}m)</button>
        <button type="button" class="mini-btn${isIntervals ? ' active' : ''}" data-fin-mode="intervals">Intervals (60s/60s)</button>
      </div>

      <div class="finisher-timer-box">
        <div id="finisherPhase" class="finisher-phase${isIntervals ? ` ${finisherTimer.phase}` : ''}">${phaseLabel}</div>
        <div id="finisherClock" class="finisher-clock">${formatTime(finisherTimer.remainingSec)}</div>
        <div id="finisherSub" class="finisher-sub">${subLabel}</div>
        <div class="finisher-btn-row">
          <button type="button" class="btn ${finisherTimer.running ? 'btn-secondary' : 'btn-accent'} btn-sm" id="finisherStartPauseBtn">
            ${finisherTimer.running ? 'Pause' : 'Start Timer'}
          </button>
          <button type="button" class="btn btn-secondary btn-sm" id="finisherResetBtn">Reset</button>
        </div>
      </div>

      <div class="cues-box" style="margin-top:12px">
        <ul>${fin.cues.map((c) => `<li>${escapeHtml(c)}</li>`).join('')}</ul>
      </div>
    `;
  }

  function renderWorkoutTab() {
    const day = getDay(state.selectedDayId);
    const session = ensureActiveSession(day.id);
    renderHeader();
    renderTendonBanner();
    renderDayPicker();
    renderDaySummary(day, session);
    renderWarmup(day, session);
    renderExercises(day, session);
    renderFinisher();
  }

  function painClass(val) {
    if (val >= 6) return 'pain-red';
    if (val >= 4) return 'pain-amber';
    return 'pain-green';
  }

  function renderHistoryTab() {
    const weekCount = getWorkoutsThisWeek();
    const totalCount = state.history.length;
    const avgMin = totalCount
      ? Math.round(state.history.reduce((sum, h) => sum + (h.durationMin || 0), 0) / totalCount)
      : 0;

    document.getElementById('historyStats').innerHTML = `
      <div class="stat-card">
        <div class="stat-value">${weekCount}/${ROUTINE.weeklyGoal}</div>
        <div class="stat-label">This Week</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">${totalCount}</div>
        <div class="stat-label">Total Sessions</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">${avgMin ? `${avgMin}m` : '—'}</div>
        <div class="stat-label">Avg Duration</div>
      </div>
    `;

    const listEl = document.getElementById('historyList');
    if (!state.history.length) {
      listEl.innerHTML = `<div class="card empty-state">No workouts logged yet.<br/>Complete your first session in the Workout tab to see your progress and tendon log here.</div>`;
      return;
    }

    listEl.innerHTML = state.history
      .map((entry, idx) => {
        const d = new Date(entry.date);
        const dateStr = d.toLocaleDateString(undefined, {
          weekday: 'short',
          month: 'short',
          day: 'numeric'
        });
        const expanded = ui.expandedHistoryIdx === idx;
        const unit = entry.unit || state.settings.unit;

        return `
          <article class="history-card">
            <div class="history-head">
              <div>
                <div class="history-title">${escapeHtml(entry.dayName)} · ${escapeHtml(entry.dayTitle)}</div>
                <div class="history-date">${escapeHtml(dateStr)} · ${entry.durationMin || 0} min · ${entry.completedSets}/${entry.totalSets} sets${entry.finisherDone ? ' · Finisher ✓' : ''}</div>
              </div>
              <button type="button" class="mini-btn" data-hist-toggle="${idx}">${expanded ? 'Hide' : 'Details'}</button>
            </div>

            <div class="pain-pills">
              ${ROUTINE.tendonZones
                .map((z) => {
                  const val = Number(entry.pain?.[z.id] ?? 0);
                  return `<span class="pain-pill ${painClass(val)}">${escapeHtml(z.label.replace('Right ', 'R. '))}: ${val}/10</span>`;
                })
                .join('')}
            </div>

            ${entry.notes ? `<div class="history-note">${escapeHtml(entry.notes)}</div>` : ''}

            ${
              expanded
                ? `<div class="history-details">
                    ${(entry.exercises || [])
                      .map((ex) => {
                        const setStr = (ex.sets || [])
                          .filter((s) => s.done)
                          .map((s) => `${s.weight !== '' ? s.weight + unit : 'BW'}×${s.reps || '?'}`)
                          .join(', ');
                        return `<div class="history-ex-line"><span>${escapeHtml(ex.name)}</span><span>${escapeHtml(setStr || 'Skipped')}</span></div>`;
                      })
                      .join('')}
                    <div style="margin-top:10px;text-align:right">
                      <button type="button" class="btn btn-danger-outline btn-sm" data-hist-delete="${idx}">Delete Entry</button>
                    </div>
                  </div>`
                : ''
            }
          </article>
        `;
      })
      .join('');
  }

  function renderSettingsTab() {
    document.querySelectorAll('#unitToggle button').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.unit === state.settings.unit);
    });
    document.querySelectorAll('#restPresets .chip').forEach((chip) => {
      chip.classList.toggle('active', Number(chip.dataset.sec) === state.settings.restSec);
    });
    document.getElementById('autoStartRestToggle').checked = !!state.settings.autoStartRest;
    document.getElementById('soundToggle').checked = !!state.settings.sound;
    document.getElementById('vibrateToggle').checked = !!state.settings.vibrate;
  }

  // ---------- Finish Modal ----------
  function openFinishModal() {
    const day = getDay(state.selectedDayId);
    const session = ensureActiveSession(day.id);
    const { totalSets, doneSets } = countSessionProgress(day, session);
    const durationMin = session.startedAt
      ? Math.max(1, Math.round((Date.now() - session.startedAt) / 60000))
      : 45;

    ui.modalPain = { elbow: 0, knee: 0, achilles: 0 };
    document.getElementById('sessionNotesInput').value = '';

    document.getElementById('finishSummaryStats').innerHTML = `
      <div class="stat-card">
        <div class="stat-value">${durationMin}m</div>
        <div class="stat-label">Duration</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">${doneSets}/${totalSets}</div>
        <div class="stat-label">Sets Done</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">${session.finisherDone ? '✓' : '—'}</div>
        <div class="stat-label">Finisher</div>
      </div>
    `;

    renderPainSelectors();
    document.getElementById('finishModal').classList.remove('hidden');
  }

  function renderPainSelectors() {
    const container = document.getElementById('painCheckContainer');
    container.innerHTML = ROUTINE.tendonZones
      .map((z) => {
        const val = ui.modalPain[z.id];
        const statusText = val >= 6 ? 'Stop / Rest' : val >= 4 ? 'Caution' : 'Safe';
        return `
          <div class="pain-zone-row">
            <div class="pain-zone-head">
              <span class="pain-zone-name">${escapeHtml(z.label)}</span>
              <span class="pain-pill ${painClass(val)}">${val}/10 · ${statusText}</span>
            </div>
            <div class="pain-scale">
              ${Array.from({ length: 11 }, (_, n) => {
                const cls = n >= 6 ? 'p-red' : n >= 4 ? 'p-amber' : 'p-green';
                return `<button type="button" class="pain-num-btn ${cls}${val === n ? ' active' : ''}" data-pain="${z.id}|${n}">${n}</button>`;
              }).join('')}
            </div>
          </div>
        `;
      })
      .join('');
  }

  function saveFinishedWorkout() {
    const day = getDay(state.selectedDayId);
    const session = ensureActiveSession(day.id);
    const { totalSets, doneSets } = countSessionProgress(day, session);
    const durationMin = session.startedAt
      ? Math.max(1, Math.round((Date.now() - session.startedAt) / 60000))
      : 45;

    const loggedExercises = [];
    for (const ex of day.exercises) {
      const exState = session.exercises[ex.slotId];
      const variant = ex.variants.find((v) => v.id === exState.variantId) || ex.variants[0];
      const completedSets = exState.sets.filter((s) => s.done);
      loggedExercises.push({
        slotId: ex.slotId,
        variantId: variant.id,
        name: variant.name,
        sets: exState.sets.map((s) => ({ ...s }))
      });

      if (completedSets.length) {
        state.lastLogs[variant.id] = {
          date: new Date().toISOString(),
          sets: completedSets.map((s) => ({ weight: s.weight, reps: s.reps }))
        };
      }
    }

    const entry = {
      id: `w-${Date.now()}`,
      date: new Date().toISOString(),
      dayId: day.id,
      dayName: day.shortName,
      dayTitle: day.title,
      durationMin,
      completedSets: doneSets,
      totalSets,
      finisherDone: !!session.finisherDone,
      unit: state.settings.unit,
      pain: { ...ui.modalPain },
      notes: document.getElementById('sessionNotesInput').value.trim(),
      exercises: loggedExercises
    };

    state.history.unshift(entry);
    state.activeSession = null;
    stopRestTimer();
    stopFinisherTimer();

    // Advance selection to next day in rotation
    state.selectedDayId = getNextRecommendedDayId();
    saveState();

    document.getElementById('finishModal').classList.add('hidden');
    resetFinisherTimer(getDay(state.selectedDayId));
    renderWorkoutTab();
    renderHistoryTab();
    showToast('Workout saved! Next up: ' + getDay(state.selectedDayId).shortName);
  }

  // ---------- Event Wiring ----------
  function switchTab(tabName) {
    ui.activeTab = tabName;
    document.querySelectorAll('.tab-view').forEach((sec) => {
      sec.classList.toggle('active', sec.id === `tab-${tabName}`);
    });
    document.querySelectorAll('.nav-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === tabName);
    });
    if (tabName === 'history') renderHistoryTab();
    if (tabName === 'settings') renderSettingsTab();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function setupEvents() {
    // Bottom nav
    document.querySelectorAll('.nav-btn').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    // Day picker
    document.getElementById('dayPicker').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-day]');
      if (!btn) return;
      const newDayId = btn.dataset.day;
      if (newDayId === state.selectedDayId) return;

      if (
        state.activeSession &&
        state.activeSession.dayId !== newDayId &&
        state.activeSession.startedAt
      ) {
        const ok = confirm(
          `Switch to ${getDay(newDayId).shortName}? Your unsaved progress on ${getDay(
            state.activeSession.dayId
          ).shortName} will be reset.`
        );
        if (!ok) return;
      }

      state.selectedDayId = newDayId;
      state.activeSession = null;
      ui.openSwapSlot = null;
      ui.openCuesSlot = null;
      saveState();
      resetFinisherTimer(getDay(newDayId));
      renderWorkoutTab();
    });

    // Warm-up interactions
    document.getElementById('warmupSection').addEventListener('click', (e) => {
      const isoBtn = e.target.closest('[data-iso]');
      if (isoBtn) {
        markSessionStarted();
        startRestTimer(Number(isoBtn.dataset.iso), 'Isometric Hold');
        return;
      }

      const checkBtn = e.target.closest('[data-warmup]');
      if (checkBtn) {
        const id = checkBtn.dataset.warmup;
        markSessionStarted();
        state.activeSession.warmupDone[id] = !state.activeSession.warmupDone[id];
        saveState();
        renderWarmup(getDay(state.selectedDayId), state.activeSession);
        renderDaySummary(getDay(state.selectedDayId), state.activeSession);
        return;
      }

      if (e.target.closest('#warmupToggle')) {
        ui.warmupOpen = !ui.warmupOpen;
        renderWarmup(getDay(state.selectedDayId), state.activeSession);
      }
    });

    // Exercise list clicks
    const exList = document.getElementById('exercisesList');
    exList.addEventListener('click', (e) => {
      const swapToggle = e.target.closest('[data-swap-toggle]');
      if (swapToggle) {
        const slot = swapToggle.dataset.swapToggle;
        ui.openSwapSlot = ui.openSwapSlot === slot ? null : slot;
        renderExercises(getDay(state.selectedDayId), state.activeSession);
        return;
      }

      const cuesToggle = e.target.closest('[data-cues-toggle]');
      if (cuesToggle) {
        const slot = cuesToggle.dataset.cuesToggle;
        ui.openCuesSlot = ui.openCuesSlot === slot ? null : slot;
        renderExercises(getDay(state.selectedDayId), state.activeSession);
        return;
      }

      const swapPick = e.target.closest('[data-swap-pick]');
      if (swapPick) {
        const [slotId, variantId] = swapPick.dataset.swapPick.split('|');
        state.preferredVariants[slotId] = variantId;
        const exState = state.activeSession.exercises[slotId];
        exState.variantId = variantId;

        // Pre-fill from last log of newly chosen variant if sets not done
        const last = state.lastLogs[variantId];
        exState.sets.forEach((s, i) => {
          if (!s.done) {
            const lastSet = last?.sets?.[i] || last?.sets?.[last.sets.length - 1];
            s.weight = lastSet?.weight ?? '';
            s.reps = lastSet?.reps ?? '';
          }
        });

        ui.openSwapSlot = null;
        saveState();
        renderExercises(getDay(state.selectedDayId), state.activeSession);
        showToast('Swapped exercise (saved for next time)');
        return;
      }

      const checkSet = e.target.closest('[data-check-set]');
      if (checkSet) {
        const [slotId, idxStr] = checkSet.dataset.checkSet.split('|');
        const sIdx = Number(idxStr);
        const day = getDay(state.selectedDayId);
        const ex = day.exercises.find((item) => item.slotId === slotId);
        const setObj = state.activeSession.exercises[slotId].sets[sIdx];

        markSessionStarted();
        setObj.done = !setObj.done;

        // Auto-fill reps with target lower bound if left blank on check
        if (setObj.done && !setObj.reps) {
          setObj.reps = ex.reps.split('–')[0].replace(/\D/g, '') || '12';
        }

        saveState();
        renderExercises(day, state.activeSession);
        renderDaySummary(day, state.activeSession);

        if (setObj.done && state.settings.autoStartRest) {
          const restSec = state.settings.restSec || ex.restSec || 75;
          startRestTimer(restSec, 'Rest');
        }
        return;
      }

      const addSet = e.target.closest('[data-add-set]');
      if (addSet) {
        const slotId = addSet.dataset.addSet;
        const sets = state.activeSession.exercises[slotId].sets;
        const prev = sets[sets.length - 1] || { weight: '', reps: '' };
        sets.push({ weight: prev.weight, reps: prev.reps, done: false });
        saveState();
        const day = getDay(state.selectedDayId);
        renderExercises(day, state.activeSession);
        renderDaySummary(day, state.activeSession);
      }
    });

    // Exercise numeric inputs (save on input without full re-render so keyboard stays open)
    exList.addEventListener('input', (e) => {
      const input = e.target.closest('.set-input');
      if (!input) return;
      const { slot, set, field } = input.dataset;
      const sIdx = Number(set);
      if (state.activeSession?.exercises?.[slot]?.sets?.[sIdx]) {
        state.activeSession.exercises[slot].sets[sIdx][field] = input.value;
        saveState();
      }
    });

    // Finisher interactions
    document.getElementById('finisherCard').addEventListener('click', (e) => {
      if (e.target.closest('#finisherDoneBtn')) {
        markSessionStarted();
        state.activeSession.finisherDone = !state.activeSession.finisherDone;
        if (state.activeSession.finisherDone) stopFinisherTimer();
        saveState();
        const day = getDay(state.selectedDayId);
        renderDaySummary(day, state.activeSession);
        renderFinisher();
        return;
      }

      const modeBtn = e.target.closest('[data-fin-mode]');
      if (modeBtn) {
        const mode = modeBtn.dataset.finMode;
        resetFinisherTimer(getDay(state.selectedDayId), mode);
        renderFinisher();
        return;
      }

      if (e.target.closest('#finisherStartPauseBtn')) {
        if (finisherTimer.running) pauseFinisherTimer();
        else startFinisherTimer();
        return;
      }

      if (e.target.closest('#finisherResetBtn')) {
        resetFinisherTimer(getDay(state.selectedDayId), finisherTimer.mode);
        renderFinisher();
      }
    });

    // Rest timer bar controls
    document.getElementById('restMinusBtn').addEventListener('click', () => adjustRestTimer(-15));
    document.getElementById('restPlusBtn').addEventListener('click', () => adjustRestTimer(15));
    document.getElementById('restSkipBtn').addEventListener('click', stopRestTimer);

    // Finish & Reset session buttons
    document.getElementById('finishWorkoutBtn').addEventListener('click', openFinishModal);
    document.getElementById('discardSessionBtn').addEventListener('click', () => {
      if (!confirm('Reset all checked sets for today?')) return;
      state.activeSession = null;
      stopRestTimer();
      stopFinisherTimer();
      saveState();
      resetFinisherTimer(getDay(state.selectedDayId));
      renderWorkoutTab();
      showToast('Workout progress cleared');
    });

    // Finish Modal interactions
    document.getElementById('closeFinishModalBtn').addEventListener('click', () => {
      document.getElementById('finishModal').classList.add('hidden');
    });
    document.getElementById('finishModal').addEventListener('click', (e) => {
      if (e.target.id === 'finishModal') {
        document.getElementById('finishModal').classList.add('hidden');
      }
      const painBtn = e.target.closest('[data-pain]');
      if (painBtn) {
        const [zone, val] = painBtn.dataset.pain.split('|');
        ui.modalPain[zone] = Number(val);
        renderPainSelectors();
      }
    });
    document.getElementById('confirmSaveWorkoutBtn').addEventListener('click', saveFinishedWorkout);

    // History interactions
    document.getElementById('historyList').addEventListener('click', (e) => {
      const toggle = e.target.closest('[data-hist-toggle]');
      if (toggle) {
        const idx = Number(toggle.dataset.histToggle);
        ui.expandedHistoryIdx = ui.expandedHistoryIdx === idx ? null : idx;
        renderHistoryTab();
        return;
      }
      const del = e.target.closest('[data-hist-delete]');
      if (del) {
        const idx = Number(del.dataset.histDelete);
        if (!confirm('Delete this workout from history?')) return;
        state.history.splice(idx, 1);
        ui.expandedHistoryIdx = null;
        saveState();
        renderHeader();
        renderHistoryTab();
        showToast('Entry deleted');
      }
    });

    // Settings interactions
    document.getElementById('unitToggle').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-unit]');
      if (!btn) return;
      state.settings.unit = btn.dataset.unit;
      saveState();
      renderSettingsTab();
      renderWorkoutTab();
    });

    document.getElementById('restPresets').addEventListener('click', (e) => {
      const chip = e.target.closest('[data-sec]');
      if (!chip) return;
      state.settings.restSec = Number(chip.dataset.sec);
      saveState();
      renderSettingsTab();
    });

    document.getElementById('autoStartRestToggle').addEventListener('change', (e) => {
      state.settings.autoStartRest = e.target.checked;
      saveState();
    });
    document.getElementById('soundToggle').addEventListener('change', (e) => {
      state.settings.sound = e.target.checked;
      saveState();
    });
    document.getElementById('vibrateToggle').addEventListener('change', (e) => {
      state.settings.vibrate = e.target.checked;
      saveState();
    });
    document.getElementById('testBeepBtn').addEventListener('click', () => {
      ensureAudioContext();
      playAlert('done');
    });

    // Export / Import / Clear
    document.getElementById('exportDataBtn').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `gym-routine-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('Backup downloaded');
    });

    document.getElementById('importDataInput').addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.history)) {
            throw new Error('Invalid backup format');
          }
          state = {
            ...structuredClone(DEFAULT_STATE),
            ...parsed,
            settings: { ...DEFAULT_STATE.settings, ...(parsed.settings || {}) }
          };
          saveState();
          resetFinisherTimer(getDay(state.selectedDayId));
          renderWorkoutTab();
          renderHistoryTab();
          renderSettingsTab();
          showToast('Backup restored!');
        } catch {
          showToast('Could not read backup file');
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    });

    document.getElementById('clearAllDataBtn').addEventListener('click', () => {
      if (!confirm('Delete all workout history, saved weights, and preferences?')) return;
      state = structuredClone(DEFAULT_STATE);
      saveState();
      stopRestTimer();
      stopFinisherTimer();
      resetFinisherTimer(getDay(state.selectedDayId));
      renderWorkoutTab();
      renderHistoryTab();
      renderSettingsTab();
      showToast('All saved data cleared');
    });

    // Handle visibility change (re-sync timers immediately when unlocking phone)
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) {
        if (restTimer.active) tickRestTimer();
        if (finisherTimer.running) tickFinisherTimer();
        updateSessionClock();
      }
    });
  }

  // ---------- Service Worker ----------
  function registerSW() {
    if ('serviceWorker' in navigator) {
      let reloading = false;
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (!reloading) {
          reloading = true;
          window.location.reload();
        }
      });

      window.addEventListener('load', () => {
        navigator.serviceWorker
          .register('./sw.js', { updateViaCache: 'none' })
          .then((reg) => reg.update().catch(() => {}))
          .catch(() => {});
      });
    }
  }

  // ---------- Init ----------
  function init() {
    // If no active session yet, default to next recommended day
    if (!state.activeSession) {
      state.selectedDayId = getNextRecommendedDayId();
    } else {
      state.selectedDayId = state.activeSession.dayId;
    }

    resetFinisherTimer(getDay(state.selectedDayId));
    setupEvents();
    renderWorkoutTab();
    renderSettingsTab();
    registerSW();

    sessionClockInterval = setInterval(updateSessionClock, 1000);
  }

  init();
})();
