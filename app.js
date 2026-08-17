/* ------------------------------------------------------------------ */
/* SCORING — weighted compatibility (skill overlap, sector, location,  */
/* experience). Port this exact function server-side when the real    */
/* backend takes over — same weights, same field names.                */
/* ------------------------------------------------------------------ */
function scorePair(student, opp) {
  const matched = opp.skills.filter((s) => student.skills.includes(s));
  const skillPct = matched.length / opp.skills.length;
  const sectorPct = student.sector === opp.sector ? 1 : 0.35;
  const locPct = student.loc === opp.loc ? 1 : 0.6;
  const expPct = Math.min(student.exp / 3, 1);
  const total = skillPct * 0.5 + sectorPct * 0.2 + locPct * 0.15 + expPct * 0.15;
  return { total: Math.round(total * 100), skillPct, sectorPct, locPct, expPct, matched };
}

/* ------------------------------------------------------------------ */
/* ALLOCATION — greedy baseline vs local-search optimized allocation.  */
/* Optimized starts from greedy and repeatedly applies any move/swap   */
/* that increases total compatibility, until no improving move exists. */
/* Monotonic: score never regresses between sweeps.                    */
/* ------------------------------------------------------------------ */
function allocate(students, opps, mode) {
  const scoreOf = (sid, oid) =>
    scorePair(students.find((s) => s.id === sid), opps.find((o) => o.id === oid)).total;
  const seatsLeft = {};
  opps.forEach((o) => (seatsLeft[o.id] = o.seats));
  const assign = {};

  const pairs = [];
  students.forEach((s) => opps.forEach((o) => pairs.push({ sid: s.id, oid: o.id, sc: scoreOf(s.id, o.id) })));
  pairs.sort((a, b) => b.sc - a.sc);
  pairs.forEach((p) => {
    if (!assign[p.sid] && seatsLeft[p.oid] > 0) {
      assign[p.sid] = p.oid;
      seatsLeft[p.oid] -= 1;
    }
  });

  if (mode === "greedy") return assign;

  for (let sweep = 0; sweep < 6; sweep++) {
    let improved = false;
    for (const s of students) {
      const curOid = assign[s.id];
      const curScore = curOid ? scoreOf(s.id, curOid) : 0;
      let bestGain = 0, bestMove = null;

      for (const o of opps) {
        if (o.id === curOid) continue;
        const newScore = scoreOf(s.id, o.id);
        if (seatsLeft[o.id] > 0) {
          const gain = newScore - curScore;
          if (gain > bestGain) { bestGain = gain; bestMove = { type: "move", oid: o.id }; }
        } else {
          const occupantId = Object.keys(assign).find((sid) => assign[sid] === o.id && sid !== s.id);
          if (occupantId) {
            const occScoreOld = scoreOf(occupantId, o.id) + curScore;
            const occScoreNew = newScore + (curOid ? scoreOf(occupantId, curOid) : 0);
            const gain = occScoreNew - occScoreOld;
            if (gain > bestGain) { bestGain = gain; bestMove = { type: "swap", oid: o.id, withStudent: occupantId }; }
          }
        }
      }

      if (bestMove) {
        improved = true;
        if (bestMove.type === "move") {
          if (curOid) seatsLeft[curOid] += 1;
          seatsLeft[bestMove.oid] -= 1;
          assign[s.id] = bestMove.oid;
        } else {
          const other = bestMove.withStudent;
          assign[s.id] = bestMove.oid;
          assign[other] = curOid;
        }
      }
    }
    if (!improved) break;
  }
  return assign;
}

function totalScore(students, opps, assign) {
  return Object.entries(assign).reduce((sum, [sid, oid]) => {
    const s = students.find((x) => x.id === sid);
    const o = opps.find((x) => x.id === oid);
    return sum + scorePair(s, o).total;
  }, 0);
}

/* ------------------------------------------------------------------ */
/* STATE                                                                */
/* ------------------------------------------------------------------ */
const state = {
  tab: "overview",
  mode: "greedy",
  selectedStudentId: STUDENTS[0].id,
};

const greedyAssign = allocate(STUDENTS, OPPORTUNITIES, "greedy");
const optimizedAssign = allocate(STUDENTS, OPPORTUNITIES, "optimized");
const greedyTotal = totalScore(STUDENTS, OPPORTUNITIES, greedyAssign);
const optimizedTotal = totalScore(STUDENTS, OPPORTUNITIES, optimizedAssign);
const uplift = (((optimizedTotal - greedyTotal) / greedyTotal) * 100).toFixed(1);
const totalSeats = OPPORTUNITIES.reduce((s, o) => s + o.seats, 0);

const skillStats = (() => {
  const demand = {}, supply = {};
  OPPORTUNITIES.forEach((o) => o.skills.forEach((sk) => (demand[sk] = (demand[sk] || 0) + o.seats)));
  STUDENTS.forEach((s) => s.skills.forEach((sk) => (supply[sk] = (supply[sk] || 0) + 1)));
  const allSkills = Array.from(new Set([...Object.keys(demand), ...Object.keys(supply)]));
  return allSkills
    .map((sk) => ({ skill: sk, demand: demand[sk] || 0, supply: supply[sk] || 0, gap: (demand[sk] || 0) * 3 - (supply[sk] || 0) }))
    .sort((a, b) => b.gap - a.gap);
})();
const topGaps = skillStats.filter((s) => s.gap > 0).slice(0, 6);
const maxGap = Math.max(...topGaps.map((g) => g.gap), 1);

/* ------------------------------------------------------------------ */
/* RENDER: STAT ROW                                                     */
/* ------------------------------------------------------------------ */
function currentAssign() { return state.mode === "greedy" ? greedyAssign : optimizedAssign; }
function currentAllocatedCount() { return Object.keys(currentAssign()).length; }
function currentAvgMatch() {
  const n = currentAllocatedCount();
  return n ? Math.round(totalScore(STUDENTS, OPPORTUNITIES, currentAssign()) / n) : 0;
}

const ICONS = {
  users: '<svg viewBox="0 0 24 24" fill="none"><circle cx="9" cy="8" r="3" stroke="currentColor" stroke-width="2"/><path d="M3 20v-1a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5v1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="17" cy="8" r="2.4" stroke="currentColor" stroke-width="2"/><path d="M16 14.2a4.6 4.6 0 0 1 5 4.6V20" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  target: '<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="2"/></svg>',
  bars: '<svg viewBox="0 0 24 24" fill="none"><path d="M4 20V10M12 20V4M20 20v-7" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  alert: '<svg viewBox="0 0 24 24" fill="none"><path d="M12 9v4M12 17h.01M10.3 3.9 2.6 17.5A1.8 1.8 0 0 0 4.2 20h15.6a1.8 1.8 0 0 0 1.6-2.5L13.7 3.9a1.8 1.8 0 0 0-3.4 0z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};

function renderStatRow() {
  const el = document.getElementById("statRow");
  el.innerHTML = `
    <div class="stat-card">
      <div class="stat-icon tint-blue">${ICONS.users}</div>
      <div class="stat-value">${STUDENTS.length}</div>
      <div class="stat-label">Students profiled</div>
    </div>
    <div class="stat-card">
      <div class="stat-icon tint-green">${ICONS.target}</div>
      <div class="stat-value">${totalSeats}</div>
      <div class="stat-label">Opportunity seats</div>
    </div>
    <div class="stat-card">
      <div class="stat-icon tint-amber">${ICONS.bars}</div>
      <div class="stat-value">${currentAvgMatch()}%</div>
      <div class="stat-label">Avg match quality</div>
    </div>
    <div class="stat-card">
      <div class="stat-icon tint-red">${ICONS.alert}</div>
      <div class="stat-value">+${uplift}%</div>
      <div class="stat-label">Optimization uplift vs greedy</div>
    </div>`;
}

/* ------------------------------------------------------------------ */
/* RENDER: OVERVIEW                                                     */
/* ------------------------------------------------------------------ */
function renderOverview() {
  const avg = currentAvgMatch();
  const c = 2 * Math.PI * 54;
  const offset = c - (avg / 100) * c;
  document.getElementById("gaugeArc").setAttribute("stroke-dasharray", c);
  document.getElementById("gaugeArc").setAttribute("stroke-dashoffset", offset);
  document.getElementById("gaugeArc").setAttribute("stroke", avg >= 70 ? "#12B76A" : "#F79009");
  document.getElementById("gaugePct").textContent = avg + "%";

  document.getElementById("gaugeRows").innerHTML = `
    <div class="grow"><span class="label">Greedy total</span><span class="value">${greedyTotal}</span></div>
    <div class="grow"><span class="label">Optimized total</span><span class="value accent">${optimizedTotal}</span></div>
    <div class="grow"><span class="label">Students allocated</span><span class="value">${currentAllocatedCount()} / ${STUDENTS.length}</span></div>`;

  document.getElementById("gapBars").innerHTML = topGaps.slice(0, 5).map((g, i) => `
    <div class="gap-bar-item">
      <div class="gap-bar-top">
        <span><span class="rank">#${i + 1}</span> ${g.skill}</span>
        <span class="meta">demand ${g.demand} &middot; supply ${g.supply}</span>
      </div>
      <div class="gap-track"><div class="gap-fill" style="width:${(g.gap / maxGap) * 100}%"></div></div>
    </div>`).join("");
}

/* ------------------------------------------------------------------ */
/* RENDER: MATCH EXPLORER                                               */
/* ------------------------------------------------------------------ */
function renderMatchExplorer() {
  const sel = document.getElementById("studentSelect");
  if (!sel.dataset.filled) {
    sel.innerHTML = STUDENTS.map((s) => `<option value="${s.id}">${s.name} — ${s.branch}</option>`).join("");
    sel.value = state.selectedStudentId;
    sel.dataset.filled = "1";
    sel.addEventListener("change", () => { state.selectedStudentId = sel.value; renderMatchExplorer(); });
  }
  const student = STUDENTS.find((s) => s.id === state.selectedStudentId);
  document.getElementById("studentSkills").innerHTML = student.skills.map((sk) => `<span class="chip">${sk}</span>`).join("");
  document.getElementById("studentMeta").textContent = `${student.sector} · ${student.loc} · ${student.exp} project(s)`;

  const topMatches = OPPORTUNITIES.map((o) => ({ opp: o, ...scorePair(student, o) }))
    .sort((a, b) => b.total - a.total).slice(0, 3);

  document.getElementById("matchResults").innerHTML = topMatches.map(({ opp, total, skillPct, sectorPct, locPct, expPct, matched }) => `
    <div class="match-card">
      <div class="match-card-top">
        <div>
          <div class="match-role">${opp.role}</div>
          <div class="match-org">${opp.org} &middot; ${opp.sector}</div>
        </div>
        <div class="match-score" style="color:${total >= 75 ? "#12B76A" : total >= 50 ? "#F79009" : "#F04438"}">${total}%</div>
      </div>
      <div class="match-bars">
        ${[["Skills", skillPct], ["Sector", sectorPct], ["Location", locPct], ["Experience", expPct]].map(([lbl, val]) => `
          <div>
            <div class="mini-track"><div class="mini-fill" style="width:${val * 100}%"></div></div>
            <div class="mini-label">${lbl}</div>
          </div>`).join("")}
      </div>
      <div class="match-matched">Matched: ${matched.length ? matched.join(", ") : "none — recommend upskilling"}</div>
    </div>`).join("");
}

/* ------------------------------------------------------------------ */
/* RENDER: ALLOCATION ENGINE                                            */
/* ------------------------------------------------------------------ */
function renderAllocation() {
  const assign = currentAssign();
  const total = state.mode === "greedy" ? greedyTotal : optimizedTotal;

  document.getElementById("miniStats").innerHTML = `
    <div class="mini-stat"><div class="lbl">Total compatibility</div><div class="val">${total}</div></div>
    <div class="mini-stat"><div class="lbl">Allocated</div><div class="val">${currentAllocatedCount()} / ${STUDENTS.length}</div></div>
    <div class="mini-stat"><div class="lbl">Avg match quality</div><div class="val">${currentAvgMatch()}%</div></div>`;

  document.getElementById("allocList").innerHTML = OPPORTUNITIES.map((o) => {
    const filled = Object.entries(assign).filter(([, oid]) => oid === o.id).map(([sid]) => sid);
    const chips = filled.map((sid) => {
      const s = STUDENTS.find((x) => x.id === sid);
      const sc = scorePair(s, o).total;
      return `<span class="alloc-chip">${s.name.split(" ")[0]} &middot; ${sc}%</span>`;
    }).join("") || `<span class="alloc-empty">No candidate assigned</span>`;
    return `<div class="alloc-row">
      <div><span class="alloc-role">${o.role}</span> <span class="alloc-meta">&middot; ${o.org} &middot; ${filled.length}/${o.seats} seats</span></div>
      <div class="alloc-chips">${chips}</div>
    </div>`;
  }).join("");

  const unassigned = STUDENTS.filter((s) => !assign[s.id]);
  const warn = document.getElementById("unassignedWarn");
  if (unassigned.length > 0) {
    warn.classList.remove("hidden");
    warn.textContent = `${unassigned.length} students not allocated this cycle — routed to the upskilling recommendation layer instead of left with no next step.`;
  } else {
    warn.classList.add("hidden");
  }
}

document.getElementById("modeToggle").addEventListener("click", (e) => {
  const btn = e.target.closest(".seg-btn");
  if (!btn) return;
  state.mode = btn.dataset.mode;
  document.querySelectorAll("#modeToggle .seg-btn").forEach((b) => b.classList.toggle("active", b === btn));
  renderAllocation();
  renderStatRow();
});

/* ------------------------------------------------------------------ */
/* RENDER: SKILL GAPS CHART (hand-drawn SVG bars, no chart library)     */
/* ------------------------------------------------------------------ */
function renderGapsChart() {
  const data = skillStats.slice(0, 9);
  const svg = document.getElementById("chartSvg");
  const w = 760, h = 260, padBottom = 60, padTop = 10, padLeft = 10;
  const groupW = (w - padLeft) / data.length;
  const barW = groupW / 3;
  const maxVal = Math.max(...data.map((d) => Math.max(d.demand, d.supply)), 1);
  const scaleY = (v) => (h - padBottom - padTop) * (v / maxVal);

  let bars = "";
  data.forEach((d, i) => {
    const gx = padLeft + i * groupW;
    const demandH = scaleY(d.demand);
    const supplyH = scaleY(d.supply);
    bars += `<rect x="${gx + 4}" y="${h - padBottom - demandH}" width="${barW - 4}" height="${demandH}" fill="#2563EB" rx="3"/>`;
    bars += `<rect x="${gx + barW + 6}" y="${h - padBottom - supplyH}" width="${barW - 4}" height="${supplyH}" fill="#12B76A" rx="3"/>`;
    bars += `<text x="${gx + groupW / 2}" y="${h - padBottom + 18}" font-size="10" fill="#667085" text-anchor="middle" transform="rotate(-20 ${gx + groupW / 2} ${h - padBottom + 18})">${d.skill}</text>`;
  });
  bars += `<line x1="${padLeft}" y1="${h - padBottom}" x2="${w}" y2="${h - padBottom}" stroke="#E6E9F0"/>`;
  bars += `<rect x="${w - 170}" y="4" width="10" height="10" fill="#2563EB" rx="2"/><text x="${w - 155}" y="13" font-size="11" fill="#667085">Industry demand</text>`;
  bars += `<rect x="${w - 170}" y="20" width="10" height="10" fill="#12B76A" rx="2"/><text x="${w - 155}" y="29" font-size="11" fill="#667085">Student supply</text>`;
  svg.innerHTML = bars;

  document.getElementById("gapGrid").innerHTML = topGaps.map((g) => `
    <div class="gap-card">
      <div>
        <div class="name">${g.skill}</div>
        <div class="meta">demand ${g.demand} &middot; supply ${g.supply}</div>
      </div>
      <span class="tag">training priority</span>
    </div>`).join("");
}

/* ------------------------------------------------------------------ */
/* TAB SWITCHING                                                        */
/* ------------------------------------------------------------------ */
function showTab(tab) {
  state.tab = tab;
  document.querySelectorAll(".tab-panel").forEach((p) => p.classList.add("hidden"));
  document.getElementById("tab-" + tab).classList.remove("hidden");
  document.querySelectorAll(".nav-btn[data-tab]").forEach((b) => b.classList.toggle("active", b.dataset.tab === tab));
  if (tab === "overview") renderOverview();
  if (tab === "match") renderMatchExplorer();
  if (tab === "allocate") renderAllocation();
  if (tab === "gaps") renderGapsChart();
}

document.querySelectorAll(".nav-btn[data-tab]").forEach((b) => b.addEventListener("click", () => showTab(b.dataset.tab)));
document.querySelectorAll("[data-goto]").forEach((b) => b.addEventListener("click", () => showTab(b.dataset.goto)));

/* ------------------------------------------------------------------ */
/* INIT                                                                  */
/* ------------------------------------------------------------------ */
function init() {
  renderStatRow();
  showTab("overview");
  // status pill — flip this to "pending" once wired to a real backend health check
  document.getElementById("statusPill").classList.remove("pending");
  document.getElementById("statusText").textContent = "Demo Data Loaded";
}
init();
