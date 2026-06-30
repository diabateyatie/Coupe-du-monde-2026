// ─── LOGIQUE DE L'APPLICATION ───
const EMPTY = { flag: "❓", name: "?" };
const STORAGE_KEY = "cdm2026_pronostic_v1";

function initState() {
  return {
    r32: R32.map((m, i) => ({ ...m, id: `r32_${i}`, winner: null })),
    r16: R16_PAIRS.map((p, i) => ({ ...p, id: `r16_${i}`, a: {...EMPTY}, b: {...EMPTY}, winner: null })),
    qf:  QF_PAIRS.map((p, i)  => ({ ...p, id: `qf_${i}`,  a: {...EMPTY}, b: {...EMPTY}, winner: null })),
    sf:  SF_PAIRS.map((p, i)  => ({ ...p, id: `sf_${i}`,  a: {...EMPTY}, b: {...EMPTY}, winner: null })),
    fin: { ...FINALE,    id: "fin", a: {...EMPTY}, b: {...EMPTY}, winner: null },
    trd: { ...TROISIEME, id: "trd", a: {...EMPTY}, b: {...EMPTY}, winner: null },
  };
}

function getW(m) { return (m && m.winner) ? (m.winner === "a" ? {...m.a} : {...m.b}) : {...EMPTY}; }
function getL(m) { return (m && m.winner) ? (m.winner === "a" ? {...m.b} : {...m.a}) : {...EMPTY}; }
function changed(m, na, nb) { return na.name !== m.a.name || nb.name !== m.b.name; }

function compute(s) {
  const r16 = R16_PAIRS.map((p, i) => {
    const na = getW(s.r32[p.src[0]]), nb = getW(s.r32[p.src[1]]);
    return { ...s.r16[i], a: na, b: nb, winner: changed(s.r16[i], na, nb) ? null : s.r16[i].winner };
  });
  const qf = QF_PAIRS.map((p, i) => {
    const na = getW(r16[p.src[0]]), nb = getW(r16[p.src[1]]);
    return { ...s.qf[i], a: na, b: nb, winner: changed(s.qf[i], na, nb) ? null : s.qf[i].winner };
  });
  const sf = SF_PAIRS.map((p, i) => {
    const na = getW(qf[p.src[0]]), nb = getW(qf[p.src[1]]);
    return { ...s.sf[i], a: na, b: nb, winner: changed(s.sf[i], na, nb) ? null : s.sf[i].winner };
  });
  const fna = getW(sf[0]), fnb = getW(sf[1]);
  const fin = { ...s.fin, a: fna, b: fnb, winner: changed(s.fin, fna, fnb) ? null : s.fin.winner };
  const trd = { ...s.trd, a: getL(sf[0]), b: getL(sf[1]), winner: null };
  return { ...s, r16, qf, sf, fin, trd };
}

// ─── STOCKAGE NATIF (localStorage — fiable, persiste vraiment) ───
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return compute(initState());
}

function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    showSavedIndicator();
  } catch (e) {
    console.error("Erreur sauvegarde:", e);
  }
}

let savedTimeout;
function showSavedIndicator() {
  const el = document.getElementById("savedIndicator");
  el.classList.add("show");
  clearTimeout(savedTimeout);
  savedTimeout = setTimeout(() => el.classList.remove("show"), 1500);
}

// ─── ÉTAT GLOBAL ───
let state = loadState();

function pick(roundKey, idx, side) {
  if (Array.isArray(state[roundKey])) {
    const arr = [...state[roundKey]];
    arr[idx] = { ...arr[idx], winner: side };
    state = compute({ ...state, [roundKey]: arr });
  } else {
    state = compute({ ...state, [roundKey]: { ...state[roundKey], winner: side } });
  }
  saveState(state);
  render();
}

function resetAll() {
  if (!confirm("Réinitialiser tout ton pronostic ?")) return;
  state = compute(initState());
  saveState(state);
  render();
}

// ─── RENDU ───
function cardHTML(match, roundKey, idx) {
  const canClick = match.a.name !== "?" && match.b.name !== "?";
  const hasWinner = !!match.winner;

  function teamHTML(side) {
    const t = match[side];
    const won = match.winner === side;
    const lost = match.winner && !won;
    const cls = won ? "team winner" : lost ? "team loser" : canClick ? "team" : "team disabled";
    const onclick = canClick ? `onclick="pick('${roundKey}', ${idx === null ? 'null' : idx}, '${side}')"` : "";
    return `
      <div class="${cls}" ${onclick}>
        <span class="flag">${t.flag}</span>
        <span class="name">${t.name}</span>
        ${won ? '<span class="check">✓</span>' : ''}
      </div>`;
  }

  const meta = match.day ? `
    <div class="meta">
      <span>${match.day}</span>
      <span class="time">${match.time} GMT</span>
    </div>` : '';

  return `
    <div class="card ${hasWinner ? 'has-winner' : ''}">
      ${meta}
      ${teamHTML('a')}
      ${teamHTML('b')}
    </div>`;
}

function sectionHTML(label, emoji, matches, roundKey, cols, indices) {
  const cards = matches.map((m, i) => {
    const realIdx = indices ? indices[i] : i;
    return `
      <div>
        <div class="match-label">${m.fifa}</div>
        ${cardHTML(m, roundKey, realIdx)}
      </div>`;
  }).join("");

  return `
    <div class="section">
      <div class="section-header">
        ${emoji ? `<span class="emoji">${emoji}</span>` : ''}
        <span class="label">${label}</span>
        <div class="line"></div>
      </div>
      <div class="grid cols-${cols}">${cards}</div>
    </div>`;
}

function render() {
  const root = document.getElementById("bracketRoot");

  let html = "";
  html += sectionHTML("Seizièmes de finale", "", state.r32, "r32", 2);
  html += sectionHTML("Huitièmes de finale", "⚡", state.r16, "r16", 2);
  html += sectionHTML("Quarts de finale", "🔥", state.qf, "qf", 2);
  html += sectionHTML("Demi-finales", "🌟", state.sf, "sf", 2);
  html += sectionHTML("Finale", "🏆", [state.fin], "fin", 1, [null]);
  html += sectionHTML("3e Place", "🥉", [state.trd], "trd", 1, [null]);

  root.innerHTML = html;

  // Champion badge
  const champBadge = document.getElementById("championBadge");
  if (state.fin && state.fin.winner) {
    const champ = state.fin.winner === "a" ? state.fin.a : state.fin.b;
    champBadge.innerHTML = `<div class="champion-badge">🥇 Champion : ${champ.flag} <strong style="color:#c9a84c">${champ.name}</strong></div>`;
  } else {
    champBadge.innerHTML = "";
  }
}

document.getElementById("resetBtn").addEventListener("click", resetAll);

render();

// ─── PWA: Service Worker + Install prompt ───
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  });
}

let deferredPrompt;
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredPrompt = e;
  document.getElementById("installBanner").classList.add("show");
});

document.getElementById("installBtn").addEventListener("click", async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  await deferredPrompt.userChoice;
  deferredPrompt = null;
  document.getElementById("installBanner").classList.remove("show");
});

window.addEventListener("appinstalled", () => {
  document.getElementById("installBanner").classList.remove("show");
});
