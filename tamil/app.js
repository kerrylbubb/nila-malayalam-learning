const keyboardExtras = ["ஃ"];
const {
  lessons,
  matchingChallenges,
  mayaConversationContent,
  malayalamVowels,
  malayalamConsonants,
  consonantRows,
  firstConsonantRow,
  firstIndependentVowels,
  vowelModifierPracticeForms,
  doubleConsonantWords,
  doubleConsonantExamples,
  scriptPracticeLessons,
  consonantGridColumns,
  vowelModifiers,
} = window.NILA_TAMIL_DATA;
const STORAGE_KEY = "nila-tamil-learning-progress-v1";
const app = document.querySelector("#app");
let progress = loadProgress();
let activeLesson = null;
let cardIndex = 0;
let questionIndex = 0;
let questionOrder = [];
let missedQuestionIndexes = new Set();
let retryRound = false;
let letterPracticeIndex = 0;
let scriptKeyboardOpen = false;
let correctAnswers = 0;
let matchedPairIndexes = new Set();
let matchingMeaningOrder = [];
let selectedTamilMatch = null;
let mayaConversationTurns = [];
let mayaCurrentReply = null;
let answerLocked = false;
let activeRecognition = null;
let activeRecognitionButton = null;
let activeRecognitionButtonLabel = "";
let activeUtterance = null;
let activeVoiceWait = null;
let activeAudio = null;
let strokeGuideDataPromise = null;
let activeStrokeGuideController = null;

function loadProgress() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return { xp: 0, streak: 0, lastStudyDate: null, completedLessons: [] };
  const parsed = JSON.parse(saved);
  return {
    xp: Number.isFinite(parsed.xp) ? parsed.xp : 0,
    streak: Number.isFinite(parsed.streak) ? parsed.streak : 0,
    lastStudyDate: typeof parsed.lastStudyDate === "string" ? parsed.lastStudyDate : null,
    completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
  };
}

function saveProgress() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  updateStats();
}

function updateStats() {
  document.querySelector("#streak-count").textContent = progress.streak;
  document.querySelector("#xp-count").textContent = `${progress.xp} XP`;
}

function localDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);
}

const REPORT_ISSUE_URL = "https://github.com/kerrylbubb/nila-malayalam-learning/issues/new";

function reportProblemMarkup(details) {
  const text = ["Course: Tamil", `Lesson: ${activeLesson.title}`, ...details, "", "What is wrong:"].join("\n");
  const url = `${REPORT_ISSUE_URL}?title=${encodeURIComponent(`Tamil question problem: ${activeLesson.title}`)}&body=${encodeURIComponent(text)}`;
  return `
    <details class="bug-report">
      <summary><span class="bug-report-ant" aria-hidden="true">🐜</span> Problem with this question? Tap the ant</summary>
      <div class="bug-report-options">
        <a class="button secondary" href="${escapeHtml(url)}" target="_blank" rel="noopener">Report on GitHub</a>
        <button class="button secondary" type="button" data-copy-report="${escapeHtml(text)}">Copy details</button>
      </div>
      <p class="privacy-note">GitHub reports need a free account and are public. Without one, copy the details and send them to whoever shared Nila with you.</p>
      <p class="pronunciation-feedback" data-copy-status aria-live="polite"></p>
    </details>`;
}

async function copyProblemReport(button) {
  const report = button.closest(".bug-report");
  const status = report.querySelector("[data-copy-status]");
  try {
    await navigator.clipboard.writeText(button.dataset.copyReport);
    status.textContent = "Copied. Paste it into a message and add what is wrong.";
  } catch {
    let fallback = report.querySelector("textarea");
    if (!fallback) {
      fallback = document.createElement("textarea");
      fallback.readOnly = true;
      fallback.rows = 6;
      fallback.value = button.dataset.copyReport;
      report.append(fallback);
    }
    fallback.select();
    status.textContent = "Copying is blocked here. Select the text below and copy it.";
  }
}

app.addEventListener("click", (event) => {
  const button = event.target.closest("[data-copy-report]");
  if (button) copyProblemReport(button);
});

function scriptKeyboardMarkup() {
  const keys = (characters, prefix = "") => characters.map((character) => `
    <button class="keyboard-key" type="button" data-key="${character}" lang="ta">${prefix}${character}</button>`).join("");
  const group = (title, buttons) => `
    <p class="keyboard-label">${title}</p>
    <div class="keyboard-keys" role="group" aria-label="${title}">${buttons}</div>`;
  return `
    <button class="button secondary" id="toggle-keyboard" type="button" aria-controls="script-keyboard"></button>
    <div class="script-keyboard" id="script-keyboard">
      <button class="keyboard-key keyboard-backspace" type="button" data-backspace>⌫ Delete</button>
      <div class="keyboard-scroll">
        ${group("Consonants", keys(malayalamConsonants.map((item) => item.letter)))}
        ${group("Vowel signs", keys(vowelModifiers.map((item) => item.sign).filter(Boolean), "◌"))}
        ${group("Vowels", keys(malayalamVowels.map((item) => item.letter)))}
        ${group("Other", keys(keyboardExtras))}
      </div>
    </div>
    <details class="keyboard-help">
      <summary>Add a Tamil keyboard to your phone</summary>
      <p>A website can't install a keyboard for you, but it only takes a minute:</p>
      <p><strong>Android (Gboard):</strong> open Gboard settings → Languages → Add keyboard → Tamil.</p>
      <p><strong>iPhone or iPad:</strong> Settings → General → Keyboard → Keyboards → Add New Keyboard → Tamil.</p>
      <p>Then come back and tap the globe key (or hold the space bar) to switch. Hide Nila's keyboard above to use your own.</p>
    </details>`;
}

function wireScriptKeyboard(input) {
  const toggle = document.querySelector("#toggle-keyboard");
  const keyboard = document.querySelector("#script-keyboard");
  const update = () => {
    keyboard.hidden = !scriptKeyboardOpen;
    // Keeps the phone's keyboard from covering the in-app one.
    input.inputMode = scriptKeyboardOpen ? "none" : "text";
    toggle.textContent = scriptKeyboardOpen ? "⌨️ Hide Tamil keyboard" : "⌨️ Show Tamil keyboard";
    toggle.setAttribute("aria-expanded", String(scriptKeyboardOpen));
  };
  toggle.addEventListener("click", () => {
    scriptKeyboardOpen = !scriptKeyboardOpen;
    update();
  });
  keyboard.addEventListener("click", (event) => {
    const key = event.target.closest(".keyboard-key");
    if (!key || input.disabled) return;
    let { selectionStart: start, selectionEnd: end } = input;
    if ("backspace" in key.dataset && start === end) start = Math.max(0, start - 1);
    input.setRangeText(key.dataset.key || "", start, end, "end");
  });
  update();
}

function renderQuestionPrompt(prompt) {
  return escapeHtml(prompt).replace(/“([^”]+)”/g, (quotedText, phrase) => {
    if (!/[\u0B80-\u0BFF]/.test(phrase)) return quotedText;
    return `“<button class="prompt-malayalam-audio" type="button" lang="ta" data-prompt-audio="${escapeHtml(phrase)}" aria-label="Play Tamil: ${escapeHtml(phrase)}">${phrase}</button>”`;
  });
}

function renderHome() {
  stopPronunciation();
  cancelStrokeGuideAnimation();
  activeLesson = null;
  const pathLessons = lessons.filter((lesson) => !lesson.callSimulation);
  const completedPathLessons = pathLessons.filter((lesson) => progress.completedLessons.includes(lesson.id)).length;
  const completedMatchingChallenges = matchingChallenges.filter((challenge) => progress.completedLessons.includes(challenge.id)).length;
  const completedScriptPractices = scriptPracticeLessons.filter((lesson) => progress.completedLessons.includes(lesson.id)).length;
  const totalCommonWords = pathLessons.reduce((total, lesson) => total + lesson.cards.length, 0);
  const learnedCommonWords = pathLessons
    .filter((lesson) => progress.completedLessons.includes(lesson.id))
    .reduce((total, lesson) => total + lesson.cards.length, 0);
  const callCompleted = progress.completedLessons.includes("small-talk-call");
  const pathItems = [
    ...scriptPracticeLessons,
    ...pathLessons.flatMap((lesson) => {
    const checkpoint = matchingChallenges.find((challenge) => challenge.afterLessonLevel === lesson.level);
    return checkpoint ? [lesson, checkpoint] : [lesson];
    }),
  ];
  app.innerHTML = `
    <section class="welcome">
      <p class="eyebrow">A little Tamil, every day</p>
      <h1>வணக்கம்! Hello!</h1>
      <p>Meet the Tamil script from your very first lesson.<br>Read each word first; use transliteration as a pronunciation guide.</p>
    </section>
    <article class="script-callout">
      <div>
        <h3>Explore Tamil letters</h3>
        <p>Tap consonants, vowels, and vowel signs to hear each sound.</p>
      </div>
      <button class="button secondary" id="open-script-explorer" type="button">Explore script</button>
    </article>
    <section aria-labelledby="path-title">
      <div class="path-heading">
        <h2 id="path-title">Your learning path</h2>
        <span>${learnedCommonWords}/${totalCommonWords} common words · ${completedScriptPractices}/${scriptPracticeLessons.length} script lessons · ${completedPathLessons} of ${pathLessons.length} lessons · ${completedMatchingChallenges}/3 match checks</span>
      </div>
      <div class="lesson-list">
        ${pathItems.map((lesson) => {
          const completed = progress.completedLessons.includes(lesson.id);
          if (lesson.writeTargets) {
            return `
              <article class="lesson-tile">
                <span class="lesson-icon" aria-hidden="true">${lesson.icon}</span>
                <div>
                  <h3 class="lesson-title">${escapeHtml(lesson.title)}</h3>
                  <p class="lesson-meta">${escapeHtml(lesson.meta)}</p>
                </div>
                <button class="button lesson-start" data-lesson="${lesson.id}" aria-label="${completed ? "Review" : "Start"} ${escapeHtml(lesson.title)}">${completed ? "Review" : "Start"}</button>
              </article>
            `;
          }
          if (lesson.type === "matching") {
            return `
              <article class="lesson-tile matching-tile">
                <span class="lesson-icon" aria-hidden="true">${lesson.icon}</span>
                <div>
                  <h3 class="lesson-title">${escapeHtml(lesson.title)}</h3>
                  <p class="lesson-meta">Checkpoint after Level ${lesson.afterLessonLevel} · 6 word pairs · about 2 min</p>
                </div>
                <button class="button lesson-start" data-lesson="${lesson.id}" aria-label="${completed ? "Review" : "Start"} ${escapeHtml(lesson.title)}">${completed ? "Review" : "Start"}</button>
              </article>
            `;
          }
          return `
            <article class="lesson-tile">
              <span class="lesson-icon" aria-hidden="true">${lesson.icon}</span>
              <div>
                <h3 class="lesson-title">${escapeHtml(lesson.title)}</h3>
                <p class="lesson-meta">Level ${lesson.level} · ${lesson.cards.length} words · about 3 min</p>
              </div>
              <button class="button lesson-start" data-lesson="${lesson.id}" aria-label="${completed ? "Review" : "Start"} ${escapeHtml(lesson.title)}">${completed ? "Review" : "Start"}</button>
            </article>
          `;
        }).join("")}
      </div>
      <article class="script-callout call-callout">
        <div>
          <h3>Talk with Maya</h3>
          <p>Have a flexible voice chat about everyday topics. Maya responds to common intents in your speech.</p>
        </div>
        <button class="button secondary" id="open-small-talk-call" type="button">${callCompleted ? "Chat again" : "Start chat"}</button>
      </article>
    </section>`;

  app.querySelectorAll(".lesson-start").forEach((button) => {
    button.addEventListener("click", () => startLesson(button.dataset.lesson));
  });
  document.querySelector("#open-small-talk-call").addEventListener("click", () => startLesson("small-talk-call"));
  document.querySelector("#open-script-explorer").addEventListener("click", () => renderScriptExplorer());
}

function startLesson(lessonId) {
  activeLesson = lessons.find((lesson) => lesson.id === lessonId)
    || matchingChallenges.find((challenge) => challenge.id === lessonId)
    || scriptPracticeLessons.find((lesson) => lesson.id === lessonId);
  if (!activeLesson) return;
  cardIndex = 0;
  questionIndex = 0;
  questionOrder = activeLesson.questions?.map((_, index) => index) || [];
  missedQuestionIndexes = new Set();
  retryRound = false;
  correctAnswers = 0;
  letterPracticeIndex = 0;
  matchedPairIndexes = new Set();
  selectedTamilMatch = null;
  matchingMeaningOrder = activeLesson.matchingPairs
    ? shuffledIndexes(activeLesson.matchingPairs.length)
    : [];
  if (activeLesson.matchingPairs) renderMatchingChallenge();
  else if (activeLesson.type === "consonant-grid-practice") renderConsonantGridPractice();
  else if (activeLesson.type === "independent-vowel-practice") renderIndependentVowelPractice();
  else if (activeLesson.type === "vowel-modifier-practice") renderVowelModifierPractice();
  else if (activeLesson.type === "double-consonant-practice") renderDoubleConsonantPractice();
  else if (activeLesson.freeConversation) {
    mayaConversationTurns = [];
    mayaCurrentReply = mayaConversationContent.opening;
    renderMayaConversation();
  } else if (activeLesson.callSimulation) renderQuestion();
  else renderCard();
}

function shuffledIndexes(length) {
  const indexes = Array.from({ length }, (_, index) => index);
  for (let index = indexes.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [indexes[index], indexes[swapIndex]] = [indexes[swapIndex], indexes[index]];
  }
  return indexes;
}

function lessonProgressMarkup(step, total) {
  return `
    <div class="lesson-topline">
      <button class="back-button" id="exit-lesson" aria-label="Exit lesson">←</button>
      <div class="progress-track" role="progressbar" aria-label="Lesson progress" aria-valuenow="${step}" aria-valuemin="0" aria-valuemax="${total}">
        <div class="progress-fill" style="width:${Math.round(step / total * 100)}%"></div>
      </div>
      <span>${step}/${total}</span>
    </div>`;
}

function wireExit() {
  document.querySelector("#exit-lesson").addEventListener("click", renderHome);
}

function stopPronunciation() {
  if (activeAudio) {
    activeAudio.onended = null;
    activeAudio.onerror = null;
    activeAudio.pause();
    activeAudio.currentTime = 0;
    activeAudio = null;
  }
  if (activeVoiceWait) {
    const cancelVoiceWait = activeVoiceWait;
    activeVoiceWait = null;
    cancelVoiceWait();
  }
  if (activeRecognition) {
    const recognition = activeRecognition;
    activeRecognition = null;
    recognition.onresult = null;
    recognition.onerror = null;
    recognition.onend = null;
    recognition.abort();
  }
  restoreRecognitionButton();
  if (activeUtterance) {
    activeUtterance.onend = null;
    activeUtterance.onerror = null;
    activeUtterance = null;
  }
  if (window.speechSynthesis) window.speechSynthesis.cancel();
}

function restoreRecognitionButton(button = activeRecognitionButton, buttonLabel = activeRecognitionButtonLabel) {
  if (!button) return;
  button.disabled = false;
  if (buttonLabel) button.textContent = buttonLabel;
  if (activeRecognitionButton === button) {
    activeRecognitionButton = null;
    activeRecognitionButtonLabel = "";
  }
}

function setPronunciationFeedback(message, state = "") {
  const feedback = document.querySelector("#pronunciation-feedback");
  if (!feedback) return;
  feedback.textContent = message;
  feedback.className = `pronunciation-feedback${state ? ` ${state}` : ""}`;
}

function findTamilVoice(synthesis) {
  return synthesis.getVoices().find((voice) => /^ta(?:[-_]|$)/i.test(voice.lang)) || null;
}

function waitForTamilVoice(synthesis) {
  const availableVoice = findTamilVoice(synthesis);
  if (availableVoice) return Promise.resolve(availableVoice);

  return new Promise((resolve) => {
    let timeoutId;
    const finish = (voice) => {
      synthesis.removeEventListener("voiceschanged", onVoicesChanged);
      window.clearTimeout(timeoutId);
      if (activeVoiceWait === cancelWait) activeVoiceWait = null;
      resolve(voice);
    };
    const onVoicesChanged = () => {
      const voice = findTamilVoice(synthesis);
      if (voice) finish(voice);
    };
    const cancelWait = () => finish(null);

    activeVoiceWait = cancelWait;
    synthesis.addEventListener("voiceschanged", onVoicesChanged);
    timeoutId = window.setTimeout(() => finish(findTamilVoice(synthesis)), 5000);
    onVoicesChanged();
  });
}

function speakTamil(text, setFeedback) {
  stopPronunciation();
  const generatedAudioPath = window.NILA_AUDIO?.[text];
  if (generatedAudioPath) {
    const audio = new Audio(generatedAudioPath);
    activeAudio = audio;
    audio.onended = () => {
      if (activeAudio !== audio) return;
      activeAudio = null;
      setFeedback("Generated Tamil pronunciation played.");
    };
    audio.onerror = () => {
      if (activeAudio !== audio) return;
      activeAudio = null;
      setFeedback("Couldn't load the generated Tamil audio. Check the audio file and manifest.", "error");
    };
    setFeedback("Playing generated Tamil pronunciation…");
    audio.play().catch((error) => {
      if (activeAudio !== audio) return;
      activeAudio = null;
      setFeedback(`Couldn't play the generated audio (${error.name}).`, "error");
    });
    return;
  }

  const SpeechUtterance = window.SpeechSynthesisUtterance;
  if (!window.speechSynthesis || !SpeechUtterance) {
    setFeedback("No generated audio or browser speech is available. Enable a Tamil voice on your device.", "error");
    return;
  }

  const utterance = new SpeechUtterance(text);
  activeUtterance = utterance;
  utterance.rate = 0.82;
  setFeedback("Looking for a Tamil voice…");
  waitForTamilVoice(window.speechSynthesis).then((malayalamVoice) => {
    if (activeUtterance !== utterance) return;
    if (!malayalamVoice) {
      activeUtterance = null;
      setFeedback("No Tamil voice is available in this browser. Enable a Tamil voice in your device's speech settings.", "error");
      return;
    }

    utterance.voice = malayalamVoice;
    utterance.lang = malayalamVoice.lang;
    utterance.onend = () => {
      if (activeUtterance !== utterance) return;
      activeUtterance = null;
      setFeedback("Pronunciation played.");
    };
    utterance.onerror = () => {
      if (activeUtterance !== utterance) return;
      activeUtterance = null;
      setFeedback("Couldn't play the Tamil voice. Check your device's speech settings.", "error");
    };
    setFeedback(`Using ${malayalamVoice.name} (${malayalamVoice.lang})…`);
    try {
      window.speechSynthesis.speak(utterance);
    } catch (error) {
      activeUtterance = null;
      setFeedback(`Couldn't start audio playback (${error.name}).`, "error");
    }
  }).catch((error) => {
    if (activeUtterance !== utterance) return;
    activeUtterance = null;
    setFeedback(`Couldn't load Tamil voices (${error.name}).`, "error");
  });
}

function playPronunciation(card) {
  speakTamil(card.word, setPronunciationFeedback);
}

function setScriptFeedback(message, state = "") {
  const feedback = document.querySelector("#script-feedback");
  if (!feedback) return;
  feedback.textContent = message;
  feedback.className = `script-feedback${state ? ` ${state}` : ""}`;
}

function renderScriptExplorer(selectedConsonant = malayalamConsonants[0], playSelection = false) {
  stopPronunciation();
  activeLesson = null;
  const modifierForms = vowelModifiers.map((modifier) => {
    const form = selectedConsonant.letter + modifier.sign;
    const roman = selectedConsonant.roman.slice(0, -1) + modifier.roman;
    return `
      <button class="syllable-choice" type="button" data-form="${escapeHtml(form)}" aria-label="Play ${escapeHtml(form)} ${escapeHtml(roman)}">
        <span class="syllable-letter" lang="ta">${escapeHtml(form)}</span>
        <span class="syllable-roman">${escapeHtml(roman)}</span>
      </button>`;
  }).join("");

  app.innerHTML = `
    <section class="script-explorer">
      <div class="script-heading">
        <button class="back-button" id="script-back" aria-label="Back to learning path">←</button>
        <div>
          <p class="eyebrow">Listen and explore</p>
          <h1>Tamil letters</h1>
        </div>
      </div>
      <p class="script-intro">Tap a consonant to hear its basic sound, then tap a form below to hear it with a vowel sign. The base consonant has an inherent “a” sound; <span lang="ta">்</span> removes that vowel.</p>
      <section class="script-section" aria-labelledby="vowels-title">
        <h2 id="vowels-title">Independent vowels</h2>
        <div class="letter-grid">
          ${malayalamVowels.map((vowel) => `
            <button class="letter-choice" type="button" data-vowel="${escapeHtml(vowel.letter)}" aria-label="Play ${escapeHtml(vowel.letter)} ${escapeHtml(vowel.roman)}">
              <span class="letter-glyph" lang="ta">${escapeHtml(vowel.letter)}</span>
              <span class="letter-roman">${escapeHtml(vowel.roman)}</span>
            </button>`).join("")}
        </div>
      </section>
      <section class="script-section" aria-labelledby="consonants-title">
        <h2 id="consonants-title">Consonants</h2>
        <div class="consonant-grid">
          ${consonantRows.map((row) => `
            <div class="consonant-row" role="group" aria-label="${escapeHtml(row.name)}">
              ${row.letters.map((letter) => {
                const consonant = malayalamConsonants.find((item) => item.letter === letter);
                if (!consonant) return "";
                return `
                  <button class="letter-choice${consonant === selectedConsonant ? " selected" : ""}" type="button" data-consonant="${escapeHtml(consonant.letter)}" aria-pressed="${consonant === selectedConsonant}">
                    <span class="letter-glyph" lang="ta">${escapeHtml(consonant.letter)}</span>
                    <span class="letter-roman">${escapeHtml(consonant.roman)}</span>
                  </button>`;
              }).join("")}
            </div>`).join("")}
        </div>
      </section>
      <section class="script-section" aria-labelledby="forms-title">
        <h2 id="forms-title">Forms of <span lang="ta">${escapeHtml(selectedConsonant.letter)}</span></h2>
        <div class="letter-grid syllable-grid">${modifierForms}</div>
      </section>
      <p class="script-feedback" id="script-feedback" aria-live="polite"></p>
      <p class="script-note">Audio uses your browser's Tamil voice; availability varies by device.</p>
    </section>`;

  document.querySelector("#script-back").addEventListener("click", renderHome);
  app.querySelectorAll("[data-vowel]").forEach((button) => {
    button.addEventListener("click", () => speakTamil(button.dataset.vowel, setScriptFeedback));
  });
  app.querySelectorAll("[data-consonant]").forEach((button) => {
    button.addEventListener("click", () => {
      const consonant = malayalamConsonants.find((item) => item.letter === button.dataset.consonant);
      if (!consonant) return;
      renderScriptExplorer(consonant, true);
    });
  });
  app.querySelectorAll("[data-form]").forEach((button) => {
    button.addEventListener("click", () => speakTamil(button.dataset.form, setScriptFeedback));
  });
  if (playSelection) {
    app.querySelector(`[data-consonant="${selectedConsonant.letter}"]`).focus();
    speakTamil(selectedConsonant.letter, setScriptFeedback);
  }
}

function renderConsonantGridPractice() {
  stopPronunciation();
  const consonantRowsMarkup = consonantRows.map((row) => `
    <section class="tamil-consonant-group" aria-label="${escapeHtml(row.name)}">
      <h2>${escapeHtml(row.name)}</h2>
      <p>${escapeHtml(row.place || "")}</p>
      <div class="letter-grid">
        ${row.letters.map((letter) => {
          const consonant = malayalamConsonants.find((item) => item.letter === letter);
          if (!consonant) return "";
          return `
            <button class="letter-choice" type="button" data-grid-letter="${escapeHtml(letter)}" lang="ta" aria-label="Hear ${escapeHtml(letter)} ${escapeHtml(consonant.roman)}">
              <span class="letter-glyph">${escapeHtml(letter)}</span>
              <span class="letter-roman">${escapeHtml(consonant.roman)}</span>
            </button>`;
        }).join("")}
      </div>
    </section>`).join("");
  app.innerHTML = `
    <section class="script-explorer script-lesson">
      ${lessonProgressMarkup(1, activeLesson.activityCount)}
      <p class="eyebrow">Beginning script lesson</p>
      <h1>Tamil consonant groups</h1>
      <p class="script-intro">Tamil has 18 core consonants, grouped here by where they are formed. The additional Grantha letters are used mainly in loanwords. A consonant's sound can vary with its place in a word, so these are useful starting pronunciations.</p>
      <div class="tamil-consonant-groups">${consonantRowsMarkup}</div>
      <p class="script-feedback" id="grid-feedback" aria-live="polite"></p>
      <p class="script-note">This practice starts with five consonants. Tap any chart letter to hear its pronunciation.</p>
      <div class="script-lesson-actions">
        <button class="button" id="start-grid-writing" type="button">Practice these letters</button>
      </div>
    </section>`;
  wireExit();
  app.querySelectorAll("[data-grid-letter]").forEach((button) => button.addEventListener("click", () => {
    speakTamil(button.dataset.gridLetter, (message, state = "") => {
      const feedback = document.querySelector("#grid-feedback");
      if (!feedback) return;
      feedback.textContent = message;
      feedback.className = `script-feedback${state === "error" ? " error" : ""}`;
    });
  }));
  document.querySelector("#start-grid-writing").addEventListener("click", startScriptWritingPractice);
}

function wireScriptPracticeAudio(feedbackId) {
  app.querySelectorAll("[data-practice-audio]").forEach((button) => {
    button.addEventListener("click", () => {
      speakTamil(button.dataset.practiceAudio, (message, state = "") => {
        const feedback = document.querySelector(`#${feedbackId}`);
        if (!feedback) return;
        feedback.textContent = message;
        feedback.className = `script-feedback${state === "error" ? " error" : ""}`;
      });
    });
  });
}

function renderIndependentVowelPractice() {
  stopPronunciation();
  app.innerHTML = `
    <section class="script-explorer script-lesson">
      ${lessonProgressMarkup(1, activeLesson.activityCount)}
      <p class="eyebrow">Beginning script lesson</p>
      <h1>Stand-alone vowels</h1>
      <p class="script-intro">These are full vowel letters. Use a stand-alone vowel when the vowel begins a syllable, rather than attaching a sign to a consonant. Tap a vowel to hear it.</p>
      <div class="letter-grid independent-vowel-grid">
        ${malayalamVowels.map((vowel) => `
          <button class="letter-choice" type="button" data-practice-audio="${escapeHtml(vowel.letter)}" lang="ta" aria-label="Hear ${escapeHtml(vowel.letter)}">
            <span class="letter-glyph">${escapeHtml(vowel.letter)}</span>
          </button>
        `).join("")}
      </div>
      <p class="script-feedback" id="vowel-feedback" aria-live="polite"></p>
      <p class="script-note">The chart shows the full vowel set. Practice starts with five familiar vowels.</p>
      <div class="script-lesson-actions">
        <button class="button" id="start-vowel-writing" type="button">Practice these vowels</button>
      </div>
    </section>`;
  wireExit();
  wireScriptPracticeAudio("vowel-feedback");
  document.querySelector("#start-vowel-writing").addEventListener("click", startScriptWritingPractice);
}

function renderVowelModifierPractice() {
  stopPronunciation();
  const baseConsonant = malayalamConsonants[0];
  const forms = vowelModifiers.map((modifier) => ({
    form: `${baseConsonant.letter}${modifier.sign}`,
    sign: modifier.label,
    sound: modifier.sign
      ? `${baseConsonant.roman.slice(0, -1)}${modifier.roman}`
      : baseConsonant.roman,
  }));
  app.innerHTML = `
    <section class="script-explorer script-lesson">
      ${lessonProgressMarkup(1, activeLesson.activityCount)}
      <p class="eyebrow">Beginning script lesson</p>
      <h1>Vowel signs change a consonant</h1>
      <p class="script-intro">A consonant such as <span lang="ta">${escapeHtml(baseConsonant.letter)}</span> has an inherent short “a” vowel. Add a vowel sign to change that sound. Some signs appear before or around the consonant when rendered.</p>
      <div class="letter-grid modifier-form-grid">
        ${forms.map((item) => `
          <button class="syllable-choice" type="button" data-practice-audio="${escapeHtml(item.form)}" lang="ta" aria-label="Hear ${escapeHtml(item.form)}">
            <span class="syllable-letter">${escapeHtml(item.form)}</span>
            <span class="letter-roman">${escapeHtml(item.sound)} · ${escapeHtml(item.sign)}</span>
          </button>
        `).join("")}
      </div>
      <p class="script-feedback" id="modifier-feedback" aria-live="polite"></p>
      <p class="script-note">The chart includes the independent vowel signs and the pulli mark, which removes the inherent vowel. Practice starts with five common forms.</p>
      <div class="script-lesson-actions">
        <button class="button" id="start-modifier-writing" type="button">Practice these forms</button>
      </div>
    </section>`;
  wireExit();
  wireScriptPracticeAudio("modifier-feedback");
  document.querySelector("#start-modifier-writing").addEventListener("click", startScriptWritingPractice);
}

function renderDoubleConsonantPractice() {
  stopPronunciation();
  app.innerHTML = `
    <section class="script-explorer script-lesson">
      ${lessonProgressMarkup(1, activeLesson.activityCount)}
      <p class="eyebrow">Beginning script lesson</p>
      <h1>Double consonants</h1>
      <p class="script-intro">Tamil can hold a consonant sound longer by doubling it. In writing, the first consonant is joined to the next with a virama. Tap each example to hear the word.</p>
      <div class="double-consonant-list">
        ${doubleConsonantExamples.map((example) => `
          <button class="double-consonant-example" type="button" data-practice-audio="${escapeHtml(example.word)}" lang="ta" aria-label="Hear ${escapeHtml(example.word)}, meaning ${escapeHtml(example.meaning)}">
            <span class="double-consonant-word">${escapeHtml(example.word.slice(0, example.word.indexOf(example.doubled)))}<strong>${escapeHtml(example.doubled)}</strong>${escapeHtml(example.word.slice(example.word.indexOf(example.doubled) + example.doubled.length))}</span>
            <span class="double-consonant-meaning">${escapeHtml(example.meaning)}</span>
          </button>
        `).join("")}
      </div>
      <p class="script-feedback" id="double-feedback" aria-live="polite"></p>
      <p class="script-note">Type each whole example word in the practice step; the check confirms the characters, not handwriting.</p>
      <div class="script-lesson-actions">
        <button class="button" id="start-double-writing" type="button">Practice these words</button>
      </div>
    </section>`;
  wireExit();
  wireScriptPracticeAudio("double-feedback");
  document.querySelector("#start-double-writing").addEventListener("click", startScriptWritingPractice);
}

function startScriptWritingPractice() {
  letterPracticeIndex = 0;
  renderLetterWritingPractice();
}

function renderLetterWritingPractice() {
  stopPronunciation();
  cancelStrokeGuideAnimation();
  const targets = activeLesson.writeTargets;
  const target = targets[letterPracticeIndex];
  const unit = activeLesson.practiceUnit;
  const isLastLetter = letterPracticeIndex === targets.length - 1;
  const showStrokeGuide = activeLesson.supportsStrokeGuides !== false;
  const strokeTarget = unit === "word"
    ? doubleConsonantExamples.find((example) => example.word === target)?.doubled || target
    : target;
  const writingInstructions = unit === "word"
    ? showStrokeGuide
      ? "Type the full word. Show strokes traces the doubled consonant; use Say it to check pronunciation."
      : "Type the full word. Use Say it to check pronunciation."
    : "Typing is optional. Enter it to practice, or tap Next to continue without typing.";
  const strokeGuideMarkup = `
        <div class="letter-writing-controls">
          ${showStrokeGuide ? '<button class="button secondary" id="show-writing-stroke" type="button">✍️ Show strokes</button>' : ""}
          <button class="button secondary" id="hear-writing-target" type="button">🔊 Hear it</button>
          <button class="button secondary" id="say-writing-target" type="button">🎙️ Say it</button>
        </div>
        ${showStrokeGuide ? `
        <div class="letter-stroke-stage" id="letter-stroke-stage" hidden></div>
        <p class="script-feedback letter-stroke-feedback" id="letter-stroke-feedback" aria-live="polite"></p>
        <p class="letter-stroke-attribution"><a href="./THIRD-PARTY-NOTICES.txt">Stroke guide data attribution and license</a></p>` : ""}`;
  app.innerHTML = `
    <section class="script-explorer script-lesson">
      ${lessonProgressMarkup(letterPracticeIndex + 1, targets.length)}
      <p class="eyebrow">Practice · ${letterPracticeIndex + 1} of ${targets.length} ${escapeHtml(unit)}s</p>
      <h1>Type this Tamil ${escapeHtml(unit)}</h1>
      <p class="script-intro">${writingInstructions}</p>
      <div class="letter-writing-card">
        <span class="letter-writing-target" lang="ta">${escapeHtml(target)}</span>
        ${strokeGuideMarkup || '<button class="button secondary" id="hear-writing-target" type="button">🔊 Hear it</button>'}
      </div>
      <form class="letter-writing-form" id="letter-writing-form">
        <label for="letter-input">Type the text exactly</label>
        <input id="letter-input" name="letter" type="text" lang="ta" inputmode="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="தமிழ்" aria-describedby="letter-writing-feedback">
        <button class="button" id="check-letter" type="submit">Check</button>
      </form>
      <p class="script-feedback" id="letter-writing-feedback" aria-live="polite"></p>
      ${scriptKeyboardMarkup()}
      <p class="pronunciation-feedback" id="letter-pronunciation-feedback" aria-live="polite"></p>
      <p class="privacy-note letter-pronunciation-note">This is an approximate speech-recognition check, not a score. Your browser may process microphone audio; Nila doesn't store recordings.</p>
      <p class="script-note">This checks that you entered the correct text; it cannot judge handwriting or stroke shape.</p>
      <div class="script-lesson-actions">
        <button class="button" id="next-writing-letter" type="button" ${unit === "word" ? "disabled" : ""}>${isLastLetter ? "Finish lesson" : "Next"}</button>
      </div>
      ${reportProblemMarkup([`Typing practice: ${target}`])}
    </section>`;
  wireExit();

  const input = document.querySelector("#letter-input");
  wireScriptKeyboard(input);
  const checkButton = document.querySelector("#check-letter");
  const feedback = document.querySelector("#letter-writing-feedback");
  const strokeButton = document.querySelector("#show-writing-stroke");
  if (strokeButton) {
    strokeButton.addEventListener("click", () => {
      showWritingStrokeOrder(
        strokeTarget,
        document.querySelector("#letter-stroke-stage"),
        document.querySelector("#letter-stroke-feedback"),
        strokeButton,
      );
    });
  }
  const sayButton = document.querySelector("#say-writing-target");
  if (sayButton) {
    const speechFeedback = document.querySelector("#letter-pronunciation-feedback");
    const roman = scriptPracticeRoman(target, unit);
    sayButton.addEventListener("click", () => {
      listenForPronunciation(
        { word: target, roman },
        {
          button: sayButton,
          buttonLabel: "🎙️ Say it",
          instruction: "Say this Tamil sound now…",
          setFeedback: (message, state = "") => {
            speechFeedback.textContent = message;
            speechFeedback.className = `pronunciation-feedback${state ? ` ${state}` : ""}`;
          },
        },
      );
    });
  }
  document.querySelector("#hear-writing-target").addEventListener("click", () => {
    speakTamil(target, (message) => {
      feedback.textContent = message;
      feedback.className = "script-feedback";
    });
  });
  document.querySelector("#letter-writing-form").addEventListener("submit", (event) => {
    event.preventDefault();
    if (input.value.trim().normalize("NFC") === target) {
      correctAnswers += 1;
      input.disabled = true;
      checkButton.disabled = true;
      feedback.textContent = `Correct! You typed ${target}.`;
      feedback.className = "script-feedback success";
      document.querySelector("#next-writing-letter").disabled = false;
    } else {
      feedback.textContent = `Not quite. Enter ${target} exactly, then try again.`;
      feedback.className = "script-feedback error";
      input.focus();
    }
  });
  document.querySelector("#next-writing-letter").addEventListener("click", () => {
    if (isLastLetter) {
      finishLesson();
      return;
    }
    letterPracticeIndex += 1;
    renderLetterWritingPractice();
  });
}

function cancelStrokeGuideAnimation() {
  activeStrokeGuideController?.abort();
  activeStrokeGuideController = null;
}

function scriptPracticeRoman(target, unit) {
  if (unit === "letter") {
    return malayalamConsonants.find((consonant) => consonant.letter === target)?.roman || "";
  }
  if (unit === "vowel") {
    return malayalamVowels.find((vowel) => vowel.letter === target)?.roman || "";
  }
  if (unit === "consonant form") {
    const consonant = malayalamConsonants.find((item) => target.startsWith(item.letter));
    const modifier = vowelModifiers.find((item) => item.sign && target.endsWith(item.sign));
    if (consonant && modifier) return `${consonant.roman.slice(0, -1)}${modifier.roman}`;
  }
  if (unit === "word") {
    return doubleConsonantExamples.find((example) => example.word === target)?.roman || "";
  }
  return "";
}

function loadStrokeGuideData() {
  if (!strokeGuideDataPromise) {
    strokeGuideDataPromise = fetch("./stroke-guide-data.json")
      .then((response) => {
        if (!response.ok) throw new Error(`Failed to load stroke guide data (${response.status}).`);
        return response.json();
      })
      .then((data) => {
        if (!data || typeof data !== "object" || Array.isArray(data)) {
          throw new Error("Stroke guide data has an invalid format.");
        }
        return data;
      })
      .catch((error) => {
        strokeGuideDataPromise = null;
        throw error;
      });
  }
  return strokeGuideDataPromise;
}

async function showWritingStrokeOrder(target, stage, feedback, button) {
  stopPronunciation();
  cancelStrokeGuideAnimation();
  const controller = new AbortController();
  activeStrokeGuideController = controller;
  const { signal } = controller;
  button.disabled = true;
  stage.hidden = false;
  stage.replaceChildren();
  feedback.className = "script-feedback letter-stroke-feedback";
  feedback.textContent = "Preparing the stroke guide...";

  try {
    const strokeData = await loadStrokeGuideData();
    if (signal.aborted) return;
    const entry = strokeData[target];
    if (!entry || !Array.isArray(entry.strokes) || entry.strokes.length === 0) {
      throw new Error(`No stroke-order data is available for ${target}.`);
    }

    const svgNamespace = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNamespace, "svg");
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", `Stroke-by-stroke writing guide for ${target}`);
    svg.setAttribute("viewBox", "0 0 2048 2048");
    const group = document.createElementNS(svgNamespace, "g");
    const paths = entry.strokes.map((stroke) => {
      if (typeof stroke.d !== "string" || !stroke.d) {
        throw new Error(`Stroke data for ${target} contains an invalid path.`);
      }
      const path = document.createElementNS(svgNamespace, "path");
      path.setAttribute("d", stroke.d);
      path.setAttribute("class", "letter-stroke-path");
      group.appendChild(path);
      return path;
    });
    svg.appendChild(group);
    stage.replaceChildren(svg);

    const bounds = group.getBBox();
    if (!Number.isFinite(bounds.x) || bounds.width <= 0 || bounds.height <= 0) {
      throw new Error(`Stroke data for ${target} could not be measured.`);
    }
    const padding = 150;
    svg.setAttribute(
      "viewBox",
      `${bounds.x - padding} ${bounds.y - padding} ${bounds.width + padding * 2} ${bounds.height + padding * 2}`,
    );

    const stylus = document.createElementNS(svgNamespace, "circle");
    stylus.setAttribute("class", "letter-stroke-tip");
    stylus.setAttribute("r", "34");
    stylus.setAttribute("opacity", "0");
    svg.appendChild(stylus);

    const strokeLengths = paths.map((path) => {
      const length = path.getTotalLength();
      if (length > 0) {
        path.setAttribute("stroke-dasharray", `${length}`);
        path.setAttribute("stroke-dashoffset", `${length}`);
      }
      return length;
    });
    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    feedback.textContent = `Drawing ${target} in stroke order...`;
    for (const [index, path] of paths.entries()) {
      if (signal.aborted) return;
      const length = strokeLengths[index];
      if (length <= 0) continue;
      const duration = reducedMotion ? 0 : Math.max(180, Math.min(900, length / 6));
      await animateStrokePath(path, stylus, length, duration, signal);
    }
    if (signal.aborted) return;
    stylus.setAttribute("opacity", "0");
    feedback.className = "script-feedback letter-stroke-feedback success";
    feedback.textContent = "Stroke order complete. Tap the button again to replay.";
  } catch (error) {
    if (!signal.aborted) {
      console.error("Could not show the Tamil stroke guide.", error);
      feedback.className = "script-feedback letter-stroke-feedback error";
      feedback.textContent = "The stroke guide could not be loaded. Please try again.";
    }
  } finally {
    if (activeStrokeGuideController === controller) activeStrokeGuideController = null;
    if (!signal.aborted) button.disabled = false;
  }
}

function animateStrokePath(path, stylus, length, duration, signal) {
  const startPoint = path.getPointAtLength(0);
  stylus.setAttribute("cx", `${startPoint.x}`);
  stylus.setAttribute("cy", `${startPoint.y}`);
  stylus.setAttribute("opacity", "1");
  if (duration === 0) {
    path.setAttribute("stroke-dashoffset", "0");
    const endPoint = path.getPointAtLength(length);
    stylus.setAttribute("cx", `${endPoint.x}`);
    stylus.setAttribute("cy", `${endPoint.y}`);
    return Promise.resolve();
  }

  return new Promise((resolve) => {
    let frameId = 0;
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      signal.removeEventListener("abort", onAbort);
      resolve();
    };
    const onAbort = () => {
      cancelAnimationFrame(frameId);
      finish();
    };
    signal.addEventListener("abort", onAbort, { once: true });
    const startTime = performance.now();
    const drawFrame = (now) => {
      if (signal.aborted) {
        onAbort();
        return;
      }
      const progress = Math.min(1, (now - startTime) / duration);
      path.setAttribute("stroke-dashoffset", `${length * (1 - progress)}`);
      const point = path.getPointAtLength(length * progress);
      stylus.setAttribute("cx", `${point.x}`);
      stylus.setAttribute("cy", `${point.y}`);
      if (progress < 1) frameId = requestAnimationFrame(drawFrame);
      else finish();
    };
    frameId = requestAnimationFrame(drawFrame);
  });
}

function normalizeSpeechText(text) {
  return text.normalize("NFC").toLocaleLowerCase().replace(/[\s.,!?;:।]/g, "");
}

function listenForPronunciation(card, options = {}) {
  const button = options.button || document.querySelector("#practice-pronunciation");
  const setFeedback = options.setFeedback || setPronunciationFeedback;
  const buttonLabel = options.buttonLabel || "🎙️ Try saying it";
  const instruction = options.instruction || "Say the Tamil word now…";
  const onMatch = options.onMatch || (() => {});
  const onTranscript = options.onTranscript;
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Recognition) {
    setFeedback("Speech recognition isn't supported in this browser. Try another browser or device with Tamil speech recognition.", "error");
    return;
  }
  if (!window.isSecureContext) {
    setFeedback("Microphone practice requires HTTPS or localhost.", "error");
    return;
  }

  stopPronunciation();
  const recognition = new Recognition();
  recognition.lang = "ta-IN";
  recognition.interimResults = false;
  recognition.maxAlternatives = 3;
  activeRecognition = recognition;

  button.disabled = true;
  button.textContent = "Listening…";
  activeRecognitionButton = button;
  activeRecognitionButtonLabel = buttonLabel;
  setFeedback(instruction);

  recognition.onresult = (event) => {
    if (activeRecognition !== recognition) return;
    const alternatives = Array.from(event.results[0], (result) => result.transcript);
    const heard = alternatives[0] || "";
    if (onTranscript) {
      activeRecognition = null;
      restoreRecognitionButton(button, buttonLabel);
      if (!heard) {
        setFeedback("No clear speech was recognized. Try again.", "error");
        return;
      }
      onTranscript(heard);
      return;
    }
    const expected = [card.word, card.roman]
      .filter(Boolean)
      .map(normalizeSpeechText);
    const matches = alternatives.some((alternative) => expected.includes(normalizeSpeechText(alternative)));
    activeRecognition = null;
    restoreRecognitionButton(button, buttonLabel);
    if (matches) onMatch();
    setFeedback(
      matches
        ? `The browser recognized “${heard}”. Nice!`
        : heard
          ? `The browser heard “${heard}”. It didn't match exactly—try again.`
          : "No clear word was recognized. Try again.",
      matches ? "success" : "error",
    );
  };
  recognition.onerror = (event) => {
    if (activeRecognition !== recognition) return;
    activeRecognition = null;
    restoreRecognitionButton(button, buttonLabel);
    const messages = {
      "not-allowed": "Microphone permission was denied. Allow microphone access in your browser settings.",
      "service-not-allowed": "The browser's speech recognition service isn't available.",
      "no-speech": "No speech was detected. Try again and speak clearly.",
      "audio-capture": "No microphone could be accessed.",
      network: "Speech recognition needs a network connection in this browser.",
      "language-not-supported": "Tamil speech recognition isn't supported by this browser.",
    };
    setFeedback(messages[event.error] || "Speech recognition failed. Please try again.", "error");
  };
  recognition.onend = () => {
    if (activeRecognition !== recognition) return;
    activeRecognition = null;
    restoreRecognitionButton(button, buttonLabel);
    setFeedback("No clear word was recognized. Try again.", "error");
  };

  try {
    recognition.start();
  } catch (error) {
    activeRecognition = null;
    restoreRecognitionButton(button, buttonLabel);
    setFeedback(`Couldn't start microphone practice (${error.name}).`, "error");
  }
}

function renderCard() {
  stopPronunciation();
  const card = activeLesson.cards[cardIndex];
  const totalSteps = activeLesson.cards.length + activeLesson.questions.length;
  app.innerHTML = `
    <section class="lesson-screen">
      ${lessonProgressMarkup(cardIndex + 1, totalSteps)}
      <p class="eyebrow">${escapeHtml(activeLesson.title)} · New word</p>
      <h1 class="lesson-prompt">Read this in Tamil</h1>
      <article class="word-card">
        <p class="word-malayalam" lang="ta">${escapeHtml(card.word)}</p>
        <p class="word-roman">${escapeHtml(card.roman)}</p>
        <p class="word-meaning">${escapeHtml(card.meaning)}</p>
        <div class="pronunciation-controls">
          <button class="button secondary" id="play-pronunciation" type="button">🔊 Hear it</button>
          <button class="button secondary" id="practice-pronunciation" type="button">🎙️ Try saying it</button>
        </div>
        <p class="pronunciation-feedback" id="pronunciation-feedback" aria-live="polite"></p>
        <p class="privacy-note">This is an approximate browser speech-recognition check, not a pronunciation score. Your browser may process microphone audio with its speech service; Nila doesn't store recordings.</p>
      </article>
      <div class="lesson-footer"><button class="button" id="next-card">${cardIndex === activeLesson.cards.length - 1 ? "Practice these words" : "Got it"}</button></div>
    </section>`;
  wireExit();
  document.querySelector("#play-pronunciation").addEventListener("click", () => playPronunciation(card));
  document.querySelector("#practice-pronunciation").addEventListener("click", () => listenForPronunciation(card));
  document.querySelector("#next-card").addEventListener("click", () => {
    if (cardIndex < activeLesson.cards.length - 1) {
      cardIndex += 1;
      renderCard();
    } else {
      renderQuestion();
    }
  });
}

function renderMatchingChallenge() {
  stopPronunciation();
  const pairs = activeLesson.matchingPairs;
  const total = pairs.length;
  const matched = matchedPairIndexes.size;
  const leftChoices = pairs.map((pair, index) => `
    <button class="match-option malayalam${matchedPairIndexes.has(index) ? " matched" : ""}${selectedTamilMatch === index ? " selected" : ""}"
      type="button" data-malayalam-match="${index}" lang="ta" ${matchedPairIndexes.has(index) ? "disabled" : ""}>
      ${escapeHtml(pair.malayalam)}
    </button>
  `).join("");
  const rightChoices = matchingMeaningOrder.map((index) => `
    <button class="match-option${matchedPairIndexes.has(index) ? " matched" : ""}"
      type="button" data-meaning-match="${index}" ${matchedPairIndexes.has(index) ? "disabled" : ""}>
      ${escapeHtml(pairs[index].meaning)}
    </button>
  `).join("");

  app.innerHTML = `
    <section class="lesson-screen matching-screen">
      ${lessonProgressMarkup(matched + 1, total)}
      <p class="eyebrow">Review checkpoint · ${escapeHtml(activeLesson.title)}</p>
      <h1 class="quiz-question">Match each Tamil word with its meaning</h1>
      <p class="matching-count" id="matching-count">${matched} of ${total} pairs matched</p>
      <div class="matching-board">
        <section class="matching-column" aria-labelledby="malayalam-matches-title">
          <h2 id="malayalam-matches-title">Tamil</h2>
          <div class="matching-options" role="group" aria-label="Tamil words">${leftChoices}</div>
        </section>
        <section class="matching-column" aria-labelledby="meaning-matches-title">
          <h2 id="meaning-matches-title">Meaning</h2>
          <div class="matching-options" role="group" aria-label="English meanings">${rightChoices}</div>
        </section>
      </div>
      <p class="feedback" id="match-feedback" aria-live="polite">Select a Tamil word, then choose its meaning.</p>
      ${reportProblemMarkup(["Matching pairs:", ...pairs.map((pair) => `${pair.malayalam} = ${pair.meaning}`)])}
    </section>`;
  wireExit();

  app.querySelectorAll("[data-malayalam-match]").forEach((button) => {
    button.addEventListener("click", () => {
      app.querySelectorAll(".match-option.incorrect").forEach((incorrect) => {
        incorrect.classList.remove("incorrect");
      });
      app.querySelectorAll("[data-malayalam-match].selected").forEach((selected) => {
        selected.classList.remove("selected");
      });
      selectedTamilMatch = Number(button.dataset.malayalamMatch);
      button.classList.add("selected");
      const feedback = document.querySelector("#match-feedback");
      feedback.className = "feedback";
      feedback.textContent = "Now choose its English meaning.";
      speakTamil(pairs[selectedTamilMatch].malayalam, (message, state = "") => {
        feedback.textContent = message;
        feedback.className = `feedback${state === "error" ? " try-again" : ""}`;
      });
    });
  });

  app.querySelectorAll("[data-meaning-match]").forEach((button) => {
    button.addEventListener("click", () => {
      const feedback = document.querySelector("#match-feedback");
      if (selectedTamilMatch === null) {
        feedback.className = "feedback try-again";
        feedback.textContent = "Choose a Tamil word first.";
        return;
      }

      const meaningIndex = Number(button.dataset.meaningMatch);
      if (selectedTamilMatch !== meaningIndex) {
        app.querySelectorAll(".match-option.incorrect").forEach((incorrect) => {
          incorrect.classList.remove("incorrect");
        });
        app.querySelector(`[data-malayalam-match="${selectedTamilMatch}"]`).classList.add("incorrect");
        button.classList.add("incorrect");
        feedback.className = "feedback try-again";
        feedback.textContent = "Not that pair. Try another meaning.";
        return;
      }

      const matchedIndex = selectedTamilMatch;
      app.querySelectorAll(".match-option.incorrect").forEach((incorrect) => {
        incorrect.classList.remove("incorrect");
      });
      matchedPairIndexes.add(matchedIndex);
      correctAnswers += 1;
      selectedTamilMatch = null;
      button.disabled = true;
      button.classList.remove("selected", "incorrect");
      button.classList.add("matched");
      const wordButton = app.querySelector(`[data-malayalam-match="${matchedIndex}"]`);
      wordButton.disabled = true;
      wordButton.classList.remove("selected", "incorrect");
      wordButton.classList.add("matched");

      feedback.className = "feedback good";
      feedback.textContent = `Good match! ${pairs[matchedIndex].malayalam} means “${pairs[matchedIndex].meaning}”.`;
      document.querySelector("#matching-count").textContent = `${matchedPairIndexes.size} of ${total} pairs matched`;
      const progress = document.querySelector('[role="progressbar"]');
      progress.setAttribute("aria-valuenow", String(Math.min(matchedPairIndexes.size + 1, total)));
      progress.querySelector(".progress-fill").style.width = `${Math.round(matchedPairIndexes.size / total * 100)}%`;
      document.querySelector(".lesson-topline > span").textContent = `${matchedPairIndexes.size}/${total}`;

      if (matchedPairIndexes.size === total) {
        finishLesson();
      } else {
        const nextUnmatchedIndex = pairs.findIndex((_, index) => !matchedPairIndexes.has(index));
        app.querySelector(`[data-malayalam-match="${nextUnmatchedIndex}"]`).focus();
      }
    });
  });
}

function renderMayaReply(reply) {
  return `
    <article class="maya-message maya-message-maya">
      <span class="maya-speaker">Maya</span>
      <p class="call-line-malayalam" lang="ta">${escapeHtml(reply.line)}</p>
      <p class="call-line-roman">${escapeHtml(reply.roman)}</p>
      <p class="call-line-meaning">${escapeHtml(reply.meaning)}</p>
    </article>`;
}

function getMayaReply(transcript) {
  const normalized = transcript.normalize("NFC").toLocaleLowerCase();
  const intent = mayaConversationContent.intents.find((item) => (
    item.keywords.some((keyword) => normalized.includes(keyword.normalize("NFC").toLocaleLowerCase()))
  ));
  if (!intent) {
    const reply = mayaConversationContent.fallback;
    return reply[Math.floor(Math.random() * reply.length)];
  }

  const isNegative = intent.negativeKeywords?.some((keyword) => (
    normalized.includes(keyword.normalize("NFC").toLocaleLowerCase())
  ));
  const replies = isNegative && intent.negativeReplies?.length
    ? intent.negativeReplies
    : intent.replies;
  return replies[Math.floor(Math.random() * replies.length)];
}

function setMayaConversationFeedback(message, state = "") {
  const feedback = document.querySelector("#maya-feedback");
  if (!feedback) return;
  feedback.textContent = message;
  feedback.className = `call-feedback${state ? ` ${state}` : ""}`;
}

function handleMayaTranscript(transcript) {
  const reply = getMayaReply(transcript);
  mayaConversationTurns.push({ heard: transcript, reply });
  mayaCurrentReply = reply;

  const history = document.querySelector("#maya-chat-history");
  if (!history) return;
  history.insertAdjacentHTML(
    "beforeend",
    `<article class="maya-message maya-message-user">
      <span class="maya-speaker">You</span>
      <p class="call-line-malayalam" lang="ta">${escapeHtml(transcript)}</p>
    </article>${renderMayaReply(reply)}`,
  );
  document.querySelector("#maya-turn-count").textContent = `${mayaConversationTurns.length} turns`;
  history.scrollTop = history.scrollHeight;
  setMayaConversationFeedback("Maya is replying…");
  speakTamil(reply.line, setMayaConversationFeedback);
}

function renderMayaConversation() {
  stopPronunciation();
  const opening = mayaConversationContent.opening;
  app.innerHTML = `
    <section class="lesson-screen">
      <div class="lesson-topline">
        <button class="back-button" id="exit-lesson" aria-label="Exit conversation">←</button>
        <span class="maya-turn-count" id="maya-turn-count">0 turns</span>
      </div>
      <section class="call-simulation" aria-label="Voice conversation with Maya">
        <div class="call-header">
          <span class="call-status"><span aria-hidden="true"></span> VOICE PRACTICE</span>
          <span class="call-turn">Maya</span>
        </div>
        <div class="call-stage">
          <div class="call-avatar" aria-hidden="true">👩🏿</div>
          <p class="call-person">Maya</p>
          <p class="call-person-role">Tamil practice partner</p>
        </div>
        <div class="maya-chat-history" id="maya-chat-history" role="log" aria-live="polite" aria-relevant="additions">
          ${renderMayaReply(opening)}
        </div>
        <div class="call-transcript">
          <div class="call-actions">
            <button class="button secondary" id="talk-to-maya" type="button">🎙️ Talk to Maya</button>
            <button class="button secondary" id="hear-maya" type="button">🔊 Hear Maya</button>
            <button class="call-end-button" id="end-maya-chat" type="button">End chat</button>
          </div>
          <p class="call-feedback" id="maya-feedback" aria-live="polite"></p>
        </div>
        <p class="maya-privacy-note">Maya reacts on this device to common topics like greetings, plans, food, and movies; unfamiliar speech may need rephrasing. The browser may process microphone audio with its speech service. Nila doesn't send chat text to an AI or save this conversation.</p>
      </section>
    </section>`;
  wireExit();
  document.querySelector("#talk-to-maya").addEventListener("click", (event) => {
    listenForPronunciation(
      { word: "", roman: "" },
      {
        button: event.currentTarget,
        buttonLabel: "🎙️ Talk to Maya",
        instruction: "Listening… speak freely in Tamil.",
        onTranscript: handleMayaTranscript,
        setFeedback: setMayaConversationFeedback,
      },
    );
  });
  document.querySelector("#hear-maya").addEventListener("click", () => {
    speakTamil(mayaCurrentReply.line, setMayaConversationFeedback);
  });
  document.querySelector("#end-maya-chat").addEventListener("click", endMayaConversation);
  speakTamil(opening.line, setMayaConversationFeedback);
}

function endMayaConversation() {
  stopPronunciation();
  if (mayaConversationTurns.length === 0) {
    renderHome();
    return;
  }
  correctAnswers = mayaConversationTurns.length;
  finishLesson();
}

function renderQuestion() {
  stopPronunciation();
  answerLocked = false;
  const currentQuestionIndex = questionOrder[questionIndex];
  const question = activeLesson.questions[currentQuestionIndex];
  const step = activeLesson.cards.length + questionIndex + 1;
  const isLastQuestionInRound = questionIndex === questionOrder.length - 1;
  const continueLabel = isLastQuestionInRound
    ? missedQuestionIndexes.size > 0 ? "Redo missed answers" : "Finish lesson"
    : "Continue";
  const callMarkup = activeLesson.callSimulation
    ? `
      <section class="call-simulation" aria-label="Scripted video call">
        <div class="call-header">
          <span class="call-status"><span aria-hidden="true"></span> SIMULATED CALL</span>
          <span class="call-turn">Turn ${questionIndex + 1} of ${questionOrder.length}</span>
        </div>
        <div class="call-stage">
          <div class="call-avatar" aria-hidden="true">👩🏿</div>
          <p class="call-person">Maya</p>
          <p class="call-person-role">Tamil practice partner</p>
          <div class="call-waveform" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span></div>
        </div>
        <div class="call-transcript">
          <p class="call-line-malayalam" lang="ta">${escapeHtml(question.partnerLine)}</p>
          <p class="call-line-roman">${escapeHtml(question.partnerRoman)}</p>
          <p class="call-line-meaning">${escapeHtml(question.partnerMeaning)}</p>
          <div class="call-actions">
            <button class="button secondary" id="hear-partner-line" type="button">🔊 Hear the line</button>
            <button class="call-end-button" id="end-call" type="button">End call</button>
          </div>
          <p class="call-feedback" id="call-feedback" aria-live="polite"></p>
        </div>
        <p class="call-disclaimer">Scripted role-play with an illustrated avatar; no live person or video stream.</p>
      </section>`
    : "";
  const practicePrompt = question.listening
    ? "Listening practice · choose the English meaning"
    : activeLesson.callSimulation
    ? question.spoken ? "Your turn · say it aloud" : "Your turn · choose a reply"
    : question.spoken ? "Speak your answer" : "Choose the best answer";
  const listeningMarkup = question.listening
    ? `
      <div class="listening-controls">
        <button class="button secondary" id="play-listening-audio" type="button">🔊 Play audio</button>
        <p class="call-feedback" id="listening-feedback" aria-live="polite"></p>
      </div>`
    : "";
  const audioChoices = question.script && question.audioChoices !== false && activeLesson.level > 10;
  const answerMarkup = question.spoken
    ? `
      <div class="oral-controls">
        <button class="button secondary" id="speak-answer" type="button">🎙️ Say your answer</button>
        <button class="button secondary" id="reveal-answer" type="button">Show answer and continue</button>
      </div>
      <p class="privacy-note">Speech recognition compares a transcript, not pronunciation quality. Your browser may process microphone audio with its speech service; Nila doesn't save recordings.</p>`
    : `
      ${listeningMarkup}
      <div class="quiz-answers" role="group" aria-label="Answer choices">
        ${question.choices.map((choice, index) => `
          <button class="answer${audioChoices ? " audio-answer" : question.script ? " malayalam" : ""}" data-choice="${index}" ${audioChoices ? `aria-label="Play Tamil answer ${index + 1}"` : question.script ? 'lang="ta"' : ""}>${audioChoices ? "🔊 …" : escapeHtml(choice)}${!audioChoices && question.choiceRoman?.[index] ? `<span class="answer-roman" lang="en">${escapeHtml(question.choiceRoman[index])}</span>` : ""}</button>
        `).join("")}
      </div>
      ${question.script ? `
        <p class="pronunciation-feedback" id="answer-pronunciation-feedback" aria-live="polite"></p>
        <div class="quiz-select">
          <button class="button" id="select-answer" type="button" disabled>Select</button>
          <button class="button secondary" id="play-correct-answer" type="button" aria-label="Play the correct Tamil answer" hidden>🔊 Hear correct answer</button>
        </div>
      ` : ""}`;
  app.innerHTML = `
    <section class="lesson-screen">
      ${lessonProgressMarkup(step, activeLesson.cards.length + activeLesson.questions.length)}
      <p class="eyebrow">${escapeHtml(activeLesson.title)} · Quick practice</p>
      ${callMarkup}
      <p class="quiz-prompt">${retryRound ? "Review missed answers · " : ""}${practicePrompt}</p>
      <h1 class="quiz-question">${renderQuestionPrompt(question.prompt)}</h1>
      ${/“[^”]*[\u0B80-\u0BFF][^”]*”/.test(question.prompt) ? '<p class="pronunciation-feedback" id="prompt-audio-feedback" aria-live="polite"></p>' : ""}
      ${answerMarkup}
      <p class="feedback" id="feedback" aria-live="polite"></p>
      <div class="quiz-footer"><button class="button" id="continue" disabled>${continueLabel}</button></div>
      ${reportProblemMarkup([
        `Question: ${question.prompt}`,
        ...(question.audioText ? [`Audio: ${question.audioText}`] : []),
        ...(question.choices ? [`Choices: ${question.choices.join(" | ")}`] : []),
        `Expected answer: ${question.answer}`,
      ])}
    </section>`;
  wireExit();

  app.querySelectorAll("[data-prompt-audio]").forEach((button) => {
    button.addEventListener("click", () => {
      const feedback = document.querySelector("#prompt-audio-feedback");
      speakTamil(button.dataset.promptAudio, (message, state = "") => {
        if (!feedback) return;
        feedback.textContent = message;
        feedback.className = `pronunciation-feedback${state === "error" ? " error" : ""}`;
      });
    });
  });

  if (activeLesson.callSimulation) {
    const callFeedback = document.querySelector("#call-feedback");
    const setCallFeedback = (message, state = "") => {
      callFeedback.textContent = message;
      callFeedback.className = `call-feedback${state ? ` ${state}` : ""}`;
    };
    document.querySelector("#hear-partner-line").addEventListener("click", () => {
      speakTamil(question.partnerLine, setCallFeedback);
    });
    document.querySelector("#end-call").addEventListener("click", renderHome);
  }

  if (question.listening) {
    const listeningFeedback = document.querySelector("#listening-feedback");
    const setListeningFeedback = (message, state = "") => {
      if (!listeningFeedback.isConnected) return;
      listeningFeedback.textContent = message;
      listeningFeedback.className = `call-feedback${state ? ` ${state}` : ""}`;
    };
    document.querySelector("#play-listening-audio").addEventListener("click", () => {
      speakTamil(question.audioText, setListeningFeedback);
    });
  }

  if (question.spoken) {
    const microphoneButton = document.querySelector("#speak-answer");
    const revealButton = document.querySelector("#reveal-answer");
    const feedback = document.querySelector("#feedback");
    const continueButton = document.querySelector("#continue");
    const setQuizFeedback = (message, state = "") => {
      feedback.className = `feedback${state === "success" ? " good" : state === "error" ? " try-again" : ""}`;
      feedback.textContent = message;
    };
    microphoneButton.addEventListener("click", () => {
      listenForPronunciation(
        { word: question.answer, roman: question.roman },
        {
          button: microphoneButton,
          buttonLabel: "🎙️ Try again",
          instruction: "Say your Tamil answer now…",
          onMatch: () => {
            if (answerLocked) return;
            answerLocked = true;
            correctAnswers += 1;
            revealButton.disabled = true;
            continueButton.disabled = false;
          },
          setFeedback: setQuizFeedback,
        },
      );
    });
    revealButton.addEventListener("click", () => {
      if (answerLocked) return;
      stopPronunciation();
      answerLocked = true;
      microphoneButton.disabled = true;
      revealButton.disabled = true;
      setQuizFeedback(`Answer: ${question.answer}. This self-check doesn't add to your correct-answer points.`);
      continueButton.disabled = false;
    });
  } else {
    const buttons = [...app.querySelectorAll(".answer")];
    const selectButton = question.script ? document.querySelector("#select-answer") : null;
    const correctAnswerAudioButton = question.script
      ? document.querySelector("#play-correct-answer")
      : null;
    const setAnswerPronunciationFeedback = (message, state = "") => {
      const feedback = document.querySelector("#answer-pronunciation-feedback");
      if (!feedback) return;
      feedback.textContent = message;
      feedback.className = `pronunciation-feedback${state === "error" ? " error" : ""}`;
    };
    let selectedChoiceIndex = null;
    const submitAnswer = (button) => {
      if (answerLocked) return;
      answerLocked = true;
      const selected = question.choices[Number(button.dataset.choice)];
      const isCorrect = selected === question.answer;
      if (isCorrect) correctAnswers += 1;
      else missedQuestionIndexes.add(currentQuestionIndex);
      if (selectButton) selectButton.disabled = true;
      buttons.forEach((option) => {
        option.disabled = true;
        option.classList.remove("selected");
        if (Number(option.dataset.choice) === question.choices.indexOf(question.answer)) {
          option.classList.add("correct");
        }
      });
      if (!isCorrect) button.classList.add("incorrect");
      const feedback = document.querySelector("#feedback");
      feedback.className = `feedback ${isCorrect ? "good" : "try-again"}`;
      feedback.textContent = isCorrect ? "Correct! Nice work." : `Not quite. The answer is ${question.answer}.`;
      if (!isCorrect && question.script && correctAnswerAudioButton) {
        correctAnswerAudioButton.hidden = false;
      }
      document.querySelector("#continue").disabled = false;
    };
    correctAnswerAudioButton?.addEventListener("click", () => {
      speakTamil(question.answer, setAnswerPronunciationFeedback);
    });
    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        if (answerLocked) return;
        if (!question.script) {
          submitAnswer(button);
          return;
        }
        selectedChoiceIndex = Number(button.dataset.choice);
        buttons.forEach((option) => option.classList.remove("selected"));
        button.classList.add("selected");
        selectButton.disabled = false;
        speakTamil(question.choices[selectedChoiceIndex], setAnswerPronunciationFeedback);
      });
    });
    selectButton?.addEventListener("click", () => {
      if (selectedChoiceIndex === null) return;
      submitAnswer(buttons[selectedChoiceIndex]);
    });
  }
  document.querySelector("#continue").addEventListener("click", () => {
    if (questionIndex < questionOrder.length - 1) {
      questionIndex += 1;
      renderQuestion();
    } else if (missedQuestionIndexes.size > 0) {
      questionOrder = [...missedQuestionIndexes].sort((left, right) => left - right);
      missedQuestionIndexes = new Set();
      questionIndex = 0;
      retryRound = true;
      renderQuestion();
    } else {
      finishLesson();
    }
  });
}

function finishLesson() {
  cancelStrokeGuideAnimation();
  const isNewCompletion = !progress.completedLessons.includes(activeLesson.id);
  const earnedXp = correctAnswers * 10 + (isNewCompletion ? 20 : 0);
  progress.xp += earnedXp;
  if (isNewCompletion) progress.completedLessons.push(activeLesson.id);

  const today = localDateKey(new Date());
  if (progress.lastStudyDate !== today) {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayKey = localDateKey(yesterday);
    progress.streak = progress.lastStudyDate === yesterdayKey ? progress.streak + 1 : 1;
    progress.lastStudyDate = today;
  }
  saveProgress();
  renderComplete(earnedXp);
}

function renderComplete(earnedXp) {
  const activityCount = activeLesson.freeConversation
    ? mayaConversationTurns.length
    : activeLesson.matchingPairs?.length
    ?? activeLesson.activityCount
    ?? activeLesson.questions.length;
  const activityLabel = activeLesson.freeConversation
    ? "conversation turns"
    : activeLesson.activityLabel
      || (activeLesson.matchingPairs ? "pairs matched" : "answers correct");
  const completionSummary = activeLesson.freeConversation
    ? "You practiced a flexible conversation with Maya."
    : "Every new word is a step closer to a real conversation.";
  app.innerHTML = `
    <section class="complete-screen">
      <div class="complete-emoji" aria-hidden="true">🎉</div>
      <p class="eyebrow">Lesson complete</p>
      <h1>அருமை! Well done!</h1>
      <p class="complete-summary">You finished <strong>${escapeHtml(activeLesson.title)}</strong>. ${completionSummary}</p>
      <div class="score-card">
        <div><strong>+${earnedXp} ✨</strong><span>XP earned</span></div>
        <div><strong>${correctAnswers}/${activityCount}</strong><span>${escapeHtml(activityLabel)}</span></div>
        <div><strong>${progress.streak} 🔥</strong><span>day streak</span></div>
      </div>
      <div class="complete-actions">
        <button class="button secondary" id="review-lesson">Review lesson</button>
        <button class="button" id="back-home">Back to path</button>
      </div>
    </section>`;
  document.querySelector("#review-lesson").addEventListener("click", () => startLesson(activeLesson.id));
  document.querySelector("#back-home").addEventListener("click", renderHome);
}

updateStats();
renderHome();

if ("serviceWorker" in navigator && location.protocol !== "file:") {
  navigator.serviceWorker.addEventListener("controllerchange", () => window.location.reload());
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js", { updateViaCache: "none" })
      .then((registration) => registration.update())
      .catch((error) => console.error("Couldn't update the Nila service worker.", error));
  });
}
