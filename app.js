const fallbackQuestions = [
  {
    id: 1,
    prompt:
      "En virksomhed betaler 15.000 kr. på et lån. 6.000 kr. er renter, mens resten reducerer den gæld virksomheden skylder banken. Hvad kaldes den del af betalingen, der reducerer gælden?",
    correctAnswer: "Afdrag",
    options: ["Afdrag", "Ydelse", "Restgæld", "Afdragsfrihed", "Hovedstol"],
    explanation: "Afdrag er den del af betalingen, der reducerer selve gælden.",
    difficulty: "let",
  },
  {
    id: 2,
    prompt:
      "En virksomhed optager et lån på 500.000 kr., men får kun udbetalt 495.000 kr., fordi banken fratrækker gebyrer ved oprettelsen af lånet. Hvad kaldes det beløb, virksomheden faktisk får udbetalt?",
    correctAnswer: "Provenu",
    options: ["Provenu", "Hovedstol", "Stiftelsesomkostninger", "Restgæld", "Ydelse"],
    explanation: "Provenu er det beløb, der faktisk kommer til udbetaling efter fradrag.",
    difficulty: "let",
  },
  {
    id: 3,
    prompt:
      "Et lån betales tilbage med 8.000 kr. pr. måned i hele lånets løbetid. I starten er renterne en stor del af beløbet, men senere udgør afdragene en større del. Hvilken låntype passer bedst?",
    correctAnswer: "Annuitetslån",
    options: ["Annuitetslån", "Serielån", "Stående lån", "Ydelse", "Afdragsfrihed"],
    explanation:
      "Ved et annuitetslån er den samlede ydelse typisk konstant, mens renteandelen falder og afdragsandelen stiger over tid.",
    difficulty: "mellem",
  },
  {
    id: 4,
    prompt:
      "To lån har begge en nominel rente på 4 %, men det ene har højere gebyrer og er derfor reelt dyrere pr. år. Hvilket begreb bruges til at sammenligne lånenes samlede årlige omkostning i én procent?",
    correctAnswer: "Effektiv rente / ÅOP",
    options: [
      "Effektiv rente / ÅOP",
      "Nominel rente",
      "Rentesats",
      "Kalkulationsrente",
      "Bidragssats",
      "Stiftelsesomkostninger",
    ],
    explanation:
      "Effektiv rente eller ÅOP samler rente og øvrige omkostninger i én årlig procentsats.",
    difficulty: "mellem",
  },
  {
    id: 5,
    prompt:
      "En virksomhed optager et lån på 1.000.000 kr. Beløbet skal tilbagebetales over flere år gennem afdrag. Hvad kaldes selve det oprindelige lånebeløb?",
    correctAnswer: "Hovedstol",
    options: ["Hovedstol", "Provenu", "Restgæld", "Afdrag", "Løbetid"],
    explanation: "Hovedstolen er det oprindelige lånebeløb.",
    difficulty: "let",
  },
  {
    id: 6,
    prompt:
      "En virksomhed betaler kun renter hvert år på sit lån. Først ved udløb om 5 år betales hele lånebeløbet tilbage på én gang. Hvilken låntype er der tale om?",
    correctAnswer: "Stående lån",
    options: ["Stående lån", "Annuitetslån", "Serielån", "Afdragsfrihed", "Løbetid"],
    explanation:
      "Ved et stående lån betales hovedstolen først tilbage ved lånets udløb, mens der løbende betales renter.",
    difficulty: "mellem",
  },
  {
    id: 7,
    prompt:
      "En virksomhed optager et lån den 1. januar 2026, og aftalen siger, at lånet skal være fuldt tilbagebetalt den 1. januar 2036. Hvilket begreb beskriver denne tidsperiode?",
    correctAnswer: "Løbetid",
    options: ["Løbetid", "Ydelse", "Hovedstol", "Restgæld", "Afdragsfrihed"],
    explanation:
      "Løbetid er den samlede periode fra lånet optages, til det er tilbagebetalt.",
    difficulty: "let",
  },
  {
    id: 8,
    prompt:
      "En bank oplyser, at renten på et lån er 4 %. Denne procent angiver prisen for at låne penge, men tager ikke højde for gebyrer og andre låneomkostninger. Hvad kaldes denne rente?",
    correctAnswer: "Nominel rente",
    options: [
      "Nominel rente",
      "Effektiv rente / ÅOP",
      "Rentesats",
      "Bidragssats",
      "Kalkulationsrente",
    ],
    explanation:
      "Nominel rente er den oplyste rente uden gebyrer og øvrige omkostninger.",
    difficulty: "let",
  },
  {
    id: 9,
    prompt:
      "En virksomhed betaler hver måned 12.000 kr. på et lån. Beløbet består dels af betaling for at låne pengene og dels af en nedbringelse af gælden. Hvad kaldes den samlede betaling?",
    correctAnswer: "Ydelse",
    options: ["Ydelse", "Afdrag", "Provenu", "Restgæld", "Nominel rente"],
    explanation:
      "Ydelsen er den samlede betaling pr. termin og består typisk af renter og afdrag.",
    difficulty: "let",
  },
  {
    id: 10,
    prompt:
      "På et lån betaler man hvert kvartal præcis 25.000 kr. i afdrag. I starten er den samlede betaling høj, men den falder over tid, fordi renteudgiften bliver mindre. Hvilken låntype er det?",
    correctAnswer: "Serielån",
    options: ["Serielån", "Annuitetslån", "Stående lån", "Afdrag", "Ydelse"],
    explanation:
      "Ved et serielån er afdraget konstant, mens den samlede ydelse falder over tid, fordi rentebetalingen bliver mindre.",
    difficulty: "mellem",
  },
];

const customers = [
  {
    id: "grethe",
    name: "Grethe Holm",
    role: "Butiksejer, der vil have styr på butikkens lån og betalinger",
    avatar: "🧾",
    mood: "Vil have et klart og kontant svar",
    quote: "Jeg skal bruge det rigtige ord, ikke et langt banksvar.",
    accessory: "læsebriller og mappeclips",
    palette: {
      skin: "#f2c8a0",
      hair: "#7a4d2a",
      jacket: "#b7672a",
      shirt: "#f5f0df",
      accent: "#8c3c1d",
    },
  },
  {
    id: "mikael",
    name: "Mikael Voss",
    role: "Iværksætter, der jonglerer lån, likviditet og investorer",
    avatar: "💼",
    mood: "Taler hurtigt og forventer præcise tal",
    quote: "Hvis beløbet ikke passer, får jeg tre opfølgende spørgsmål med det samme.",
    accessory: "kaffekop og regneark",
    palette: {
      skin: "#f1c39a",
      hair: "#2e3445",
      jacket: "#35658a",
      shirt: "#eff5f8",
      accent: "#f0a534",
    },
  },
  {
    id: "asta",
    name: "Asta Bendix",
    role: "Økonomichef, der retter upræcise begreber hurtigere end andre retter kommaer",
    avatar: "📊",
    mood: "Forventer præcision og nul gætværk",
    quote: "Hvis begrebet er forkert, falder resten af forklaringen også fra hinanden.",
    accessory: "stram knold og budgetmappe",
    palette: {
      skin: "#d9a178",
      hair: "#463226",
      jacket: "#3b5a51",
      shirt: "#f3ecde",
      accent: "#d5c06b",
    },
  },
  {
    id: "ali",
    name: "Ali Rahbek",
    role: "Lagerchef, der gerne vil forstå banksprog uden at drukne i det",
    avatar: "📦",
    mood: "Utålmodig, men oprigtigt nysgerrig",
    quote: "Sig det, så jeg kan forklare det videre uden at lyde som en brochure.",
    accessory: "kasket og fragtpapirer",
    palette: {
      skin: "#d79c72",
      hair: "#1f2026",
      jacket: "#64743e",
      shirt: "#f7eede",
      accent: "#ce7432",
    },
  },
  {
    id: "signe",
    name: "Signe Tarp",
    role: "Caféejer med vækstplaner, mel på fingrene og styr på driften",
    avatar: "☕",
    mood: "Optimistisk, men fast besluttet på at forstå tallene",
    quote: "Jeg vil gerne lære det rigtigt, så jeg også kan forklare det videre til min investor.",
    accessory: "muffinkrummer og notesbog",
    palette: {
      skin: "#f0c9a8",
      hair: "#8b5439",
      jacket: "#855974",
      shirt: "#fff8ea",
      accent: "#e1a84d",
    },
  },
  {
    id: "bjarne",
    name: "Bjarne Lund",
    role: "Landmand, der foretrækker rolige forklaringer og klare aftaler",
    avatar: "🚜",
    mood: "Rolig, så længe tallene opfører sig ordentligt",
    quote: "Hvis lånet er til at forstå, er jeg til at samarbejde med.",
    accessory: "arbejdshat og jord på støvlerne",
    palette: {
      skin: "#d7a47a",
      hair: "#6d5a4a",
      jacket: "#74643a",
      shirt: "#efe4c8",
      accent: "#b47428",
    },
  },
];

const caseStoryByQuestionId = {
  1: {
    customerId: "grethe",
    headline: "Grethe gennemgår butikkens lånebetaling og vil vide, hvilken del der faktisk gør gælden mindre.",
    urgency: "Hun skal ringe tilbage til sin revisor med det korrekte fagord.",
    memo: "Find den del af betalingen, der nedbringer selve gælden og ikke bare dækker renter.",
  },
  2: {
    customerId: "mikael",
    headline: "Mikael har optaget et virksomhedslån og vil vide, hvad der faktisk bliver sat ind på kontoen efter gebyrer.",
    urgency: "Han skal sende det rigtige beløb videre til sin investor i dag.",
    memo: "Se på beløbet efter fradrag og ikke på hele lånets størrelse.",
  },
  3: {
    customerId: "asta",
    headline: "Asta sidder med virksomhedens afdragsplan og vil have den præcise låntype på plads før budgetmødet.",
    urgency: "Hun godkender ikke planen, før begrebet er korrekt.",
    memo: "Det er lånetypen med samme samlede betaling pr. termin, mens fordelingen ændrer sig over tid.",
  },
  4: {
    customerId: "ali",
    headline: "Ali sammenligner to lån og tror, de er lige dyre, fordi den nominelle rente er den samme.",
    urgency: "Han vil vælge rigtigt, før virksomheden binder sig til det dyreste lån.",
    memo: "Find begrebet, der samler både rente og øvrige omkostninger i én procentsats.",
  },
  5: {
    customerId: "signe",
    headline: "Signe forbereder et møde om caféens finansiering og mangler ordet for selve det oprindelige lånebeløb.",
    urgency: "Hun vil lyde skarp, når hun forklarer lånet til sin investor.",
    memo: "Det handler om startbeløbet på lånet, før der bliver betalt afdrag.",
  },
  6: {
    customerId: "bjarne",
    headline: "Bjarne vil forstå en låneaftale, hvor han kun betaler renter undervejs og hele lånebeløbet til sidst.",
    urgency: "Han vil være helt sikker på låntypen, før han skriver under.",
    memo: "Se efter lånetypen, hvor hovedstolen først betales tilbage ved udløb.",
  },
  7: {
    customerId: "grethe",
    headline: "Grethe peger på datoerne i kontrakten og spørger, hvad perioden fra start til fuld tilbagebetaling hedder.",
    urgency: "Hun vil skrive det korrekt ind i butikkens planlægning.",
    memo: "Find begrebet for hele tidsperioden fra lånet optages, til det er betalt ud.",
  },
  8: {
    customerId: "mikael",
    headline: "Mikael stirrer på '4 %' i lånetilbuddet og vil vide, hvad den rente hedder, når gebyrerne ikke tælles med.",
    urgency: "Han blander den hele tiden sammen med de samlede låneomkostninger.",
    memo: "Det er den oplyste rente alene, uden gebyrer og andre omkostninger.",
  },
  9: {
    customerId: "asta",
    headline: "Asta vil have det præcise navn på hele den månedlige betaling på virksomhedens lån.",
    urgency: "Hun accepterer ikke, at hele beløbet bliver kaldt afdrag.",
    memo: "Se efter ordet for den samlede terminbetaling, som typisk består af renter og afdrag.",
  },
  10: {
    customerId: "ali",
    headline: "Ali gennemgår en afdragsplan med faste afdrag pr. termin, men en samlet betaling der bliver mindre med tiden.",
    urgency: "Han vil kunne forklare lånetypen videre uden at gætte.",
    memo: "Find låntypen med konstant afdrag og faldende samlet ydelse over tid.",
  },
};

const difficultyPresets = {
  rolig: {
    label: "Rolig ekspedition",
    totalTime: 420,
    speedWindow: 14,
    description: "Mere luft mellem sagerne og tid til at læse dem ordentligt.",
  },
  kontortid: {
    label: "Kontortid",
    totalTime: 300,
    speedWindow: 11,
    description: "Standardkaos. Nok tid til at tænke, men ikke til at filosofere.",
  },
  panik: {
    label: "Fredag kl. 15.57",
    totalTime: 120,
    speedWindow: 8,
    description: "Køen vokser, printeren knirker, og alle vil have svar nu.",
  },
};

const soundHooks = {
  correct: null,
  wrong: null,
  next: null,
};

const app = document.querySelector("#app");

const state = {
  gameStatus: "loading",
  allQuestions: [],
  questions: [],
  difficulty: "kontortid",
  currentQuestionIndex: 0,
  score: 0,
  correctCount: 0,
  streak: 0,
  bestStreak: 0,
  timeLeft: difficultyPresets.kontortid.totalTime,
  totalTime: difficultyPresets.kontortid.totalTime,
  speedWindow: difficultyPresets.kontortid.speedWindow,
  selectedAnswer: null,
  showFeedback: false,
  feedback: null,
  questionStartedAt: 0,
  timerId: null,
  dataMode: "ukendt",
};

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function shuffleArray(list) {
  const clone = [...list];

  for (let index = clone.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [clone[index], clone[swapIndex]] = [clone[swapIndex], clone[index]];
  }

  return clone;
}

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function getCurrentQuestion() {
  return state.questions[state.currentQuestionIndex];
}

function getCustomerForQuestion(questionId) {
  const story = caseStoryByQuestionId[questionId];

  if (story?.customerId) {
    const matchedCustomer = customers.find((customer) => customer.id === story.customerId);

    if (matchedCustomer) {
      return matchedCustomer;
    }
  }

  return customers[(questionId - 1 + customers.length) % customers.length];
}

function getCaseStory(questionId) {
  return (
    caseStoryByQuestionId[questionId] || {
      headline: "En kunde vil have et præcist svar før kaffepausen forsvinder.",
      urgency: "Alle i køen lytter nu med.",
      memo: "Vælg det skarpeste finansbegreb.",
    }
  );
}

function getDifficultyLabel(value) {
  const labels = {
    let: "Let sag",
    mellem: "Mellemsvær sag",
    svaer: "Svær sag",
  };

  return labels[value] || value;
}

function getQuestionNarrative(question) {
  const story = getCaseStory(question.id);

  return {
    scene: story.headline,
    urgency: story.urgency,
    clue: story.memo,
  };
}

function normalizeQuestions(questions) {
  const normalized = questions.filter((question) => {
    if (!question || typeof question !== "object") {
      return false;
    }

    if (!question.prompt || !question.correctAnswer || !Array.isArray(question.options)) {
      return false;
    }

    const uniqueOptions = [...new Set(question.options)];
    return (
      uniqueOptions.length >= 4 &&
      uniqueOptions.length <= 6 &&
      uniqueOptions.includes(question.correctAnswer)
    );
  });

  return normalized.map((question) => ({
    ...question,
    options: [...new Set(question.options)],
  }));
}

function getRank(score) {
  if (score >= 1300) {
    return "Finanschef";
  }

  if (score >= 800) {
    return "Rådgiver";
  }

  return "Praktikant";
}

function getProgressPercentage() {
  if (!state.questions.length) {
    return 0;
  }

  return Math.round((state.currentQuestionIndex / state.questions.length) * 100);
}

function getTimerPercentage() {
  if (!state.totalTime) {
    return 0;
  }

  return Math.max(0, Math.round((state.timeLeft / state.totalTime) * 100));
}

function getAnswerHint(option) {
  const hints = {
    Afdrag: "Reducerer selve gælden",
    Provenu: "Beløbet der faktisk udbetales",
    Annuitetslån: "Samme ydelse, skiftende fordeling",
    "Effektiv rente / ÅOP": "Rente plus omkostninger samlet",
    Hovedstol: "Det oprindelige lånebeløb",
    "Stående lån": "Renter løbende, hovedstol til sidst",
    Løbetid: "Perioden fra start til slut",
    "Nominel rente": "Kun den oplyste rente",
    Ydelse: "Hele betalingen pr. termin",
    Serielån: "Fast afdrag, faldende samlet betaling",
    Afdragsfrihed: "Pause i afdragene",
    Restgæld: "Det man stadig skylder",
    Kalkulationsrente: "Bruges typisk i investeringer",
    Stiftelsesomkostninger: "Gebyrer ved oprettelse",
    Rentesats: "Generelt ord for renteniveau",
    Bidragssats: "Løbende bidrag på visse lån",
  };

  return hints[option] || "Næsten plausibelt kontorsprog";
}

function playSound(key) {
  if (!soundHooks[key]) {
    return;
  }

  soundHooks[key].play();
}

function renderPortrait(customer) {
  const { palette } = customer;

  return `
    <div
      class="portrait"
      style="--skin:${palette.skin}; --hair:${palette.hair}; --jacket:${palette.jacket}; --shirt:${palette.shirt}; --accent:${palette.accent};"
      aria-hidden="true"
    >
      <div class="portrait-pin">${customer.avatar}</div>
      <div class="portrait-head">
        <div class="portrait-hair"></div>
        <div class="portrait-face">
          <span class="portrait-eye left"></span>
          <span class="portrait-eye right"></span>
          <span class="portrait-nose"></span>
          <span class="portrait-mouth"></span>
        </div>
      </div>
      <div class="portrait-body">
        <div class="portrait-collar"></div>
        <div class="portrait-tie"></div>
      </div>
    </div>
  `;
}

async function loadQuestions() {
  try {
    const response = await fetch("./data/questions.json", { cache: "no-store" });

    if (!response.ok) {
      throw new Error(`Kunne ikke hente spørgsmål: ${response.status}`);
    }

    const questions = normalizeQuestions(await response.json());

    if (!questions.length) {
      throw new Error("Spørgsmålsfilen var tom eller ugyldig.");
    }

    state.dataMode = "json";
    return questions;
  } catch (error) {
    state.dataMode = "fallback";
    return normalizeQuestions(fallbackQuestions);
  }
}

function clearTimer() {
  if (state.timerId) {
    window.clearInterval(state.timerId);
    state.timerId = null;
  }
}

function startTimer() {
  clearTimer();

  state.timerId = window.setInterval(() => {
    if (state.gameStatus !== "playing") {
      return;
    }

    state.timeLeft = Math.max(0, state.timeLeft - 1);

    if (state.timeLeft === 0) {
      handleTimeOut();
      return;
    }

    render();
  }, 1000);
}

function prepareQuestions(rawQuestions) {
  return shuffleArray(rawQuestions).map((question) => ({
    ...question,
    options: shuffleArray(question.options),
  }));
}

function setDifficulty(value) {
  state.difficulty = value;
  state.totalTime = difficultyPresets[value].totalTime;
  state.timeLeft = difficultyPresets[value].totalTime;
  state.speedWindow = difficultyPresets[value].speedWindow;
  render();
}

function beginGame() {
  state.questions = prepareQuestions(state.allQuestions);
  state.currentQuestionIndex = 0;
  state.score = 0;
  state.correctCount = 0;
  state.streak = 0;
  state.bestStreak = 0;
  state.selectedAnswer = null;
  state.showFeedback = false;
  state.feedback = null;
  state.gameStatus = "playing";
  state.totalTime = difficultyPresets[state.difficulty].totalTime;
  state.timeLeft = difficultyPresets[state.difficulty].totalTime;
  state.speedWindow = difficultyPresets[state.difficulty].speedWindow;
  state.questionStartedAt = Date.now();
  render();
  startTimer();
}

function calculateSpeedBonus() {
  const elapsedSeconds = (Date.now() - state.questionStartedAt) / 1000;
  const ratio = Math.max(0, 1 - elapsedSeconds / state.speedWindow);
  return Math.round(ratio * 50);
}

function getCorrectTitle(streak) {
  if (streak >= 4) {
    return "Kontorflow!";
  }

  if (streak >= 2) {
    return "Pletskud!";
  }

  return "Godkendt!";
}

function getWrongTitle(correctAnswer) {
  const titles = [
    `Nej tak. Det var ${correctAnswer}.`,
    "Forkert mappe!",
    "Afvist ved skranken!",
  ];

  return titles[state.currentQuestionIndex % titles.length];
}

function getCustomerReaction(customer, isCorrect) {
  if (isCorrect) {
    return `${customer.name} nikker og tager mappen med et sjældent glimt af respekt.`;
  }

  return `${customer.name} løfter øjenbrynene, som om du lige kaldte en ydelse for noget fra kantinen.`;
}

function handleAnswer(answer) {
  if (state.gameStatus !== "playing" || state.showFeedback) {
    return;
  }

  const question = getCurrentQuestion();
  const isCorrect = answer === question.correctAnswer;
  const speedBonus = isCorrect ? calculateSpeedBonus() : 0;
  const nextStreak = isCorrect ? state.streak + 1 : 0;
  const streakBonus = isCorrect && nextStreak >= 2 ? Math.min(75, (nextStreak - 1) * 15) : 0;
  const delta = isCorrect ? 100 + speedBonus + streakBonus : -25;

  state.selectedAnswer = answer;
  state.showFeedback = true;
  state.score = Math.max(0, state.score + delta);

  if (isCorrect) {
    state.correctCount += 1;
    state.streak = nextStreak;
    state.bestStreak = Math.max(state.bestStreak, nextStreak);
    playSound("correct");
  } else {
    state.streak = 0;
    playSound("wrong");
  }

  state.feedback = {
    isCorrect,
    correctAnswer: question.correctAnswer,
    selectedAnswer: answer,
    explanation: question.explanation,
    delta,
    title: isCorrect ? getCorrectTitle(nextStreak) : getWrongTitle(question.correctAnswer),
    copy: isCorrect
      ? "Sagen gled gennem skranken uden dramatik. Den beslutning sad lige i skabet."
      : "Det lød næsten rigtigt, men kreditmappen vender tommelfingeren nedad.",
    reaction: getCustomerReaction(getCustomerForQuestion(question.id), isCorrect),
  };

  render();
}

function handleTimeOut() {
  clearTimer();

  if (state.gameStatus !== "playing" || state.showFeedback) {
    state.gameStatus = "ended";
    render();
    return;
  }

  const question = getCurrentQuestion();
  state.showFeedback = true;
  state.selectedAnswer = null;
  state.streak = 0;
  state.feedback = {
    isCorrect: false,
    correctAnswer: question.correctAnswer,
    selectedAnswer: "Tiden løb ud",
    explanation: `${question.explanation} Banken lukkede klappen, før du nåede at svare.`,
    delta: 0,
    title: "Lukketid!",
    copy: "Kunderne banker stadig på glasset, men arbejdsdagen er slut.",
    reaction: `${getCustomerForQuestion(question.id).name} ser på uret og på dig i præcis den rækkefølge.`,
  };

  render();
}

function goToNextQuestion() {
  if (!state.showFeedback) {
    return;
  }

  if (state.timeLeft === 0 || state.currentQuestionIndex >= state.questions.length - 1) {
    finishGame();
    return;
  }

  state.currentQuestionIndex += 1;
  state.selectedAnswer = null;
  state.showFeedback = false;
  state.feedback = null;
  state.questionStartedAt = Date.now();
  playSound("next");
  render();
}

function finishGame() {
  clearTimer();
  state.gameStatus = "ended";
  state.showFeedback = false;
  render();
}

function resetToStart() {
  clearTimer();
  state.gameStatus = "start";
  state.questions = [];
  state.currentQuestionIndex = 0;
  state.selectedAnswer = null;
  state.showFeedback = false;
  state.feedback = null;
  state.timeLeft = difficultyPresets[state.difficulty].totalTime;
  render();
}

function renderStartScreen() {
  const difficultyMarkup = Object.entries(difficultyPresets)
    .map(
      ([key, preset]) => `
        <label class="difficulty-option">
          <input type="radio" name="difficulty" value="${key}" ${state.difficulty === key ? "checked" : ""} />
          <span class="difficulty-label">
              <strong>${escapeHtml(preset.label)} | ${Math.round(preset.totalTime / 60)} min</strong>
            <span>${escapeHtml(preset.description)}</span>
          </span>
        </label>
      `
    )
    .join("");

  return `
    <section class="screen">
      <div class="screen-inner hero-layout">
        <div class="hero-copy">
          <span class="title-tag">Bankkontoret // Stempelvagten</span>
          <h1>Sæt stempel på sagerne<br />før køen eksploderer</h1>
          <p>
            Du er ny i filialen, printeren hoster, og kunderne vil have præcise finansbegreber nu.
            Vælg det rigtige danske finansudtryk, hold din stime i live, og undgå at blive kendt som
            personen der forvekslede <strong>ydelse</strong> med <strong>afdrag</strong> foran hele afdelingen.
          </p>
          <div class="hero-callout">
            <span>10 finanssager</span>
            <span>4-6 svarmuligheder</span>
            <span>Tempo, score og stimer</span>
          </div>
          <div class="button-row hero-actions">
            <button class="primary-button" data-action="start-game">Start vagten</button>
            <button class="secondary-button" data-action="show-rules">Sådan spiller du</button>
          </div>
        </div>

        <div class="hero-side">
          <section class="intro-card">
            <span class="badge">Dagens briefing</span>
            <h2>Filialchefens besked</h2>
            <p>
                "Hold hovedet koldt, hold styr på begreberne, og få kunderne sikkert gennem skranken. Hvis nogen spørger
                efter kaffe, så sig at den er under kreditvurdering."
            </p>
          </section>

          <section class="selector-panel">
            <h2>Vælg kontor-tempo</h2>
            <p class="screen-subtitle">10 sager. Ét svar ad gangen. Hurtige og korrekte beslutninger giver bonus.</p>
              <div class="difficulty-grid">${difficultyMarkup}</div>
          </section>

          <section class="ledger-card">
            <h2>Hvad giver point?</h2>
              <div class="ledger-list">
                <div class="ledger-item"><strong>Korrekt svar</strong><span>+100 point</span></div>
                <div class="ledger-item"><strong>Hurtigt svar</strong><span>Op til +50 point</span></div>
                <div class="ledger-item"><strong>Stimebonus</strong><span>Bygger op ved flere rigtige i træk</span></div>
                <div class="ledger-item"><strong>Forkert svar</strong><span>-25 point og stime nulstilles</span></div>
              </div>
          </section>
        </div>
      </div>
    </section>
  `;
}

function renderHelpScreen() {
  return `
    <section class="screen">
      <div class="screen-inner hero-layout">
        <div class="hero-copy">
          <span class="title-tag">Mini-spil // Regler</span>
          <h1>Sådan overlever du skranken</h1>
          <p>
            Hver kunde kommer med en kort lånesag. Din opgave er at vælge det mest præcise finansbegreb
            blandt flere fristende, men forkerte svar. Det er ikke nok at være næsten rigtig på banktid.
          </p>
          <div class="button-row">
            <button class="primary-button" data-action="start-game">Start vagten</button>
            <button class="secondary-button" data-action="back-start">Tilbage</button>
          </div>
        </div>
        <section class="howto-card">
          <h2>Tre hurtige regler</h2>
          <ol>
            <li>Læs sagen, vælg det bedste fagbegreb, og klik før timeren løber ud.</li>
            <li>Efter hvert svar ser du facit og en kort forklaring, før næste kunde kommer frem.</li>
            <li>Brug gerne tasterne 1-6 til svar og Enter for at gå videre efter feedback.</li>
          </ol>
          <p class="footer-note">
            Datakilde: ${state.dataMode === "json" ? "læst fra data/questions.json" : "indbygget fallback, så spillet også virker direkte fra HTML-filen"}.
          </p>
        </section>
      </div>
    </section>
  `;
}

function renderFeedbackPanel() {
  const feedback = state.feedback;
  const buttonLabel =
    state.timeLeft === 0 || state.currentQuestionIndex >= state.questions.length - 1
      ? "Se resultat"
      : "Næste kunde";

  return `
    <section class="feedback-panel ${feedback.isCorrect ? "is-correct" : "is-wrong"}" aria-live="assertive">
      <div class="stamp ${feedback.isCorrect ? "stamp-good" : "stamp-bad"}">
        <span class="stamp-text">${feedback.isCorrect ? "Godkendt" : "Afvist"}</span>
      </div>
      <h3 class="feedback-title">${feedback.title}</h3>
      <p class="feedback-copy">${feedback.copy}</p>
      <div class="feedback-facts">
        <div class="fact-row"><strong>Dit svar</strong><span>${escapeHtml(feedback.selectedAnswer ?? "Ingen valgt")}</span></div>
        <div class="fact-row"><strong>Korrekt svar</strong><span>${escapeHtml(feedback.correctAnswer)}</span></div>
        <div class="fact-row"><strong>Forklaring</strong><span>${escapeHtml(feedback.explanation)}</span></div>
        <div class="fact-row"><strong>Point denne sag</strong><span>${feedback.delta >= 0 ? "+" : ""}${feedback.delta}</span></div>
      </div>
      <p class="feedback-reaction">${escapeHtml(feedback.reaction)}</p>
      <div class="feedback-row">
        <button class="feedback-button primary" data-action="next-question">${buttonLabel}</button>
        <button class="feedback-button" data-action="back-start">Afslut vagt</button>
      </div>
    </section>
  `;
}

function renderGameScreen() {
  const question = getCurrentQuestion();
  const customer = getCustomerForQuestion(question.id);
  const narrative = getQuestionNarrative(question);
  const timerPercentage = getTimerPercentage();
  const feedbackMarkup = state.showFeedback ? renderFeedbackPanel() : "";

  return `
      <section class="game-shell">
        <header class="hud">
          <div class="hud-grid">
            <div class="hud-item hud-score">
              <span class="hud-label">Score</span>
              <span class="hud-number">${state.score}</span>
            </div>
            <div class="hud-item hud-streak">
              <span class="hud-label">Stime</span>
              <span class="hud-number">${state.streak}</span>
            </div>
            <div class="hud-item hud-time">
              <span class="hud-label">Tid tilbage</span>
              <span class="hud-number">${formatTime(state.timeLeft)}</span>
            </div>
            <div class="hud-item hud-progress">
              <span class="hud-label">Fremskridt</span>
              <span class="hud-number">${state.currentQuestionIndex + 1}/${state.questions.length}</span>
            </div>
          </div>
        <div class="timer-bar" aria-hidden="true">
          <div class="timer-fill" style="width: ${timerPercentage}%"></div>
        </div>
      </header>

        <section class="screen">
          <div class="screen-inner game-board">
            <aside class="customer-card">
              <span class="badge">Kunde ved skranken</span>
              <div class="customer-header">
                ${renderPortrait(customer)}
              <div>
                <h2 class="customer-name">${escapeHtml(customer.name)}</h2>
                <div class="customer-role">${escapeHtml(customer.role)}</div>
              </div>
              </div>
              <p class="customer-quote">"${escapeHtml(customer.quote)}"</p>
              <div class="customer-meta">
                <div class="meta-row"><strong>Humør</strong><span>${escapeHtml(customer.mood)}</span></div>
                <div class="meta-row"><strong>Kendetegn</strong><span>${escapeHtml(customer.accessory)}</span></div>
                <div class="meta-row"><strong>Sagsniveau</strong><span>${escapeHtml(getDifficultyLabel(question.difficulty))}</span></div>
                <div class="meta-row"><strong>Kontorstatus</strong><span>${getProgressPercentage()} % af bunken gennemgået</span></div>
              </div>
          </aside>

          <section class="case-card">
            <div class="case-header">
              <div>
                <span class="file-label">Sag #${String(question.id).padStart(2, "0")}</span>
                <h2 class="screen-title">Hvilket begreb passer bedst?</h2>
              </div>
                <div class="summary-label">Vælg én præcis term</div>
              </div>
              <section class="story-strip" aria-label="Sagskontekst">
                <div class="story-card primary">
                  <strong>Ved skranken</strong>
                  <p>${escapeHtml(narrative.scene)}</p>
                </div>
                <div class="story-card memo compact">
                  <strong>Dit fokus</strong>
                  <p>${escapeHtml(narrative.clue)}</p>
                </div>
              </section>
              <div class="question-paper">
                <span class="paper-tag">Selve sagen</span>
                <p class="case-text">${escapeHtml(question.prompt)}</p>
              </div>

              <div class="options-grid" role="list" aria-label="Svarmuligheder">
                ${question.options
                  .map(
                    (option, index) => `
                      <button
                        class="answer-button ${state.selectedAnswer === option ? "is-selected" : ""}"
                      data-action="answer"
                        data-answer="${escapeHtml(option)}"
                        aria-label="Svar ${index + 1}: ${escapeHtml(option)}"
                        ${state.showFeedback ? "disabled" : ""}
                      >
                        <span class="answer-index">${index + 1}</span>
                        <strong class="answer-term">${escapeHtml(option)}</strong>
                      </button>
                    `
                  )
                  .join("")}
              </div>
          </section>

          ${feedbackMarkup}
        </div>
      </section>
    </section>
  `;
}

function renderEndScreen() {
  const rank = getRank(state.score);
  const accuracy = state.questions.length
    ? Math.round((state.correctCount / state.questions.length) * 100)
    : 0;

  return `
    <section class="screen">
      <div class="screen-inner end-layout">
        <section class="summary-card">
          <span class="badge">Vagten er slut</span>
          <h1 class="screen-title">Kasseklappen går ned</h1>
          <p class="screen-subtitle">
            Du har arbejdet dig gennem dagens bunke. Nogle kunder gik lettede ud, andre gik ud og mumlede
            noget om ÅOP på en truende måde.
          </p>
          <div class="summary-grid">
            <div class="summary-panel">
              <span class="summary-label">Samlet score</span>
              <span class="summary-value">${state.score}</span>
            </div>
            <div class="summary-panel">
              <span class="summary-label">Titel</span>
              <span class="summary-value">${rank}</span>
            </div>
          </div>
          <span class="rank-chip">Rang: ${rank}</span>
          <div class="button-row">
            <button class="primary-button" data-action="start-game">Spil igen</button>
            <button class="secondary-button" data-action="back-start">Til start</button>
          </div>
        </section>

        <section class="screen">
          <div class="screen-inner">
            <span class="file-label">Slutrapport</span>
            <div class="stat-grid">
              <div class="stat-card">
                <span class="stat-value">${state.correctCount}/${state.questions.length}</span>
                <span class="stat-label">Korrekte svar</span>
              </div>
              <div class="stat-card">
                <span class="stat-value">${state.bestStreak}</span>
                <span class="stat-label">Bedste stime</span>
              </div>
              <div class="stat-card">
                <span class="stat-value">${accuracy} %</span>
                <span class="stat-label">Træfsikkerhed</span>
              </div>
            </div>
            <p class="footer-note">
              ${
                rank === "Finanschef"
                  ? "Filialchefen har allerede reserveret den gode kuglepen til dig."
                  : rank === "Rådgiver"
                    ? "Solid indsats. I morgen får du måske den gode kuglepen og det store ansvar."
                    : "Du overlevede. Det tæller også i bankverdenen."
              }
            </p>
          </div>
        </section>
      </div>
    </section>
  `;
}

function renderLoadingScreen() {
  return `
    <section class="screen">
      <div class="screen-inner hero-layout">
        <div class="hero-copy">
          <span class="title-tag">Indlæser filialen</span>
          <h1>Mapperne bliver<br />sorteret</h1>
          <p>Vi finder kundekort, mapper og finansbegreber frem.</p>
        </div>
      </div>
    </section>
  `;
}

function render() {
  if (state.gameStatus === "loading") {
    app.innerHTML = renderLoadingScreen();
  } else if (state.gameStatus === "help") {
    app.innerHTML = renderHelpScreen();
  } else if (state.gameStatus === "start") {
    app.innerHTML = renderStartScreen();
  } else if (state.gameStatus === "playing") {
    app.innerHTML = renderGameScreen();
  } else if (state.gameStatus === "ended") {
    app.innerHTML = renderEndScreen();
  }
}

function handleAppClick(event) {
  const actionTarget = event.target.closest("[data-action]");

  if (!actionTarget) {
    return;
  }

  const { action } = actionTarget.dataset;

  if (action === "start-game") {
    beginGame();
  }

  if (action === "show-rules") {
    state.gameStatus = "help";
    render();
  }

  if (action === "back-start") {
    resetToStart();
  }

  if (action === "answer") {
    handleAnswer(actionTarget.dataset.answer);
  }

  if (action === "next-question") {
    goToNextQuestion();
  }
}

function handleAppChange(event) {
  const input = event.target;

  if (input instanceof HTMLInputElement && input.name === "difficulty") {
    setDifficulty(input.value);
  }
}

function handleKeydown(event) {
  if (state.gameStatus === "playing" && !state.showFeedback) {
    const question = getCurrentQuestion();
    const pressed = Number(event.key);

    if (pressed >= 1 && pressed <= question.options.length) {
      const answer = question.options[pressed - 1];
      handleAnswer(answer);
    }
  }

  if (state.gameStatus === "playing" && state.showFeedback && event.key === "Enter") {
    goToNextQuestion();
  }
}

async function init() {
  render();
  state.allQuestions = await loadQuestions();
  state.gameStatus = "start";
  render();
}

app.addEventListener("click", handleAppClick);
app.addEventListener("change", handleAppChange);
window.addEventListener("keydown", handleKeydown);

init();
