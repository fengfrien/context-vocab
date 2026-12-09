const readingForm = document.querySelector("#readingForm");
const sourceText = document.querySelector("#sourceText");
const characterCount = document.querySelector("#characterCount");
const readerPreview = document.querySelector("#readerPreview");
const readerText = document.querySelector("#readerText");
const startReadingButton = document.querySelector("#startReadingButton");
const loadExampleButton = document.querySelector("#loadExampleButton");
const editTextButton = document.querySelector("#editTextButton");
const reviewButton = document.querySelector("#reviewButton");
const wordCapture = document.querySelector("#wordCapture");
const selectedWord = document.querySelector("#selectedWord");
const contextSentence = document.querySelector("#contextSentence");
const captureCloseButton = document.querySelector("#captureCloseButton");
const captureCancelButton = document.querySelector("#captureCancelButton");
const cardForm = document.querySelector("#cardForm");
const wordMeaning = document.querySelector("#wordMeaning");
const wordNote = document.querySelector("#wordNote");
const saveWordButton = document.querySelector("#saveWordButton");
const cardFormError = document.querySelector("#cardFormError");
const wordList = document.querySelector("#wordList");
const notebookCount = document.querySelector("#notebookCount");
const savedCount = document.querySelector("#savedCount");
const dueCount = document.querySelector("#dueCount");
const wordSearch = document.querySelector("#wordSearch");
const editDialog = document.querySelector("#editDialog");
const editCardForm = document.querySelector("#editCardForm");
const editContext = document.querySelector("#editContext");
const editMeaning = document.querySelector("#editMeaning");
const editNote = document.querySelector("#editNote");
const editFormError = document.querySelector("#editFormError");
const editDialogClose = document.querySelector("#editDialogClose");
const editCancelButton = document.querySelector("#editCancelButton");
const reviewDialog = document.querySelector("#reviewDialog");
const reviewCloseButton = document.querySelector("#reviewCloseButton");
const reviewSession = document.querySelector("#reviewSession");
const reviewComplete = document.querySelector("#reviewComplete");
const reviewProgress = document.querySelector("#reviewProgress");
const reviewProgressBar = document.querySelector("#reviewProgressBar");
const reviewContext = document.querySelector("#reviewContext");
const revealAnswerButton = document.querySelector("#revealAnswerButton");
const reviewAnswer = document.querySelector("#reviewAnswer");
const reviewWord = document.querySelector("#reviewWord");
const reviewMeaning = document.querySelector("#reviewMeaning");
const reviewNoteWrap = document.querySelector("#reviewNoteWrap");
const reviewNote = document.querySelector("#reviewNote");
const forgotButton = document.querySelector("#forgotButton");
const rememberedButton = document.querySelector("#rememberedButton");
const rememberedCount = document.querySelector("#rememberedCount");
const forgotCount = document.querySelector("#forgotCount");
const reviewedCount = document.querySelector("#reviewedCount");
const completeReviewButton = document.querySelector("#completeReviewButton");
const exportButton = document.querySelector("#exportButton");
const importButton = document.querySelector("#importButton");
const importFileInput = document.querySelector("#importFileInput");
const importDialog = document.querySelector("#importDialog");
const importDialogClose = document.querySelector("#importDialogClose");
const importCancelButton = document.querySelector("#importCancelButton");
const confirmImportButton = document.querySelector("#confirmImportButton");
const importFileName = document.querySelector("#importFileName");
const importReadyCount = document.querySelector("#importReadyCount");
const importDuplicateCount = document.querySelector("#importDuplicateCount");
const importInvalidCount = document.querySelector("#importInvalidCount");
const importMessage = document.querySelector("#importMessage");
const importDetails = document.querySelector("#importDetails");
const importIssues = document.querySelector("#importIssues");
const aboutTrigger = document.querySelector("#aboutTrigger");
const infoDialog = document.querySelector("#infoDialog");
const infoDialogClose = document.querySelector("#infoDialogClose");
const infoTabs = [...document.querySelectorAll("[data-info-tab]")];
const infoPanels = [...document.querySelectorAll(".info-panel")];
const infoStartTutorial = document.querySelector("#infoStartTutorial");
const learningStatsTrigger = document.querySelector("#learningStatsTrigger");
const nextReviewNote = document.querySelector("#nextReviewNote");
const reviewButtonLabel = document.querySelector("#reviewButtonLabel");
const tutorialNudge = document.querySelector("#tutorialNudge");
const tutorialNudgeStart = document.querySelector("#tutorialNudgeStart");
const tutorialNudgeDismiss = document.querySelector("#tutorialNudgeDismiss");
const tutorialTrigger = document.querySelector("#tutorialTrigger");
const tutorialLayer = document.querySelector("#tutorialLayer");
const tutorialSpotlight = document.querySelector("#tutorialSpotlight");
const tutorialCard = document.querySelector("#tutorialCard");
const tutorialStepLabel = document.querySelector("#tutorialStepLabel");
const tutorialProgressBar = document.querySelector("#tutorialProgressBar");
const tutorialTitle = document.querySelector("#tutorialTitle");
const tutorialBody = document.querySelector("#tutorialBody");
const tutorialActionHint = document.querySelector("#tutorialActionHint");
const tutorialSkip = document.querySelector("#tutorialSkip");
const tutorialBack = document.querySelector("#tutorialBack");
const tutorialNext = document.querySelector("#tutorialNext");
const statSavedWords = document.querySelector("#statSavedWords");
const statDueWords = document.querySelector("#statDueWords");
const statReviews = document.querySelector("#statReviews");
const statStudyDays = document.querySelector("#statStudyDays");
const statRememberRate = document.querySelector("#statRememberRate");
const statRememberBar = document.querySelector("#statRememberBar");
const statRememberCopy = document.querySelector("#statRememberCopy");
const statNextReview = document.querySelector("#statNextReview");
const toast = document.querySelector("#toast");

const STORAGE_KEY = "contextVocab.notebook.v1";
const LEARNING_STORAGE_KEY = "contextVocab.learning.v1";
const TUTORIAL_KEY = "contextVocab.tutorial.v3";
const LEGACY_TUTORIAL_KEY = "contextVocab.tutorial.v2";
const SCHEMA_VERSION = 1;
const APP_NAME = "ContextVocab";
const EXAMPLE_TEXT =
  "Static analysis tools can help you catch deprecated APIs before they become a problem. " +
  "However, inline code and URLs should not confuse the sentence detector. " +
  "Every payload is validated before it is forwarded to the worker queue.";
let toastTimer;

function loadCards() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      return [];
    }

    const parsed = JSON.parse(stored);
    const loadedCards =
      parsed?.version === SCHEMA_VERSION && Array.isArray(parsed.cards)
        ? parsed.cards
        : [];

    return loadedCards.filter(
      (card) =>
        card &&
        typeof card.id === "string" &&
        typeof card.word === "string" &&
        typeof card.context === "string" &&
        typeof card.meaning === "string"
    );
  } catch (error) {
    console.error("Could not load ContextVocab cards.", error);
    return [];
  }
}

function localDayKey(value = new Date()) {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) {
    return "";
  }

  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0")
  ].join("-");
}

function loadLearningStats() {
  const cardReviewTotal = cards.reduce(
    (total, card) => total + Math.max(0, Number(card.reviewCount) || 0),
    0
  );
  const cardActiveDays = cards
    .map((card) => localDayKey(card.lastReviewedAt))
    .filter(Boolean);

  try {
    const stored = JSON.parse(localStorage.getItem(LEARNING_STORAGE_KEY) || "null");
    if (stored?.version === 1) {
      return {
        version: 1,
        reviewed: Math.max(Number(stored.reviewed) || 0, cardReviewTotal),
        remembered: Math.max(0, Number(stored.remembered) || 0),
        forgot: Math.max(0, Number(stored.forgot) || 0),
        activeDays: [
          ...new Set([
            ...(Array.isArray(stored.activeDays) ? stored.activeDays : []),
            ...cardActiveDays
          ])
        ]
      };
    }
  } catch (error) {
    console.error("Could not load learning stats.", error);
  }

  return {
    version: 1,
    reviewed: cardReviewTotal,
    remembered: 0,
    forgot: 0,
    activeDays: [...new Set(cardActiveDays)]
  };
}

function persistLearningStats(nextStats) {
  try {
    localStorage.setItem(LEARNING_STORAGE_KEY, JSON.stringify(nextStats));
    return true;
  } catch (error) {
    console.error("Could not save learning stats.", error);
    return false;
  }
}

function recordLearningReview(remembered) {
  const nextStats = {
    ...learningStats,
    reviewed: learningStats.reviewed + 1,
    remembered:
      learningStats.remembered + (remembered ? 1 : 0),
    forgot: learningStats.forgot + (remembered ? 0 : 1),
    activeDays: [
      ...new Set([...learningStats.activeDays, localDayKey()])
    ]
  };

  if (persistLearningStats(nextStats)) {
    learningStats = nextStats;
  }
}

let cards = loadCards();
let learningStats = loadLearningStats();
let activeEditCardId = null;
let reviewQueue = [];
let currentReviewCard = null;
let reviewIsRevealed = false;
let reviewInitialCount = 0;
let reviewStats = {
  remembered: 0,
  forgot: 0,
  reviewed: 0
};
let pendingImport = {
  cards: [],
  invalidMessages: []
};
let tutorialStepIndex = 0;
let tutorialIsOpen = false;
let tutorialPositionFrame = 0;

const TUTORIAL_STEPS = [
  {
    title: "Welcome to ContextVocab",
    body:
      "This short tour follows one complete learning loop. It stays out of the way while you use the page.",
    hint: "Use Next to move forward, or Skip tour if you already know the workflow.",
    target: () => document.querySelector(".hero-panel")
  },
  {
    title: "Start with a real text",
    body:
      "Paste a paragraph from a README or technical article into the reading desk, or use the built-in example for practice.",
    hint: "Try Load example, or paste your own text before continuing.",
    target: () => sourceText
  },
  {
    title: "Open the reading view",
    body:
      "Start reading turns the paragraph into clickable words while keeping the original punctuation and sentence structure.",
    hint: "Try it: click Start reading. The tour will advance when the reading view is ready.",
    target: () => startReadingButton,
    advanceOn: "start-reading"
  },
  {
    title: "Capture a word in context",
    body:
      "Click any unfamiliar word. ContextVocab finds the sentence around it and adds that sentence to the card.",
    hint: "Try it: click the highlighted word. The tour will move to the meaning field.",
    target: () => readerText.querySelector(".word-token"),
    advanceOn: "word-capture"
  },
  {
    title: "Write the meaning in your own words",
    body:
      "Your personal definition matters more than a dictionary copy because it shows how you understood the word in this sentence.",
    hint: "A short note is optional. Select Next when your meaning is ready.",
    target: () => wordMeaning
  },
  {
    title: "Save the card",
    body:
      "Saving keeps the word, original context, meaning, and note in this browser. The card appears in the notebook immediately.",
    hint: "Try it: click Save to notebook. The tour will continue after the card is saved.",
    target: () => saveWordButton,
    advanceOn: "card-saved"
  },
  {
    title: "Manage and review your words",
    body:
      "Search, edit, or delete cards on the right. Start review shows the context with the word hidden so you can recall it first.",
    hint: "Finish the tour here, or click Start review to try the recall loop right away.",
    target: () => reviewButton
  }
];

function updateCharacterCount() {
  const length = sourceText.value.length;
  characterCount.textContent = `${length.toLocaleString()} ${
    length === 1 ? "character" : "characters"
  }`;
}

function loadExampleText() {
  sourceText.value = EXAMPLE_TEXT;
  updateCharacterCount();
  closeCapture();
  readerPreview.hidden = true;
  readerPreview.classList.remove("is-visible");
  readerPreview.setAttribute("aria-hidden", "true");
  sourceText.focus();
  sourceText.setSelectionRange(0, 0);
  sourceText.scrollIntoView({ behavior: "smooth", block: "center" });
  showToast("Example loaded. Select Start reading to make the words clickable.");
}

function extractSentence(text, wordStart, wordEnd) {
  const boundaryPattern =
    /[.!?]+["'”’)\]]*(?=\s+(?:["'“‘([]?[A-Z0-9]))/g;
  const abbreviations = /\b(?:e\.g|i\.e|etc|Mr|Mrs|Ms|Dr|vs)\.$/;
  let sentenceStart = 0;
  let sentenceEnd = text.length;
  let match;

  while ((match = boundaryPattern.exec(text)) !== null) {
    const boundaryEnd = match.index + match[0].length;
    const beforeBoundary = text.slice(0, boundaryEnd);

    if (abbreviations.test(beforeBoundary)) {
      continue;
    }

    if (boundaryEnd <= wordStart) {
      sentenceStart = boundaryEnd;
      continue;
    }

    if (match.index >= wordEnd) {
      sentenceEnd = boundaryEnd;
      break;
    }
  }

  return text.slice(sentenceStart, sentenceEnd).trim();
}

function renderWordTokens(paragraphText) {
  const fragment = document.createDocumentFragment();
  const wordPattern = /[A-Za-z]+(?:['’][A-Za-z]+)*(?:-[A-Za-z]+)*/g;
  let lastIndex = 0;
  let match;

  while ((match = wordPattern.exec(paragraphText)) !== null) {
    fragment.append(document.createTextNode(paragraphText.slice(lastIndex, match.index)));

    const wordButton = document.createElement("button");
    wordButton.type = "button";
    wordButton.className = "word-token";
    wordButton.textContent = match[0];
    wordButton.dataset.word = match[0];
    wordButton.dataset.start = String(match.index);
    wordButton.dataset.end = String(match.index + match[0].length);
    wordButton.setAttribute("aria-label", `Capture the word ${match[0]}`);
    fragment.append(wordButton);

    lastIndex = match.index + match[0].length;
  }

  fragment.append(document.createTextNode(paragraphText.slice(lastIndex)));
  return fragment;
}

function renderReadingText(text) {
  const paragraphs = text
    .trim()
    .split(/\n\s*\n/)
    .filter(Boolean);

  readerText.replaceChildren();

  paragraphs.forEach((paragraph) => {
    const element = document.createElement("p");
    const paragraphText = paragraph.replace(/\s*\n\s*/g, " ");
    element.append(renderWordTokens(paragraphText));
    readerText.append(element);
  });
}

function resetCaptureForm() {
  cardForm.reset();
  cardFormError.hidden = true;
  cardFormError.textContent = "";
}

function closeCapture() {
  wordCapture.hidden = true;
  wordCapture.classList.remove("is-visible");
  resetCaptureForm();
  readerText.querySelectorAll(".word-token.is-selected").forEach((word) => {
    word.classList.remove("is-selected");
  });
}

function showFormError(message, field) {
  cardFormError.textContent = message;
  cardFormError.hidden = false;
  field?.focus();
}

function showWordCapture(word) {
  const paragraph = word.closest("p");
  if (!paragraph) {
    return;
  }

  const paragraphText = paragraph.textContent;
  const start = Number(word.dataset.start);
  const end = Number(word.dataset.end);
  const sentence = extractSentence(paragraphText, start, end);

  readerText.querySelectorAll(".word-token.is-selected").forEach((token) => {
    token.classList.remove("is-selected");
  });
  word.classList.add("is-selected");

  selectedWord.textContent = word.dataset.word;
  contextSentence.value = sentence;
  wordMeaning.value = "";
  wordNote.value = "";
  cardFormError.hidden = true;
  cardFormError.textContent = "";
  wordCapture.hidden = false;
  wordCapture.classList.add("is-visible");
  wordCapture.scrollIntoView({ behavior: "smooth", block: "nearest" });
  window.setTimeout(() => {
    wordCapture.focus({ preventScroll: true });
  }, 220);
  handleTutorialAction("word-capture");
}

function showToast(message) {
  window.clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("visible");
  toastTimer = window.setTimeout(() => {
    toast.classList.remove("visible");
  }, 2600);
}

function readTutorialState() {
  try {
    return JSON.parse(
      localStorage.getItem(TUTORIAL_KEY) ||
        localStorage.getItem(LEGACY_TUTORIAL_KEY) ||
        "null"
    );
  } catch (error) {
    return null;
  }
}

function saveTutorialState(status) {
  try {
    localStorage.setItem(
      TUTORIAL_KEY,
      JSON.stringify({
        version: 3,
        status,
        updatedAt: new Date().toISOString()
      })
    );
  } catch (error) {
    console.error("Could not save the tutorial state.", error);
  }
}

function shouldOfferTutorial() {
  const state = readTutorialState();
  return !state || !["completed", "skipped"].includes(state.status);
}

function showTutorialNudge() {
  tutorialNudge.hidden = !shouldOfferTutorial();
}

function hideTutorialNudge() {
  tutorialNudge.hidden = true;
}

function isVisibleTarget(element) {
  if (!element) {
    return false;
  }

  const style = window.getComputedStyle(element);
  return (
    !element.hidden &&
    style.display !== "none" &&
    style.visibility !== "hidden" &&
    element.getClientRects().length > 0
  );
}

function positionTutorial() {
  if (!tutorialIsOpen) {
    return;
  }

  const step = TUTORIAL_STEPS[tutorialStepIndex];
  const target = step.target();

  if (!isVisibleTarget(target)) {
    tutorialSpotlight.hidden = true;
    tutorialCard.dataset.position = "center";
    return;
  }

  const rect = target.getBoundingClientRect();
  const inset = 8;
  tutorialSpotlight.hidden = false;
  tutorialSpotlight.style.top = `${Math.max(4, rect.top - inset)}px`;
  tutorialSpotlight.style.left = `${Math.max(4, rect.left - inset)}px`;
  tutorialSpotlight.style.width = `${Math.min(
    window.innerWidth - 8,
    rect.width + inset * 2
  )}px`;
  tutorialSpotlight.style.height = `${Math.min(
    window.innerHeight - 8,
    rect.height + inset * 2
  )}px`;
  tutorialCard.dataset.position =
    rect.top + rect.height / 2 > window.innerHeight / 2 ? "top" : "bottom";
}

function scheduleTutorialPosition() {
  window.cancelAnimationFrame(tutorialPositionFrame);
  tutorialPositionFrame = window.requestAnimationFrame(positionTutorial);
}

function renderTutorialStep() {
  const step = TUTORIAL_STEPS[tutorialStepIndex];
  tutorialStepLabel.textContent = `${tutorialStepIndex + 1} / ${
    TUTORIAL_STEPS.length
  }`;
  tutorialTitle.textContent = step.title;
  tutorialBody.textContent = step.body;
  tutorialActionHint.textContent = step.hint;
  tutorialActionHint.hidden = !step.hint;
  tutorialProgressBar.style.width = `${
    ((tutorialStepIndex + 1) / TUTORIAL_STEPS.length) * 100
  }%`;
  tutorialBack.disabled = tutorialStepIndex === 0;
  tutorialNext.disabled = Boolean(step.advanceOn);
  tutorialNext.textContent =
    tutorialStepIndex === TUTORIAL_STEPS.length - 1
      ? "Finish tour"
      : step.advanceOn
        ? "Do this step"
        : "Next";

  tutorialCard.focus({ preventScroll: true });
  window.setTimeout(() => {
    const target = step.target();
    if (isVisibleTarget(target)) {
      target.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    scheduleTutorialPosition();
  }, 60);
}

function startTutorial() {
  tutorialStepIndex = 0;
  tutorialIsOpen = true;
  tutorialLayer.hidden = false;
  hideTutorialNudge();
  document.documentElement.classList.add("tutorial-open");
  renderTutorialStep();
}

function finishTutorial(status = "completed", silent = false) {
  tutorialLayer.hidden = true;
  tutorialSpotlight.hidden = true;
  tutorialIsOpen = false;
  hideTutorialNudge();
  document.documentElement.classList.remove("tutorial-open");
  saveTutorialState(status);

  if (!silent) {
    showToast(
      status === "completed"
        ? "Tutorial complete. Replay it any time from Tutorial."
        : "Tutorial skipped. Reopen it any time from Tutorial."
    );
  }
}

function handleTutorialAction(action) {
  if (!tutorialIsOpen) {
    return;
  }

  const step = TUTORIAL_STEPS[tutorialStepIndex];
  if (step.advanceOn !== action) {
    return;
  }

  window.setTimeout(() => {
    if (!tutorialIsOpen || tutorialStepIndex >= TUTORIAL_STEPS.length - 1) {
      return;
    }

    tutorialStepIndex += 1;
    renderTutorialStep();
  }, 350);
}

function switchInfoTab(tabName, focusTab = false) {
  const activeTab = infoTabs.find((tab) => tab.dataset.infoTab === tabName);
  const activePanelId = activeTab?.getAttribute("aria-controls");

  infoTabs.forEach((tab) => {
    const isActive = tab.dataset.infoTab === tabName;
    tab.classList.toggle("is-active", isActive);
    tab.setAttribute("aria-selected", String(isActive));
    tab.tabIndex = isActive ? 0 : -1;
    if (isActive && focusTab) {
      tab.focus();
    }
  });

  infoPanels.forEach((panel) => {
    const isActive = panel.id === activePanelId;
    panel.hidden = !isActive;
    panel.classList.toggle("is-active", isActive);
  });
}

function openInfoDialog(tabName) {
  renderLearningStats();
  switchInfoTab(tabName);
  if (!infoDialog.open) {
    infoDialog.showModal();
  }
}

function formatNextReviewLabel(dueAt) {
  const dueDate = new Date(dueAt);
  if (Number.isNaN(dueDate.getTime())) {
    return "not scheduled";
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const dueDay = new Date(dueDate);
  dueDay.setHours(0, 0, 0, 0);
  const days = Math.round((dueDay.getTime() - today.getTime()) / 86400000);

  if (days <= 0) {
    return "due now";
  }

  if (days === 1) {
    return "tomorrow";
  }

  return `in ${days} days`;
}

function renderLearningStats() {
  const dueCards = cards.filter(
    (card) => new Date(card.dueAt).getTime() <= Date.now()
  );
  const upcomingCards = cards
    .filter((card) => new Date(card.dueAt).getTime() > Date.now())
    .sort(
      (first, second) =>
        new Date(first.dueAt).getTime() - new Date(second.dueAt).getTime()
    );
  const trackedChoices = learningStats.remembered + learningStats.forgot;
  const rememberRate =
    trackedChoices > 0
      ? Math.round((learningStats.remembered / trackedChoices) * 100)
      : null;

  statSavedWords.textContent = String(cards.length);
  statDueWords.textContent = String(dueCards.length);
  statReviews.textContent = String(learningStats.reviewed);
  statStudyDays.textContent = String(learningStats.activeDays.length);
  statRememberRate.textContent =
    rememberRate === null ? "–" : `${rememberRate}%`;
  statRememberBar.style.width = `${rememberRate ?? 0}%`;
  statRememberCopy.textContent =
    trackedChoices > 0
      ? `${learningStats.remembered} remembered · ${learningStats.forgot} forgot`
      : "Complete a Version 3.0 review to start measuring recall.";
  statNextReview.textContent = dueCards.length
    ? `Next review: ${dueCards.length} ${
        dueCards.length === 1 ? "card is" : "cards are"
      } due now`
    : upcomingCards.length
      ? `Next review: ${formatNextReviewLabel(upcomingCards[0].dueAt)}`
      : "Next review: No scheduled cards";
}

function renderReviewOverview() {
  const dueCards = cards.filter(
    (card) => new Date(card.dueAt).getTime() <= Date.now()
  );
  const upcomingCards = cards
    .filter((card) => new Date(card.dueAt).getTime() > Date.now())
    .sort(
      (first, second) =>
        new Date(first.dueAt).getTime() - new Date(second.dueAt).getTime()
    );

  if (cards.length === 0) {
    nextReviewNote.textContent = "Save a word to begin your review queue.";
    reviewButtonLabel.textContent = "Start review";
    return;
  }

  if (dueCards.length > 0) {
    nextReviewNote.textContent = `${dueCards.length} ${
      dueCards.length === 1 ? "card is" : "cards are"
    } ready for recall.`;
    reviewButtonLabel.textContent = "Start review";
    return;
  }

  nextReviewNote.textContent = upcomingCards.length
    ? `Next review: ${formatNextReviewLabel(upcomingCards[0].dueAt)}`
    : "No review is currently scheduled.";
  reviewButtonLabel.textContent = "Review ahead";
}

function persistCards(nextCards) {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        version: SCHEMA_VERSION,
        cards: nextCards
      })
    );
    return true;
  } catch (error) {
    console.error("Could not save ContextVocab cards.", error);
    showToast("This browser could not save your changes. Check its storage settings.");
    return false;
  }
}

function createCardId() {
  if (window.crypto?.randomUUID) {
    return window.crypto.randomUUID();
  }

  return `card-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function normalizedWord(value) {
  return value.trim().toLocaleLowerCase("en");
}

function normalizedContext(value) {
  return value.trim().replace(/\s+/g, " ").toLocaleLowerCase("en");
}

function cardIdentity(card) {
  return `${normalizedWord(card.word)}\u0000${normalizedContext(card.context)}`;
}

function sanitizeImportedCard(rawCard, index) {
  if (!rawCard || typeof rawCard !== "object" || Array.isArray(rawCard)) {
    return { error: `Card ${index + 1}: expected an object.` };
  }

  const word = typeof rawCard.word === "string" ? rawCard.word.trim() : "";
  const context =
    typeof rawCard.context === "string" ? rawCard.context.trim() : "";
  const meaning =
    typeof rawCard.meaning === "string" ? rawCard.meaning.trim() : "";
  const note = typeof rawCard.note === "string" ? rawCard.note.trim() : "";

  if (!word) {
    return { error: `Card ${index + 1}: missing a word.` };
  }

  if (!context) {
    return { error: `Card ${index + 1}: missing context.` };
  }

  if (!meaning) {
    return { error: `Card ${index + 1}: missing a personal meaning.` };
  }

  if (
    word.length > 100 ||
    context.length > 2000 ||
    meaning.length > 1000 ||
    note.length > 1000
  ) {
    return { error: `Card ${index + 1}: one or more fields are too long.` };
  }

  if (
    typeof rawCard.createdAt !== "string" ||
    typeof rawCard.dueAt !== "string"
  ) {
    return { error: `Card ${index + 1}: missing a saved or due date.` };
  }

  const createdAt = new Date(rawCard.createdAt);
  const dueAt = new Date(rawCard.dueAt);
  if (Number.isNaN(createdAt.getTime()) || Number.isNaN(dueAt.getTime())) {
    return { error: `Card ${index + 1}: invalid saved or due date.` };
  }

  const streakValue = Number(rawCard.streak);
  const reviewCountValue = Number(rawCard.reviewCount);
  const streak = Number.isFinite(streakValue)
    ? Math.max(0, Math.floor(streakValue))
    : 0;
  const reviewCount = Number.isFinite(reviewCountValue)
    ? Math.max(0, Math.floor(reviewCountValue))
    : 0;

  return {
    card: {
      id:
        typeof rawCard.id === "string" && rawCard.id.trim()
          ? rawCard.id.trim()
          : createCardId(),
      word,
      normalizedWord: normalizedWord(word),
      context,
      meaning,
      note,
      createdAt: createdAt.toISOString(),
      dueAt: dueAt.toISOString(),
      streak,
      reviewCount
    }
  };
}

function setImportDialogState({
  fileName,
  readyCount,
  duplicateCount,
  invalidMessages,
  message
}) {
  importFileName.textContent = fileName;
  importReadyCount.textContent = String(readyCount);
  importDuplicateCount.textContent = String(duplicateCount);
  importInvalidCount.textContent = String(invalidMessages.length);
  importMessage.textContent = message;
  confirmImportButton.disabled = readyCount === 0;
  importIssues.replaceChildren();

  invalidMessages.slice(0, 8).forEach((invalidMessage) => {
    const item = document.createElement("li");
    item.textContent = invalidMessage;
    importIssues.append(item);
  });

  if (invalidMessages.length > 8) {
    const item = document.createElement("li");
    item.textContent = `And ${invalidMessages.length - 8} more skipped cards.`;
    importIssues.append(item);
  }

  importDetails.hidden = invalidMessages.length === 0;
  if (!importDialog.open) {
    importDialog.showModal();
  }
}

function showImportError(fileName, message) {
  pendingImport = {
    cards: [],
    duplicateCount: 0,
    invalidMessages: []
  };
  setImportDialogState({
    fileName,
    readyCount: 0,
    duplicateCount: 0,
    invalidMessages: [],
    message
  });
  importMessage.dataset.tone = "error";
}

function previewImport(data, fileName) {
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    showImportError(fileName, "This file does not contain a ContextVocab backup.");
    return;
  }

  if (data.app !== APP_NAME || data.version !== SCHEMA_VERSION) {
    showImportError(
      fileName,
      "This backup uses an unsupported app or file version."
    );
    return;
  }

  if (!Array.isArray(data.cards)) {
    showImportError(fileName, "The backup does not contain a cards list.");
    return;
  }

  if (data.cards.length > 5000) {
    showImportError(fileName, "This file contains too many cards to import safely.");
    return;
  }

  const existingKeys = new Set(cards.map(cardIdentity));
  const importedKeys = new Set();
  const acceptedCards = [];
  const invalidMessages = [];
  let duplicateCount = 0;

  data.cards.forEach((rawCard, index) => {
    const result = sanitizeImportedCard(rawCard, index);
    if (result.error) {
      invalidMessages.push(result.error);
      return;
    }

    const identity = cardIdentity(result.card);
    if (existingKeys.has(identity) || importedKeys.has(identity)) {
      duplicateCount += 1;
      return;
    }

    importedKeys.add(identity);
    acceptedCards.push(result.card);
  });

  pendingImport = {
    cards: acceptedCards,
    duplicateCount,
    invalidMessages
  };

  const message =
    acceptedCards.length > 0
      ? `${acceptedCards.length} new ${
          acceptedCards.length === 1 ? "card is" : "cards are"
        } ready. Existing cards will stay unchanged.`
      : "There are no new cards to import. Duplicate and invalid cards were skipped.";

  setImportDialogState({
    fileName,
    readyCount: acceptedCards.length,
    duplicateCount,
    invalidMessages,
    message
  });
  importMessage.dataset.tone =
    acceptedCards.length > 0 ? "success" : "neutral";
}

async function handleImportFile(event) {
  const file = event.target.files?.[0];
  event.target.value = "";
  if (!file) {
    return;
  }

  if (file.size > 5 * 1024 * 1024) {
    showImportError(file.name, "This file is larger than the 5 MB import limit.");
    return;
  }

  try {
    const text = await file.text();
    let data;

    try {
      data = JSON.parse(text);
    } catch (error) {
      showImportError(file.name, "This file is not valid JSON.");
      return;
    }

    previewImport(data, file.name);
  } catch (error) {
    console.error("Could not read the ContextVocab backup.", error);
    showImportError(file.name, "This file could not be read.");
  }
}

function closeImportDialog() {
  pendingImport = {
    cards: [],
    duplicateCount: 0,
    invalidMessages: []
  };
  importDialog.close();
}

function confirmImport() {
  if (pendingImport.cards.length === 0) {
    return;
  }

  const existingKeys = new Set(cards.map(cardIdentity));
  const existingIds = new Set(cards.map((card) => card.id));
  const usedIds = new Set(existingIds);
  const acceptedCards = [];
  let skippedDuplicates = 0;

  pendingImport.cards.forEach((importedCard) => {
    const identity = cardIdentity(importedCard);
    if (existingKeys.has(identity)) {
      skippedDuplicates += 1;
      return;
    }

    const card = { ...importedCard };
    if (!card.id || usedIds.has(card.id)) {
      card.id = createCardId();
    }

    usedIds.add(card.id);
    existingKeys.add(identity);
    acceptedCards.push(card);
  });

  if (acceptedCards.length === 0) {
    closeImportDialog();
    showToast("No new cards needed to be imported.");
    return;
  }

  const nextCards = [...acceptedCards, ...cards];
  if (!persistCards(nextCards)) {
    return;
  }

  const skippedTotal =
    pendingImport.duplicateCount + skippedDuplicates + pendingImport.invalidMessages.length;
  cards = nextCards;
  learningStats = loadLearningStats();
  renderNotebook();
  closeImportDialog();
  showToast(
    `${acceptedCards.length} ${
      acceptedCards.length === 1 ? "card" : "cards"
    } imported${skippedTotal ? ` · ${skippedTotal} skipped` : ""}.`
  );
}

function exportNotebook() {
  if (cards.length === 0) {
    showToast("There are no saved words to export yet.");
    return;
  }

  const exportedAt = new Date();
  const backup = {
    app: APP_NAME,
    version: SCHEMA_VERSION,
    exportedAt: exportedAt.toISOString(),
    cards
  };
  const blob = new Blob([JSON.stringify(backup, null, 2)], {
    type: "application/json"
  });
  const objectUrl = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  const datePart = [
    exportedAt.getFullYear(),
    String(exportedAt.getMonth() + 1).padStart(2, "0"),
    String(exportedAt.getDate()).padStart(2, "0")
  ].join("-");

  anchor.href = objectUrl;
  anchor.download = `contextvocab-${datePart}.json`;
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
  showToast(
    `Exported ${cards.length} saved ${cards.length === 1 ? "word" : "words"}.`
  );
}

function formatAddedDate(isoDate) {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) {
    return "Added recently";
  }

  const elapsedMinutes = Math.floor((Date.now() - date.getTime()) / 60000);
  if (elapsedMinutes < 1) {
    return "Added just now";
  }

  if (elapsedMinutes < 60) {
    return `Added ${elapsedMinutes} min ago`;
  }

  return `Added ${new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric"
  }).format(date)}`;
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function appendHighlightedContext(container, context, word) {
  const pattern = new RegExp(`\\b(${escapeRegExp(word)})\\b`, "gi");
  const parts = context.split(pattern);

  parts.forEach((part) => {
    if (normalizedWord(part) === normalizedWord(word)) {
      const mark = document.createElement("mark");
      mark.textContent = part;
      container.append(mark);
      return;
    }

    container.append(document.createTextNode(part));
  });
}

function createCardElement(card) {
  const article = document.createElement("article");
  article.className = "word-card";
  article.dataset.cardId = card.id;

  const topLine = document.createElement("div");
  topLine.className = "word-card-topline";

  const dueDate = new Date(card.dueAt);
  const isDue = !Number.isNaN(dueDate.getTime()) && dueDate.getTime() <= Date.now();
  const status = document.createElement("span");
  status.className = `word-status${isDue ? " due" : ""}`;
  status.textContent = isDue
    ? "Due now"
    : `Next: ${formatNextReviewLabel(card.dueAt)}`;

  const date = document.createElement("span");
  date.className = "word-date";
  date.textContent = formatAddedDate(card.createdAt);
  topLine.append(status, date);

  const word = document.createElement("h3");
  word.textContent = card.word;

  const context = document.createElement("p");
  context.className = "context-quote";
  appendHighlightedContext(context, card.context, card.word);

  const meaningRow = document.createElement("div");
  meaningRow.className = "meaning-row";
  const meaningLabel = document.createElement("span");
  meaningLabel.textContent = "My meaning";
  const meaning = document.createElement("p");
  meaning.textContent = card.meaning;
  meaningRow.append(meaningLabel, meaning);

  article.append(topLine, word, context, meaningRow);

  if (card.note) {
    const noteRow = document.createElement("div");
    noteRow.className = "meaning-row note-row";
    const noteLabel = document.createElement("span");
    noteLabel.textContent = "Note";
    const note = document.createElement("p");
    note.textContent = card.note;
    noteRow.append(noteLabel, note);
    article.append(noteRow);
  }

  const actions = document.createElement("div");
  actions.className = "word-card-actions";

  const editButton = document.createElement("button");
  editButton.type = "button";
  editButton.dataset.cardAction = "edit";
  editButton.textContent = "Edit";
  editButton.setAttribute("aria-label", `Edit ${card.word}`);

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.className = "danger";
  deleteButton.dataset.cardAction = "delete";
  deleteButton.textContent = "Delete";
  deleteButton.setAttribute("aria-label", `Delete ${card.word}`);

  actions.append(editButton, deleteButton);
  article.append(actions);

  return article;
}

function createNotebookEmptyState(markText, headingText, copyText) {
  const emptyState = document.createElement("div");
  emptyState.className = "word-list-empty";

  const mark = document.createElement("span");
  mark.className = "empty-mark";
  mark.setAttribute("aria-hidden", "true");
  mark.textContent = markText;

  const heading = document.createElement("strong");
  heading.textContent = headingText;

  const copy = document.createElement("p");
  copy.textContent = copyText;

  emptyState.append(mark, heading, copy);
  return emptyState;
}

function renderNotebook() {
  const sortedCards = [...cards].sort(
    (first, second) =>
      new Date(second.createdAt).getTime() - new Date(first.createdAt).getTime()
  );
  const query = wordSearch.value.trim().toLocaleLowerCase("en");
  const visibleCards = query
    ? sortedCards.filter((card) =>
        [card.word, card.context, card.meaning, card.note].some((value) =>
          String(value || "")
            .toLocaleLowerCase("en")
            .includes(query)
        )
      )
    : sortedCards;

  wordList.replaceChildren();

  if (sortedCards.length === 0) {
    wordList.append(
      createNotebookEmptyState(
        "Aa",
        "Your first word starts here.",
        "Click a word in the reading view, write what it means to you, and save it."
      )
    );
  } else if (visibleCards.length === 0) {
    wordList.append(
      createNotebookEmptyState(
        "0",
        "No matching words.",
        "Try another word, phrase, or meaning from your notebook."
      )
    );
  } else {
    visibleCards.forEach((card) => {
      wordList.append(createCardElement(card));
    });
  }

  const dueCards = cards.filter(
    (card) => new Date(card.dueAt).getTime() <= Date.now()
  );

  notebookCount.textContent = String(cards.length);
  notebookCount.setAttribute(
    "aria-label",
    `${cards.length} saved ${cards.length === 1 ? "word" : "words"}`
  );
  savedCount.textContent = String(cards.length);
  dueCount.textContent = String(dueCards.length);
  renderLearningStats();
  renderReviewOverview();
}

function showEditError(message, field) {
  editFormError.textContent = message;
  editFormError.hidden = false;
  field?.focus();
}

function openEditDialog(card) {
  activeEditCardId = card.id;
  editContext.value = card.context;
  editMeaning.value = card.meaning;
  editNote.value = card.note || "";
  editFormError.hidden = true;
  editFormError.textContent = "";
  editDialog.showModal();
  window.setTimeout(() => editMeaning.focus(), 50);
}

function closeEditDialog() {
  activeEditCardId = null;
  editDialog.close();
}

function updateSavedCard(event) {
  event.preventDefault();

  const card = cards.find((item) => item.id === activeEditCardId);
  if (!card) {
    closeEditDialog();
    showToast("That card could not be found.");
    return;
  }

  const context = editContext.value.trim();
  const meaning = editMeaning.value.trim();
  const note = editNote.value.trim();

  if (!context) {
    showEditError("Keep at least one sentence of context.", editContext);
    return;
  }

  if (!meaning) {
    showEditError("Write what the word means before updating it.", editMeaning);
    return;
  }

  const duplicate = cards.some(
    (item) =>
      item.id !== card.id &&
      normalizedWord(item.word) === normalizedWord(card.word) &&
      normalizedContext(item.context) === normalizedContext(context)
  );

  if (duplicate) {
    showEditError(
      "Another card already has this word and context.",
      editMeaning
    );
    return;
  }

  const updatedCard = {
    ...card,
    context,
    meaning,
    note
  };
  const nextCards = cards.map((item) =>
    item.id === card.id ? updatedCard : item
  );

  if (!persistCards(nextCards)) {
    return;
  }

  cards = nextCards;
  renderNotebook();
  closeEditDialog();
  showToast(`${card.word} was updated.`);
}

function deleteSavedCard(card) {
  const shouldDelete = window.confirm(
    `Delete "${card.word}" from your notebook? This cannot be undone.`
  );
  if (!shouldDelete) {
    return;
  }

  const nextCards = cards.filter((item) => item.id !== card.id);
  if (!persistCards(nextCards)) {
    return;
  }

  cards = nextCards;
  renderNotebook();
  showToast(`${card.word} was deleted.`);
}

function scheduleNextReview(card, remembered, now = new Date()) {
  const intervals = [1, 3, 7, 14];
  const nextStreak = remembered
    ? Math.min(Math.max(Number(card.streak) || 0, 0) + 1, intervals.length)
    : 0;
  const intervalDays = remembered ? intervals[nextStreak - 1] : 0;
  const dueDate = new Date(now.getTime() + intervalDays * 24 * 60 * 60 * 1000);

  return {
    ...card,
    streak: nextStreak,
    reviewCount: (Number(card.reviewCount) || 0) + 1,
    lastReviewedAt: now.toISOString(),
    dueAt: remembered ? dueDate.toISOString() : now.toISOString()
  };
}

function appendBlankedContext(context, word) {
  const pattern = new RegExp(`\\b(${escapeRegExp(word)})\\b`, "gi");
  const parts = context.split(pattern);
  let insertedBlank = false;

  parts.forEach((part) => {
    if (normalizedWord(part) === normalizedWord(word)) {
      const blank = document.createElement("span");
      blank.className = "review-blank";
      blank.textContent = "________";
      blank.setAttribute("aria-label", "missing word");
      reviewContext.append(blank);
      insertedBlank = true;
      return;
    }

    reviewContext.append(document.createTextNode(part));
  });

  return insertedBlank;
}

function updateReviewProgress() {
  const remaining = reviewQueue.length + (currentReviewCard ? 1 : 0);
  reviewProgress.textContent = `${remaining} ${
    remaining === 1 ? "card" : "cards"
  } left`;
  const total = Math.max(reviewInitialCount, reviewStats.reviewed + remaining, 1);
  const percentage = Math.min(100, (reviewStats.reviewed / total) * 100);
  reviewProgressBar.style.width = `${percentage}%`;
}

function revealReviewAnswer() {
  if (!currentReviewCard || reviewIsRevealed) {
    return;
  }

  reviewIsRevealed = true;
  reviewWord.textContent = currentReviewCard.word;
  reviewMeaning.textContent = currentReviewCard.meaning;

  if (currentReviewCard.note) {
    reviewNote.textContent = currentReviewCard.note;
    reviewNoteWrap.hidden = false;
  } else {
    reviewNote.textContent = "";
    reviewNoteWrap.hidden = true;
  }

  revealAnswerButton.hidden = true;
  reviewAnswer.hidden = false;
  rememberedButton.focus();
}

function renderReviewCard(card) {
  currentReviewCard = card;
  reviewIsRevealed = false;
  reviewSession.hidden = false;
  reviewComplete.hidden = true;
  reviewAnswer.hidden = true;
  revealAnswerButton.hidden = false;
  reviewWord.textContent = "";
  reviewMeaning.textContent = "";
  reviewNote.textContent = "";
  reviewNoteWrap.hidden = true;
  reviewContext.replaceChildren();
  const insertedBlank = appendBlankedContext(card.context, card.word);
  if (!insertedBlank) {
    const blank = document.createElement("span");
    blank.className = "review-blank";
    blank.textContent = "________";
    blank.setAttribute("aria-label", "missing word");
    reviewContext.append(document.createTextNode(" "), blank);
  }
  updateReviewProgress();

  const stage = reviewDialog.querySelector(".review-stage");
  stage.scrollTop = 0;
  window.setTimeout(() => revealAnswerButton.focus(), 40);
}

function finishReviewSession() {
  currentReviewCard = null;
  reviewQueue = [];
  reviewSession.hidden = true;
  reviewComplete.hidden = false;
  reviewProgress.textContent = "Session complete";
  reviewProgressBar.style.width = "100%";
  rememberedCount.textContent = String(reviewStats.remembered);
  forgotCount.textContent = String(reviewStats.forgot);
  reviewedCount.textContent = String(reviewStats.reviewed);
  completeReviewButton.focus();
}

function showNextReviewCard() {
  currentReviewCard = null;

  while (reviewQueue.length > 0) {
    const nextId = reviewQueue.shift();
    const card = cards.find((item) => item.id === nextId);
    if (card) {
      renderReviewCard(card);
      return;
    }
  }

  finishReviewSession();
}

function startReviewSession() {
  if (
    tutorialIsOpen &&
    tutorialStepIndex === TUTORIAL_STEPS.length - 1
  ) {
    finishTutorial("completed", true);
  }

  const dueCards = cards
    .filter((card) => new Date(card.dueAt).getTime() <= Date.now())
    .sort(
      (first, second) =>
        new Date(first.dueAt).getTime() - new Date(second.dueAt).getTime()
    );

  if (cards.length === 0) {
    showToast("Save a word before you start reviewing.");
    return;
  }

  const reviewCards =
    dueCards.length > 0
      ? dueCards
      : [...cards].sort(
          (first, second) =>
            new Date(first.dueAt).getTime() - new Date(second.dueAt).getTime()
        );

  if (dueCards.length === 0) {
    showToast("Reviewing ahead. Your answers will update the schedule.");
  }

  reviewQueue = reviewCards.map((card) => card.id);
  reviewInitialCount = reviewCards.length;
  currentReviewCard = null;
  reviewIsRevealed = false;
  reviewStats = {
    remembered: 0,
    forgot: 0,
    reviewed: 0
  };
  reviewSession.hidden = false;
  reviewComplete.hidden = true;
  reviewProgressBar.style.width = "0%";
  reviewDialog.showModal();
  showNextReviewCard();
}

function closeReviewSession() {
  if (reviewDialog.open) {
    reviewDialog.close();
  }
}

function chooseReviewResult(remembered) {
  if (!currentReviewCard || !reviewIsRevealed) {
    return;
  }

  const reviewedCard = scheduleNextReview(currentReviewCard, remembered);
  const nextCards = cards.map((card) =>
    card.id === reviewedCard.id ? reviewedCard : card
  );

  if (!persistCards(nextCards)) {
    return;
  }

  cards = nextCards;
  reviewStats.reviewed += 1;
  if (remembered) {
    reviewStats.remembered += 1;
  } else {
    reviewStats.forgot += 1;
    reviewQueue.push(reviewedCard.id);
  }

  recordLearningReview(remembered);
  renderNotebook();
  showNextReviewCard();
}

function saveCurrentCard(event) {
  event.preventDefault();

  const word = selectedWord.textContent.trim();
  const context = contextSentence.value.trim();
  const meaning = wordMeaning.value.trim();
  const note = wordNote.value.trim();

  if (!word || wordCapture.hidden) {
    showToast("Choose a word from the reading view first.");
    return;
  }

  if (!context) {
    showFormError("Add the sentence where you found this word.", contextSentence);
    return;
  }

  if (!meaning) {
    showFormError("Write what the word means before you save it.", wordMeaning);
    return;
  }

  const duplicate = cards.some(
    (card) =>
      normalizedWord(card.word) === normalizedWord(word) &&
      normalizedContext(card.context) === normalizedContext(context)
  );

  if (duplicate) {
    showFormError(
      "This word is already saved with the same context.",
      wordMeaning
    );
    return;
  }

  const now = new Date();
  const card = {
    id: createCardId(),
    word,
    normalizedWord: normalizedWord(word),
    context,
    meaning,
    note,
    createdAt: now.toISOString(),
    dueAt: now.toISOString(),
    streak: 0,
    reviewCount: 0
  };

  const nextCards = [card, ...cards];
  if (!persistCards(nextCards)) {
    return;
  }

  cards = nextCards;
  renderNotebook();
  closeCapture();
  showToast(`${word} was saved to your notebook.`);
  handleTutorialAction("card-saved");
}

sourceText.addEventListener("input", updateCharacterCount);
loadExampleButton.addEventListener("click", loadExampleText);

function startReading() {
  const text = sourceText.value.trim();
  if (!text) {
    sourceText.focus();
    showToast("Paste some English text before you start reading.");
    return;
  }

  renderReadingText(text);
  closeCapture();
  readerPreview.removeAttribute("hidden");
  readerPreview.classList.add("is-visible");
  readerPreview.setAttribute("aria-hidden", "false");
  readerPreview.querySelector("h3").textContent = "Find a word worth keeping.";
  showToast("Reading view ready. Click any word to capture its context.");
  readerPreview.scrollIntoView({ behavior: "smooth", block: "start" });

  window.setTimeout(() => {
    readerPreview.focus({ preventScroll: true });
  }, 250);
  handleTutorialAction("start-reading");
}

startReadingButton.addEventListener("click", startReading);

readingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  startReading();
});

editTextButton.addEventListener("click", () => {
  sourceText.focus();
  sourceText.setSelectionRange(sourceText.value.length, sourceText.value.length);
  window.scrollTo({
    top: readingForm.getBoundingClientRect().top + window.scrollY - 24,
    behavior: "smooth"
  });
});

reviewButton.addEventListener("click", () => {
  startReviewSession();
});

readerText.addEventListener("click", (event) => {
  const word = event.target.closest(".word-token");
  if (word) {
    showWordCapture(word);
  }
});

captureCloseButton.addEventListener("click", closeCapture);
captureCancelButton.addEventListener("click", closeCapture);
cardForm.addEventListener("submit", saveCurrentCard);
editCardForm.addEventListener("submit", updateSavedCard);
editDialogClose.addEventListener("click", closeEditDialog);
editCancelButton.addEventListener("click", closeEditDialog);

editDialog.addEventListener("click", (event) => {
  if (event.target === editDialog) {
    closeEditDialog();
  }
});

editDialog.addEventListener("close", () => {
  activeEditCardId = null;
});

revealAnswerButton.addEventListener("click", revealReviewAnswer);
forgotButton.addEventListener("click", () => chooseReviewResult(false));
rememberedButton.addEventListener("click", () => chooseReviewResult(true));
reviewCloseButton.addEventListener("click", closeReviewSession);
completeReviewButton.addEventListener("click", closeReviewSession);

reviewDialog.addEventListener("click", (event) => {
  if (event.target === reviewDialog) {
    closeReviewSession();
  }
});

reviewDialog.addEventListener("keydown", (event) => {
  if (!reviewIsRevealed || !["1", "2"].includes(event.key)) {
    return;
  }

  event.preventDefault();
  chooseReviewResult(event.key === "2");
});

reviewDialog.addEventListener("close", () => {
  reviewQueue = [];
  currentReviewCard = null;
  reviewIsRevealed = false;
});

exportButton.addEventListener("click", exportNotebook);
importButton.addEventListener("click", () => importFileInput.click());
importFileInput.addEventListener("change", handleImportFile);
importDialogClose.addEventListener("click", closeImportDialog);
importCancelButton.addEventListener("click", closeImportDialog);
confirmImportButton.addEventListener("click", confirmImport);

importDialog.addEventListener("click", (event) => {
  if (event.target === importDialog) {
    closeImportDialog();
  }
});

importDialog.addEventListener("close", () => {
  pendingImport = {
    cards: [],
    duplicateCount: 0,
    invalidMessages: []
  };
});

aboutTrigger.addEventListener("click", () => openInfoDialog("how-to"));
learningStatsTrigger.addEventListener("click", () => openInfoDialog("stats"));
infoDialogClose.addEventListener("click", () => infoDialog.close());
infoStartTutorial.addEventListener("click", () => {
  infoDialog.close();
  window.setTimeout(startTutorial, 80);
});

infoTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    switchInfoTab(tab.dataset.infoTab);
  });
  tab.addEventListener("keydown", (event) => {
    if (!["ArrowLeft", "ArrowRight"].includes(event.key)) {
      return;
    }

    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const currentIndex = infoTabs.indexOf(tab);
    const nextIndex = (currentIndex + direction + infoTabs.length) % infoTabs.length;
    switchInfoTab(infoTabs[nextIndex].dataset.infoTab, true);
  });
});

infoDialog.addEventListener("click", (event) => {
  if (event.target === infoDialog) {
    infoDialog.close();
  }
});

infoDialog.addEventListener("close", () => {
  switchInfoTab("how-to");
});

tutorialTrigger.addEventListener("click", startTutorial);
tutorialNudgeStart.addEventListener("click", startTutorial);
tutorialNudgeDismiss.addEventListener("click", hideTutorialNudge);
tutorialSkip.addEventListener("click", () => finishTutorial("skipped"));
tutorialBack.addEventListener("click", () => {
  if (tutorialStepIndex > 0) {
    tutorialStepIndex -= 1;
    renderTutorialStep();
  }
});
tutorialNext.addEventListener("click", () => {
  if (tutorialStepIndex === TUTORIAL_STEPS.length - 1) {
    finishTutorial("completed");
    return;
  }

  tutorialStepIndex += 1;
  renderTutorialStep();
});
window.addEventListener("resize", scheduleTutorialPosition);
window.addEventListener("scroll", scheduleTutorialPosition, { passive: true });

wordSearch.addEventListener("input", renderNotebook);

wordList.addEventListener("click", (event) => {
  const actionButton = event.target.closest("[data-card-action]");
  if (!actionButton) {
    return;
  }

  const cardElement = actionButton.closest("[data-card-id]");
  const card = cards.find((item) => item.id === cardElement?.dataset.cardId);
  if (!card) {
    return;
  }

  if (actionButton.dataset.cardAction === "edit") {
    openEditDialog(card);
    return;
  }

  if (actionButton.dataset.cardAction === "delete") {
    deleteSavedCard(card);
  }
});

[contextSentence, wordMeaning, wordNote].forEach((field) => {
  field.addEventListener("input", () => {
    cardFormError.hidden = true;
    cardFormError.textContent = "";
  });
});

[editContext, editMeaning, editNote].forEach((field) => {
  field.addEventListener("input", () => {
    editFormError.hidden = true;
    editFormError.textContent = "";
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && tutorialIsOpen) {
    finishTutorial("skipped");
    return;
  }

  if (event.key === "Escape" && !wordCapture.hidden) {
    closeCapture();
    startReadingButton.focus();
  }
});

window.addEventListener("storage", (event) => {
  if (event.key === STORAGE_KEY || event.key === LEARNING_STORAGE_KEY) {
    cards = loadCards();
    learningStats = loadLearningStats();
    renderNotebook();
  }
});

updateCharacterCount();
renderNotebook();
showTutorialNudge();

