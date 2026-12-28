(function () {
  const STORAGE_KEY = "mystery_hub_v1";
  const cases = window.MYSTERY_CASES || [];
  let state = loadState();

  function defaultState() {
    const progress = {};
    cases.forEach((c) => {
      progress[c.id] = {
        foundClues: [],
        clueTags: {},
        selectedOption: "",
        notes: "",
        showHint: false,
        submitted: false
      };
    });
    return {
      activeCaseId: cases[0]?.id || "",
      activeTab: "suspects",
      filter: "all",
      progress
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      return { ...defaultState(), ...JSON.parse(raw) };
    } catch {
      return defaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
  }

  function getCaseClues(mysteryCase) {
    const hs = (mysteryCase.hotspots || []).map((h) => ({ id: h.id, title: h.clueTitle, detail: h.detail }));
    const doc = (mysteryCase.documentSegments || [])
      .filter((s) => s.type === "clue")
      .map((s) => ({ id: s.id, title: s.clueTitle, detail: s.detail }));
    return [...hs, ...doc];
  }

  function unlockClue(caseId, clueId) {
    const prog = state.progress[caseId];
    if (!prog.foundClues.includes(clueId)) {
      prog.foundClues.push(clueId);
      saveState();
      render();
    }
  }

  function renderSidebar() {
    const listEl = document.getElementById("caseList");
    const filtered = cases.filter((c) => (state.filter === "all" ? true : c.status === state.filter));

    listEl.innerHTML = filtered
      .map((c) => {
        const total = getCaseClues(c).length;
        const found = state.progress[c.id]?.foundClues.length || 0;
        const activeClass = c.id === state.activeCaseId ? "active" : "";
        return `
          <button class="case-card ${activeClass}" data-case-id="${c.id}" type="button">
            <div class="case-meta">
              <span>${c.year}</span>
              <span class="badge ${c.status}">${c.status}</span>
            </div>
            <h3 class="case-title">${c.title}</h3>
            <div class="case-progress">Clues spotted: ${found} / ${total}</div>
          </button>
        `;
      })
      .join("");

    listEl.querySelectorAll(".case-card").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeCaseId = btn.dataset.caseId;
        state.activeTab = "suspects";
        saveState();
        render();
      });
    });
  }

  function renderWorkspace() {
    const ws = document.getElementById("workspace");
    const c = cases.find((item) => item.id === state.activeCaseId) || cases[0];
    if (!c) return;

    const prog = state.progress[c.id];
    const allClues = getCaseClues(c);

    const headerHtml = `
      <div class="dossier-header">
        <div class="dossier-top">
          <div>
            <span class="badge ${c.status}">${c.status}</span> · <span>${c.location}</span>
            <h2>${c.title}</h2>
          </div>
          <button id="resetCaseBtn" class="btn btn-secondary" type="button">Reset Case</button>
        </div>
        <p>${c.brief}</p>
      </div>
    `;

    const tabs = [
      { id: "suspects", label: `Cast & Profiles (${(c.characters || []).length})` },
      { id: "investigate", label: `Hunt Clues (${prog.foundClues.length}/${allClues.length})` },
      { id: "locker", label: "Evidence Locker" },
      { id: "timeline", label: "Timeline" },
      { id: "deduce", label: "Deduction Check" }
    ];

    const tabsHtml = `
      <div class="tabs" role="tablist">
        ${tabs
          .map(
            (t) => `<button class="tab-btn ${state.activeTab === t.id ? "active" : ""}" data-tab="${t.id}" type="button">${t.label}</button>`
          )
          .join("")}
      </div>
    `;

    let bodyHtml = "";
    if (state.activeTab === "suspects") {
      bodyHtml = `
        <div class="panel">
          <h3>Cast &amp; Witness Dossiers</h3>
          <div class="cards-grid">
            ${(c.characters || [])
              .map(
                (ch) => `
              <div class="role-card">
                <div class="role-tag">${ch.role}</div>
                <h4 style="margin:0.25rem 0 0.4rem;">${ch.name}</h4>
                <p style="margin:0 0 0.4rem;"><strong>Account:</strong> ${ch.alibi}</p>
                <p style="margin:0;"><strong>Dossier Note:</strong> ${ch.secret}</p>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      `;
    } else if (state.activeTab === "investigate") {
      const pinsHtml = (c.hotspots || [])
        .map((h) => {
          const found = prog.foundClues.includes(h.id);
          return `<button class="hotspot-pin ${found ? "found" : ""}" style="left:${h.xPercent}%;top:${h.yPercent}%;" data-clue-id="${h.id}" type="button">${h.label}</button>`;
        })
        .join("");

      const docHtml = (c.documentSegments || [])
        .map((seg) => {
          if (seg.type === "text") return seg.value;
          const found = prog.foundClues.includes(seg.id);
          return `<button class="inline-spot-btn ${found ? "found" : ""}" data-clue-id="${seg.id}" type="button">${seg.label}</button>`;
        })
        .join("");

      const discovered = allClues.filter((cl) => prog.foundClues.includes(cl.id));

      bodyHtml = `
        <div class="panel grid-two">
          <div>
            <h3>Floor / Scene Diagram &amp; Record</h3>
            <p>Click pins on the diagram and dotted phrases in the record to uncover hidden clues.</p>
            <div class="hotspot-stage">${c.svgDiagram}${pinsHtml}</div>
            <div class="doc-box">
              <h4>${c.documentTitle}</h4>
              <p>${docHtml}</p>
            </div>
          </div>
          <div>
            <h3>Spotted Clues (${discovered.length} of ${allClues.length})</h3>
            ${
              discovered.length === 0
                ? "<p>No clues spotted yet. Inspect the diagram pins and dotted text.</p>"
                : discovered.map((cl) => `<div class="clue-item"><strong>${cl.title}</strong><p>${cl.detail}</p></div>`).join("")
            }
          </div>
        </div>
      `;
    } else if (state.activeTab === "locker") {
      bodyHtml = `
        <div class="panel">
          <h3>Evidence Locker</h3>
          ${allClues
            .map((cl) => {
              const unlocked = prog.foundClues.includes(cl.id);
              const tag = prog.clueTags[cl.id] || "untagged";
              return `
                <div class="clue-item ${unlocked ? "" : "locked"}">
                  <strong>${unlocked ? cl.title : "Locked Clue — Spot it in Hunt Clues"}</strong>
                  <p>${unlocked ? cl.detail : "Not yet discovered."}</p>
                  ${
                    unlocked
                      ? `<div class="clue-controls"><label>Tag: <select data-clue-tag="${cl.id}">
                          <option value="untagged" ${tag === "untagged" ? "selected" : ""}>Unassigned</option>
                          <option value="key" ${tag === "key" ? "selected" : ""}>Key Evidence</option>
                          <option value="circumstantial" ${tag === "circumstantial" ? "selected" : ""}>Circumstantial</option>
                          <option value="ruled-out" ${tag === "ruled-out" ? "selected" : ""}>Ruled Out</option>
                        </select></label></div>`
                      : ""
                  }
                </div>
              `;
            })
            .join("")}
        </div>
      `;
    } else if (state.activeTab === "timeline") {
      bodyHtml = `
        <div class="panel">
          <h3>Chronology</h3>
          <ul class="timeline-list">
            ${(c.timeline || [])
              .map((item) => `<li><div class="timeline-time">${item.time}</div><div>${item.event}</div></li>`)
              .join("")}
          </ul>
        </div>
      `;
    } else if (state.activeTab === "deduce") {
      const picked = c.options.find((o) => o.id === prog.selectedOption);
      bodyHtml = `
        <div class="panel">
          <h3>Deduction Check</h3>
          <p><strong>${c.challengeQuestion}</strong></p>
          ${c.options
            .map(
              (o) => `
            <label class="choice-row">
              <input type="radio" name="deductionOpt" value="${o.id}" ${prog.selectedOption === o.id ? "checked" : ""} />
              <span>${o.label}</span>
            </label>
          `
            )
            .join("")}
          <div style="margin-top:0.75rem;">
            <label for="caseNotes"><strong>Your reasoning notes:</strong></label><br />
            <textarea id="caseNotes" rows="3" style="width:100%;margin-top:0.35rem;padding:0.55rem;border-radius:6px;border:1px solid var(--border);background:var(--bg);">${prog.notes || ""}</textarea>
          </div>
          <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-top:0.75rem;">
            <button id="submitDeductionBtn" class="btn btn-primary" type="button">Submit Deduction</button>
            <button id="toggleHintBtn" class="btn btn-secondary" type="button">${prog.showHint ? "Hide Hint" : "Need a Hint?"}</button>
          </div>
          ${prog.showHint ? `<div class="feedback-box"><strong>Hint:</strong> ${c.hint}</div>` : ""}
          ${
            prog.submitted
              ? `
            <div class="feedback-box">
              <strong>${picked && picked.correct ? "Strong Deduction" : "Re-check the Evidence"}</strong>
              <p>${
                picked && picked.correct
                  ? "That choice aligns directly with the clues in this file."
                  : "That option doesn't match the strongest evidence in the record—try spotting more clues or using the hint."
              }</p>
              <p><strong>Case Debrief:</strong> ${c.debrief}</p>
            </div>
          `
              : ""
          }
        </div>
      `;
    }

    ws.innerHTML = headerHtml + tabsHtml + bodyHtml;

    document.getElementById("resetCaseBtn")?.addEventListener("click", () => {
      state.progress[c.id] = { foundClues: [], clueTags: {}, selectedOption: "", notes: "", showHint: false, submitted: false };
      saveState();
      render();
    });

    ws.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeTab = btn.dataset.tab;
        saveState();
        render();
      });
    });

    ws.querySelectorAll("[data-clue-id]").forEach((el) => {
      el.addEventListener("click", () => unlockClue(c.id, el.dataset.clueId));
    });

    ws.querySelectorAll("[data-clue-tag]").forEach((sel) => {
      sel.addEventListener("change", () => {
        prog.clueTags[sel.dataset.clueTag] = sel.value;
        saveState();
      });
    });

    ws.querySelectorAll('input[name="deductionOpt"]').forEach((radio) => {
      radio.addEventListener("change", (e) => {
        prog.selectedOption = e.target.value;
        prog.submitted = false;
        saveState();
      });
    });

    document.getElementById("caseNotes")?.addEventListener("input", (e) => {
      prog.notes = e.target.value;
      saveState();
    });

    document.getElementById("toggleHintBtn")?.addEventListener("click", () => {
      prog.showHint = !prog.showHint;
      saveState();
      render();
    });

    document.getElementById("submitDeductionBtn")?.addEventListener("click", () => {
      if (!prog.selectedOption) return;
      prog.submitted = true;
      saveState();
      render();
    });
  }

  function render() {
    renderSidebar();
    renderWorkspace();
  }

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.filter = btn.dataset.filter;
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.toggle("active", b === btn));
      renderSidebar();
    });
  });

  const themeBtn = document.getElementById("themeToggle");
  themeBtn.addEventListener("click", () => {
    const html = document.documentElement;
    const next = html.getAttribute("data-theme") === "dark" ? "paper" : "dark";
    html.setAttribute("data-theme", next);
    themeBtn.textContent = next === "dark" ? "Paper Desk" : "Dark Desk";
  });

  document.getElementById("resetAllBtn").addEventListener("click", () => {
    state = defaultState();
    saveState();
    render();
  });

  render();
})();
