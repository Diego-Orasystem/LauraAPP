const loginCard = document.getElementById("login-card");
const loginForm = document.getElementById("login-form");
const loginUser = document.getElementById("login-user");
const loginPass = document.getElementById("login-pass");
const loginMessage = document.getElementById("login-message");
const appShell = document.getElementById("app-shell");
const welcomeLine = document.getElementById("welcome-line");
const roleBadge = document.getElementById("role-badge");
const logoutBtn = document.getElementById("logout-btn");
const loveWall = document.getElementById("love-wall");
const loveRotator = document.getElementById("love-rotator");
const nextLoveMsgBtn = document.getElementById("next-love-msg");
const surpriseLoveBtn = document.getElementById("surprise-love-btn");
const loveSurprise = document.getElementById("love-surprise");

const reunionCard = document.getElementById("reunion-card");
const countDays = document.getElementById("count-days");
const countHours = document.getElementById("count-hours");
const countMins = document.getElementById("count-mins");
const countSecs = document.getElementById("count-secs");
const countdownNote = document.getElementById("countdown-note");
const weeklyCard = document.getElementById("weekly-card");
const thesisCountdown = document.getElementById("thesis-countdown");
const darwinCountdown = document.getElementById("darwin-countdown");

const focusCard = document.getElementById("focus-card");
const breathCircle = document.getElementById("breath-circle");
const focusStatus = document.getElementById("focus-status");
const startFocusBtn = document.getElementById("start-focus-btn");

const achievementsCard = document.getElementById("achievements-card");
const achievementsList = document.getElementById("achievements-list");
const tuesdayCard = document.getElementById("tuesday-card");
const tuesdayText = document.getElementById("tuesday-text");

const fridayCard = document.getElementById("friday-card");
const fridaySecretText = document.getElementById("friday-secret-text");

const moduleCreative = document.getElementById("module-creative");
const adminPanel = document.getElementById("admin-panel");
const adminDocCount = document.getElementById("admin-doc-count");
const adminCreativeCount = document.getElementById("admin-creative-count");
const adminLastScore = document.getElementById("admin-last-score");

const docForm = document.getElementById("doc-form");
const docFile = document.getElementById("doc-file");
const docMessage = document.getElementById("doc-message");
const latestReport = document.getElementById("latest-report");
const documentsList = document.getElementById("documents-list");

const creativeForm = document.getElementById("creative-form");
const creativeFile = document.getElementById("creative-file");
const creativeCaption = document.getElementById("creative-caption");
const creativeMessage = document.getElementById("creative-message");
const creativeGrid = document.getElementById("creative-grid");

const USERS = [
  {
    username: "diego",
    fullName: "Diego",
    role: "Admin",
    password: "Pailas",
  },
  {
    username: "laura",
    fullName: "Laura Valentina",
    role: "Usuario",
    password: "Pailas",
  },
];

const REUNION_DATE = new Date("2026-07-24T00:00:00-05:00");
const BOGOTA_UTC_OFFSET_HOURS = -5;
const WEEKDAY_INDEX = {
  sunday: 0,
  monday: 1,
  tuesday: 2,
  wednesday: 3,
  thursday: 4,
  friday: 5,
  saturday: 6,
};

const ACHIEVEMENTS = [
  {
    id: "first_login",
    title: "Bienvenida Especial",
    description: "Entraste a tu espacio de estudio con amor.",
  },
  {
    id: "focus_done",
    title: "Modo Zen Activado",
    description: "Completaste los 30 segundos de respiracion.",
  },
  {
    id: "first_doc",
    title: "Primer Documento",
    description: "Subiste tu primer trabajo para revisar APA.",
  },
  {
    id: "three_docs",
    title: "Racha Academica",
    description: "Ya llevas 3 documentos revisados.",
  },
  {
    id: "score_90",
    title: "Nivel Pro APA",
    description: "Lograste puntaje igual o superior a 90.",
  },
  {
    id: "friday_secret",
    title: "Viernes Secreto",
    description: "Viste el mensaje secreto del viernes.",
  },
];

let currentUser = null;
let cachedDocuments = [];
let cachedCreatives = [];
let unlockedAchievements = [];
let loveMsgIndex = 0;
let loveTicker = null;
let reunionTicker = null;
let focusTicker = null;
let focusSeconds = 30;

const LOVE_MESSAGES = [
  "Laura Valentina, tu novio te ama con todo su corazon.",
  "Eres la parte mas bonita de cada dia.",
  "Tu sonrisa merece tesis, poemas y aplausos.",
  "Contigo todo se siente mas facil y mas lindo.",
  "Eres brillante, valiente y profundamente especial.",
  "Tu novio siempre estara orgulloso de ti.",
  "Cada esfuerzo tuyo vale oro academico y emocional.",
  "Cuando dudas, recuerda: eres increible.",
  "Tu forma de amar y cuidar a otros inspira mucho.",
  "Laura, tienes un corazon gigante y una mente preciosa.",
  "No hay formato APA capaz de medir lo mucho que te aman.",
  "Tu novio te eligiria en todas las vidas posibles.",
  "Eres el mejor proyecto de amor de Diego.",
  "Tu ternura y tu fuerza hacen equipo perfecto.",
  "El mundo necesita mas personas como tu.",
  "Hoy tambien te ves preciosa y poderosa.",
  "Tu novio te ama en version intensa, premium y para siempre.",
  "Tu futuro en Trabajo Social va a cambiar muchas vidas.",
  "No solo eres especial: eres unica.",
  "Eres mi lugar seguro, incluso en dias dificilitos.",
  "Cada pagina que escribes te acerca a tus suenos.",
  "Tu novio confia en ti incluso cuando tu dudas.",
  "Lo estas haciendo mejor de lo que crees.",
  "Tu coraje merece celebracion diaria.",
  "Laura Valentina: inteligente, noble y maravillosa.",
  "Tu presencia mejora cualquier lugar.",
  "Amor + disciplina = tu version invencible.",
  "Tu novio te ama hoy, manana y siempre.",
  "Nada te queda grande, porque eres gigante.",
  "Eres poesia con metas claras y corazon bonito.",
  "Tu voz me calma y me ordena el mundo.",
  "Gracias por existir tan bonita por dentro y por fuera.",
  "Eres mi persona favorita para todo, siempre.",
  "Tu forma de mirar la vida enamora.",
  "Contigo hasta los lunes tienen brillo.",
  "Tu novio te ama en modo eterno.",
  "Eres lo mejor que me ha pasado.",
  "Tu ternura es mi lugar feliz.",
  "Eres especial incluso en tus dias mas normales.",
  "Tu alegria me da paz.",
  "No hay version de mi vida mejor que la que te incluye.",
  "Tu sensibilidad es un superpoder.",
  "Eres amor en su forma mas linda.",
  "Cada logro tuyo se celebra en mi corazon.",
  "Tu novio te admira profundamente.",
  "Eres hermosa cuando ries y cuando luchas.",
  "Tu presencia convierte caos en hogar.",
  "Laura Valentina, eres mi casualidad favorita.",
  "Tus suenos tambien son mi prioridad.",
  "Tu bondad deja huella en todos.",
  "Contigo aprendi que amar es cuidar de verdad.",
  "Eres brillo, calma y fuerza al mismo tiempo.",
  "Tu inteligencia me enamora todos los dias.",
  "Tu novio sigue eligiendote una y otra vez.",
  "Nunca dudes: eres increiblemente valiosa.",
  "Cada paso tuyo me llena de orgullo.",
  "Si el amor tuviera nombre, hoy se llamaria Laura.",
  "Tu forma de ser es un regalo.",
  "Te amo incluso en dias de ojeras y entregas.",
  "Eres mi persona preferida para construir futuro.",
  "Tu sonrisa es mi notificacion favorita.",
  "Eres unica, y eso me encanta.",
  "Tu sensibilidad te hace gigante.",
  "Gracias por ser tu, asi de bonita y real.",
  "Mi corazon tiene una residente VIP: tu.",
  "Tu novio te ama sin pausas ni borradores.",
  "Eres la mejor parte de mis planes.",
  "Tu amor hace que todo tenga sentido.",
  "Te admiro por lo fuerte que eres.",
  "Eres magia con nombre y apellido.",
  "Hoy, como ayer, me encantas.",
  "Tu forma de amar merece un monumento.",
  "Tu luz no se apaga, inspira.",
  "Eres mi respuesta favorita.",
];

const LOVE_SURPRISES = [
  "Sorpresa: tu novio te ama mas de lo que cabe en este monitor.",
  "Sorpresa: eres oficialmente la razon de muchas sonrisas.",
  "Sorpresa: hoy tambien eres la favorita de tu novio.",
  "Sorpresa: si fueras materia, serias aprobada con distincion maxima.",
  "Sorpresa: el amor que te tienen no tiene boton de apagar.",
  "Sorpresa: tu esencia bonita no se estudia, se admira.",
  "Sorpresa: tu novio dice que eres su milagro favorito.",
];

const FOCUS_MESSAGES = [
  "Inhala amor, exhala estres. Vamos contigo.",
  "Respira suave: estas haciendo las cosas muy bien.",
  "Respete y deje la groseria, mi amor. Con calma todo sale mejor.",
  "Tu novio cree en ti incluso en dias pesados.",
  "Un paso a la vez, Laura: tu puedes.",
];

const FRIDAY_MESSAGES = [
  "Viernes secreto: Respete y deje la groseria. Te amo infinito.",
  "Clave del viernes: Respete y deje la groseria, mi amor.",
  "Mensaje VIP: hoy tambien te amo mas de lo normal. Respete y deje la groseria.",
];

const TUESDAY_DARWIN_MESSAGES = [
  "Martes de Darwin: exigente si, imposible no. Tu puedes con todo.",
  "Modo Darwin activado: respira, enfoque y a romperla.",
  "Amor-odio con Darwin, pero puro respeto por tu esfuerzo.",
  "Martes intenso: Respete y deje la groseria, mi amor, y saquemos esa nota.",
  "Darwin aprieta, tu respondes con nivel legendario.",
];

function randomFrom(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function humanDate(iso) {
  return new Date(iso).toLocaleString("es-CL", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function scoreClass(score) {
  if (score >= 85) return "ok";
  if (score >= 65) return "warn";
  return "bad";
}

function saveSession() {
  if (!currentUser) return;
  localStorage.setItem("appSession", JSON.stringify(currentUser));
}

function loadSession() {
  try {
    const raw = localStorage.getItem("appSession");
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !parsed.username) return null;
    return parsed;
  } catch {
    return null;
  }
}

function clearSession() {
  localStorage.removeItem("appSession");
}

function loadAchievements() {
  try {
    const raw = localStorage.getItem("appAchievements");
    const parsed = raw ? JSON.parse(raw) : [];
    unlockedAchievements = Array.isArray(parsed) ? parsed : [];
  } catch {
    unlockedAchievements = [];
  }
}

function saveAchievements() {
  localStorage.setItem("appAchievements", JSON.stringify(unlockedAchievements));
}

function unlockAchievement(id) {
  if (!unlockedAchievements.includes(id)) {
    unlockedAchievements.push(id);
    saveAchievements();
    renderAchievements();
  }
}

function renderAchievements() {
  achievementsList.innerHTML = ACHIEVEMENTS.map((item) => {
    const unlocked = unlockedAchievements.includes(item.id);
    return `
      <article class="achievement ${unlocked ? "" : "locked"}">
        <strong>${unlocked ? `Desbloqueado - ${item.title}` : "Secreto - ???"}</strong>
        <small>${unlocked ? item.description : "Sigue avanzando para revelarlo."}</small>
      </article>
    `;
  }).join("");
}

function showNextLoveMessage() {
  if (!LOVE_MESSAGES.length) return;
  loveRotator.textContent = LOVE_MESSAGES[loveMsgIndex % LOVE_MESSAGES.length];
  loveMsgIndex += 1;
}

function startLoveTicker() {
  stopLoveTicker();
  showNextLoveMessage();
  loveTicker = setInterval(showNextLoveMessage, 6500);
}

function stopLoveTicker() {
  if (loveTicker) {
    clearInterval(loveTicker);
    loveTicker = null;
  }
}

function setupLoveWall() {
  startLoveTicker();
  loveSurprise.classList.add("hidden");
}

function getBogotaNowParts() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Bogota",
    hour12: false,
    weekday: "long",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).formatToParts(new Date());

  const read = (type) => parts.find((p) => p.type === type)?.value || "0";
  return {
    weekday: read("weekday").toLowerCase(),
    year: Number(read("year")),
    month: Number(read("month")),
    day: Number(read("day")),
    hour: Number(read("hour")),
    minute: Number(read("minute")),
    second: Number(read("second")),
  };
}

function getNextWeeklyEventUtcMs(targetWeekday, targetHour, targetMinute) {
  const now = new Date();
  const b = getBogotaNowParts();
  const currentIdx = WEEKDAY_INDEX[b.weekday] ?? 0;
  const targetIdx = WEEKDAY_INDEX[targetWeekday] ?? 0;
  let daysAhead = (targetIdx - currentIdx + 7) % 7;

  const nowInMinutes = b.hour * 60 + b.minute;
  const targetInMinutes = targetHour * 60 + targetMinute;
  if (daysAhead === 0 && nowInMinutes >= targetInMinutes) {
    daysAhead = 7;
  }

  const utcHour = targetHour - BOGOTA_UTC_OFFSET_HOURS;
  const eventUtcMs = Date.UTC(
    b.year,
    b.month - 1,
    b.day + daysAhead,
    utcHour,
    targetMinute,
    0,
    0,
  );

  if (eventUtcMs <= now.getTime()) {
    return eventUtcMs + 7 * 24 * 60 * 60 * 1000;
  }
  return eventUtcMs;
}

function formatCountdown(ms) {
  const total = Math.max(0, Math.floor(ms / 1000));
  const days = Math.floor(total / 86400);
  const hours = Math.floor((total % 86400) / 3600);
  const mins = Math.floor((total % 3600) / 60);
  const secs = total % 60;
  return `${days}d ${hours}h ${mins}m ${secs}s`;
}

function updateWeeklyCountdowns() {
  const nowMs = Date.now();
  const thesisMs = getNextWeeklyEventUtcMs("friday", 7, 0) - nowMs;
  const darwinMs = getNextWeeklyEventUtcMs("tuesday", 7, 0) - nowMs;
  thesisCountdown.textContent = formatCountdown(thesisMs);
  darwinCountdown.textContent = formatCountdown(darwinMs);
}

function updateReunionCountdown() {
  const now = new Date();
  const diff = REUNION_DATE.getTime() - now.getTime();

  if (diff <= 0) {
    countDays.textContent = "0";
    countHours.textContent = "0";
    countMins.textContent = "0";
    countSecs.textContent = "0";
    countdownNote.textContent = "Ya estan juntos en Bogota. Momento de abrazos.";
    return;
  }

  const dayMs = 24 * 60 * 60 * 1000;
  const hourMs = 60 * 60 * 1000;
  const minMs = 60 * 1000;
  const days = Math.floor(diff / dayMs);
  const hours = Math.floor((diff % dayMs) / hourMs);
  const mins = Math.floor((diff % hourMs) / minMs);
  const secs = Math.floor((diff % minMs) / 1000);

  countDays.textContent = String(days);
  countHours.textContent = String(hours);
  countMins.textContent = String(mins);
  countSecs.textContent = String(secs);
  countdownNote.textContent = "Cada segundo acerca ese abrazo en Bogota. Respete y deje la groseria.";
}

function startReunionTicker() {
  stopReunionTicker();
  updateReunionCountdown();
  updateWeeklyCountdowns();
  reunionTicker = setInterval(() => {
    updateReunionCountdown();
    updateWeeklyCountdowns();
  }, 1000);
}

function stopReunionTicker() {
  if (reunionTicker) {
    clearInterval(reunionTicker);
    reunionTicker = null;
  }
}

function getBogotaWeekday() {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    timeZone: "America/Bogota",
  }).format(new Date());
}

function setupTuesdayDarwin() {
  const isTuesday = getBogotaWeekday().toLowerCase() === "tuesday";
  if (isTuesday) {
    tuesdayText.textContent = randomFrom(TUESDAY_DARWIN_MESSAGES);
    tuesdayCard.classList.remove("hidden");
  } else {
    tuesdayCard.classList.add("hidden");
  }
}

function setupFridaySecret() {
  const isFriday = getBogotaWeekday().toLowerCase() === "friday";
  if (isFriday) {
    fridaySecretText.textContent = randomFrom(FRIDAY_MESSAGES);
    fridayCard.classList.remove("hidden");
    unlockAchievement("friday_secret");
  } else {
    fridayCard.classList.add("hidden");
  }
}

function resetFocusUi() {
  focusSeconds = 30;
  breathCircle.textContent = "30";
  breathCircle.classList.remove("inhale", "exhale");
  startFocusBtn.disabled = false;
}

function startFocusMode() {
  if (focusTicker) return;

  focusSeconds = 30;
  startFocusBtn.disabled = true;
  focusStatus.textContent = randomFrom(FOCUS_MESSAGES);
  breathCircle.textContent = String(focusSeconds);

  focusTicker = setInterval(() => {
    focusSeconds -= 1;
    const elapsed = 30 - focusSeconds;
    const inhale = elapsed % 10 < 5;

    breathCircle.classList.toggle("inhale", inhale);
    breathCircle.classList.toggle("exhale", !inhale);
    focusStatus.textContent = inhale
      ? "Inhala 5 segundos. Respete y deje la groseria."
      : "Exhala 5 segundos. Todo va saliendo bien.";
    breathCircle.textContent = String(Math.max(0, focusSeconds));

    if (focusSeconds <= 0) {
      clearInterval(focusTicker);
      focusTicker = null;
      focusStatus.textContent =
        "Excelente. Ya estas centrada para estudiar. Tu novio te ama demasiado.";
      unlockAchievement("focus_done");
      setTimeout(resetFocusUi, 1200);
    }
  }, 1000);
}

function stopFocusMode() {
  if (focusTicker) {
    clearInterval(focusTicker);
    focusTicker = null;
  }
  resetFocusUi();
}

function updateAdminStats() {
  adminDocCount.textContent = String(cachedDocuments.length);
  adminCreativeCount.textContent = String(cachedCreatives.length);
  adminLastScore.textContent = cachedDocuments[0]?.report?.score
    ? `${cachedDocuments[0].report.score}/100`
    : "-";
}

function setLoggedOutView() {
  loginCard.classList.remove("hidden");
  appShell.classList.add("hidden");
  adminPanel.classList.add("hidden");
  loveWall.classList.add("hidden");
  reunionCard.classList.add("hidden");
  weeklyCard.classList.add("hidden");
  focusCard.classList.add("hidden");
  achievementsCard.classList.add("hidden");
  tuesdayCard.classList.add("hidden");
  fridayCard.classList.add("hidden");
  stopLoveTicker();
  stopReunionTicker();
  stopFocusMode();
}

function setLoggedInView() {
  if (!currentUser) return;
  loginCard.classList.add("hidden");
  appShell.classList.remove("hidden");
  roleBadge.textContent = `${currentUser.fullName} - ${currentUser.role}`;

  loveWall.classList.remove("hidden");
  reunionCard.classList.remove("hidden");
  weeklyCard.classList.remove("hidden");
  focusCard.classList.remove("hidden");
  achievementsCard.classList.remove("hidden");

  if (currentUser.role === "Admin") {
    welcomeLine.textContent =
      "Hola Diego. Tienes vista admin para apoyar a Laura Valentina y revisar avances rapido.";
    adminPanel.classList.remove("hidden");
    moduleCreative.classList.remove("hidden");
  } else {
    welcomeLine.textContent =
      "Hola Laura Valentina. Tu novio te ama mucho, y este espacio tambien te lo va a recordar siempre.";
    adminPanel.classList.add("hidden");
    moduleCreative.classList.add("hidden");
  }

  setupLoveWall();
  startReunionTicker();
  setupTuesdayDarwin();
  setupFridaySecret();
  renderAchievements();
}

function renderReport(documentItem) {
  if (!documentItem) {
    latestReport.classList.add("hidden");
    latestReport.innerHTML = "";
    return;
  }

  const { report } = documentItem;
  const issuesHtml = report.issues
    .slice(0, 5)
    .map(
      (issue) => `
      <div class="issue">
        <span class="severity ${issue.severity}">${issue.severity.toUpperCase()}</span>
        <strong>${issue.title}</strong>
        <p>${issue.detail}</p>
        <small>Sugerencia: ${issue.suggestion}</small>
      </div>
    `
    )
    .join("");

  latestReport.innerHTML = `
    <p class="score ${scoreClass(report.score)}">Puntaje APA: ${report.score}/100</p>
    <p>${report.summary}</p>
    <small>Citas detectadas: ${report.citationCount} | Referencias detectadas: ${report.referenceCount}</small>
    <div class="issues">
      ${
        report.issues.length
          ? issuesHtml
          : "<p>Sin observaciones relevantes. Documento en modo excelencia academica.</p>"
      }
    </div>
  `;
  latestReport.classList.remove("hidden");
}

function renderDocuments(documents) {
  if (!documents.length) {
    documentsList.innerHTML = "<p>Aun no hay documentos analizados.</p>";
    return;
  }

  documentsList.innerHTML = documents
    .map(
      (doc) => `
      <article class="doc-item">
        <div>
          <strong>${doc.originalName}</strong>
          <br />
          <small>${humanDate(doc.createdAt)}</small>
        </div>
        <div>
          <strong class="score ${scoreClass(doc.report.score)}">${doc.report.score}/100</strong>
        </div>
      </article>
    `
    )
    .join("");
}

function renderCreativeGrid(creatives) {
  if (!creatives.length) {
    creativeGrid.innerHTML = "<p>Aun no hay imagenes creativas cargadas.</p>";
    return;
  }

  creativeGrid.innerHTML = creatives
    .map(
      (item) => `
      <article class="creative-card">
        <img src="/uploads/creative/${item.storedName}" alt="${item.caption || item.originalName}" />
        <p>${item.caption || "Sin caption, pero con estilo."}</p>
      </article>
    `
    )
    .join("");
}

async function loadDocuments() {
  const res = await fetch("/api/documents");
  const data = await res.json();
  cachedDocuments = data.documents || [];
  renderDocuments(cachedDocuments);
  renderReport(cachedDocuments[0]);
  updateAdminStats();
}

async function loadCreatives() {
  const res = await fetch("/api/creatives");
  const data = await res.json();
  cachedCreatives = data.creatives || [];
  renderCreativeGrid(cachedCreatives);
  updateAdminStats();
}

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const username = (loginUser.value || "").trim().toLowerCase();
  const password = (loginPass.value || "").trim();

  const found = USERS.find((user) => user.username === username && user.password === password);

  if (!found) {
    loginMessage.textContent = "Credenciales invalidas. Verifica usuario y clave.";
    return;
  }

  currentUser = {
    username: found.username,
    fullName: found.fullName,
    role: found.role,
  };
  saveSession();
  loginForm.reset();
  loginMessage.textContent = "";
  setLoggedInView();
  unlockAchievement("first_login");
  loadDocuments();
  loadCreatives();
});

logoutBtn.addEventListener("click", () => {
  currentUser = null;
  clearSession();
  loveSurprise.classList.add("hidden");
  setLoggedOutView();
});

nextLoveMsgBtn.addEventListener("click", showNextLoveMessage);

surpriseLoveBtn.addEventListener("click", () => {
  loveSurprise.textContent = randomFrom(LOVE_SURPRISES);
  loveSurprise.classList.remove("hidden");
});

startFocusBtn.addEventListener("click", startFocusMode);

docForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!docFile.files || !docFile.files[0]) return;

  docMessage.textContent = "Analizando... un segundo, brillo academico en progreso.";

  const payload = new FormData();
  payload.append("file", docFile.files[0]);

  try {
    const res = await fetch("/api/upload-document", { method: "POST", body: payload });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || "Error inesperado al analizar.");
    }

    docMessage.textContent =
      currentUser?.username === "laura"
        ? `${randomFrom(LOVE_MESSAGES)} Documento analizado con exito.`
        : "Documento analizado. Tu bibliografia quedo mas ordenada que mis emociones.";

    unlockAchievement("first_doc");
    const totalDocs = (cachedDocuments?.length || 0) + 1;
    if (totalDocs >= 3) {
      unlockAchievement("three_docs");
    }
    if ((data.document?.report?.score || 0) >= 90) {
      unlockAchievement("score_90");
    }

    docForm.reset();
    await loadDocuments();
  } catch (error) {
    docMessage.textContent = error.message;
  }
});

creativeForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!creativeFile.files || !creativeFile.files[0]) return;

  creativeMessage.textContent = "Subiendo imagen... modo decoracion activado.";

  const payload = new FormData();
  payload.append("file", creativeFile.files[0]);
  payload.append("caption", creativeCaption.value || "");

  try {
    const res = await fetch("/api/upload-creative", { method: "POST", body: payload });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || "Error al subir imagen.");
    }

    creativeMessage.textContent =
      currentUser?.username === "laura"
        ? `${randomFrom(LOVE_MESSAGES)} Imagen guardada con amor.`
        : "Imagen guardada. Este dashboard ya esta mas bonito.";
    creativeForm.reset();
    await loadCreatives();
  } catch (error) {
    creativeMessage.textContent = error.message;
  }
});

loadAchievements();
const activeSession = loadSession();
if (activeSession) {
  currentUser = activeSession;
  setLoggedInView();
  unlockAchievement("first_login");
  loadDocuments();
  loadCreatives();
} else {
  setLoggedOutView();
}
