(() => {
  const STORAGE_KEYS = {
    SAVED: "kbforge_saved_workouts_v1",
    HISTORY: "kbforge_history_v1",
    SETTINGS: "kbforge_settings_v1"
  };

  const FRAME_INTERVAL_MS = 500; // 0,5s por quadro

  // Estado global
  let state = {
    mode: "explicit",      // 'explicit' | 'surprise'
    selectedMinutes: 10,   // 5 | 10 | 15 | 20
    focus: "balanced",
    soundEnabled: true,
    session: null,         // treino ativo
    lastFinished: null,    // resumo recém concluído
    savedWorkouts: [],
    history: []
  };

  let elapsedInterval = null;
  let cardTimerInterval = null;
  let spriteInterval = null;
  let currentFrameIdx = 0;
  let audioCtx = null;

  // Helpers DOM
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function loadStorage() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.SAVED) || "[]");
      const hist = JSON.parse(localStorage.getItem(STORAGE_KEYS.HISTORY) || "[]");
      const settings = JSON.parse(localStorage.getItem(STORAGE_KEYS.SETTINGS) || "{}");
      state.savedWorkouts = Array.isArray(saved) ? saved : [];
      state.history = Array.isArray(hist) ? hist : [];
      if (typeof settings.soundEnabled === "boolean") {
        state.soundEnabled = settings.soundEnabled;
      }
    } catch (e) {
      console.warn("Erro ao ler localStorage:", e);
    }
  }

  function saveStorage() {
    localStorage.setItem(STORAGE_KEYS.SAVED, JSON.stringify(state.savedWorkouts));
    localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(state.history));
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify({ soundEnabled: state.soundEnabled }));
  }

  // Som & Vibração via Web Audio API (100% offline)
  function playFeedback(type = "step") {
    if (!state.soundEnabled) return;

    if (navigator.vibrate) {
      if (type === "finish") navigator.vibrate([120, 60, 120, 60, 220]);
      else if (type === "timer") navigator.vibrate([180, 80, 180]);
      else navigator.vibrate(60);
    }

    try {
      if (!audioCtx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (AudioContextClass) audioCtx = new AudioContextClass();
      }
      if (!audioCtx) return;
      if (audioCtx.state === "suspended") audioCtx.resume();

      const now = audioCtx.currentTime;
      const notes = type === "finish"
        ? [523.25, 659.25, 783.99, 1046.5]
        : type === "timer"
          ? [880, 880]
          : [660];

      notes.forEach((freq, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, now + idx * 0.11);
        gain.gain.setValueAtTime(0.14, now + idx * 0.11);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.11 + 0.18);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + idx * 0.11);
        osc.stop(now + idx * 0.11 + 0.19);
      });
    } catch (_) {
      // Silencioso caso bloqueado pelo navegador
    }
  }

  function showToast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.add("hidden"), 2600);
  }

  function formatSeconds(totalSec) {
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  // Garante compatibilidade com treinos salvos da v1 caso existam
  function resolveStepFrames(step) {
    if (Array.isArray(step.frames) && step.frames.length > 0) {
      return step.frames;
    }
    const found = EXERCISE_POOL.find((e) => e.id === step.exId);
    if (found && Array.isArray(found.frames)) {
      return found.frames;
    }
    if (step.svg) return [step.svg];
    return [""];
  }

  // Algoritmo de geração não-linear + pontuação de dificuldade
  function pickWeightedExercise(pool, focus, lastCategory, recentIds) {
    const candidates = pool.filter((ex) => !recentIds.slice(-2).includes(ex.id));
    const source = candidates.length ? candidates : pool;

    const weights = source.map((ex) => {
      let w = 10;
      if (focus === "kb-heavy") {
        if (ex.category === "kb") w += 10;
        if (ex.category === "db") w -= 3;
      } else if (focus === "flow") {
        if (ex.type === "time" || ex.id.includes("swing") || ex.id.includes("thruster")) w += 8;
      } else if (focus === "mobility-plus") {
        if (ex.category === "mob") w += 11;
      }
      // Incentiva alternância não-tradicional entre força e yoga/mobilidade
      if (lastCategory && ex.category !== lastCategory) {
        w += 5;
      }
      return Math.max(1, w);
    });

    const total = weights.reduce((a, b) => a + b, 0);
    let r = Math.random() * total;
    for (let i = 0; i < source.length; i++) {
      r -= weights[i];
      if (r <= 0) return source[i];
    }
    return source[0];
  }

  function instantiateStep(ex) {
    if (ex.type === "reps") {
      const reps = ex.repsOptions[Math.floor(Math.random() * ex.repsOptions.length)];
      const sideLabel = ex.perSide ? " cada lado" : "";
      const volumeFactor = reps / ex.repsOptions[0];
      return {
        exId: ex.id,
        name: ex.name,
        category: ex.category,
        categoryLabel: ex.categoryLabel,
        type: "reps",
        targetValue: reps,
        perSide: !!ex.perSide,
        prescription: `${reps} repetições${sideLabel}`,
        estSeconds: Math.round(ex.estSeconds * (ex.perSide ? 1.25 : 1) * volumeFactor),
        restSec: ex.restSec,
        difficulty: ex.difficulty,
        volumeFactor: volumeFactor * (ex.perSide ? 1.2 : 1),
        frames: ex.frames,
        cue: ex.cue
      };
    } else {
      const dur = ex.durationOptions[Math.floor(Math.random() * ex.durationOptions.length)];
      const volumeFactor = dur / ex.durationOptions[0];
      return {
        exId: ex.id,
        name: ex.name,
        category: ex.category,
        categoryLabel: ex.categoryLabel,
        type: "time",
        targetValue: dur,
        prescription: `${dur} segundos`,
        estSeconds: dur + 10,
        restSec: ex.restSec,
        difficulty: ex.difficulty,
        volumeFactor,
        frames: ex.frames,
        cue: ex.cue
      };
    }
  }

  function calculateDifficultyScore(steps, durationSeconds) {
    if (!steps.length) return { score: 0, label: "Leve", detail: "" };
    let rawPoints = 0;
    let kbCount = 0;
    let dbCount = 0;
    let mobCount = 0;

    steps.forEach((s) => {
      const catMultiplier = s.category === "kb" ? 1.35 : s.category === "db" ? 1.15 : 0.85;
      rawPoints += s.difficulty * 4.5 * catMultiplier * (s.volumeFactor || 1);
      if (s.category === "kb") kbCount++;
      else if (s.category === "db") dbCount++;
      else mobCount++;
    });

    const minutes = Math.max(3, durationSeconds / 60);
    const densityBonus = Math.min(20, (steps.length / minutes) * 8);
    const durationBonus = Math.min(22, minutes * 1.1);
    const finalScore = Math.min(100, Math.max(15, Math.round(rawPoints * 0.52 + densityBonus + durationBonus)));

    let label = "Moderado";
    if (finalScore >= 80) label = "Intenso 🔥";
    else if (finalScore >= 60) label = "Desafiador ⚡";
    else if (finalScore < 40) label = "Regenerativo 🌿";

    const detail = `Mix: ${kbCount} KB (14kg), ${dbCount} Halteres (5kg) e ${mobCount} Yoga/Mob • Densidade ${(steps.length / minutes).toFixed(1)} ex/min.`;
    return { score: finalScore, label, detail };
  }

  function generateWorkoutPlan({ mode, minutes, focus }) {
    const possibleDurations = [5, 10, 15, 20];
    const targetMinutes = mode === "surprise"
      ? possibleDurations[Math.floor(Math.random() * possibleDurations.length)]
      : minutes;

    const targetSeconds = targetMinutes * 60;
    const steps = [];
    let accumulatedSec = 0;
    let lastCategory = null;
    const recentIds = [];

    while (accumulatedSec < targetSeconds * 0.92 && steps.length < 24) {
      const picked = pickWeightedExercise(EXERCISE_POOL, focus, lastCategory, recentIds);
      const step = instantiateStep(picked);
      steps.push(step);
      accumulatedSec += step.estSeconds + step.restSec;
      lastCategory = picked.category;
      recentIds.push(picked.id);
    }

    const diff = calculateDifficultyScore(steps, accumulatedSec);
    return {
      id: "wk_" + Date.now(),
      mode,
      targetMinutes,
      focus,
      steps,
      scoreInfo: diff
    };
  }

  // Animação de 2 quadros (0,5s por quadro)
  function stopSpriteAnimation() {
    if (spriteInterval) {
      clearInterval(spriteInterval);
      spriteInterval = null;
    }
  }

  function startSpriteAnimation(frames) {
    stopSpriteAnimation();
    const stage = $("#ex-illustration");
    if (!frames || !frames.length) {
      stage.innerHTML = "";
      return;
    }

    currentFrameIdx = 0;
    const renderFrame = () => {
      const indicator = frames.length > 1 ? `<span class="frame-pill">${currentFrameIdx + 1}/${frames.length}</span>` : "";
      stage.innerHTML = frames[currentFrameIdx] + indicator;
    };

    renderFrame();
    if (frames.length > 1) {
      spriteInterval = setInterval(() => {
        currentFrameIdx = (currentFrameIdx + 1) % frames.length;
        renderFrame();
      }, FRAME_INTERVAL_MS);
    }
  }

  // Navegação entre Views
  function switchView(viewName) {
    $$(".view").forEach((v) => v.classList.remove("active"));
    const target = $(`#view-${viewName}`);
    if (target) target.classList.add("active");

    $$(".nav-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.nav === viewName);
    });

    if (viewName === "saved") renderSavedList();
    if (viewName === "history") renderHistoryList();
  }

  // Execução do Treino Ativo
  function startWorkout(plan, customTitle = null) {
    stopAllTimers();

    state.session = {
      ...plan,
      customTitle,
      currentIndex: 0,
      completedSteps: [],
      startedAt: Date.now(),
      elapsedSec: 0,
      cardTimerRemaining: 0,
      cardTimerRunning: false
    };

    $("#elapsed-clock").textContent = "00:00";
    $("#live-score").textContent = `${plan.scoreInfo.score} pts`;

    elapsedInterval = setInterval(() => {
      if (!state.session) return;
      state.session.elapsedSec = Math.floor((Date.now() - state.session.startedAt) / 1000);
      $("#elapsed-clock").textContent = formatSeconds(state.session.elapsedSec);
    }, 1000);

    playFeedback("step");
    switchView("active");
    renderActiveStep();
  }

  function renderActiveStep() {
    const s = state.session;
    if (!s) return;

    const total = s.steps.length;
    const idx = s.currentIndex;
    const step = s.steps[idx];
    const isSurprise = s.mode === "surprise";

    if (isSurprise) {
      $("#step-indicator").textContent = `Ex. #${idx + 1}`;
      $("#progress-bar-wrap").classList.add("hidden");
    } else {
      $("#step-indicator").textContent = `${idx + 1} / ${total}`;
      $("#progress-bar-wrap").classList.remove("hidden");
      $("#progress-bar-fill").style.width = `${Math.round((idx / total) * 100)}%`;
    }

    const badge = $("#ex-category-badge");
    badge.textContent = step.categoryLabel;
    badge.className = `badge badge-${step.category}`;

    $("#ex-difficulty-badge").textContent = `Intensidade ${"●".repeat(step.difficulty)}${"○".repeat(4 - step.difficulty)}`;
    startSpriteAnimation(resolveStepFrames(step));
    $("#ex-name").textContent = step.name;
    $("#ex-target").textContent = step.prescription;
    $("#ex-cue").textContent = step.cue;
    $("#ex-rest-text").textContent = `${step.restSec}s sugeridos (você controla)`;

    // Timer embutido no card para exercícios medidos por tempo
    stopCardTimer();
    const timerBox = $("#card-timer-box");
    timerBox.classList.remove("done");
    if (step.type === "time") {
      s.cardTimerRemaining = step.targetValue;
      $("#card-timer-value").textContent = formatSeconds(s.cardTimerRemaining);
      $("#btn-timer-toggle").textContent = "Iniciar Timer";
      timerBox.classList.remove("hidden");
    } else {
      timerBox.classList.add("hidden");
    }

    renderCompletedSessionList();
  }

  function toggleCardTimer() {
    const s = state.session;
    if (!s) return;
    const step = s.steps[s.currentIndex];
    if (!step || step.type !== "time") return;

    if (s.cardTimerRunning) {
      stopCardTimer();
      $("#btn-timer-toggle").textContent = "Retomar";
    } else {
      if (s.cardTimerRemaining <= 0) {
        s.cardTimerRemaining = step.targetValue;
        $("#card-timer-box").classList.remove("done");
      }
      s.cardTimerRunning = true;
      $("#btn-timer-toggle").textContent = "Pausar";
      cardTimerInterval = setInterval(() => {
        s.cardTimerRemaining -= 1;
        $("#card-timer-value").textContent = formatSeconds(Math.max(0, s.cardTimerRemaining));
        if (s.cardTimerRemaining <= 0) {
          stopCardTimer();
          $("#card-timer-box").classList.add("done");
          $("#btn-timer-toggle").textContent = "Repetir";
          playFeedback("timer");
          showToast("Tempo do exercício concluído!");
        }
      }, 1000);
    }
  }

  function resetCardTimer() {
    const s = state.session;
    if (!s) return;
    const step = s.steps[s.currentIndex];
    if (!step || step.type !== "time") return;
    stopCardTimer();
    s.cardTimerRemaining = step.targetValue;
    $("#card-timer-box").classList.remove("done");
    $("#card-timer-value").textContent = formatSeconds(s.cardTimerRemaining);
    $("#btn-timer-toggle").textContent = "Iniciar Timer";
  }

  function stopCardTimer() {
    if (cardTimerInterval) {
      clearInterval(cardTimerInterval);
      cardTimerInterval = null;
    }
    if (state.session) state.session.cardTimerRunning = false;
  }

  function stopAllTimers() {
    if (elapsedInterval) {
      clearInterval(elapsedInterval);
      elapsedInterval = null;
    }
    stopCardTimer();
    stopSpriteAnimation();
  }

  function renderCompletedSessionList() {
    const list = $("#completed-list");
    const done = state.session ? state.session.completedSteps : [];
    $("#done-count").textContent = done.length;

    if (!done.length) {
      list.innerHTML = `<li class="empty-inline">Nenhum exercício concluído ainda. Foco no atual!</li>`;
      return;
    }

    list.innerHTML = done
      .slice()
      .reverse()
      .map((item, revIdx) => {
        const num = done.length - revIdx;
        return `<li>
          <span><strong>#${num}</strong> ${escapeHtml(item.name)}</span>
          <span class="muted small">${escapeHtml(item.prescription)} ✓</span>
        </li>`;
      })
      .join("");
  }

  function completeCurrentExercise() {
    const s = state.session;
    if (!s) return;

    const currentStep = s.steps[s.currentIndex];
    s.completedSteps.push(currentStep);

    if (s.currentIndex + 1 < s.steps.length) {
      s.currentIndex += 1;
      playFeedback("step");
      renderActiveStep();
    } else {
      finishWorkout();
    }
  }

  function finishWorkout() {
    const s = state.session;
    if (!s) return;

    stopAllTimers();
    const realDurationSec = Math.max(1, Math.floor((Date.now() - s.startedAt) / 1000));
    const scoreInfo = calculateDifficultyScore(s.completedSteps, realDurationSec);

    const record = {
      id: "hist_" + Date.now(),
      dateISO: new Date().toISOString(),
      mode: s.mode,
      title: s.customTitle || (s.mode === "surprise" ? `Treino Surpresa (${s.targetMinutes}m)` : `Treino ${s.targetMinutes} min`),
      durationSec: realDurationSec,
      score: scoreInfo.score,
      scoreLabel: scoreInfo.label,
      scoreDetail: scoreInfo.detail,
      steps: s.completedSteps
    };

    state.history.unshift(record);
    state.lastFinished = record;
    state.session = null;
    saveStorage();

    playFeedback("finish");
    renderSummary(record);
    switchView("summary");
  }

  function renderSummary(record) {
    $("#summary-title").textContent = record.title;
    $("#sum-duration").textContent = formatSeconds(record.durationSec);
    $("#sum-count").textContent = record.steps.length;
    $("#sum-score").textContent = `${record.score} pts`;
    $("#sum-score-breakdown").textContent = `${record.scoreLabel} — ${record.scoreDetail}`;

    $("#save-workout-name").value = record.title;
    $("#save-feedback").classList.add("hidden");

    $("#summary-exercise-list").innerHTML = record.steps
      .map((st) => `<li><strong>${escapeHtml(st.name)}</strong> — ${escapeHtml(st.prescription)}</li>`)
      .join("");
  }

  function saveLastWorkoutTemplate() {
    if (!state.lastFinished) return;
    const rawName = $("#save-workout-name").value.trim();
    const name = rawName || state.lastFinished.title;

    const template = {
      id: "tpl_" + Date.now(),
      name,
      createdAt: new Date().toISOString(),
      mode: "explicit",
      targetMinutes: Math.max(5, Math.round(state.lastFinished.durationSec / 60)),
      score: state.lastFinished.score,
      steps: state.lastFinished.steps
    };

    state.savedWorkouts.unshift(template);
    saveStorage();

    const fb = $("#save-feedback");
    fb.textContent = `✓ "${name}" salvo na aba Salvos!`;
    fb.classList.remove("hidden");
    showToast("Treino salvo!");
  }

  function renderSavedList() {
    const container = $("#saved-list");
    $("#saved-count-label").textContent = `${state.savedWorkouts.length} salvos`;

    if (!state.savedWorkouts.length) {
      container.innerHTML = `<div class="card"><p class="muted">Você ainda não salvou nenhum treino. Ao finalizar uma sessão, clique em <strong>Salvar</strong>.</p></div>`;
      return;
    }

    container.innerHTML = state.savedWorkouts
      .map((tpl) => {
        const preview = tpl.steps.slice(0, 2).map((s) => s.name).join(", ");
        const extra = tpl.steps.length > 2 ? ` +${tpl.steps.length - 2}` : "";
        return `<div class="item-card">
          <div class="item-card-top">
            <strong>${escapeHtml(tpl.name)}</strong>
            <span class="badge badge-diff">${tpl.score} pts</span>
          </div>
          <div class="item-meta">${tpl.steps.length} exercícios • Começa com: ${escapeHtml(preview)}${extra}</div>
          <div class="item-actions">
            <button type="button" class="btn btn-primary btn-sm" data-run-tpl="${tpl.id}">▶ Executar (1 por vez)</button>
            <button type="button" class="btn btn-ghost btn-sm danger-text" data-del-tpl="${tpl.id}">Excluir</button>
          </div>
        </div>`;
      })
      .join("");
  }

  function renderHistoryList() {
    const container = $("#history-list");
    $("#history-stats-label").textContent = `${state.history.length} treinos`;

    if (!state.history.length) {
      container.innerHTML = `<div class="card"><p class="muted">Nenhuma execução registrada ainda.</p></div>`;
      return;
    }

    container.innerHTML = state.history
      .map((item) => {
        const dt = new Date(item.dateISO);
        const dateStr = dt.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "2-digit" });
        const timeStr = dt.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
        const modeTag = item.mode === "surprise" ? "🎲 Surpresa" : "⏱ Explícito";
        return `<div class="item-card">
          <div class="item-card-top">
            <strong>${escapeHtml(item.title)}</strong>
            <span class="badge badge-kb">${item.score} pts</span>
          </div>
          <div class="item-meta">
            ${dateStr} às ${timeStr} • ${modeTag} • Duração: <strong>${formatSeconds(item.durationSec)}</strong> (${item.steps.length} ex.)
          </div>
        </div>`;
      })
      .join("");
  }

  // Exportar / Importar JSON
  function exportJSON() {
    const payload = {
      app: "KB Forge",
      exportedAt: new Date().toISOString(),
      savedWorkouts: state.savedWorkouts,
      history: state.history
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `kb-forge-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("Backup JSON exportado!");
  }

  function importJSON(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const data = JSON.parse(ev.target.result);
        if (!Array.isArray(data.savedWorkouts) && !Array.isArray(data.history)) {
          throw new Error("Formato inválido");
        }
        if (Array.isArray(data.savedWorkouts)) {
          const existingIds = new Set(state.savedWorkouts.map((x) => x.id));
          data.savedWorkouts.forEach((w) => {
            if (!existingIds.has(w.id)) state.savedWorkouts.push(w);
          });
        }
        if (Array.isArray(data.history)) {
          const existingIds = new Set(state.history.map((x) => x.id));
          data.history.forEach((h) => {
            if (!existingIds.has(h.id)) state.history.push(h);
          });
          state.history.sort((a, b) => new Date(b.dateISO) - new Date(a.dateISO));
        }
        saveStorage();
        renderHistoryList();
        renderSavedList();
        showToast("Backup restaurado com sucesso!");
      } catch (err) {
        showToast("Arquivo JSON inválido.");
      }
    };
    reader.readAsText(file);
  }

  function updateSoundUI() {
    const btn = $("#btn-sound-toggle");
    const ico = $("#sound-icon");
    ico.textContent = state.soundEnabled ? "🔔" : "🔕";
    btn.classList.toggle("muted-state", !state.soundEnabled);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Event Listeners
  function bindEvents() {
    // Modo explícito vs surpresa
    $$(".seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        $$(".seg-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.mode = btn.dataset.mode;
        $("#duration-group").classList.toggle("hidden", state.mode === "surprise");
      });
    });

    // Duração
    $$(".dur-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        $$(".dur-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.selectedMinutes = Number(btn.dataset.min);
      });
    });

    $("#focus-select").addEventListener("change", (e) => {
      state.focus = e.target.value;
    });

    // Som toggle
    $("#btn-sound-toggle").addEventListener("click", () => {
      state.soundEnabled = !state.soundEnabled;
      saveStorage();
      updateSoundUI();
      if (state.soundEnabled) playFeedback("step");
      showToast(state.soundEnabled ? "Som e vibração ativados" : "Som e vibração desativados");
    });

    // Iniciar treino gerado
    $("#btn-start-workout").addEventListener("click", () => {
      const plan = generateWorkoutPlan({
        mode: state.mode,
        minutes: state.selectedMinutes,
        focus: state.focus
      });
      startWorkout(plan);
    });

    // Timer no card
    $("#btn-timer-toggle").addEventListener("click", toggleCardTimer);
    $("#btn-timer-reset").addEventListener("click", resetCardTimer);

    // Concluir exercício
    $("#btn-complete-exercise").addEventListener("click", completeCurrentExercise);

    // Abortar treino
    $("#btn-abort-workout").addEventListener("click", () => {
      if (!state.session) return;
      if (state.session.completedSteps.length > 0) {
        if (confirm("Encerrar agora e registrar os exercícios já concluídos?")) {
          finishWorkout();
        }
      } else if (confirm("Cancelar treino atual?")) {
        stopAllTimers();
        state.session = null;
        switchView("generate");
      }
    });

    // Salvar template
    $("#btn-save-template").addEventListener("click", saveLastWorkoutTemplate);
    $("#btn-back-home").addEventListener("click", () => switchView("generate"));

    // Ações na lista de salvos (delegation)
    $("#saved-list").addEventListener("click", (e) => {
      const runId = e.target.dataset.runTpl;
      const delId = e.target.dataset.delTpl;
      if (runId) {
        const tpl = state.savedWorkouts.find((t) => t.id === runId);
        if (tpl) {
          const plan = {
            id: tpl.id,
            mode: "explicit",
            targetMinutes: tpl.targetMinutes,
            steps: tpl.steps,
            scoreInfo: calculateDifficultyScore(tpl.steps, tpl.targetMinutes * 60)
          };
          startWorkout(plan, tpl.name);
        }
      } else if (delId) {
        state.savedWorkouts = state.savedWorkouts.filter((t) => t.id !== delId);
        saveStorage();
        renderSavedList();
        showToast("Treino removido.");
      }
    });

    // Exportar / Importar JSON
    $("#btn-export-json").addEventListener("click", exportJSON);
    $("#input-import-json").addEventListener("change", (e) => {
      importJSON(e.target.files[0]);
      e.target.value = "";
    });

    // Bottom Navigation
    $$(".nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (state.session && btn.dataset.nav !== "active") {
          showToast("Finalize ou encerre o treino atual primeiro.");
          return;
        }
        switchView(btn.dataset.nav);
      });
    });
  }

  function registerSW() {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("./sw.js").catch((err) => {
        console.warn("SW falhou:", err);
      });
    }
  }

  // Boot
  loadStorage();
  updateSoundUI();
  bindEvents();
  registerSW();
})();
