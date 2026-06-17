const questions = [
  "Mujhe action (active rehna, movement aur cheezein hoti rehna) pasand hai.",
  "Main problems ko systematic tareeke se handle karta/karti hoon (planned, organized aur methodical way mein).",
  "Mera maanna hai ki teams individuals se zyada effective hoti hain.",
  "Mujhe innovation (badlav, modification aur nayi cheezein create karna) bahut pasand hai.",
  "Mujhe past ke mukable future mein zyada interest hai.",
  "Mujhe logon ke saath kaam karna pasand hai.",
  "Mujhe achhi tarah organized group meetings attend karna pasand hai.",
  "Deadlines mere liye important hain.",
  "Main procrastination (kaam ko talna) bilkul bardasht nahi kar sakta/sakti.",
  "Mera maanna hai ki naye ideas ko use karne se pehle test karna zaroori hai.",
  "Mujhe doosron ke saath interaction se milne wali stimulation pasand hai.",
  "Main hamesha nayi possibilities ki talaash mein rehta/rahti hoon.",
  "Main apne objectives khud set karna chahta/chahti hoon.",
  "Jab main koi kaam shuru karta/karti hoon, to use end tak poora karta/karti hoon.",
  "Main aam taur par doosre logon ki emotions ko samajhne ki koshish karta/karti hoon.",
  "Main apne aas-paas ke logon ko challenge karta/karti hoon.",
  "Main apni performance par feedback milne ka intezar karta/karti hoon.",
  "Mujhe lagta hai ki step-by-step approach bahut effective hoti hai.",
  "Mujhe lagta hai ki main logon ko samajhne mein achha/achhi hoon.",
  "Mujhe creative tareeke se problems solve karna pasand hai.",
  "Main har samay aage ki possibilities aur outcomes ke baare mein sochta/sochti rehta/rahti hoon.",
  "Main doosron ki zarooraton ke prati sensitive hoon.",
  "Planning safalta ki key hai.",
  "Lambi charcha aur vichar-vimarsh se main impatient ho jata/jati hoon.",
  "Pressure mein bhi main shaant rehta/rahti hoon.",
  "Main experience ko bahut zyada importance deta/deti hoon.",
  "Main logon ki baat dhyan se sunta/sunti hoon.",
  "Log kehte hain ki main jaldi soch leta/leti hoon.",
  "Mere liye cooperation ek bahut mahatvapurn shabd hai.",
  "Main alternatives ko test karne ke liye logical methods ka use karta/karti hoon.",
  "Mujhe ek hi samay mein kai projects handle karna pasand hai.",
  "Main hamesha khud se sawal karta/karti hoon.",
  "Main karke seekhta/seekhti hoon.",
  "Mera maanna hai ki mera dimaag mere dil par zyada haavi rehta hai.",
  "Main andaza laga sakta/sakti hoon ki kisi khaas action par doosre log kaise react karenge.",
  "Mujhe details pasand nahi hain.",
  "Action lene se pehle analysis hona chahiye.",
  "Main kisi group ke mahaul ko samajh sakta/sakti hoon.",
  "Meri aadat hai ki main kaam shuru to kar deta/deti hoon par hamesha poora nahi karta/karti.",
  "Main khud ko decisive maanta/maanti hoon.",
  "Main challenging tasks ki talaash karta/karti hoon.",
  "Main observation aur data par bharosa karta/karti hoon.",
  "Main apni feelings khulkar express kar sakta/sakti hoon.",
  "Mujhe naye projects design karna pasand hai.",
  "Mujhe padhna bahut pasand hai.",
  "Main khud ko ek facilitator ke roop mein dekhta/dekhti hoon.",
  "Mujhe ek samay mein ek hi issue par focus karna pasand hai.",
  "Mujhe achievements hasil karna pasand hai.",
  "Mujhe doosron ke baare mein seekhna pasand hai.",
  "Mujhe variety pasand hai.",
  "Facts khud apni baat keh dete hain.",
  "Main apni imagination ka jitna ho sake utna use karta/karti hoon.",
  "Main lambi aur dheemi assignments se impatient ho jata/jati hoon.",
  "Mera dimaag kabhi rukta nahi hai.",
  "Zaroori decisions saavdhani se lene chahiye.",
  "Mera pakka maanna hai ki kaam poora karne ke liye logon ko ek-doosre ki zaroorat hoti hai.",
  "Main aam taur par zyada soche bina decisions le leta/leti hoon.",
  "Emotions problems create karti hain.",
  "Mujhe pasand hai ki log mujhe pasand karein.",
  "Main cheezon ko bahut jaldi connect kar leta/leti hoon.",
  "Main apne naye ideas logon par try karta/karti hoon.",
  "Main scientific approach mein vishwas rakhta/rakhti hoon.",
  "Mujhe kaam poore karna pasand hai.",
  "Achhe relationships bahut zaroori hote hain.",
  "Main impulsive hoon.",
  "Main logon ke beech differences ko accept karta/karti hoon.",
  "Logon ke saath communicate karna apne aap mein ek maqsad hai.",
  "Mujhe intellectually stimulated rehna pasand hai.",
  "Mujhe organize karna pasand hai.",
  "Main aksar ek task se doosre task par jump kar jata/jati hoon.",
  "Logon ke saath baat karna aur kaam karna ek creative art hai.",
  "Self-actualization mere liye ek mahatvapurn shabd hai.",
  "Mujhe ideas ke saath khelna pasand hai.",
  "Mujhe apna samay barbaad karna pasand nahi hai.",
  "Mujhe woh kaam karna pasand hai jisme main achha/achhi hoon.",
  "Main doosron ke saath interact karke seekhta/seekhti hoon.",
  "Mujhe abstract discussions aur interactions interesting aur enjoyable lagte hain.",
  "Main details ke saath patience rakhta/rakhti hoon.",
  "Mujhe short aur seedhi baat karne wale statements pasand hain.",
  "Mujhe khud par poora confidence hai."
];

const styles = {
  action: {
    name: "Style 1: Action (A)",
    short: "Action",
    color: "#0f766e",
    numbers: [1, 8, 9, 13, 17, 24, 26, 31, 33, 40, 41, 48, 50, 53, 57, 63, 65, 70, 74, 79],
    description: "You naturally focus on results, objectives, achievement, movement, and getting things done."
  },
  process: {
    name: "Style 2: Process (PR)",
    short: "Process",
    color: "#d89b2b",
    numbers: [2, 7, 10, 14, 18, 23, 25, 30, 34, 37, 42, 47, 51, 55, 58, 62, 66, 69, 75, 78],
    description: "You naturally focus on strategy, organization, facts, structure, careful analysis, and reliable methods."
  },
  people: {
    name: "Style 3: People (PE)",
    short: "People",
    color: "#e76f51",
    numbers: [3, 6, 11, 15, 19, 22, 27, 29, 35, 38, 43, 46, 49, 56, 59, 64, 67, 71, 76, 80],
    description: "You naturally focus on communication, relationships, cooperation, emotions, and teamwork."
  },
  idea: {
    name: "Style 4: Idea (I)",
    short: "Idea",
    color: "#8aa382",
    numbers: [4, 5, 12, 16, 20, 21, 28, 32, 36, 39, 44, 45, 52, 54, 60, 61, 68, 72, 73, 77],
    description: "You naturally focus on concepts, theories, imagination, innovation, possibilities, and why things matter."
  }
};

const numberToStyle = Object.fromEntries(
  Object.entries(styles).flatMap(([key, value]) => value.numbers.map((number) => [number, key]))
);

const storageKey = "biozenisesCompetencyResults";
const config = globalThis.APP_CONFIG || {};

const state = {
  name: "",
  currentPair: 0,
  answers: Array(40).fill(null),
  savedCurrentResult: false,
  isAdmin: sessionStorage.getItem("biozenisesAdminLoggedIn") === "true",
  adminUser: sessionStorage.getItem("biozenisesAdminUser") || "",
  adminPass: sessionStorage.getItem("biozenisesAdminPass") || "",
  adminResults: null
};

const introScreen = document.querySelector("#introScreen");
const quizScreen = document.querySelector("#quizScreen");
const resultScreen = document.querySelector("#resultScreen");
const adminLoginScreen = document.querySelector("#adminLoginScreen");
const adminScreen = document.querySelector("#adminScreen");
const nameForm = document.querySelector("#nameForm");
const participantName = document.querySelector("#participantName");
const participantPill = document.querySelector("#participantPill");
const progressText = document.querySelector("#progressText");
const answeredText = document.querySelector("#answeredText");
const progressFill = document.querySelector("#progressFill");
const pairLabel = document.querySelector("#pairLabel");
const choices = document.querySelector("#choices");
const prevBtn = document.querySelector("#prevBtn");
const nextBtn = document.querySelector("#nextBtn");
const restartBtn = document.querySelector("#restartBtn");
const adminLoginForm = document.querySelector("#adminLoginForm");
const adminUser = document.querySelector("#adminUser");
const adminPass = document.querySelector("#adminPass");
const loginError = document.querySelector("#loginError");
const loginHomeBtn = document.querySelector("#loginHomeBtn");
const backToHomeBtn = document.querySelector("#backToHomeBtn");
const logoutBtn = document.querySelector("#logoutBtn");
const exportBtn = document.querySelector("#exportBtn");
const clearDataBtn = document.querySelector("#clearDataBtn");
const adminSummary = document.querySelector("#adminSummary");
const adminTableBody = document.querySelector("#adminTableBody");
const emptyState = document.querySelector("#emptyState");
const adminDataSource = document.querySelector("#adminDataSource");

function showScreen(screen) {
  [introScreen, quizScreen, resultScreen, adminLoginScreen, adminScreen].forEach((item) =>
    item.classList.remove("active")
  );
  screen.classList.add("active");
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function renderPair() {
  const firstNumber = state.currentPair * 2 + 1;
  const secondNumber = firstNumber + 1;
  const selected = state.answers[state.currentPair];
  const answered = state.answers.filter(Boolean).length;

  pairLabel.textContent = `Question ${firstNumber} or Question ${secondNumber}`;
  progressText.textContent = `Pair ${state.currentPair + 1} of 40`;
  answeredText.textContent = `${answered} answered`;
  progressFill.style.width = `${(answered / 40) * 100}%`;
  prevBtn.disabled = state.currentPair === 0;
  nextBtn.disabled = !selected;
  nextBtn.textContent = state.currentPair === 39 ? "See Analysis" : "Next";

  choices.innerHTML = [firstNumber, secondNumber]
    .map((number) => {
      const isSelected = selected === number;
      return `
        <button class="choice ${isSelected ? "selected" : ""}" type="button" data-number="${number}">
          <span class="choice-number">Question ${number}</span>
          <span class="choice-text">${questions[number - 1]}</span>
          <span class="select-indicator">✓</span>
        </button>
      `;
    })
    .join("");
}

function selectAnswer(number) {
  state.answers[state.currentPair] = number;
  renderPair();
}

function getScores() {
  const scores = {
    action: 0,
    process: 0,
    people: 0,
    idea: 0
  };

  state.answers.forEach((number) => {
    if (number) scores[numberToStyle[number]] += 1;
  });

  return scores;
}

function getDominantStyles(scores) {
  const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  const topScore = sorted[0][1];
  return sorted.filter(([, score]) => score === topScore).map(([key]) => key);
}

function getSavedResults() {
  try {
    return JSON.parse(localStorage.getItem(storageKey)) || [];
  } catch {
    return [];
  }
}

function setSavedResults(results) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(results));
    return true;
  } catch {
    return false;
  }
}

function createResultId() {
  if (globalThis.crypto && typeof globalThis.crypto.randomUUID === "function") {
    return globalThis.crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function isOnlineDatabaseEnabled() {
  return Boolean(config.apiUrl);
}

async function submitOnlineResult(result) {
  if (!isOnlineDatabaseEnabled()) {
    throw new Error("Online database is not configured.");
  }

  await fetch(config.apiUrl, {
    method: "POST",
    mode: "no-cors",
    headers: {
      "Content-Type": "text/plain;charset=utf-8"
    },
    body: JSON.stringify({
      action: "submit",
      result
    })
  });
}

function jsonpRequest(params) {
  if (!isOnlineDatabaseEnabled()) {
    return Promise.reject(new Error("Online database is not configured."));
  }

  return new Promise((resolve, reject) => {
    const callbackName = `biozenisesJsonp${Date.now()}${Math.random().toString(16).slice(2)}`;
    const script = document.createElement("script");
    const url = new URL(config.apiUrl);
    const timeout = window.setTimeout(() => {
      cleanup();
      reject(new Error("Database request timed out."));
    }, 15000);

    function cleanup() {
      window.clearTimeout(timeout);
      delete window[callbackName];
      script.remove();
    }

    window[callbackName] = (data) => {
      cleanup();
      if (!data.ok) {
        reject(new Error(data.error || "Database request failed."));
        return;
      }
      resolve(data);
    };

    Object.entries({
      ...params,
      callback: callbackName
    }).forEach(([key, value]) => url.searchParams.set(key, value));

    script.onerror = () => {
      cleanup();
      reject(new Error("Unable to reach the database."));
    };
    script.src = url.toString();
    document.body.appendChild(script);
  });
}

async function fetchOnlineResults(user, pass) {
  const data = await jsonpRequest({
    action: "results",
    user,
    pass
  });

  return data.results || [];
}

async function saveCurrentResult(scores, dominantStyle) {
  if (state.savedCurrentResult) return;

  const result = {
    id: createResultId(),
    name: state.name,
    completedAt: new Date().toISOString(),
    dominantStyle,
    total: state.answers.filter(Boolean).length,
    action: scores.action,
    process: scores.process,
    people: scores.people,
    idea: scores.idea,
    answers: [...state.answers]
  };

  setSavedResults([result, ...getSavedResults()]);
  state.savedCurrentResult = true;

  if (!isOnlineDatabaseEnabled()) return;

  try {
    await submitOnlineResult(result);
  } catch (error) {
    console.warn("Online save failed. Result saved locally as fallback.", error);
  }
}

async function renderResults() {
  const scores = getScores();
  const topStyles = getDominantStyles(scores);
  const dominant = topStyles.map((key) => styles[key].short).join(" + ");
  await saveCurrentResult(scores, dominant);

  document.querySelector("#resultName").textContent = `${state.name}'s assessment`;
  document.querySelector("#dominantStyle").textContent = `Dominant style: ${dominant}`;
  document.querySelector("#dominantDescription").textContent =
    topStyles.length > 1
      ? "Your highest scores are tied, which suggests a balanced communication preference across these styles."
      : styles[topStyles[0]].description;
  document.querySelector("#totalScore").textContent = state.answers.filter(Boolean).length;

  document.querySelector("#scoreGrid").innerHTML = Object.entries(styles)
    .map(([key, style]) => {
      const score = scores[key];
      return `
        <article class="score-card">
          <div class="score-head">
            <span>${style.name}</span>
            <span>${score}/20</span>
          </div>
          <div class="bar" aria-label="${style.name} score ${score} out of 20">
            <span style="width: ${(score / 20) * 100}%; background: ${style.color};"></span>
          </div>
          <small>${style.description}</small>
        </article>
      `;
    })
    .join("");
}

function formatDate(value) {
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(new Date(value));
}

function renderAdminPanel() {
  const results = state.adminResults || getSavedResults();
  const completedCount = results.length;
  const latest = results[0] ? formatDate(results[0].completedAt) : "No data";
  const averageTotal = completedCount
    ? Math.round(results.reduce((sum, item) => sum + item.total, 0) / completedCount)
    : 0;

  adminSummary.innerHTML = `
    <article>
      <span>${completedCount}</span>
      <strong>Completed Tests</strong>
    </article>
    <article>
      <span>${averageTotal}</span>
      <strong>Average Total</strong>
    </article>
    <article>
      <span>${escapeHtml(latest)}</span>
      <strong>Latest Entry</strong>
    </article>
  `;

  adminTableBody.innerHTML = results
    .map(
      (result) => `
        <tr>
          <td>${escapeHtml(result.name)}</td>
          <td>${escapeHtml(formatDate(result.completedAt))}</td>
          <td>${escapeHtml(result.dominantStyle)}</td>
          <td>${result.action}/20</td>
          <td>${result.process}/20</td>
          <td>${result.people}/20</td>
          <td>${result.idea}/20</td>
          <td>${result.total}</td>
        </tr>
      `
    )
    .join("");

  emptyState.hidden = results.length > 0;
  exportBtn.disabled = results.length === 0;
  clearDataBtn.disabled = results.length === 0;
  clearDataBtn.hidden = isOnlineDatabaseEnabled();
  adminDataSource.textContent = isOnlineDatabaseEnabled()
    ? "Results are loaded from Google Sheets."
    : "Results are saved on this browser and device.";
}

async function openAdminPanel() {
  if (!state.isAdmin) {
    showAdminLogin();
    return;
  }

  showScreen(adminScreen);
  adminSummary.innerHTML = `
    <article>
      <span>...</span>
      <strong>Loading Results</strong>
    </article>
    <article>
      <span>...</span>
      <strong>Please Wait</strong>
    </article>
    <article>
      <span>...</span>
      <strong>Database</strong>
    </article>
  `;

  if (isOnlineDatabaseEnabled()) {
    try {
      state.adminResults = await fetchOnlineResults(state.adminUser, state.adminPass);
    } catch (error) {
      state.isAdmin = false;
      sessionStorage.removeItem("biozenisesAdminLoggedIn");
      sessionStorage.removeItem("biozenisesAdminUser");
      sessionStorage.removeItem("biozenisesAdminPass");
      showAdminLogin();
      loginError.textContent = error.message || "Unable to load admin results.";
      return;
    }
  } else {
    state.adminResults = null;
  }

  renderAdminPanel();
}

function showAdminLogin() {
  loginError.textContent = "";
  adminLoginForm.reset();
  showScreen(adminLoginScreen);
  adminUser.focus();
}

function showHome() {
  if (location.hash === "#admin") {
    history.replaceState(null, "", location.pathname);
  }
  showScreen(introScreen);
  participantName.focus();
}

function csvCell(value) {
  return `"${String(value ?? "").replaceAll('"', '""')}"`;
}

function exportResults() {
  const results = state.adminResults || getSavedResults();
  if (!results.length) return;

  const answerHeaders = Array.from({ length: 40 }, (_, index) => `Pair ${index + 1} Selected Question`);
  const headers = [
    "Name",
    "Completed At",
    "Dominant Style",
    "Action Score",
    "Process Score",
    "People Score",
    "Idea Score",
    "Total Score",
    ...answerHeaders
  ];
  const rows = results.map((result) => [
    result.name,
    formatDate(result.completedAt),
    result.dominantStyle,
    result.action,
    result.process,
    result.people,
    result.idea,
    result.total,
    ...result.answers
  ]);
  const csv = [headers, ...rows].map((row) => row.map(csvCell).join(",")).join("\n");
  const blob = new Blob([`\uFEFF${csv}`], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = `biozenises-competency-results-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

nameForm.addEventListener("submit", (event) => {
  event.preventDefault();
  state.name = participantName.value.trim();
  if (!state.name) return;
  state.currentPair = 0;
  state.answers = Array(40).fill(null);
  state.savedCurrentResult = false;
  participantPill.textContent = state.name;
  showScreen(quizScreen);
  renderPair();
});

choices.addEventListener("click", (event) => {
  const choice = event.target.closest(".choice");
  if (!choice) return;
  selectAnswer(Number(choice.dataset.number));
});

prevBtn.addEventListener("click", () => {
  if (state.currentPair > 0) {
    state.currentPair -= 1;
    renderPair();
  }
});

nextBtn.addEventListener("click", async () => {
  if (state.currentPair === 39) {
    await renderResults();
    showScreen(resultScreen);
    return;
  }
  state.currentPair += 1;
  renderPair();
});

restartBtn.addEventListener("click", () => {
  state.currentPair = 0;
  state.answers = Array(40).fill(null);
  state.savedCurrentResult = false;
  participantName.value = "";
  showHome();
});

adminLoginForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const enteredUser = adminUser.value.trim();
  const enteredPass = adminPass.value;

  loginError.textContent = "";

  if (enteredUser !== config.adminUser) {
    loginError.textContent = "Invalid admin ID or password.";
    return;
  }

  if (!isOnlineDatabaseEnabled() && enteredPass !== config.adminPass) {
    loginError.textContent = "Invalid admin ID or password.";
    return;
  }

  state.isAdmin = true;
  state.adminUser = enteredUser;
  state.adminPass = enteredPass;
  sessionStorage.setItem("biozenisesAdminLoggedIn", "true");
  sessionStorage.setItem("biozenisesAdminUser", enteredUser);
  sessionStorage.setItem("biozenisesAdminPass", enteredPass);

  try {
    await openAdminPanel();
  } catch (error) {
    state.isAdmin = false;
    sessionStorage.removeItem("biozenisesAdminLoggedIn");
    sessionStorage.removeItem("biozenisesAdminUser");
    sessionStorage.removeItem("biozenisesAdminPass");
    loginError.textContent = error.message || "Invalid admin ID or password.";
  }
});

loginHomeBtn.addEventListener("click", showHome);

backToHomeBtn.addEventListener("click", () => {
  showHome();
});

logoutBtn.addEventListener("click", () => {
  state.isAdmin = false;
  state.adminUser = "";
  state.adminPass = "";
  state.adminResults = null;
  sessionStorage.removeItem("biozenisesAdminLoggedIn");
  sessionStorage.removeItem("biozenisesAdminUser");
  sessionStorage.removeItem("biozenisesAdminPass");
  showAdminLogin();
});

exportBtn.addEventListener("click", exportResults);

clearDataBtn.addEventListener("click", () => {
  const shouldClear = confirm("Clear all saved assessment results from this browser?");
  if (!shouldClear) return;
  localStorage.removeItem(storageKey);
  renderAdminPanel();
});

window.addEventListener("hashchange", () => {
  if (location.hash === "#admin") openAdminPanel();
});

if (location.hash === "#admin") {
  openAdminPanel();
}
