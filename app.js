/* ============================================================
   BUBU & DUDU — Vanilla JS App
   ============================================================ */

// ── DATA ────────────────────────────────────────────────────

const THEMES = [
  {
    id: 1,
    title: "First Encounters",
    emoji: "💕",
    description: "The magical moment we first met",
    questions: [
      {
        question: 'Where did we first "meet"?',
        options: ["At a coffee shop", "Through friends", "At a party", "Online"],
        answer: "Online",
      },
      {
        question: "What did we do the first time we met in person?",
        options: ["Go to a restaurant", "Walk in a park", "Visit a temple", "Go to a museum"],
        answer: "Visit a temple",
      },
      {
        question: "What did I often tell you when we met in Korea?",
        options: ["You look beautiful today", "Let me show you around", "I can take a picture of you", "You should try this food"],
        answer: "I can take a picture of you",
      },
      {
        question: "Which activity was the most disappointing?",
        options: ["The temple visit", "The street food tour", "The Han River picnic", "Namsan Tower"],
        answer: "Namsan Tower",
      },
      {
        question: "What is it about you that I find really charming, but that you don't necessarily like?",
        options: ["Your laugh", "Your accent", "The way you eat", "The mole on your nose"],
        answer: "The mole on your nose",
      },
    ],
    photo: {
      image: "images/bubu-dudu1.gif",
      title: "Our First Meeting",
      loveQuote: "You were a stranger on the internet. Look at us now.",
      unlockMessage: "The day our love story began... 💕",
    },
  },
  {
    id: 2,
    title: "Cozy Moments",
    emoji: "🏠",
    description: "Our intimate times together",
    questions: [
      {
        question: "What's our favorite thing to do on lazy mornings during holidays?",
        options: ["Cook breakfast together", "Stay in bed cuddling", "Watch movies", "Go for a walk"],
        answer: "Stay in bed cuddling",
      },
      {
        question: "What's your favorite part of the day?",
        options: ["Morning coffee time", "Watching series together", "Late night talks", "Going for walks"],
        answer: "Watching series together",
      },
      {
        question: "What do you always say to me when I'm tired?",
        options: ["Go to sleep already", "Just five more minutes", "Watch one more episode", "But it's getting good!"],
        answer: "Watch one more episode",
      },
    ],
    photo: {
      image: "images/bubu-dudu2.gif",
      title: "Home in Your Arms",
      loveQuote: "I don't need much. Just you, a blanket, and whatever we're pretending to watch.",
      unlockMessage: "Our perfect cozy sanctuary... 🏠",
    },
  },
  {
    id: 3,
    title: "Quirks & Laughs",
    emoji: "😂",
    description: "Our funny moments and inside jokes",
    questions: [
      {
        question: "What's my weirdest habit that you secretly love?",
        options: ["Singing in the shower", "Clean up shirtless", "Talking to myself", "Making funny faces"],
        answer: "Clean up shirtless",
      },
      {
        question: "Why did you laugh at me the first time?",
        options: ["Getting lost", "Mispronouncing words", "Eating spicy food", "Falling asleep suddenly"],
        answer: "Eating spicy food",
      },
      {
        question: "Who prefers the piranha kiss attack?",
        options: ["You", "Me", "Neither, we made it up", "Both"],
        answer: "Both",
      },
      {
        question: "What's the longest thing we've ever done?",
        options: ["A hiking trail", "Waiting for sandwiches", "A train journey", "A museum queue"],
        answer: "Waiting for sandwiches",
      },
    ],
    photo: {
      image: "images/bubu-dudu3.gif",
      title: "Laughter & Love",
      loveQuote: "They said find someone who makes you laugh. I found someone who laughs AT me. Close enough.",
      unlockMessage: "Our endless laughter together... 😂",
    },
  },
  {
    id: 4,
    title: "Special Celebrations",
    emoji: "🎉",
    description: "Gifts, surprises, and sweet moments",
    questions: [
      {
        question: "What did I get you for Valentine's Day?",
        options: ["Flowers and chocolates", "Cutie game and restaurant", "A surprise trip", "A handwritten letter"],
        answer: "Cutie game and restaurant",
      },
      {
        question: "What should I feed you every time we see each other?",
        options: ["Korean food", "Croissants", "Fruits", "Chocolate and candy"],
        answer: "Chocolate and candy",
      },
      {
        question: "What gift did I give you after my trip to China?",
        options: ["A silk scarf", "Chinese tea", "Panda chopsticks", "A jade bracelet"],
        answer: "Panda chopsticks",
      },
    ],
    photo: {
      image: "images/bubu-dudu4.gif",
      title: "Celebrating Us",
      loveQuote: "Panda chopsticks, Cutie game, chocolate... you really know your audience.",
      unlockMessage: "Our joyous celebrations... 🎉",
    },
  },
  {
    id: 5,
    title: "Dreams & Future",
    emoji: "⭐",
    description: "Our hopes and plans together",
    questions: [
      {
        question: "What's the first dream we talked about sharing?",
        options: ["Build a home", "Start a family", "Travel together", "Learn a language together"],
        answer: "Travel together",
      },
      {
        question: "Where do you see us in 10 years?",
        options: ["Traveling the world", "In our dream house", "With a big family", "Still as in love as now"],
        answer: "Still as in love as now",
      },
    ],
    photo: {
      image: "images/bubu-dudu5.gif",
      title: "Our Future Together",
      loveQuote: "The plan: travel everywhere, argue about nothing, love each other anyway.",
      unlockMessage: "Building our dreams together... ⭐",
    },
  },
];

// ── STATE ────────────────────────────────────────────────────

const state = {
  screen: "home",          // "home" | "themes" | "quiz" | "unlock"
  quizThemeId: null,
  quizQuestion: 0,
  quizSelected: null,
  quizShowResult: false,
  quizIsCorrect: false,
  unlockPhoto: null,
  unlockShowQuote: false,
  unlockTimer1: null,
  unlockTimer2: null,
};

// ── STORAGE ──────────────────────────────────────────────────

function getCompleted() {
  try { return JSON.parse(localStorage.getItem("completed_themes") || "[]"); }
  catch { return []; }
}
function markCompleted(id) {
  const list = getCompleted();
  if (!list.includes(id)) { list.push(id); localStorage.setItem("completed_themes", JSON.stringify(list)); }
}
function getProgress(id) {
  return parseInt(localStorage.getItem(`theme_${id}_progress`) || "0", 10);
}
function setProgress(id, q) {
  localStorage.setItem(`theme_${id}_progress`, String(q));
}
function resetProgress(id) {
  localStorage.removeItem(`theme_${id}_progress`);
}

// ── AUDIO ────────────────────────────────────────────────────

function playSound(name, vol = 0.3) {
  try {
    const a = new Audio(`sounds/${name}.mp3`);
    a.volume = vol;
    a.play().catch(() => {});
  } catch {}
}

// ── NAVIGATE ────────────────────────────────────────────────

function showScreen(name) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  const el = document.getElementById(`screen-${name}`);
  if (el) el.classList.add("active");
  state.screen = name;
}

// ── HOME ─────────────────────────────────────────────────────

function renderHome() {
  showScreen("home");
}

// ── THEMES ───────────────────────────────────────────────────

function isUnlocked(id) {
  return id === 1 || getCompleted().includes(id - 1);
}

function renderThemes() {
  const completed = getCompleted();
  const total = THEMES.length;

  document.getElementById("progress-fill").style.width = `${(completed.length / total) * 100}%`;
  document.getElementById("progress-count").textContent = `${completed.length} / ${total}`;
  document.getElementById("progress-note").textContent = `📸 ${completed.length} / ${total} memories unlocked`;

  // ── Constantes de layout ────────────────────────────────
  // SW s'adapte à la largeur de l'écran :
  // sur mobile (<650px) → min 130px/étape → scroll horizontal
  // sur desktop         → étapes remplissent exactement l'écran
  const SW    = Math.max(130, Math.floor(window.innerWidth / THEMES.length));
  const NR    = 22;    // rayon du nœud (44px ⌀)
  const CARD_H = 108;  // hauteur des cartes
  const GAP   = 12;    // espace carte ↔ nœud
  const WAVE  = 56;    // amplitude verticale de la vague
  const Y_HIGH = CARD_H + GAP + NR;       // centre nœuds hauts  = 142
  const Y_LOW  = Y_HIGH + WAVE;           // centre nœuds bas    = 198
  const BOT_CARD_TOP = Y_LOW + NR + GAP;  // début cartes basses = 232
  const STRIP_H = BOT_CARD_TOP + CARD_H;  // hauteur totale      = 340
  const STRIP_W = SW * THEMES.length;     // largeur totale      = 650

  // Centre X de chaque étape
  const nodeX = i => Math.round((i + 0.5) * SW);
  const isHigh = i => i % 2 === 0;
  const nodeAbsY = i => isHigh(i) ? Y_HIGH : Y_LOW;

  // SVG du chemin ondulé
  const SVG_TOP = Y_HIGH - NR;   // 120
  const SVG_H   = (Y_LOW + NR) - SVG_TOP;  // 100
  const SYH = NR;               // Y haut dans SVG = 22
  const SYL = SVG_H - NR;       // Y bas  dans SVG = 78

  const xs = THEMES.map((_, i) => nodeX(i));
  const svgYs = THEMES.map((_, i) => isHigh(i) ? SYH : SYL);
  let pathD = `M ${xs[0]},${svgYs[0]}`;
  for (let i = 0; i < THEMES.length - 1; i++) {
    const mx = Math.round((xs[i] + xs[i+1]) / 2);
    pathD += ` C ${mx},${svgYs[i]} ${mx},${svgYs[i+1]} ${xs[i+1]},${svgYs[i+1]}`;
  }

  // Nœuds (divs absolus)
  const nodesHTML = THEMES.map((t, i) => {
    const done = completed.includes(t.id);
    const unlocked = isUnlocked(t.id);
    const cls = done ? "dot-done" : unlocked ? "dot-active" : "dot-locked";
    const label = done ? "✓" : unlocked ? t.emoji : "🔒";
    return `<div class="jh-node ${cls}" style="left:${nodeX(i) - NR}px;top:${nodeAbsY(i) - NR}px">${label}</div>`;
  }).join("");

  // Cartes (divs absolus)
  const cardsHTML = THEMES.map((t, i) => {
    const done = completed.includes(t.id);
    const unlocked = isUnlocked(t.id);
    const cc = done ? "bubu-card-done" : unlocked ? "bubu-card" : "bubu-card-locked";
    const badge = done
      ? `<span class="theme-badge done-badge">✓</span>`
      : !unlocked
      ? `<span class="theme-badge locked-badge">🔒</span>`
      : "";
    const prog = getProgress(t.id);
    const bar = (unlocked && !done)
      ? `<div class="theme-progress-bar"><div class="theme-progress-fill active-fill" style="width:${(prog / t.questions.length) * 100}%"></div></div>`
      : done
      ? `<div class="theme-progress-bar"><div class="theme-progress-fill done-fill" style="width:100%"></div></div>`
      : "";
    const cardTop  = isHigh(i) ? 0 : BOT_CARD_TOP;
    const cardLeft = i * SW + 5;
    return `
      <div class="jh-card ${cc}${!unlocked ? " locked" : ""}"
           style="left:${cardLeft}px;top:${cardTop}px;width:${SW - 10}px;height:${CARD_H}px"
           ${unlocked ? `data-action="open-theme" data-theme-id="${t.id}"` : ""}>
        <div class="jh-card-emoji${unlocked ? " bubu-breathe" : ""}">${unlocked ? t.emoji : "🔒"}</div>
        <div class="jh-card-title">${t.title}</div>
        ${badge}${bar}
      </div>`;
  }).join("");

  document.getElementById("themes-grid").innerHTML = `
    <div class="journey-scroll-wrap">
      <div class="journey-h-strip" style="width:${STRIP_W}px;height:${STRIP_H}px">
        <svg style="position:absolute;top:${SVG_TOP}px;left:0;width:${STRIP_W}px;height:${SVG_H}px;overflow:visible" aria-hidden="true">
          <path d="${pathD}" stroke="#FFD6C4" stroke-width="2.5" stroke-dasharray="7 5" fill="none" stroke-linecap="round"/>
        </svg>
        ${nodesHTML}
        ${cardsHTML}
      </div>
    </div>`;

  document.getElementById("completion-banner").style.display =
    completed.length === total ? "block" : "none";

  showScreen("themes");
}

// ── QUIZ ─────────────────────────────────────────────────────

function openTheme(id) {
  state.quizThemeId = id;
  state.quizQuestion = getProgress(id);
  state.quizSelected = null;
  state.quizShowResult = false;
  state.quizIsCorrect = false;
  renderQuiz();
}

function renderQuiz() {
  const theme = THEMES.find(t => t.id === state.quizThemeId);
  const q = theme.questions[state.quizQuestion];
  const total = theme.questions.length;
  const curr = state.quizQuestion;

  // Header
  document.getElementById("quiz-theme-emoji").textContent = theme.emoji;
  document.getElementById("quiz-theme-title").textContent = theme.title;

  // Dots
  document.getElementById("quiz-dots").innerHTML = Array.from({ length: total }).map((_, i) => {
    const cls = i < curr ? "past" : i === curr ? "current" : "future";
    return `<div class="dot ${cls}"></div>`;
  }).join("");

  // Card
  document.getElementById("quiz-emoji").textContent = theme.emoji;
  document.getElementById("quiz-meta").textContent = `Question ${curr + 1} / ${total}`;
  document.getElementById("quiz-question-text").textContent = q.question;

  // Options
  document.getElementById("quiz-options").innerHTML = q.options.map(opt => {
    let cls = "default-style";
    if (state.quizShowResult) {
      if (opt === q.answer) cls = "correct-style";
      else if (opt === state.quizSelected) cls = "wrong-style";
      else cls = "neutral-style";
    } else if (opt === state.quizSelected) {
      cls = "selected-style";
    }

    const checkmark = state.quizShowResult && opt === q.answer ? `<span>✓</span>` : "";
    const cross = state.quizShowResult && opt === state.quizSelected && opt !== q.answer ? `<span>✗</span>` : "";

    return `<button class="option-btn ${cls}" data-action="select-answer" data-answer="${escHtml(opt)}"
              ${state.quizShowResult ? "disabled" : ""}>
              <span>${escHtml(opt)}</span>${checkmark}${cross}
            </button>`;
  }).join("");

  // Result zone
  const resultZone = document.getElementById("quiz-result");
  if (state.quizShowResult) {
    const isLast = curr === total - 1;
    const btnLabel = state.quizIsCorrect
      ? (isLast ? "✨ Unlock the memory!" : "Next question →")
      : "Try again 💪";
    const btnClass = state.quizIsCorrect ? "btn-bubu" : "btn-dudu";
    resultZone.innerHTML = `
      <div class="result-zone bubu-fade-up">
        <p class="result-text ${state.quizIsCorrect ? "result-correct" : "result-wrong"}">
          ${state.quizIsCorrect ? "🎉 Perfect!" : "😅 Not quite!"}
        </p>
        <button class="${btnClass} w-full" data-action="continue-quiz" style="padding:12px 20px;font-size:1rem;">
          ${btnLabel}
        </button>
      </div>`;
    resultZone.style.display = "block";
  } else {
    resultZone.innerHTML = "";
    resultZone.style.display = "none";
  }

  showScreen("quiz");
}

function selectAnswer(answer) {
  if (state.quizShowResult) return;
  const theme = THEMES.find(t => t.id === state.quizThemeId);
  const q = theme.questions[state.quizQuestion];
  state.quizSelected = answer;
  state.quizIsCorrect = answer === q.answer;
  state.quizShowResult = true;
  playSound(state.quizIsCorrect ? "correct" : "wrong");
  renderQuiz();
}

function continueQuiz() {
  if (!state.quizIsCorrect) {
    state.quizSelected = null;
    state.quizShowResult = false;
    renderQuiz();
    return;
  }
  const theme = THEMES.find(t => t.id === state.quizThemeId);
  if (state.quizQuestion < theme.questions.length - 1) {
    state.quizQuestion++;
    setProgress(theme.id, state.quizQuestion);
    state.quizSelected = null;
    state.quizShowResult = false;
    renderQuiz();
  } else {
    markCompleted(theme.id);
    resetProgress(theme.id);
    openUnlock(theme.photo);
  }
}

// ── UNLOCK ───────────────────────────────────────────────────

function openUnlock(photo) {
  state.unlockPhoto = photo;
  state.unlockShowQuote = false;

  const el = document.getElementById("screen-unlock");
  document.getElementById("unlock-img").src = photo.image;
  document.getElementById("unlock-img").alt = photo.title;
  document.getElementById("unlock-title").textContent = `🧡 ${photo.title}`;
  document.getElementById("unlock-msg").textContent = photo.unlockMessage;
  document.getElementById("unlock-quote-text").textContent = `"${photo.loveQuote}"`;

  const quoteBlock = document.getElementById("unlock-quote-block");
  const continueBtn = document.getElementById("unlock-continue-btn");
  quoteBlock.style.display = "none";
  continueBtn.style.display = "none";

  el.classList.add("active");
  playSound("unlock", 0.5);

  if (state.unlockTimer1) clearTimeout(state.unlockTimer1);
  if (state.unlockTimer2) clearTimeout(state.unlockTimer2);

  state.unlockTimer1 = setTimeout(() => {
    quoteBlock.style.display = "block";
    quoteBlock.classList.remove("bubu-fade-up");
    void quoteBlock.offsetWidth; // reflow
    quoteBlock.classList.add("bubu-fade-up");
    continueBtn.style.display = "inline-flex";
    continueBtn.classList.remove("bubu-fade-up");
    void continueBtn.offsetWidth;
    continueBtn.classList.add("bubu-fade-up");
  }, 1500);

  state.unlockTimer2 = setTimeout(() => closeUnlock(), 8000);
}

function closeUnlock() {
  if (state.unlockTimer1) clearTimeout(state.unlockTimer1);
  if (state.unlockTimer2) clearTimeout(state.unlockTimer2);
  document.getElementById("screen-unlock").classList.remove("active");
  renderThemes();
}

// ── SURPRISE ─────────────────────────────────────────────────

function openSurprise() {
  document.getElementById("surprise-q-state").style.display = "block";
  document.getElementById("surprise-reveal-state").style.display = "none";
  showScreen("surprise");
}

function revealSurprise() {
  document.getElementById("surprise-q-state").style.display = "none";
  document.getElementById("surprise-reveal-state").style.display = "block";
  playSound("unlock", 0.3);
}

// ── EVENT DELEGATION ─────────────────────────────────────────

document.addEventListener("click", e => {
  const el = e.target.closest("[data-action]");
  if (!el) return;
  const action = el.dataset.action;

  if (action === "go-themes") renderThemes();
  else if (action === "go-home") renderHome();
  else if (action === "go-surprise") openSurprise();
  else if (action === "reveal-surprise") revealSurprise();
  else if (action === "open-theme") openTheme(parseInt(el.dataset.themeId, 10));
  else if (action === "select-answer") selectAnswer(el.dataset.answer);
  else if (action === "continue-quiz") continueQuiz();
  else if (action === "close-unlock") closeUnlock();
  else if (action === "back-from-quiz") {
    showScreen("themes");
    renderThemes();
  }
});

// ── PARTICLES ────────────────────────────────────────────────

function spawnParticles() {
  const leftParticles = [
    { top: "-20px", left: "50%", ml: "-8px", delay: "0s",   sym: "💛", cls: "bubu-heart"  },
    { top: "-12px", right: "-8px",            delay: "0.5s", sym: "🌸", cls: "bubu-flower" },
    { top: "30px",  left: "-16px",            delay: "1.0s", sym: "💕", cls: "bubu-heart"  },
    { top: "-8px",  left: "-10px",            delay: "1.6s", sym: "🌷", cls: "bubu-flower" },
    { top: "55px",  right: "-14px",           delay: "2.1s", sym: "🧡", cls: "bubu-heart"  },
    { top: "-22px", right: "16px",            delay: "0.9s", sym: "🌼", cls: "bubu-flower" },
  ];
  const rightParticles = [
    { top: "-20px", right: "50%", mr: "-8px", delay: "0.3s", sym: "💗", cls: "bubu-heart"  },
    { top: "-12px", left: "-8px",              delay: "0.8s", sym: "🌸", cls: "bubu-flower" },
    { top: "30px",  right: "-16px",            delay: "1.3s", sym: "💛", cls: "bubu-heart"  },
    { top: "-8px",  right: "-10px",            delay: "1.9s", sym: "🌷", cls: "bubu-flower" },
    { top: "55px",  left: "-14px",             delay: "2.4s", sym: "💕", cls: "bubu-heart"  },
    { top: "-22px", left: "16px",              delay: "1.1s", sym: "🌼", cls: "bubu-flower" },
  ];

  function buildParticles(list, container) {
    list.forEach(p => {
      const span = document.createElement("span");
      span.className = `particle ${p.cls}`;
      span.textContent = p.sym;
      span.style.top = p.top;
      if (p.left  !== undefined) span.style.left = p.left;
      if (p.right !== undefined) span.style.right = p.right;
      if (p.ml    !== undefined) span.style.marginLeft = p.ml;
      if (p.mr    !== undefined) span.style.marginRight = p.mr;
      span.style.animationDelay = p.delay;
      container.appendChild(span);
    });
  }

  const leftContainer = document.getElementById("particles-left");
  const rightContainer = document.getElementById("particles-right");
  if (leftContainer)  buildParticles(leftParticles, leftContainer);
  if (rightContainer) buildParticles(rightParticles, rightContainer);
}

// ── UTILS ────────────────────────────────────────────────────

function escHtml(str) {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

// ── INIT ─────────────────────────────────────────────────────

document.addEventListener("DOMContentLoaded", () => {
  spawnParticles();
  renderHome();
});
