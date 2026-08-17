/* ==========================================================================
   OIL & GAS INDUSTRIAL AI PRESENTATION CONTROLLER
   Clean Arabic Presentation Engine (8 Focused Modules)
   ========================================================================== */

(function () {
  'use strict';

  const state = {
    currentSlide: 1,
    totalSlides: 8,
    mode: 'deck',
    notesOpen: false,
    overviewOpen: false,
    soundEnabled: true,
    isSpeaking: false,
    audioCtx: null
  };

  // Arabic Presenter Speaking Scripts
  const presenterScripts = {
    1: `
      <strong>١. المقدمة:</strong>
      <p>قطاع البترول بيعتمد على كميات ضخمة جداً من البيانات، سواء بيانات الإنتاج، الآبار، الحساسات، أو العمليات اليومية.</p>
      <p>التحدي الحقيقي: ازاي نحلل البيانات دي ونطلع منها رؤى وقرارات أسرع وأدق.</p>
      <p style="color:var(--amber-primary); font-weight:bold;">الرسالة الأساسية: الذكاء الاصطناعي أداة لدعم القرار ومساعدة المهندس، وليس بديلاً عنه.</p>
    `,
    2: `
      <strong>٢. موضوع التكلفة العالية وازاي هنقللها:</strong>
      <p>في النهاية هدفنا الأساسي هو البزنس (زيادة إنتاج، تقليل تكلفة، أو تقليل أعطال).</p>
      <p>استخدام AI بدون تحكم في التكلفة ممكن يتحول لمشكلة في حد ذاته.</p>
      <p style="color:var(--amber-primary); font-weight:bold;">الحل: مش لازم نستخدم أكبر وأغلى Model لكل حاجة، نستخدم Models مخصصة ومناسبة لكل مهمة لتقليل التكلفة وتحقيق أعلى عائد.</p>
    `,
    3: `
      <strong>٣. التطبيقات العملية في شركات البترول العالمية:</strong>
      <p>أمثلة واقعية على شركات بتستعمل الذكاء الاصطناعي فعلياً:</p>
      <ul>
        <li><strong>Shell:</strong> التنبؤ بأعطال المضخات بالمنصات البحرية قبل حدوثها.</li>
        <li><strong>BP:</strong> تقليل وقت تخطيط مسار الآبار واستكشاف آلاف السيناريوهات.</li>
        <li><strong>Chevron:</strong> مساعدة الجيولوجيين في قراءة واستخلاص البيانات السيزمية وسجلات الآبار.</li>
        <li><strong>ADNOC:</strong> التحكم الذاتي في حقن غاز الرفع بالبحر لتوفير الغاز وزيادة الكفاءة.</li>
      </ul>
    `,
    4: `
      <strong>٤. التطبيق العملي في مصر — شركة جابكو (GUPCO):</strong>
      <p>خليج السويس مليان أصول بحرية ناضجة وتحديات حقيقية يقدر الـ AI يساعد فيها:</p>
      <ul>
        <li><strong>سلامة الآبار (Well Integrity):</strong> تقييم ومراقبة ضغوط الآبار وتحديد درجات الخطورة.</li>
        <li><strong>تحسين الرفع بالغاز (Gas Lift):</strong> توزيع الغاز المحدود بين الآبار لتعظيم إنتاج الزيت.</li>
        <li><strong>البنية التحتية المتقادمة:</strong> رصد التآكل ومؤشرات الأعطال بالأنابيب والمنشآت.</li>
        <li><strong>زيادة إنتاج الحقول الناضجة:</strong> تحليل البيانات لإيجاد أفضل فرص الحفر.</li>
      </ul>
    `,
    5: `
      <strong>٥. الصعوبات والتحديات التقنية:</strong>
      <p>ليه مش سهل نطبق AI في كل العمليات فوراً؟</p>
      <ul>
        <li><strong>الأنظمة القديمة (Legacy Systems):</strong> أنظمة SCADA وPLCs مختلفة وغير متوافقة.</li>
        <li><strong>جودة البيانات (Data Quality):</strong> بيانات ناقصة أو غير دقيقة تعني قرارات خاطئة (Garbage In &rarr; Garbage Out).</li>
        <li><strong>الحل:</strong> بناء طبقة بيانات صناعية موحدة ونظيفة قبل بناء الموديل.</li>
      </ul>
    `,
    6: `
      <strong>٦. الأمن السيبراني والإنسان في حلقة القرار:</strong>
      <p>لما الـ AI يقترب من التحكم في صمامات الغاز والنفط، تظهر خطورة التلاعب بالبيانات أو تزييف قراءات الحساسات.</p>
      <p style="color:var(--amber-primary); font-weight:bold;">الحل: الإنسان في حلقة القرار (Human-in-the-Loop) &mdash; الـ AI يوصي ويقترح، والمهندس يراجع ويعتمد القرار النهائي، مع وجود حواجز أمان ميكانيكية مستقلة.</p>
    `,
    7: `
      <strong>٧. خطوات إدخال الـ AI في شركة بترول بشكل آمن:</strong>
      <p>الخارطة العملية ذات الـ 10 خطوات:</p>
      <ol>
        <li>حدد المشكلة (واضحة وبدون تعقيد).</li>
        <li>تأكد من وجود Data جيدة ونظيفة.</li>
        <li>اختبر الـ AI على بيانات تاريخية.</li>
        <li>ابدأ بـ Pilot تجريبي صغير.</li>
        <li>خلّي الإنسان في الـ Loop لمراجعة التوصيات.</li>
        <li>اعمل Security & Safety Checks.</li>
        <li>ضع نظام Fail-Safe يرجع للوضع الآمن لو حدث خلل.</li>
        <li>راقب الـ AI باستمرار لمنع انخفاض الدقة.</li>
        <li>قِس الـ Business Value والأثر الفعلي.</li>
        <li>وسّع التطبيق تدريجياً (من 10 آبار إلى 50 ثم 200).</li>
      </ol>
      <p style="color:var(--cyan-primary); font-weight:bold;">الخلاصة: Start Small &rarr; Prove Value &rarr; Scale Safely</p>
    `,
    8: `
      <strong>٨. الخاتمة وسؤال الختام الحقيقي:</strong>
      <p>السؤال الحقيقي لم يعد: هل يمكن استخدام الذكاء الاصطناعي في البترول؟</p>
      <p style="color:var(--amber-primary); font-size:15px; font-weight:bold;">السؤال الحقيقي: أين نستخدمه بأمان، واقتصادية، وفاعلية؟</p>
      <p>الخلاصة: خبرة المهندس + سرعة وقدرة الذكاء الاصطناعي = قرارات تشغيلية أفضل وأكثر أماناً.</p>
    `
  };

  // Text-To-Speech Reader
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
    utterance.lang = 'ar-SA';
    utterance.rate = 0.95;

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
      if (span) span.textContent = isPlaying ? 'إيقاف الصوت' : 'استمع للشرح';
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

    if (playAudio) playTone(440 + index * 25);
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
      body.innerHTML = presenterScripts[state.currentSlide] || '<p>لا توجد ملاحظات لهذه الشريحة.</p>';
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
        ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h16M4 18h16"/></svg> <span>عرض التمرير</span>`
        : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg> <span>عرض الشرائح</span>`;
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
        case 'ArrowLeft':
        case 'PageDown':
        case ' ':
          e.preventDefault();
          nextSlide();
          break;
        case 'ArrowRight':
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
        case 'ح':
          e.preventDefault();
          toggleNotes();
          break;
        case 'v':
        case 'V':
        case 'ر':
          e.preventDefault();
          readAloudCurrentSlide();
          break;
        case 'o':
        case 'O':
        case 'خ':
          e.preventDefault();
          toggleOverview();
          break;
        case 'f':
        case 'F':
        case 'ب':
          e.preventDefault();
          toggleFullscreen();
          break;
        case 'm':
        case 'M':
        case 'ة':
          e.preventDefault();
          toggleMode();
          break;
        case 'Escape':
          if (state.overviewOpen) toggleOverview();
          if (state.notesOpen) toggleNotes();
          break;
        default:
          if (e.key >= '1' && e.key <= '8') {
            goToSlide(parseInt(e.key, 10));
          }
          break;
      }
    });
  }

  function init() {
    const dotsContainer = document.getElementById('slideDots');
    if (dotsContainer) {
      dotsContainer.innerHTML = '';
      for (let i = 1; i <= state.totalSlides; i++) {
        const dot = document.createElement('div');
        dot.className = `dot-indicator ${i === 1 ? 'active' : ''}`;
        dot.dataset.slide = i;
        dot.title = `الشريحة ${i}`;
        dot.addEventListener('click', () => goToSlide(i));
        dotsContainer.appendChild(dot);
      }
    }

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

    const overviewCards = document.querySelectorAll('.overview-card');
    overviewCards.forEach((card) => {
      card.addEventListener('click', () => {
        const idx = parseInt(card.dataset.slide, 10);
        goToSlide(idx);
        toggleOverview();
      });
    });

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
