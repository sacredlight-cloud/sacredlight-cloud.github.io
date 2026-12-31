/* ==========================================================================
   SACRED LIGHT — Interactive Sanctuary Experience
   ========================================================================== */

(() => {
  /* ------------------------------------------------------------------------
     0. Subtle Scroll Progress Thread
     ------------------------------------------------------------------------ */
  const scrollProgress = document.getElementById("scrollProgress");
  if (scrollProgress) {
    const updateProgress = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      scrollProgress.style.width = `${pct}%`;
    };
    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();
  }

  /* ------------------------------------------------------------------------
     1. Ambient Golden Fireflies (Lightweight Canvas)
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById("fireflyCanvas");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let particles = [];

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      const count = Math.min(38, Math.max(16, Math.floor(width / 38)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 2 + 0.8,
        vx: (Math.random() - 0.5) * 0.22,
        vy: -Math.random() * 0.28 - 0.06,
        alpha: Math.random() * 0.6 + 0.2,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.phase += 0.02;

        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        const glow = (Math.sin(p.phase) * 0.35 + 0.65) * p.alpha;
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 5);
        grad.addColorStop(0, `rgba(245, 199, 107, ${glow})`);
        grad.addColorStop(0.5, `rgba(232, 141, 79, ${glow * 0.35})`);
        grad.addColorStop(1, "rgba(245, 199, 107, 0)");

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 5, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });
    requestAnimationFrame(draw);
  }

  /* ------------------------------------------------------------------------
     2. Live Sacred Clock (Local Time Window Awareness)
     ------------------------------------------------------------------------ */
  const clockWindowName = document.getElementById("clockWindowName");
  const clockLocalTime = document.getElementById("clockLocalTime");
  const clockTip = document.getElementById("clockTip");

  function updateSacredClock() {
    const now = new Date();
    const hours = now.getHours();
    const mins = now.getMinutes();
    const decimal = hours + mins / 60;

    clockLocalTime.textContent = now.toLocaleTimeString([], {
      hour: "numeric",
      minute: "2-digit",
    });

    let windowTitle = "";
    let tip = "";

    if (decimal >= 4 && decimal < 5.75) {
      windowTitle = "🌅 Brahma Muhurtham Window";
      tip = "The Creator's 48 minutes — stay offline, breathe deeply, and set one clear intention before the world wakes.";
    } else if (decimal >= 5.75 && decimal < 10) {
      windowTitle = "🪷 Morning Rice Kolam & Sandhya";
      tip = "Start the day with generosity — let your first thought be gratitude, not notifications.";
    } else if (decimal >= 10 && decimal < 17.5) {
      windowTitle = "☀️ Midday Stillness Check-In";
      tip = "Unclench your jaw and drop your shoulders. Give your whole heart to one task at a time.";
    } else if (decimal >= 17.5 && decimal < 19.5) {
      windowTitle = "🪔 6 PM Sayaratchai — Twilight Lamp Time";
      tip = "Day and night meet right now. Light a diya, step away from work stress, and welcome peace home.";
    } else {
      windowTitle = "🌙 Night Release & Gratitude";
      tip = "Leave tomorrow's worries out of tonight's pillow. One calm breath closes the day cleanly.";
    }

    clockWindowName.textContent = windowTitle;
    clockTip.textContent = tip;
  }

  updateSacredClock();
  setInterval(updateSacredClock, 30000);

  /* ------------------------------------------------------------------------
     3. Interactive 30-Second Sanctuary (Breath & Agni Trataka + Web Audio)
     ------------------------------------------------------------------------ */
  const orbStage = document.getElementById("orbStage");
  const phaseLabel = document.getElementById("phaseLabel");
  const timerReadout = document.getElementById("timerReadout");
  const guidanceLine = document.getElementById("guidanceLine");
  const startResetBtn = document.getElementById("startResetBtn");
  const soundToggleBtn = document.getElementById("soundToggleBtn");
  const modeButtons = document.querySelectorAll(".mode-btn");

  let currentMode = "breath";
  let soundEnabled = true;
  let running = false;
  let countdownId = null;
  let stepTimeoutIds = [];
  let audioCtx = null;
  let activeDroneNodes = null;

  function ensureAudio() {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) audioCtx = new AudioContextClass();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume();
    }
  }

  function playSingingBowl(freq = 216, duration = 4.2, gainPeak = 0.14) {
    if (!soundEnabled) return;
    ensureAudio();
    if (!audioCtx) return;

    const now = audioCtx.currentTime;
    const master = audioCtx.createGain();
    master.gain.setValueAtTime(0.0001, now);
    master.gain.exponentialRampToValueAtTime(gainPeak, now + 0.08);
    master.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    master.connect(audioCtx.destination);

    [1, 2.756, 5.404].forEach((ratio, idx) => {
      const osc = audioCtx.createOscillator();
      const partialGain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq * ratio, now);
      partialGain.gain.setValueAtTime(idx === 0 ? 0.65 : idx === 1 ? 0.25 : 0.1, now);
      osc.connect(partialGain);
      partialGain.connect(master);
      osc.start(now);
      osc.stop(now + duration + 0.05);
    });
  }

  function startCalmPad() {
    if (!soundEnabled) return;
    ensureAudio();
    if (!audioCtx) return;

    stopCalmPad();
    const now = audioCtx.currentTime;
    const padGain = audioCtx.createGain();
    padGain.gain.setValueAtTime(0.0001, now);
    padGain.gain.exponentialRampToValueAtTime(0.045, now + 2.2);
    padGain.connect(audioCtx.destination);

    // Warm 432Hz-tuned harmonic drone (108Hz + 162Hz + 216Hz)
    const oscs = [108, 162, 216].map((hz) => {
      const osc = audioCtx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(hz, now);
      osc.connect(padGain);
      osc.start(now);
      return osc;
    });

    activeDroneNodes = { oscs, padGain };
  }

  function stopCalmPad() {
    if (!activeDroneNodes || !audioCtx) return;
    const { oscs, padGain } = activeDroneNodes;
    const now = audioCtx.currentTime;
    try {
      padGain.gain.cancelScheduledValues(now);
      padGain.gain.setValueAtTime(Math.max(0.0001, padGain.gain.value), now);
      padGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.9);
      oscs.forEach((osc) => osc.stop(now + 1.0));
    } catch (_) {
      // Ignore already stopped oscillators
    }
    activeDroneNodes = null;
  }

  function clearSessionTimers() {
    if (countdownId) {
      clearInterval(countdownId);
      countdownId = null;
    }
    stepTimeoutIds.forEach((id) => clearTimeout(id));
    stepTimeoutIds = [];
  }

  function resetSanctuaryUI() {
    running = false;
    clearSessionTimers();
    stopCalmPad();
    orbStage.classList.remove("phase-inhale", "phase-hold", "phase-exhale", "mode-agni", "mode-detox");
    if (currentMode === "agni") orbStage.classList.add("mode-agni");
    if (currentMode === "detox") orbStage.classList.add("mode-detox");

    const dur = currentMode === "detox" ? 60 : 30;
    timerReadout.textContent = `${dur}s`;

    if (currentMode === "breath") {
      phaseLabel.textContent = "Ready to Exhale";
      guidanceLine.textContent = "Tap begin. Relax your shoulders and follow the 4-4-6 golden breath.";
      startResetBtn.textContent = "Begin 30-Second Reset";
    } else if (currentMode === "agni") {
      phaseLabel.textContent = "Soft Gaze Ready";
      guidanceLine.textContent = "Tap begin. Rest your eyes softly on the golden Agni flame without straining.";
      startResetBtn.textContent = "Begin 30-Second Reset";
    } else {
      phaseLabel.textContent = "Digital Detox Ready";
      guidanceLine.textContent = "Tap begin. Look away from notifications for 60 quiet seconds and let your eyes soften.";
      startResetBtn.textContent = "Begin 60-Second Detox";
    }
  }

  function runBreathSchedule() {
    // 30s timeline: 2 full 4-4-6 cycles (28s) + 2s peaceful settle
    const cues = [
      { at: 0, phase: "phase-inhale", label: "Inhale Slowly (4s)", text: "Breathe in gently through your nose… feel your chest soften." },
      { at: 4000, phase: "phase-hold", label: "Hold Gently (4s)", text: "Rest in the quiet space between thoughts. Unclench your jaw." },
      { at: 8000, phase: "phase-exhale", label: "Exhale Long (6s)", text: "Release the rush of the day… drop your shoulders completely." },
      { at: 14000, phase: "phase-inhale", label: "Inhale Slowly (4s)", text: "Welcome fresh stillness into your mind." },
      { at: 18000, phase: "phase-hold", label: "Hold Gently (4s)", text: "You do not have to carry tomorrow right now." },
      { at: 22000, phase: "phase-exhale", label: "Exhale Long (6s)", text: "Let go of everything you cannot control." },
      { at: 28000, phase: "", label: "Stillness", text: "Notice how quiet your nervous system feels right now." },
    ];

    cues.forEach((cue) => {
      const id = setTimeout(() => {
        if (!running) return;
        orbStage.classList.remove("phase-inhale", "phase-hold", "phase-exhale");
        if (cue.phase) orbStage.classList.add(cue.phase);
        phaseLabel.textContent = cue.label;
        guidanceLine.textContent = cue.text;
      }, cue.at);
      stepTimeoutIds.push(id);
    });
  }

  function runAgniSchedule() {
    orbStage.classList.add("mode-agni");
    const cues = [
      { at: 0, label: "Gaze at Agni", text: "Let your eyes rest gently on the warm center of the diya flame." },
      { at: 8000, label: "Release Distraction", text: "Whenever a thought appears, let it dissolve into the golden light." },
      { at: 16000, label: "Soften Your Breath", text: "One flame ends a thousand years of darkness. Keep breathing softly." },
      { at: 24000, label: "Inner Radiance", text: "Close your eyes for the last seconds and feel that warm light inside." },
    ];

    cues.forEach((cue) => {
      const id = setTimeout(() => {
        if (!running) return;
        phaseLabel.textContent = cue.label;
        guidanceLine.textContent = cue.text;
      }, cue.at);
      stepTimeoutIds.push(id);
    });
  }

  function runDetoxSchedule() {
    orbStage.classList.add("mode-detox");
    const cues = [
      { at: 0, phase: "phase-inhale", label: "Look 20 Feet Away", text: "Lift your eyes off the screen toward a window, wall, or distant tree. Soften your focus." },
      { at: 15000, phase: "phase-hold", label: "Drop Your Shoulders", text: "Unclench your jaw, release your tongue from the roof of your mouth, and let your hands rest open." },
      { at: 30000, phase: "phase-exhale", label: "Release The Noise", text: "You don’t have to buy, chase, or reply to anything during this quiet minute." },
      { at: 45000, phase: "phase-inhale", label: "Come Home to Quiet", text: "Take three unhurried breaths. Notice how light your head feels without scrolling." },
    ];

    cues.forEach((cue) => {
      const id = setTimeout(() => {
        if (!running) return;
        orbStage.classList.remove("phase-inhale", "phase-hold", "phase-exhale");
        if (cue.phase) orbStage.classList.add(cue.phase);
        phaseLabel.textContent = cue.label;
        guidanceLine.textContent = cue.text;
      }, cue.at);
      stepTimeoutIds.push(id);
    });
  }

  function startSession() {
    running = true;
    clearSessionTimers();
    startResetBtn.textContent = "Pause & Reset";

    const totalSec = currentMode === "detox" ? 60 : 30;
    let secondsLeft = totalSec;
    timerReadout.textContent = `${secondsLeft}s`;

    playSingingBowl(216, 4.4, 0.14);
    startCalmPad();

    if (currentMode === "breath") {
      runBreathSchedule();
    } else if (currentMode === "agni") {
      runAgniSchedule();
    } else {
      runDetoxSchedule();
    }

    countdownId = setInterval(() => {
      secondsLeft -= 1;
      if (secondsLeft <= 0) {
        clearSessionTimers();
        running = false;
        stopCalmPad();
        playSingingBowl(324, 5.2, 0.15);
        orbStage.classList.remove("phase-inhale", "phase-hold", "phase-exhale");
        timerReadout.textContent = "✦";
        phaseLabel.textContent = "Peace Restored";
        guidanceLine.textContent =
          totalSec === 60
            ? "60-second digital detox complete. Your eyes and nervous system thank you."
            : "30 seconds complete. Carry this quiet clarity with you into the rest of your day.";
        startResetBtn.textContent = totalSec === 60 ? "Detox Again (60s)" : "Breathe Again (30s)";
      } else {
        timerReadout.textContent = `${secondsLeft}s`;
      }
    }, 1000);
  }

  startResetBtn.addEventListener("click", () => {
    if (running) {
      resetSanctuaryUI();
    } else {
      startSession();
    }
  });

  soundToggleBtn.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    soundToggleBtn.setAttribute("aria-pressed", String(soundEnabled));
    soundToggleBtn.textContent = soundEnabled ? "🔔 Singing Bowl: On" : "🔕 Singing Bowl: Off";
    if (!soundEnabled) stopCalmPad();
  });

  modeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      modeButtons.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      currentMode = btn.dataset.mode;
      resetSanctuaryUI();
    });
  });

  /* ------------------------------------------------------------------------
     3B. Simple Living & Mental Health Toolkit (Community Requested!)
     ------------------------------------------------------------------------ */
  const toolkitTabs = document.querySelectorAll(".toolkit-tab");
  const toolPanels = document.querySelectorAll(".tool-panel");

  toolkitTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      toolkitTabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      const targetId = `tool-${tab.dataset.tool}`;
      toolPanels.forEach((panel) => {
        panel.hidden = panel.id !== targetId;
      });
    });
  });

  // Tool 1: 5-Minute Mind Declutter Checklist (localStorage persisted)
  const DECLUTTER_KEY = "sacredLight_declutter_v1";
  const declutterCheckboxes = document.querySelectorAll("#declutterList input[type='checkbox']");
  const declutterCount = document.getElementById("declutterCount");
  const declutterBar = document.getElementById("declutterBar");
  const declutterStatus = document.getElementById("declutterStatus");
  const resetDeclutterBtn = document.getElementById("resetDeclutterBtn");

  function loadDeclutterState() {
    try {
      return JSON.parse(localStorage.getItem(DECLUTTER_KEY) || "{}");
    } catch (_) {
      return {};
    }
  }

  function saveDeclutterState(state) {
    try {
      localStorage.setItem(DECLUTTER_KEY, JSON.stringify(state));
    } catch (_) {
      // Storage disabled
    }
  }

  function updateDeclutterUI(playChimeOnFull = false) {
    const state = {};
    let checked = 0;
    const total = declutterCheckboxes.length;

    declutterCheckboxes.forEach((cb) => {
      state[cb.dataset.key] = cb.checked;
      cb.closest(".declutter-item").classList.toggle("checked", cb.checked);
      if (cb.checked) checked += 1;
    });

    saveDeclutterState(state);
    const pct = total > 0 ? Math.round((checked / total) * 100) : 0;
    if (declutterCount) declutterCount.textContent = `${checked} / ${total} Lighter`;
    if (declutterBar) declutterBar.style.width = `${pct}%`;

    if (declutterStatus) {
      if (checked === 0) {
        declutterStatus.textContent = "Start with just one small step — peace grows in tiny shifts.";
      } else if (checked < 3) {
        declutterStatus.textContent = "Gentle start. Notice how even one silenced distraction creates breathing room.";
      } else if (checked < total) {
        declutterStatus.textContent = "Beautiful momentum — your room and nervous system are already feeling lighter.";
      } else {
        declutterStatus.textContent = "✦ Full 6/6 Lightness Achieved! Own less, stress less, live deeply today.";
        if (playChimeOnFull) playSingingBowl(324, 3.8, 0.12);
      }
    }
  }

  if (declutterCheckboxes.length) {
    const saved = loadDeclutterState();
    declutterCheckboxes.forEach((cb) => {
      if (saved[cb.dataset.key]) cb.checked = true;
      cb.addEventListener("change", () => updateDeclutterUI(true));
    });
    updateDeclutterUI(false);
  }

  if (resetDeclutterBtn) {
    resetDeclutterBtn.addEventListener("click", () => {
      declutterCheckboxes.forEach((cb) => {
        cb.checked = false;
      });
      updateDeclutterUI(false);
      showToast("✦ Checklist cleared for a fresh simple-living day.");
    });
  }

  // Tool 2: Mindful Purchase & Impulse Pause
  const PAUSE_COUNT_KEY = "sacredLight_pauses_v1";
  const impulseItemInput = document.getElementById("impulseItemInput");
  const pqGroups = document.querySelectorAll(".pq-choices");
  const verdictBadge = document.getElementById("verdictBadge");
  const verdictText = document.getElementById("verdictText");
  const pledgePauseBtn = document.getElementById("pledgePauseBtn");
  const pledgeCounter = document.getElementById("pledgeCounter");

  const pauseAnswers = { q1: null, q2: null, q3: null };

  function updatePledgeCountDisplay() {
    let count = 0;
    try {
      count = parseInt(localStorage.getItem(PAUSE_COUNT_KEY) || "0", 10) || 0;
    } catch (_) {
      count = 0;
    }
    if (pledgeCounter) {
      pledgeCounter.textContent =
        count === 1 ? "1 mindful pause taken" : `${count} mindful pauses taken`;
    }
  }

  function updatePauseVerdict() {
    const itemLabel = (impulseItemInput && impulseItemInput.value.trim()) || "this";
    const answeredCount = Object.values(pauseAnswers).filter(Boolean).length;
    if (answeredCount === 0) return;

    if (pauseAnswers.q2 === "no" || pauseAnswers.q1 === "no") {
      verdictBadge.textContent = "🌿 PAUSE & PROTECT YOUR PEACE";
      verdictText.textContent = `Notice that quietly: “${itemLabel}” looks like noise trying to soothe a tired moment. Close the tab, drink a glass of water, and sleep on it for 48 hours — your peace is worth far more.`;
    } else if (pauseAnswers.q3 === "yes") {
      verdictBadge.textContent = "⏳ GIVE IT 48 CALM HOURS";
      verdictText.textContent = `Even good things feel clearer after two nights of rest. Leave “${itemLabel}” untouched for 48 hours — if it still genuinely serves your simple life, you can choose it without rush.`;
    } else if (pauseAnswers.q1 === "yes" && pauseAnswers.q2 === "yes" && pauseAnswers.q3 === "no") {
      verdictBadge.textContent = "✦ INTENTIONAL & MINDFUL";
      verdictText.textContent = `It sounds like “${itemLabel}” is a genuine, calm need rather than an impulse. Minimalism isn’t owning nothing — it’s choosing consciously what truly serves your life.`;
    } else {
      verdictBadge.textContent = "KEEP CHECKING IN";
      verdictText.textContent = `Answer the remaining question(s) above to get a clear, honest reflection on “${itemLabel}.”`;
    }
  }

  pqGroups.forEach((group) => {
    const qKey = group.dataset.q;
    group.querySelectorAll(".pq-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        group.querySelectorAll(".pq-btn").forEach((b) => b.classList.remove("selected"));
        btn.classList.add("selected");
        pauseAnswers[qKey] = btn.dataset.val;
        updatePauseVerdict();
      });
    });
  });

  if (impulseItemInput) {
    impulseItemInput.addEventListener("input", updatePauseVerdict);
  }

  if (pledgePauseBtn) {
    pledgePauseBtn.addEventListener("click", () => {
      let count = 0;
      try {
        count = (parseInt(localStorage.getItem(PAUSE_COUNT_KEY) || "0", 10) || 0) + 1;
        localStorage.setItem(PAUSE_COUNT_KEY, String(count));
      } catch (_) {
        count = 1;
      }
      updatePledgeCountDisplay();
      playSingingBowl(264, 3.2, 0.11);
      showToast("🪷 48-Hour Pause pledged! Peace over impulse.");
    });
  }
  updatePledgeCountDisplay();

  // Tool 3: Mental Health Check-In Prescriptions
  const moodRemedies = {
    overwhelmed: {
      badge: "1-MINUTE REMEDY • NERVOUS SYSTEM UNWIND",
      title: "Drop From 10 Things to 1 Single Breath",
      action: "Unclench your jaw, lower your shoulders two inches, and write only ONE priority for the next hour. Everything else can wait.",
      quote: "“Less clutter in your room. Less noise in your mind. You only have to live today.”",
      mode: "breath",
      cta: "Start 4-4-6 Calm Breath ↑",
    },
    drained: {
      badge: "1-MINUTE REMEDY • SCREEN FATIGUE RECOVERY",
      title: "Give Your Eyes & Dopamine a Real Rest",
      action: "Put your phone face-down after starting the timer, gaze 20 feet away toward natural light, and sip plain water slowly.",
      quote: "“Your body rested, but your mind ran 100 miles across glowing feeds. Stillness heals what scrolling drains.”",
      mode: "detox",
      cta: "Start 60-Second Digital Detox ↑",
    },
    behind: {
      badge: "1-MINUTE REMEDY • ANTI-HUSTLE GROUNDING",
      title: "Step Out of Someone Else’s Race",
      action: "Name 3 quiet blessings already in your room that money can’t buy — your breath, someone who cares, and the lessons you survived.",
      quote: "“A river never compares itself to a mountain. Slow mornings cure what endless hustle breaks.”",
      mode: "agni",
      cta: "Start Agni Flame Focus ↑",
    },
    grounded: {
      badge: "1-MINUTE REMEDY • PROTECT YOUR STILLNESS",
      title: "Anchor This Peace Before the Day Speeds Up",
      action: "Keep one tiny boundary today — no multitasking during meals, and no late-night doomscrolling before sleep.",
      quote: "“Minimalism isn’t owning nothing. It’s keeping only what protects your peace.”",
      mode: "agni",
      cta: "Deepen Stillness With Agni Flame ↑",
    },
  };

  const moodCards = document.querySelectorAll(".mood-card");
  const remedyBadge = document.getElementById("remedyBadge");
  const remedyTitle = document.getElementById("remedyTitle");
  const remedyAction = document.getElementById("remedyAction");
  const remedyQuote = document.getElementById("remedyQuote");
  const launchRemedyResetBtn = document.getElementById("launchRemedyResetBtn");
  let recommendedResetMode = "breath";

  function selectMood(moodKey) {
    const r = moodRemedies[moodKey];
    if (!r) return;
    recommendedResetMode = r.mode;
    remedyBadge.textContent = r.badge;
    remedyTitle.textContent = r.title;
    remedyAction.textContent = r.action;
    remedyQuote.textContent = r.quote;
    launchRemedyResetBtn.textContent = r.cta;
  }

  moodCards.forEach((card) => {
    card.addEventListener("click", () => {
      moodCards.forEach((c) => c.classList.remove("active"));
      card.classList.add("active");
      selectMood(card.dataset.mood);
    });
  });

  if (launchRemedyResetBtn) {
    launchRemedyResetBtn.addEventListener("click", () => {
      const targetModeBtn = document.querySelector(`.mode-btn[data-mode="${recommendedResetMode}"]`);
      if (targetModeBtn) targetModeBtn.click();
      const sanctuaryEl = document.getElementById("sanctuary");
      if (sanctuaryEl) sanctuaryEl.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  /* ------------------------------------------------------------------------
     4. Multi-Series Interactive Story & Poster Viewer (8 Series!)
     ------------------------------------------------------------------------ */
  const storySeries = {
    nye2027: {
      heading: "Closing 2026 With Gratitude. Entering 2027 With Power.",
      desc: "Swipe through our 6-slide New Year’s Eve special — letting go of what drained 2026 and stepping across midnight into pure peace.",
      igUrl: "https://www.instagram.com/p/DhngF0LkWju/",
      slides: [
        {
          img: "images/day-09-nye-2027/slide-01.jpg",
          alt: "Slide 1: Misty parchment watercolor art with rearing horse and golden mountain dawn",
          title: "Closing 2026 With Gratitude",
          quote: "“Closing 2026 with gratitude. Entering 2027 with power.”",
          reflection: "Thank everything 2026 taught you, drop the unnecessary weight, and step across midnight grounded and clear.",
        },
        {
          img: "images/day-09-nye-2027/slide-02.jpg",
          alt: "Slide 2: Vintage pen-and-ink monk pruning dry leaves from a blooming lotus",
          title: "Evolving Involves Eliminating",
          quote: "“Evolving involves eliminating.”",
          reflection: "Growth isn’t adding ten louder goals — it’s gently pruning the habits, noise, and clutter that starve your peace.",
        },
        {
          img: "images/day-09-nye-2027/slide-03.jpg",
          alt: "Slide 3: Dreamy silver-cream watercolor mist with soaring eagle over sunlit mountains",
          title: "Start Higher, Not Over",
          quote: "“I’m not starting over. I’m starting higher.”",
          reflection: "Nothing you walked through in 2026 was wasted. You enter January 1st carrying wisdom you didn’t have a year ago.",
        },
        {
          img: "images/day-09-nye-2027/slide-04.jpg",
          alt: "Slide 4: Obsidian glowing emerald-gold and violet energy helix 2027 quiet blueprint",
          title: "Your 2027 Quiet Blueprint",
          quote: "“First, clear the noise → calm the mind → heal 2026 → protect your peace → take quiet action → watch 2027 flow.”",
          reflection: "Save this 6-step progression whenever 2027 feels rushed — inner stillness always comes before outer momentum.",
        },
        {
          img: "images/day-09-nye-2027/slide-05.jpg",
          alt: "Slide 5: Cosmic twilight meditator with stardust ribbon rising into the night sky",
          title: "The Simple Peace Test",
          quote: "“If something is right for you in 2027, it will give you peace — not drain you.”",
          reflection: "Trust how your nervous system feels around people, habits, and choices — calm clarity is the loudest green light.",
        },
        {
          img: "images/day-09-nye-2027/slide-06.jpg",
          alt: "Slide 6: Celestial stairway ascending through violet clouds into a golden 2027 sunrise portal",
          title: "Welcome, 2027",
          quote: "“Every ending is a doorway to a higher beginning. Welcome, 2027.”",
          reflection: "Step gently across the threshold into a calmer, brighter, deeply protected year ahead.",
        },
      ],
    },
    newLight2027: {
      heading: "2027 New Light — 10 Collectible Posters",
      desc: "Swipe through our zero-clutter 10-slide New Year’s Eve series on protecting your peace, real inner values, and choosing stillness in 2027.",
      igUrl: "https://www.instagram.com/p/DhmFfL-DcPy/",
      slides: [
        {
          img: "images/day-09-2027-new-light/slide-01.jpg",
          alt: "Slide 1: Illuminated parchment artwork of a meditating woman with glowing chakras beneath a full moon",
          title: "Your Light Triggers Unhealed Noise",
          quote: "“Your light is gonna irritate a lot of unhealed people.”",
          reflection: "Growing calmer and more honest often acts as a mirror for others. Keep shining gently — step into 2027 lighter.",
        },
        {
          img: "images/day-09-2027-new-light/slide-02.jpg",
          alt: "Slide 2: Meditating woman seated under an ornate stone archway with books, candle, and brass sphere",
          title: "Guard Your Access in 2027",
          quote: "“Protect Your Energy. Not Everyone Deserves Access to Your Light.”",
          reflection: "Kindness never means keeping every door open. Peaceful boundaries protect what took you years to heal.",
        },
        {
          img: "images/day-09-2027-new-light/slide-03.jpg",
          alt: "Slide 3: Vintage illuminated manuscript poster of a woman meditating before a golden sun and open sun-moon book",
          title: "Heal What You Carry First",
          quote: "“Heal Yourself First, Because The Energy You Carry Will Always Attract The Life You Live.”",
          reflection: "Before chasing a brand-new calendar, soften what still hurts inside. Your inner state quietly shapes every room you enter.",
        },
        {
          img: "images/day-09-2027-new-light/slide-04.jpg",
          alt: "Slide 4: Deep violet cosmic radial light bursting upward with scattered starlight",
          title: "Hold the Vision",
          quote: "“Hold the Vision & Trust the Process”",
          reflection: "Quiet consistency beats rushed panic. Even when results feel invisible, roots are growing underneath.",
        },
        {
          img: "images/day-09-2027-new-light/slide-05.jpg",
          alt: "Slide 5: Tarot-inspired illustration beside a golden diya, white lilies, and sunrise over hills",
          title: "Real Spirituality Lives in Character",
          quote: "“Without inner values, spirituality is just an act.”",
          reflection: "Rituals and quotes mean nothing without empathy, honesty, and how gently you treat people when nobody is watching.",
        },
        {
          img: "images/day-09-2027-new-light/slide-06.jpg",
          alt: "Slide 6: Crisp botanical ink print of a woman meditating in a lush green sunlit clearing with ferns and lilies",
          title: "Choose Calm Company",
          quote: "“Protect your energy, heal your past, and choose people who add peace, not chaos, to your life.”",
          reflection: "Notice how your body feels after talking to someone. In 2027, spend more hours around people who let your shoulders drop.",
        },
        {
          img: "images/day-09-2027-new-light/slide-07.jpg",
          alt: "Slide 7: Cosmic indigo night scene beneath a luminous crescent moon with a glowing floating lotus",
          title: "Align Your Daily Habits",
          quote: "“Your Energy Attracts Experiences, People, and Opportunities. Align it with what you truly want.”",
          reflection: "Your quiet daily choices — what you watch, who you text, how you wake up — build the life waiting for you next year.",
        },
        {
          img: "images/day-09-2027-new-light/slide-08.jpg",
          alt: "Slide 8: Warm ochre illustration showing a golden stream of awareness connecting a kneeling woman to living nature",
          title: "Remember You Belong Here",
          quote: "“Consciousness Connects All of Life. We are not separate from nature, but part of the same living awareness.”",
          reflection: "Step outside, look at the sky, breathe the same air as the trees — loneliness shrinks the moment you reconnect.",
        },
        {
          img: "images/day-09-2027-new-light/slide-09.jpg",
          alt: "Slide 9: Soft watercolor dawn scene of a woman in a sage shawl gazing across a still misty lake",
          title: "Let the Rest Unfold",
          quote: "“I am learning to protect my peace, and let the rest unfold.”",
          reflection: "Carry this first gentle 2027 affirmation: do your honest part, guard your quiet, and release the need to control every outcome.",
        },
        {
          img: "images/day-09-2027-new-light/slide-10.jpg",
          alt: "Slide 10: Soft watercolor sunrise scene of a woman breathing in golden light beside a gently flowing forest stream",
          title: "Choose Peace in the Unknown",
          quote: "“I am learning to choose peace, even when life feels uncertain.”",
          reflection: "True calm doesn’t wait for every answer to arrive first. Welcome 2027 with an open breath and steady light.",
        },
      ],
    },
    bhriguAnandam: {
      heading: "Bhrigu × Varuna — The Secret of Anandam (ஆனந்தம்)",
      desc: "Swipe through our 6-part Attack-on-Titan-style anime retelling of the Taittiriya Upanishad (Bhrigu Valli — பிருகு வல்லி), discovering the 5 layers of life ending in pure Bliss.",
      igUrl: "https://www.instagram.com/p/DhkvQZJm4Y7/",
      slides: [
        {
          img: "images/day-08-bhrigu-anandam/slide-01.jpg",
          alt: "Slide 1: Young Bhrigu Maharishi kneeling before Lord Varuna asking for Brahma Gnanam",
          title: "“Father… Teach Me the Ultimate Truth (Brahman).”",
          quote: "“Father… teach me the Ultimate Truth (Brahman).” — Varuna replied: “Discover it through Tapas yourself.”",
          reflection: "True wisdom cannot be borrowed like a fact — Lord Varuna sent his son inward to experience the truth firsthand.",
        },
        {
          img: "images/day-08-bhrigu-anandam/slide-02.jpg",
          alt: "Slide 2: Bhrigu discovering Annam (Body) and Prana (Breath) through deep meditation",
          title: "Tapas 1 & 2 • Annam (Body) → Prana (Breath)",
          quote: "“First he saw Body (Annam). Then he felt Breath (Prana).” — Yet Varuna smiled gently: “Go deeper, Bhrigu.”",
          reflection: "Food builds the body and breath keeps it alive — yet both are vessels for something much deeper.",
        },
        {
          img: "images/day-08-bhrigu-anandam/slide-03.jpg",
          alt: "Slide 3: Bhrigu observing the restless currents of Manas (The Mind)",
          title: "Tapas 3 • Manas (The Mind)",
          quote: "“He saw the Mind — the shaper of every world. Yet the mind still grows restless. Look deeper still.”",
          reflection: "Thoughts build both our fears and our courage — which proves you are the observer watching thoughts, not the thoughts themselves.",
        },
        {
          img: "images/day-08-bhrigu-anandam/slide-04.jpg",
          alt: "Slide 4: Bhrigu awakening luminous Vijnana (Higher Wisdom) beyond restless thought",
          title: "Tapas 4 • Vijnana (Higher Wisdom)",
          quote: "“Beyond thought, he awakened Wisdom (Vijnana). Yet one final sacred layer pulsed within. Once more.”",
          reflection: "Clear discernment cuts straight through ego and distraction — leading to the quietest core of existence.",
        },
        {
          img: "images/day-08-bhrigu-anandam/slide-05.jpg",
          alt: "Slide 5: Bhrigu returning in luminous calm to Lord Varuna as all outer layers dissolve",
          title: "When Every Outer Layer Falls Away",
          quote: "“Father… when all layers fall, only one truth remains — untouched by sorrow.”",
          reflection: "Not body, not breath, not noisy thinking. Beneath every anxiety lives an unshakable ocean of stillness.",
        },
        {
          img: "images/day-08-bhrigu-anandam/slide-06.jpg",
          alt: "Slide 6: Radiant golden dawn realization of Anandam (ஆனந்தம்) — Pure Bliss is Brahman",
          title: "Anandam (ஆனந்தம்) — Pure Bliss Is Brahman",
          quote: "“From Anandam all beings are born. By Anandam we live. And into Anandam we return.”",
          reflection: "Joy isn’t something missing outside you — Anandam is your deepest nature, waiting whenever the noise settles.",
        },
      ],
    },
    minimalismBuddha: {
      heading: "Minimalism, Simple Living & Mental Health — With The Buddha",
      desc: "Inspired by our Sacred Light community: a 5-part anime conversation on why buying more leaves us empty, and how simple living restores mental peace.",
      igUrl: "https://www.instagram.com/p/DhjhtgOj2ub/",
      slides: [
        {
          img: "images/day-08-minimalism-buddha/slide-01.jpg",
          alt: "Slide 1: Young man surrounded by neon shopping bags asking Buddha why we buy more and still feel empty",
          title: "“Why Do We Buy More and Still Feel Empty?”",
          quote: "“Buddha… why do we buy more and still feel empty?”",
          reflection: "A loud world sells you noise every hour. Simple living is the quiet cure for an exhausted modern mind.",
        },
        {
          img: "images/day-08-minimalism-buddha/slide-02.jpg",
          alt: "Slide 2: Buddha pouring warm golden tea while neon rain falls outside",
          title: "A Noisy World Profits When You Feel Not Enough",
          quote: "“They sell you a new purchase to cure a tiredness only stillness can heal.”",
          reflection: "Once you see how advertising feeds restlessness, you stop mistaking shopping carts for self-care.",
        },
        {
          img: "images/day-08-minimalism-buddha/slide-03.jpg",
          alt: "Slide 3: Golden Zen ribbons sweeping ghostly clutter out of a sunlit minimalist room",
          title: "Less Clutter in Your Room. Less Noise in Your Mind.",
          quote: "“Minimalism isn’t owning nothing. It’s keeping only what protects your peace.”",
          reflection: "Clear one desk, mute one noisy app, and feel your breathing immediately grow deeper.",
        },
        {
          img: "images/day-08-minimalism-buddha/slide-04.jpg",
          alt: "Slide 4: Young man sipping warm morning tea peacefully on a sunrise balcony beside the Buddha",
          title: "Simple Living = Mental Health",
          quote: "“Slow mornings cure what endless hustle breaks. Quiet tea, real sleep, honest friends — the richest things were never for sale.”",
          reflection: "True wealth in 2027 isn’t speed or status — it’s an unhurried morning and a calm nervous system.",
        },
        {
          img: "images/day-08-minimalism-buddha/slide-05.jpg",
          alt: "Slide 5: Young man and Buddha walking peacefully along a sunlit lakeside path into 2027",
          title: "Carry This Into 2027",
          quote: "“Own less. Stress less. Live more deeply. You don’t need a louder 2027 — you need a lighter, quieter one.”",
          reflection: "Save this series for your 2027 reset, and try our Simple Living Toolkit above whenever life feels loud.",
        },
      ],
    },
    radhaKrishna: {
      heading: "Radha × Krishna — Morning Conversation",
      desc: "Swipe through our 5-part Attack-on-Titan-style anime conversation by the Yamuna on true love, letting go of attachment, and finding calm.",
      igUrl: "https://www.instagram.com/p/DhhBx9eDAb_/",
      slides: [
        {
          img: "images/radhakrishna-01.jpg",
          alt: "Slide 1: Radha and Krishna by the misty Yamuna at pre-dawn twilight",
          title: "“Krishna… Why Does Loving Hurt So Deeply?”",
          quote: "“Krishna… why does loving someone hurt so deeply?”",
          reflection: "She asked beside the misty Yamuna at dawn. His answer heals every heavy heart today.",
        },
        {
          img: "images/radhakrishna-02.jpg",
          alt: "Slide 2: Love never hurts, Radhe. Holding too tight does.",
          title: "Love vs. Attachment",
          quote: "“Love never hurts, Radhe. Holding too tight does. When you try to own someone, fear enters — when you love freely, peace stays.”",
          reflection: "Notice the difference between loving someone with an open palm and clinging out of fear.",
        },
        {
          img: "images/radhakrishna-03.jpg",
          alt: "Slide 3: A season ends not to break you, but to grow you",
          title: "When People or Seasons Change",
          quote: "“A season ends — not to break you, but to grow you. Never beg anyone to stay.”",
          reflection: "What is truly meant for your soul never needs to be chased or forced.",
        },
        {
          img: "images/radhakrishna-04.jpg",
          alt: "Slide 4: The love that makes you calmer, stronger, and whole",
          title: "The Love That Actually Lasts",
          quote: "“Real love never drains your peace. It makes you calmer, stronger, and brings you closer to yourself.”",
          reflection: "Peace is the truest sign that a connection is healthy and sacred.",
        },
        {
          img: "images/radhakrishna-05.jpg",
          alt: "Slide 5: Even when the world grows quiet, I never leave you. Radhe Radhe.",
          title: "Krishna’s Morning Promise",
          quote: "“Even when the world grows quiet — I never leave you. Radhe Radhe.”",
          reflection: "Start your day with a soft, fearless heart — you are never walking alone.",
        },
      ],
    },
    buddha2026: {
      heading: "A 2026 Girl Talking With The Buddha",
      desc: "Swipe through our 5-part twilight anime conversation about phone exhaustion, replaying hurt, and finding peace right now.",
      igUrl: "https://www.instagram.com/p/DhfgTE5Ccf_/",
      slides: [
        {
          img: "images/buddha2026-01.jpg",
          alt: "Slide 1: A tired 2026 girl on a rooftop talking with the Buddha",
          title: "“Buddha… Why Am I So Tired?”",
          quote: "“Buddha… why am I so tired even when I did nothing?”",
          reflection: "She sat on the quiet rooftop with her glowing phone. What He answered speaks to every distracted 2026 mind.",
        },
        {
          img: "images/buddha2026-02.jpg",
          alt: "Slide 2: Your body rested, but your mind ran 100 miles",
          title: "The Hidden Screen Exhaustion",
          quote: "“Your body rested… but your mind ran 100 miles. You watched 50 other lives before checking on your own heart.”",
          reflection: "Mental fatigue rarely comes from physical work — it comes from endless scrolling and silent comparison.",
        },
        {
          img: "images/buddha2026-03.jpg",
          alt: "Slide 3: Pain happens once. Replaying it keeps it alive.",
          title: "Release the Fire That Burned You",
          quote: "“Pain happens once. Replaying it keeps it alive. You cannot heal your hands while still holding the fire.”",
          reflection: "Letting go isn’t forgetting — it’s choosing not to wound yourself a second time tonight.",
        },
        {
          img: "images/buddha2026-04.jpg",
          alt: "Slide 4: Turn off the noise. Feel one slow breath.",
          title: "Peace Lives in This Second",
          quote: "“Turn off the noise. Feel one slow breath. Peace isn’t waiting in 2027 — it lives right here.”",
          reflection: "Put the phone face-down for five minutes and let your nervous system remember what silence feels like.",
        },
        {
          img: "images/buddha2026-05.jpg",
          alt: "Slide 5: Be gentle with yourself. You are already enough.",
          title: "Come Home to Yourself",
          quote: "“Be gentle with yourself. You are already enough.”",
          reflection: "Save this story for the nights you feel drained — and share it with someone who needs rest tonight.",
        },
      ],
    },
    gita2027: {
      heading: "5 Bhagavad Gita Lessons to Carry Into 2027",
      desc: "Swipe through our 6-part Attack-on-Titan-style anime Krishna series — built to help you enter 2027 calm, sharp, and fearless.",
      igUrl: "https://www.instagram.com/p/DheVZ-Cj8Rn/",
      slides: [
        {
          img: "images/gita2027-01.jpg",
          alt: "Slide 1: 5 Bhagavad Gita Lessons to Carry Into 2027 cover",
          title: "Enter 2027 Calm, Sharp & Fearless",
          quote: "“Leave the heavy noise of 2026 behind. Carry timeless Bhagavad Gita clarity into 2027.”",
          reflection: "Three days remain in 2026. Before chasing new goals, upgrade the mind carrying them.",
        },
        {
          img: "images/gita2027-02.jpg",
          alt: "Slide 2: Lesson 1 Gita 2.47 — Give 100% to Today, Drop the Worry",
          title: "Lesson 01 • Gita 2.47 — Drop the Outcome Worry",
          quote: "“Give 100% to today. You didn’t burn out from hard work — you burned out chasing results you can’t control.”",
          reflection: "Pour everything into the honest step right in front of you, and let go of the scoreboard.",
        },
        {
          img: "images/gita2027-03.jpg",
          alt: "Slide 3: Lesson 2 Gita 6.5 — Train Your Mind or It Will Break You",
          title: "Lesson 02 • Gita 6.5 — Master Your Mind",
          quote: "“Your mind is your greatest ally or your worst enemy. In 2027, stop letting every bad mood run your life.”",
          reflection: "Five quiet minutes of breath every morning trains your mind to serve you instead of sabotage you.",
        },
        {
          img: "images/gita2027-04.jpg",
          alt: "Slide 4: Lesson 3 Gita 2.48 — Stay Unshaken in Wins & Losses",
          title: "Lesson 03 • Gita 2.48 — Calm in the Storm",
          quote: "“Real strength isn’t loud. It’s staying completely calm while the storm hits.”",
          reflection: "Don’t break when you lose, and don’t lose yourself when you win. Equanimity is unstoppable power.",
        },
        {
          img: "images/gita2027-05.jpg",
          alt: "Slide 5: Lesson 4 Gita 3.35 — Stop Copying Someone Else's 2027",
          title: "Lesson 04 • Gita 3.35 — Walk Your Own Path",
          quote: "“Better to walk your own messy path with honesty than live a ‘perfect’ life made for someone else.”",
          reflection: "Unfollow comparison in 2027. Your unique rhythm is the ridge meant for your feet.",
        },
        {
          img: "images/gita2027-06.jpg",
          alt: "Slide 6: Lesson 5 Gita 18.66 — Walk Into 2027 Without Fear",
          title: "Lesson 05 • Gita 18.66 — Walk Without Fear",
          quote: "“Carry the lessons of 2026. Drop the guilt. Do your part — you are never walking alone.”",
          reflection: "Save this series to reread on January 1st — and share it with someone stepping into a fresh chapter.",
        },
      ],
    },
    krishnaBoy: {
      heading: "The Boy Who Couldn't Stop Overthinking",
      desc: "Swipe or tap through our 6-part illustrated conversation between a worried little boy and Krishna at twilight.",
      igUrl: "https://www.instagram.com/p/DhclQG7oLSE/",
      slides: [
        {
          img: "images/krishna-01.jpg",
          alt: "Slide 1: A worried little boy sitting beside Krishna at dusk by the river",
          title: "The Question Every Mind Asks",
          quote: "“A worried little boy sat beside Krishna at dusk… Why does my mind never stop overthinking?”",
          reflection: "Overthinking isn’t a flaw — it’s what happens when your heart tries to live tomorrow before finishing today.",
        },
        {
          img: "images/krishna-02.jpg",
          alt: "Slide 2: Krishna smiling gently and pointing to the boy's open hands",
          title: "Look Down at Your Open Hands",
          quote: "“Krishna smiled gently and pointed to the boy’s hands… Are you holding today — or trying to carry next year?”",
          reflection: "Your hands are strong enough for today’s work. Anxiety only begins when we try to lift ten future months at once.",
        },
        {
          img: "images/krishna-03.jpg",
          alt: "Slide 3: A river never compares itself to a mountain. It simply flows.",
          title: "The Secret of the River",
          quote: "“A river never compares itself to a mountain. It simply flows.”",
          reflection: "Scrolling makes everyone else look ahead of you. Comparison steals joy; your own steady pace brings peace.",
        },
        {
          img: "images/krishna-04.jpg",
          alt: "Slide 4: Give your whole heart to today's step and leave the result in My hands",
          title: "Action Without Anxiety (Gita 2.47)",
          quote: "“Give your whole heart to today’s step — and leave the result in My hands.”",
          reflection: "Pour love and focus into what you can do today. Surrender the worry of outcomes you cannot force.",
        },
        {
          img: "images/krishna-05.jpg",
          alt: "Slide 5: One flame ends a thousand years of darkness",
          title: "One Small Lamp Ends the Dark",
          quote: "“And what if the road gets dark? Krishna lifted a tiny glowing lamp. One flame ends a thousand years of darkness.”",
          reflection: "You never need to see the entire journey at once — just one gentle step of light right in front of you.",
        },
        {
          img: "images/krishna-06.jpg",
          alt: "Slide 6: Breathe, little one. Walk without fear. You are never walking alone.",
          title: "Walk Without Fear",
          quote: "“Breathe, little one. Walk without fear. You are never walking alone.”",
          reflection: "Save this reminder for the nights your mind gets loud. Peace is always one quiet breath away.",
        },
      ],
    },
  };

  const storyTrack = document.getElementById("storyTrack");
  const storyDots = document.getElementById("storyDots");
  const storyViewport = document.getElementById("storyViewport");
  const storyStepBadge = document.getElementById("storyStepBadge");
  const storySlideTitle = document.getElementById("storySlideTitle");
  const storySlideQuote = document.getElementById("storySlideQuote");
  const storySlideReflection = document.getElementById("storySlideReflection");
  const storySeriesHeading = document.getElementById("storySeriesHeading");
  const storySeriesDesc = document.getElementById("storySeriesDesc");
  const storyIgLink = document.getElementById("storyIgLink");
  const seriesButtons = document.querySelectorAll(".series-btn");
  const prevSlideBtn = document.getElementById("prevSlideBtn");
  const nextSlideBtn = document.getElementById("nextSlideBtn");

  let activeSeriesKey = "nye2027";
  let slideIndex = 0;

  function loadSeries(key) {
    activeSeriesKey = key;
    const series = storySeries[key];
    slideIndex = 0;

    storySeriesHeading.textContent = series.heading;
    storySeriesDesc.textContent = series.desc;
    storyIgLink.href = series.igUrl;

    storyTrack.innerHTML = series.slides
      .map(
        (s) => `
        <figure class="story-slide">
          <img src="${s.img}" alt="${s.alt}" loading="lazy" />
        </figure>`
      )
      .join("");

    storyDots.innerHTML = "";
    series.slides.forEach((_, idx) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "dot-btn" + (idx === 0 ? " active" : "");
      dot.setAttribute("aria-label", `Go to slide ${idx + 1}`);
      dot.addEventListener("click", () => goToSlide(idx));
      storyDots.appendChild(dot);
    });

    goToSlide(0);
  }

  function goToSlide(index) {
    const slides = storySeries[activeSeriesKey].slides;
    slideIndex = (index + slides.length) % slides.length;
    storyTrack.style.transform = `translateX(-${slideIndex * 100}%)`;

    const data = slides[slideIndex];
    storyStepBadge.textContent = `Slide ${slideIndex + 1} of ${slides.length}`;
    storySlideTitle.textContent = data.title;
    storySlideQuote.textContent = data.quote;
    storySlideReflection.textContent = data.reflection;

    storyDots.querySelectorAll(".dot-btn").forEach((d, i) => {
      d.classList.toggle("active", i === slideIndex);
    });
  }

  seriesButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      seriesButtons.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      loadSeries(btn.dataset.series);
    });
  });

  prevSlideBtn.addEventListener("click", () => goToSlide(slideIndex - 1));
  nextSlideBtn.addEventListener("click", () => goToSlide(slideIndex + 1));

  // Touch swipe support for mobile
  let touchStartX = 0;
  storyViewport.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });

  storyViewport.addEventListener("touchend", (e) => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      goToSlide(diff > 0 ? slideIndex + 1 : slideIndex - 1);
    }
  }, { passive: true });

  loadSeries("nye2027");

  /* ------------------------------------------------------------------------
     5. Daily Wisdom Card Generator + 1-Click Share Copy
     ------------------------------------------------------------------------ */
  const wisdomDeck = [
    {
      source: "NEW YEAR’S EVE • WELCOME 2027",
      tamil: "",
      quote: "“Every ending is a doorway to a higher beginning. Welcome, 2027.”",
      takeaway: "Leave behind what drained you in 2026 — carry only what brings peace into the new year.",
    },
    {
      source: "2027 FREQUENCY TEST • SACRED LIGHT",
      tamil: "",
      quote: "“Evolving involves eliminating. If it drains you, leave it in 2026. If it brings you peace, carry it into 2027.”",
      takeaway: "Pruning one draining habit tonight creates space for a calmer January.",
    },
    {
      source: "NEW LIGHT • 2027 AFFIRMATION",
      tamil: "",
      quote: "“I am learning to protect my peace, and let the rest unfold.”",
      takeaway: "You do not have to force every outcome in 2027 — guard your calm and let life meet you halfway.",
    },
    {
      source: "SACRED LIGHT • REAL LIGHT",
      tamil: "",
      quote: "“Without inner values, spirituality is just an act.”",
      takeaway: "Real growth shows up in patience, honesty, and how kindly you treat people on ordinary days.",
    },
    {
      source: "TAITTIRIYA UPANISHAD • பிருகு வல்லி",
      tamil: "ஆனந்தத்திலிருந்தே உயிர்கள் பிறக்கின்றன • ஆனந்தத்திலேயே இணைகின்றன",
      quote: "“From Anandam all beings are born. By Anandam we live. And into Anandam we return.”",
      takeaway: "Look past the body, breath, and restless thoughts — quiet bliss (Anandam) is already your core.",
    },
    {
      source: "WELCOME 2027 • STILLNESS",
      tamil: "",
      quote: "“I am learning to choose peace, even when life feels uncertain.”",
      takeaway: "You don’t need every answer before resting your heart — stillness starts right in the middle of the unknown.",
    },
    {
      source: "SIMPLE LIVING • THE BUDDHA",
      tamil: "",
      quote: "“Minimalism isn’t owning nothing. It’s keeping only what protects your peace.”",
      takeaway: "Remove one unnecessary distraction today and feel your mind breathe easier.",
    },
    {
      source: "THIRUKKURAL • KURAL 363 (MINIMALISM)",
      tamil: "வேண்டாமை அன்ன விழுச்செல்வம் ஈண்டில்லை",
      quote: "“There is no greater wealth on Earth than needing very little.”",
      takeaway: "The less a noisy world can tempt you with, the freer your mental health becomes.",
    },
    {
      source: "SACRED LIGHT • 2027 MENTAL PEACE",
      tamil: "",
      quote: "“Slow mornings cure what endless hustle breaks. The richest things in life were never for sale.”",
      takeaway: "Protect quiet tea, real sleep, and honest conversations this week.",
    },
    {
      source: "BHAGAVAD GITA 2.47",
      tamil: "",
      quote: "“Give your whole heart to today’s step — and release the outcome. Peace lives in effort, never in worry.”",
      takeaway: "Focus on the 1 faithful action in front of you right now.",
    },
    {
      source: "MAHAKAVI BHARATHIYAR",
      tamil: "அச்சமில்லை அச்சமில்லை அச்சமென்பதில்லையே!",
      quote: "“Calm doesn’t make you weak. A quiet, fearless mind is the strongest fire on Earth.”",
      takeaway: "Stand tall today — fear shrinks the moment you breathe calmly.",
    },
    {
      source: "THE BIBLE • MATTHEW 6:34",
      tamil: "",
      quote: "“Do not worry about tomorrow, for tomorrow will worry about itself. Each day has enough of its own.”",
      takeaway: "Come back to the present hour. Right now, you are safe.",
    },
    {
      source: "THE QURAN • SURAH AR-RA'D 13:28",
      tamil: "",
      quote: "“Verily, in the remembrance of the Divine do restless hearts find their deepest rest.”",
      takeaway: "Slow down for ten seconds and remember gratitude.",
    },
    {
      source: "THE BUDDHA • DHAMMAPADA",
      tamil: "",
      quote: "“Peace comes from within. Do not seek it outside — train the mind, and reality changes.”",
      takeaway: "You are the quiet sky, not the passing storm of anxious thoughts.",
    },
    {
      source: "THIRUKKURAL • KURAL 34",
      tamil: "மனத்துக்கண் மாசிலன் ஆதல் அனைத்தறன்",
      quote: "“Purity of mind is the whole of dharma — everything else is only noise.”",
      takeaway: "Let go of silent resentment today; travel light.",
    },
    {
      source: "UPANISHADS • BRIHADARANYAKA",
      tamil: "அஸதோ மா ஸத் கமய • தமஸோ மா ஜ்யோதிர் கமய",
      quote: "“Lead me from distraction to truth. Lead me from darkness into sacred light.”",
      takeaway: "Light a small flame at 6 PM Sayaratchai and breathe out the day.",
    },
    {
      source: "ANCIENT TAMIL TRADITION • RICE KOLAM",
      tamil: "",
      quote: "“Before your day asks anything for yourself, let your very first act feed another life.”",
      takeaway: "Start with one small kindness — generosity heals anxiety instantly.",
    },
    {
      source: "LATE 2026 REMINDER",
      tamil: "",
      quote: "“You didn’t fall behind this year. You survived storms nobody saw — and you are still here.”",
      takeaway: "Carry the lesson into the new year. Drop the heavy weight.",
    },
  ];

  const wisdomSource = document.getElementById("wisdomSource");
  const wisdomTamil = document.getElementById("wisdomTamil");
  const wisdomQuote = document.getElementById("wisdomQuote");
  const wisdomTakeaway = document.getElementById("wisdomTakeaway");
  const nextWisdomBtn = document.getElementById("nextWisdomBtn");
  const copyWisdomBtn = document.getElementById("copyWisdomBtn");
  const toastEl = document.getElementById("toast");

  let wisdomIndex = 0;
  let toastTimeout = null;

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  function renderWisdom(idx) {
    const item = wisdomDeck[idx];
    wisdomSource.textContent = item.source;
    if (item.tamil) {
      wisdomTamil.textContent = item.tamil;
      wisdomTamil.hidden = false;
    } else {
      wisdomTamil.hidden = true;
    }
    wisdomQuote.textContent = item.quote;
    wisdomTakeaway.textContent = item.takeaway;
  }

  nextWisdomBtn.addEventListener("click", () => {
    wisdomIndex = (wisdomIndex + 1) % wisdomDeck.length;
    renderWisdom(wisdomIndex);
  });

  renderWisdom(0);

  copyWisdomBtn.addEventListener("click", async () => {
    const item = wisdomDeck[wisdomIndex];
    const text = [
      item.tamil ? item.tamil : "",
      item.quote,
      `— ${item.source} | via Sacred Light (@sacredlight7337)`,
    ]
      .filter(Boolean)
      .join("\n");

    try {
      await navigator.clipboard.writeText(text);
      showToast("✦ Quote copied — ready to share peace!");
    } catch (_) {
      showToast("Select & copy the quote above to share.");
    }
  });

  /* ------------------------------------------------------------------------
     6. Six Pillars Interactive Explorer (Includes Simple Living & Mental Health!)
     ------------------------------------------------------------------------ */
  const pillarsData = {
    minimalism: {
      title: "Pillar 6 — Minimalism, Simple Living & Mental Health",
      sub: "Finding Calm Freedom Inside an Ever-Changing, Noisy World",
      items: [
        {
          name: "🌿 Aparigraha (Non-Accumulation)",
          body: "Ancient yogic minimalism teaches that holding only what you truly use frees your energy from maintenance, debt, and silent clutter anxiety.",
        },
        {
          name: "📵 Anti-Noise Digital Boundaries",
          body: "Your attention is sacred. Muting promo alerts, unfollowing comparison feeds, and guarding the first 20 minutes of your morning restores deep mental health.",
        },
        {
          name: "🍵 Slow Living Over Hustle Culture",
          body: "You are a human being, not a productivity machine. Quiet tea, real sleep, sunlight, and unhurried friendships heal burnout faster than any purchase.",
        },
        {
          name: "⚖️ Enoughness (Santosha)",
          body: "Contentment isn’t giving up on growth — it’s refusing to let advertisements convince you that your peace begins only after the next upgrade.",
        },
      ],
      tamilNote:
        "“வேண்டாமை அன்ன விழுச்செல்வம் ஈண்டில்லை” — திருக்குறள் 363. (தேவையற்ற ஆசைகளைக் குறைத்து எளிமையாக வாழ்வதை விட உயர்ந்த செல்வம் இந்த உலகில் வேறில்லை.)",
    },
    clock: {
      title: "Pillar 1 — The Sacred Clock",
      sub: "Aligning Your 2026 Day With Nature’s Quietest Hours",
      items: [
        {
          name: "🌅 Brahma Muhurtham (48 Minutes)",
          body: "The sacred 48-minute pre-dawn window roughly 96 minutes before sunrise — when the world is silent and the mind is naturally clearest for meditation and prayer.",
        },
        {
          name: "🌾 Rice Kolam — Food for Life",
          body: "Drawing a morning kolam with raw rice flour creates the day’s first sacred impression — feeding ants, birds, and tiny lives before we even feed ourselves.",
        },
        {
          name: "🪔 6 PM Sayaratchai & Sandhyavandanam",
          body: "Where day and night meet at 6:00 PM. Lighting a lamp and pausing at twilight releases work stress and welcomes calm into the evening.",
        },
        {
          name: "✨ Jenma Star (ஜென்ம நட்சத்திரம்)",
          body: "The lunar nakshatra at your moment of birth — honored monthly with temple prayers, annadanam (food charity), Kuladeivam worship, and new learning.",
        },
      ],
      tamilNote:
        "ஜென்ம நட்சத்திரம்: நீங்கள் பிறக்கும் நேரத்தில் சந்திரன் எந்த நட்சத்திரத்தில் சஞ்சரிக்கிறாரோ, அதுவே உங்கள் பிறந்த நட்சத்திரம். மாதந்தோறும் ஜென்ம நட்சத்திர நாளில் கோயில் வழிபாடு, அன்னதானம், குலதெய்வ வழிபாடு மற்றும் புதிய கல்வி கற்றல் மன அமைதியையும் நன்மையையும் தரும்.",
    },
    being: {
      title: "Pillar 2 — The Architecture of Being",
      sub: "Pancha Boothangal (Agni First), Samskritam & Atmanubhuti",
      items: [
        {
          name: "🔥 Agni Bhagavan — First Among Elements",
          body: "In the Pancha Boothangal (Fire, Earth, Water, Air, Space), we honor Agni first — the sacred flame of clarity, transformation, digestion, and inner light.",
        },
        {
          name: "🌍 The Five Elements Within",
          body: "Your body is Earth, your flow is Water, your spark is Fire (Agni), your breath is Air, and your stillness is Space (Akasha). Balancing them calms anxiety.",
        },
        {
          name: "🕉️ Samskritam Sound Vibrations",
          body: "Ancient Sanskrit mantras are acoustic stillness — gentle vibrations that slow heart rate and quiet racing thoughts.",
        },
        {
          name: "🪷 Atmanubhuti (Self-Realization)",
          body: "Direct inner experience of your true Self beyond job titles, notifications, and worry — realizing you are the peaceful witness behind the noise.",
        },
      ],
    },
    rivers: {
      title: "Pillar 3 — One Truth, Many Rivers",
      sub: "Universal Wisdom From Upanishads, Gita, Bible, Quran, Buddha & Thirukkural",
      items: [
        {
          name: "🪈 Bhagavad Gita & Taittiriya Upanishad",
          body: "Equanimity (Samatvam) in daily action — and Bhrigu Valli’s five-layer journey past body, breath, mind, and intellect into pure Anandam (ஆனந்தம்).",
        },
        {
          name: "✝️ The Bible",
          body: "“Be still, and know” — surrendering tomorrow’s burdens, walking in forgiveness, and giving others your calm presence.",
        },
        {
          name: "☪️ The Quran",
          body: "Sabr (patient stillness), gratitude, and remembrance — calming the restless heart through quiet trust.",
        },
        {
          name: "☸️ The Buddha & Thirukkural",
          body: "Mindful breath (Anapanasati), guarding the senses like a tortoise (Kural 126), and keeping a spotless, compassionate heart (Kural 34).",
        },
      ],
    },
    bharathiyar: {
      title: "Pillar 4 — Fearless Stillness",
      sub: "The Awakening Fire of Mahakavi Subramania Bharathiyar",
      items: [
        {
          name: "🔥 Achamillai (Fearlessness)",
          body: "True spirituality isn’t timid — it dissolves anxiety and fear until your mind stands unshakable even in chaos.",
        },
        {
          name: "💎 Manathil Uruthi Vendum",
          body: "Clarity of mind, gentleness of speech, and steady determination — Bharathiyar’s timeless prescription for a distracted generation.",
        },
        {
          name: "⚡ Pudhiya Athichudi",
          body: "Short, electric Tamil truths for modern courage: speak truth kindly, love all beings, and awaken your highest energy.",
        },
      ],
      tamilNote:
        "“அச்சமில்லை அச்சமில்லை அச்சமென்பதில்லையே — மனதில் உறுதி வேண்டும், வாக்கினிலே இனிமை வேண்டும்.” — மகாகவி பாரதியார்",
    },
    chakras: {
      title: "Pillar 5 — The 30-Second Sanctuary & 7 Chakras",
      sub: "Practical Energy & Nervous-System Resets",
      items: [
        {
          name: "🔴 Root to 🟡 Solar Plexus",
          body: "Muladhara (safety), Svadhisthana (emotional flow), and Manipura (Agni inner fire & confidence) ground an anxious, overthinking body.",
        },
        {
          name: "💚 Anahata — Heart Center",
          body: "Compassion, forgiveness, and deep 4-4-6 exhales soften chest tightness caused by modern stress.",
        },
        {
          name: "🔵 Throat to 🟣 Crown",
          body: "Vishuddha (calm truth), Ajna (clear inner vision beyond screen fatigue), and Sahasrara (pure quiet awareness).",
        },
      ],
    },
  };

  const pillarTabs = document.querySelectorAll(".pillar-tab");
  const pillarPanel = document.getElementById("pillarPanel");

  function renderPillar(key) {
    const p = pillarsData[key];
    if (!p) return;
    const cardsHtml = p.items
      .map(
        (item) => `
        <article class="pillar-item">
          <h4>${item.name}</h4>
          <p>${item.body}</p>
        </article>`
      )
      .join("");

    const tamilHtml = p.tamilNote ? `<div class="tamil-note">${p.tamilNote}</div>` : "";

    pillarPanel.innerHTML = `
      <div class="pillar-header">
        <h3>${p.title}</h3>
        <p class="pillar-sub">${p.sub}</p>
      </div>
      <div class="pillar-cards">${cardsHtml}</div>
      ${tamilHtml}
    `;
  }

  pillarTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      pillarTabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      renderPillar(tab.dataset.pillar);
    });
  });

  renderPillar("minimalism");

  /* ------------------------------------------------------------------------
     7. Gallery Filter (All / Reels & Shorts / Quote Cards)
     ------------------------------------------------------------------------ */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const postCards = document.querySelectorAll(".post-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.dataset.filter;
      postCards.forEach((card) => {
        card.hidden = filter !== "all" && card.dataset.type !== filter;
      });
    });
  });
})();
