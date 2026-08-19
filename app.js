/* ==========================================================================
   OIL & GAS INDUSTRIAL AI PRESENTATION CONTROLLER
   Clean English Presentation Engine (11 Interactive Modules)
   ========================================================================== */

(function () {
  'use strict';

  const state = {
    currentSlide: 1,
    totalSlides: 11,
    mode: 'deck',
    notesOpen: false,
    overviewOpen: false,
    soundEnabled: true,
    isSpeaking: false,
    audioCtx: null
  };

  // English Slide Metadata for Overview Grid
  const slideDirectory = [
    { num: 1, tag: "01", title: "The Big Question — Can AI Be Used in Petroleum?" },
    { num: 2, tag: "02", title: "How to Get Real Value (5-Step Roadmap)" },
    { num: 3, tag: "03", title: "When AI Costs More Than It Saves (Case Studies)" },
    { num: 4, tag: "04", title: "Model Selection — Right Model for the Task" },
    { num: 5, tag: "05", title: "Optimization — Getting Top Results at Low Cost" },
    { num: 6, tag: "06", title: "Real-World AI Applications (Global Benchmarks)" },
    { num: 7, tag: "07", title: "AI Opportunities for GUPCO (Potential Roadmap)" },
    { num: 8, tag: "08", title: "Technical Hurdles — Old Systems vs. New AI" },
    { num: 9, tag: "09", title: "Safe Operations — The 3-Layer Safety Shield" },
    { num: 10, tag: "10", title: "Key Principles for Successful AI Adoption" },
    { num: 11, tag: "11", title: "Strategic Conclusion — The Real Path Forward" }
  ];

  // English Presenter Speaking Scripts (Simple, conversational, and direct)
  const presenterScripts = {
    1: `
      <strong>Module 1 — The Big Question: Can AI Be Used in Petroleum?</strong>
      <p>Every day, oil fields produce massive amounts of sensor and production numbers. But having lots of data doesn't mean anything unless we can turn it into fast, smart decisions.</p>
      <p>The real question is: Can AI help engineers work faster, safer, and cheaper without replacing human expertise?</p>
      <p style="color:var(--cyan-primary); font-weight:bold;">Core Message: AI is an assistant for the engineer, not a replacement.</p>
    `,
    2: `
      <strong>Module 2 — How to Get Real Value from AI:</strong>
      <p>We shouldn't use AI just because it is new. We follow 5 simple steps:</p>
      <ol>
        <li><strong>Pick a Real Problem:</strong> Start with a costly issue like pump breakdown or gas loss.</li>
        <li><strong>Use Good Data:</strong> Make sure sensor readings are clean and verified.</li>
        <li><strong>Test a Small Pilot:</strong> Try it on only 1 or 2 wells first.</li>
        <li><strong>Track Results:</strong> Measure real savings in money, production, and uptime.</li>
        <li><strong>Scale Up:</strong> Expand only solutions that proved their value.</li>
      </ol>
      <p style="color:var(--amber-primary); font-weight:bold;">Guiding Rule: Start Small &rarr; Prove Value &rarr; Scale Up.</p>
    `,
    3: `
      <strong>Module 3 — When AI Costs More Than It Saves:</strong>
      <p>AI is powerful, but if you don't control how much people use it, it will quickly burn your budget:</p>
      <ul>
        <li><strong>Microsoft:</strong> Stopped direct licenses for Claude Code because tool costs became unsustainable.</li>
        <li><strong>Uber:</strong> Burned its entire annual 2026 AI coding budget in just 4 months due to unmonitored automated tasks.</li>
      </ul>
      <p style="color:var(--danger); font-weight:bold;">The Warning: AI without cost control quickly becomes a money drain.</p>
    `,
    4: `
      <strong>Module 4 — Not Every Task Needs the Smartest Model:</strong>
      <p>Don't use an expensive super-model for simple daily work:</p>
      <ul>
        <li><strong>Small & Fast Models:</strong> Very cheap; perfect for reading sensor numbers, file conversions, and quick lookups.</li>
        <li><strong>Medium Models:</strong> Moderate cost; great for writing shift reports and summarizing maintenance logs.</li>
        <li><strong>Big Frontier Models:</strong> Expensive; keep them only for hard geological studies and complex field simulations.</li>
      </ul>
      <p style="color:var(--cyan-primary); font-weight:bold;">Rule: "The right model for the task, not the strongest model for every task."</p>
    `,
    5: `
      <strong>Module 5 — Optimization: Getting Top Results at Low Cost:</strong>
      <p>You can get 95% of top performance at a fraction of the cost with simple techniques:</p>
      <ul>
        <li><strong>Cut Extra Text:</strong> Send only the exact sensor numbers needed.</li>
        <li><strong>Stop Loops:</strong> Put strict retry limits so automated tools never get stuck running forever.</li>
        <li><strong>Cache Answers:</strong> Save answers for common daily questions so you don't pay twice.</li>
        <li><strong>Set Budgets:</strong> Give each department a clear monthly spending cap.</li>
      </ul>
    `,
    6: `
      <strong>Module 6 — Real-World AI Applications:</strong>
      <p>Global leaders show AI advancing through 4 clear technology stages:</p>
      <ul>
        <li><strong>1. Predictive Maintenance (ML + Anomaly Detection):</strong> AI learns from sensor trends to predict failures. <em>Example: Shell predicted ~70% of pump disruptions early.</em></li>
        <li><strong>2. Engineering Knowledge Assistant (LLM + RAG):</strong> Searches company docs, reports, and records before answering. <em>Example: Chevron / Aramco.</em></li>
        <li><strong>3. Production Optimization (RL + Optimization):</strong> Finds optimal operating strategies. <em>Example: Aramco Fadhili Gas Plant amine/steam & power reduction.</em></li>
        <li><strong>4. Autonomous Operations (AI Agents + Control):</strong> Analyzes live data and executes safe actions. <em>Example: ADNOC RoboWell (30% gas-lift optimization).</em></li>
      </ul>
      <p style="color:var(--cyan-primary); font-weight:bold;">Evolution: Prediction &rarr; Understanding &rarr; Optimization &rarr; Action</p>
    `,
    7: `
      <strong>Module 7 — AI Opportunities for GUPCO (How GUPCO Could Implement AI):</strong>
      <p>A practical potential implementation roadmap tailored for mature Gulf of Suez assets:</p>
      <ul>
        <li><strong>1. Maintenance Copilot (LLM + RAG):</strong> Connect to manuals, failure logs, and history for fast troubleshooting.</li>
        <li><strong>2. Predictive Maintenance (Time-Series ML):</strong> Use sensor telemetry (pressure, temp, vibration) to cut unplanned downtime.</li>
        <li><strong>3. Gas Lift Optimization (ML + Optimization):</strong> Allocate limited lift gas across wells to produce more oil with less gas.</li>
        <li><strong>4. AI-Assisted Simulation (LLM + Agent + MCP):</strong> Allow AI Agents to connect with simulation tools to run rapid scenario tests.</li>
        <li><strong>5. Seismic & Reservoir Analysis (Deep Learning):</strong> Analyze seismic data and well logs for better reservoir characterization.</li>
      </ul>
      <p style="color:var(--amber-primary); font-weight:bold;">Key Tools: RAG, MCP, AI Agents, Digital Twin, Reinforcement Learning.</p>
    `,
    8: `
      <strong>Module 8 — Technical Hurdles: Old Systems vs. New AI:</strong>
      <p>Comparing the legacy infrastructure to the modern AI system:</p>
      <ul>
        <li><strong>Old System Disadvantages:</strong> Slow data processing, incompatible with modern AI, no real-time monitoring, high maintenance cost, weak cybersecurity, and data scattered in paper/Excel/PDFs.</li>
        <li><strong>New System (AI) Advantages:</strong> Predicts failure before it happens, fast big data analysis, lower costs via less downtime, data-driven decisions, and 24/7 continuous monitoring.</li>
        <li><strong>The Fix:</strong> Build a lightweight middleware software bridge to connect old tools to AI safely without full replacement.</li>
      </ul>
    `,
    9: `
      <strong>Module 9 — Safe Operations: The 3-Layer Safety Shield:</strong>
      <p>How do we keep operations 100% safe when using AI? Through 3 connected layers:</p>
      <ul>
        <li><strong>Layer 1 (Data Verification):</strong> Check incoming sensor data first so bad signals never mislead the AI.</li>
        <li><strong>Layer 2 (Engineer Approval):</strong> AI only recommends; the engineer must review and approve before anything happens.</li>
        <li><strong>Layer 3 (Physical ESD):</strong> Emergency shutdown switches remain completely manual and independent.</li>
      </ul>
      <p style="color:var(--success); font-weight:bold;">Summary: Clean Data In &rarr; AI Suggestion &rarr; Engineer Approval &rarr; Safe Action.</p>
    `,
    10: `
      <strong>Module 10 — Key Principles for Successful AI Adoption:</strong>
      <p>Digital transformation is 20% technology and 80% people and training:</p>
      <ul>
        <li>Always focus on problems with clear cost savings or extra oil production.</li>
        <li>Apply AI in core areas: Exploration, Drilling, Production, Maintenance, and HSE.</li>
        <li>Train engineers and technicians on digital workflows.</li>
        <li>Combine human field experience with machine computing power.</li>
      </ul>
    `,
    11: `
      <strong>Module 11 — Strategic Conclusion: The Real Path Forward:</strong>
      <p>The proven path: <strong>Start Small &rarr; Prove Value &rarr; Scale Up.</strong></p>
      <p style="color:var(--cyan-primary); font-size:15px; font-weight:bold;">The question is no longer "Can AI work in Oil & Gas?" &mdash; it already does.</p>
      <p style="color:var(--amber-primary); font-weight:bold;">The real question: "Where will it create the greatest value safely and cost-effectively?"</p>
    `
  };

  // Text-To-Speech Reader (English)
  function readAloudCurrentSlide() {
    if (!('speechSynthesis' in window)) return;

    if (state.isSpeaking) {
      window.speechSynthesis.cancel();
      state.isSpeaking = false;
      updateVoiceBtn(false);
      return;
    }

    window.speechSynthesis.cancel();

    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = presenterScripts[state.currentSlide] || '';
    const cleanText = tempDiv.textContent || tempDiv.innerText || '';

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = 'en-US';
    utterance.rate = 1.0;

    utterance.onstart = () => {
      state.isSpeaking = true;
      updateVoiceBtn(true);
    };

    utterance.onend = utterance.onerror = () => {
      state.isSpeaking = false;
      updateVoiceBtn(false);
    };

    window.speechSynthesis.speak(utterance);
  }

  function updateVoiceBtn(isPlaying) {
    const voiceBtns = document.querySelectorAll('#hudVoiceBtn');
    voiceBtns.forEach(btn => {
      btn.classList.toggle('active', isPlaying);
      const span = btn.querySelector('span');
      if (span) span.textContent = isPlaying ? 'Stop Voice' : 'Voice Narration';
    });
  }

  // Slide Navigation
  function goToSlide(index, playAudio = true) {
    if (index < 1) index = 1;
    if (index > state.totalSlides) index = state.totalSlides;

    if (state.isSpeaking) {
      window.speechSynthesis.cancel();
      state.isSpeaking = false;
      updateVoiceBtn(false);
    }

    state.currentSlide = index;

    if (state.mode === 'deck') {
      const slides = document.querySelectorAll('.slide');
      slides.forEach((slide) => {
        const sIndex = parseInt(slide.dataset.slide, 10);
        slide.classList.toggle('active', sIndex === index);
      });
    } else {
      const targetSlide = document.querySelector(`.slide[data-slide="${index}"]`);
      if (targetSlide) {
        targetSlide.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }

    updateHud();
    updatePresenterNotes();
    updateDots();
    updateOverviewSelection();

    history.replaceState(null, null, `#${index}`);

    if (playAudio) playTone(440 + index * 20);
  }

  function nextSlide() {
    if (state.currentSlide < state.totalSlides) goToSlide(state.currentSlide + 1);
  }

  function prevSlide() {
    if (state.currentSlide > 1) goToSlide(state.currentSlide - 1);
  }

  function updateHud() {
    const activeNumElem = document.querySelector('.slide-title-indicator span.active-num');
    const totalNumElem = document.querySelector('.slide-title-indicator span.total-num');
    const progressTrack = document.getElementById('progressTrack');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    if (activeNumElem) activeNumElem.textContent = String(state.currentSlide).padStart(2, '0');
    if (totalNumElem) totalNumElem.textContent = String(state.totalSlides).padStart(2, '0');

    if (progressTrack) {
      const pct = (state.currentSlide / state.totalSlides) * 100;
      progressTrack.style.width = `${pct}%`;
    }

    if (prevBtn) prevBtn.disabled = state.currentSlide === 1;
    if (nextBtn) nextBtn.disabled = state.currentSlide === state.totalSlides;
  }

  function updateDots() {
    const dots = document.querySelectorAll('.dot-indicator');
    dots.forEach((dot) => {
      const dIndex = parseInt(dot.dataset.slide, 10);
      dot.classList.toggle('active', dIndex === state.currentSlide);
    });
  }

  function updatePresenterNotes() {
    const body = document.getElementById('drawerBody');
    if (body) {
      body.innerHTML = presenterScripts[state.currentSlide] || '<p>No speaking notes available for this slide.</p>';
    }
  }

  function updateOverviewSelection() {
    const cards = document.querySelectorAll('.overview-card');
    cards.forEach((card) => {
      const idx = parseInt(card.dataset.slide, 10);
      card.classList.toggle('current', idx === state.currentSlide);
    });
  }

  function toggleNotes() {
    state.notesOpen = !state.notesOpen;
    const drawer = document.getElementById('presenterDrawer');
    const btn = document.getElementById('notesToggleBtn');
    if (drawer) drawer.classList.toggle('open', state.notesOpen);
    if (btn) btn.classList.toggle('active', state.notesOpen);
    playTone(state.notesOpen ? 700 : 450);
  }

  function toggleOverview() {
    state.overviewOpen = !state.overviewOpen;
    const modal = document.getElementById('overviewModal');
    const btn = document.getElementById('overviewToggleBtn');
    if (modal) modal.classList.toggle('open', state.overviewOpen);
    if (btn) btn.classList.toggle('active', state.overviewOpen);
    playTone(state.overviewOpen ? 800 : 400);
  }

  function toggleMode() {
    state.mode = state.mode === 'deck' ? 'scroll' : 'deck';
    document.body.classList.toggle('mode-deck', state.mode === 'deck');
    document.body.classList.toggle('mode-scroll', state.mode === 'scroll');

    const modeBtn = document.getElementById('modeToggleBtn');
    if (modeBtn) {
      modeBtn.innerHTML = state.mode === 'deck'
        ? `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h16M4 18h16"/></svg> <span>Scroll View</span>`
        : `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg> <span>Deck View</span>`;
    }

    goToSlide(state.currentSlide, false);
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      if (document.exitFullscreen) document.exitFullscreen();
    }
  }

  function playTone(freq) {
    if (!state.soundEnabled) return;
    try {
      if (!state.audioCtx) {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        state.audioCtx = new AudioContext();
      }
      if (state.audioCtx.state === 'suspended') state.audioCtx.resume();
      const osc = state.audioCtx.createOscillator();
      const gain = state.audioCtx.createGain();
      osc.frequency.setValueAtTime(freq, state.audioCtx.currentTime);
      gain.gain.setValueAtTime(0.03, state.audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, state.audioCtx.currentTime + 0.04);
      osc.connect(gain);
      gain.connect(state.audioCtx.destination);
      osc.start();
      osc.stop(state.audioCtx.currentTime + 0.04);
    } catch (e) {}
  }

  function initKeyboard() {
    window.addEventListener('keydown', (e) => {
      if (['INPUT', 'SELECT', 'TEXTAREA'].includes(e.target.tagName)) return;

      switch (e.key) {
        case 'ArrowRight':
        case 'PageDown':
        case ' ':
          e.preventDefault();
          nextSlide();
          break;
        case 'ArrowLeft':
        case 'PageUp':
          e.preventDefault();
          prevSlide();
          break;
        case 'Home':
          e.preventDefault();
          goToSlide(1);
          break;
        case 'End':
          e.preventDefault();
          goToSlide(state.totalSlides);
          break;
        case 'p':
        case 'P':
          e.preventDefault();
          toggleNotes();
          break;
        case 'v':
        case 'V':
          e.preventDefault();
          readAloudCurrentSlide();
          break;
        case 'o':
        case 'O':
          e.preventDefault();
          toggleOverview();
          break;
        case 'f':
        case 'F':
          e.preventDefault();
          toggleFullscreen();
          break;
        case 'm':
        case 'M':
          e.preventDefault();
          toggleMode();
          break;
        case 'Escape':
          if (state.overviewOpen) toggleOverview();
          if (state.notesOpen) toggleNotes();
          break;
        default:
          if (e.key >= '1' && e.key <= '9') {
            goToSlide(parseInt(e.key, 10));
          } else if (e.key === '0') {
            goToSlide(10);
          } else if (e.key === '-' || e.key === '_') {
            goToSlide(11);
          }
          break;
      }
    });
  }

  function buildSlideDots() {
    const dotsContainer = document.getElementById('slideDots');
    if (!dotsContainer) return;
    dotsContainer.innerHTML = '';
    for (let i = 1; i <= state.totalSlides; i++) {
      const dot = document.createElement('div');
      dot.className = `dot-indicator ${i === 1 ? 'active' : ''}`;
      dot.dataset.slide = i;
      dot.title = `Slide ${i} of ${state.totalSlides}`;
      dot.addEventListener('click', () => goToSlide(i));
      dotsContainer.appendChild(dot);
    }
  }

  function buildOverviewGrid() {
    const grid = document.getElementById('overviewGrid');
    if (!grid) return;
    grid.innerHTML = '';
    slideDirectory.forEach(item => {
      const card = document.createElement('div');
      card.className = `overview-card ${item.num === 1 ? 'current' : ''}`;
      card.dataset.slide = item.num;
      card.innerHTML = `
        <div class="overview-card-num">SLIDE ${String(item.num).padStart(2, '0')}</div>
        <div class="overview-card-title">${item.title}</div>
      `;
      card.addEventListener('click', () => {
        goToSlide(item.num);
        toggleOverview();
      });
      grid.appendChild(card);
    });
  }

  function init() {
    buildSlideDots();
    buildOverviewGrid();

    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const notesBtn = document.getElementById('notesToggleBtn');
    const overviewBtn = document.getElementById('overviewToggleBtn');
    const modeBtn = document.getElementById('modeToggleBtn');
    const hudVoiceBtn = document.getElementById('hudVoiceBtn');
    const fullscreenBtn = document.getElementById('fullscreenToggleBtn');

    if (prevBtn) prevBtn.addEventListener('click', prevSlide);
    if (nextBtn) nextBtn.addEventListener('click', nextSlide);
    if (notesBtn) notesBtn.addEventListener('click', toggleNotes);
    if (overviewBtn) overviewBtn.addEventListener('click', toggleOverview);
    if (modeBtn) modeBtn.addEventListener('click', toggleMode);
    if (hudVoiceBtn) hudVoiceBtn.addEventListener('click', readAloudCurrentSlide);
    if (fullscreenBtn) fullscreenBtn.addEventListener('click', toggleFullscreen);

    const drawerClose = document.getElementById('drawerClose');
    if (drawerClose) drawerClose.addEventListener('click', toggleNotes);

    const overviewClose = document.getElementById('overviewClose');
    if (overviewClose) overviewClose.addEventListener('click', toggleOverview);

    initKeyboard();

    const hash = window.location.hash.replace('#', '');
    const initialSlide = parseInt(hash, 10);
    if (!isNaN(initialSlide) && initialSlide >= 1 && initialSlide <= state.totalSlides) {
      goToSlide(initialSlide, false);
    } else {
      goToSlide(1, false);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
