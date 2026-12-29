/* ==========================================================================
   SACRED LIGHT — Interactive Sanctuary Experience
   ========================================================================== */

(() => {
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
    orbStage.classList.remove("phase-inhale", "phase-hold", "phase-exhale");
    orbStage.classList.toggle("mode-agni", currentMode === "agni");
    timerReadout.textContent = "30s";
    phaseLabel.textContent = currentMode === "breath" ? "Ready to Exhale" : "Soft Gaze Ready";
    guidanceLine.textContent =
      currentMode === "breath"
        ? "Tap begin. Relax your shoulders and follow the 4-4-6 golden breath."
        : "Tap begin. Rest your eyes softly on the golden Agni flame without straining.";
    startResetBtn.textContent = "Begin 30-Second Reset";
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

  function startSession() {
    running = true;
    clearSessionTimers();
    startResetBtn.textContent = "Pause & Reset";

    let secondsLeft = 30;
    timerReadout.textContent = `${secondsLeft}s`;

    playSingingBowl(216, 4.4, 0.14);
    startCalmPad();

    if (currentMode === "breath") {
      runBreathSchedule();
    } else {
      runAgniSchedule();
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
          "30 seconds complete. Carry this quiet clarity with you into the rest of your day.";
        startResetBtn.textContent = "Breathe Again (30s)";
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
     4. Multi-Series Interactive Krishna Story Viewer (Day 6 Anime + Day 5)
     ------------------------------------------------------------------------ */
  const storySeries = {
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

  let activeSeriesKey = "radhaKrishna";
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

  loadSeries("radhaKrishna");

  /* ------------------------------------------------------------------------
     5. Daily Wisdom Card Generator + 1-Click Share Copy
     ------------------------------------------------------------------------ */
  const wisdomDeck = [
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
     6. Five Pillars Interactive Explorer
     ------------------------------------------------------------------------ */
  const pillarsData = {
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
      sub: "Universal Wisdom From Gita, Bible, Quran, Buddha & Thirukkural",
      items: [
        {
          name: "🪈 Bhagavad Gita",
          body: "Equanimity (Samatvam) — give your whole heart to righteous action without letting anxiety over outcomes steal your peace.",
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

  renderPillar("clock");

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
