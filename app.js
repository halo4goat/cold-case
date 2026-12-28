(function () {
  const STORAGE_KEY = "cold_case_archive_v1";
  const cases = window.MYSTERY_CASES || [];

  let state = loadState();

  function defaultState() {
    const progress = {};
    cases.forEach((c) => {
      progress[c.id] = {
        foundClues: [],
        clueTags: {},
        selectedTheory: c.theories[0]?.id || "",
        notes: "",
        checkedResult: null
      };
    });
    return {
      activeCaseId: cases[0]?.id || "",
      activeTab: "investigate",
      filter: "all",
      progress
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return { ...defaultState(), ...parsed };
    } catch {
      return defaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in restricted browsers
    }
  }

  function getCaseClues(mysteryCase) {
    const hotspotClues = (mysteryCase.hotspots || []).map((h) => ({
      id: h.id,
      title: h.clueTitle,
      detail: h.detail
    }));
    const docClues = (mysteryCase.documentSegments || [])
      .filter((seg) => seg.type === "clue")
      .map((seg) => ({
        id: seg.id,
        title: seg.clueTitle,
        detail: seg.detail
      }));
    return [...hotspotClues, ...docClues];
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
    const filtered = cases.filter((c) =>
      state.filter === "all" ? true : c.status === state.filter
    );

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
            <div class="case-progress">Clues found: ${found} / ${total}</div>
          </button>
        `;
      })
      .join("");

    listEl.querySelectorAll(".case-card").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeCaseId = btn.dataset.caseId;
        state.activeTab = "investigate";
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
        <p>${c.summary}</p>
        <p><strong>Historical Status:</strong> ${c.historicalNote}</p>
      </div>
    `;

    const tabs = [
      { id: "investigate", label: "Investigate & Clues" },
      { id: "locker", label: `Evidence Locker (${prog.foundClues.length}/${allClues.length})` },
      { id: "timeline", label: "Timeline" },
      { id: "theory", label: "Test Theory" }
    ];

    const tabsHtml = `
      <div class="tabs" role="tablist">
        ${tabs
          .map(
            (t) => `
          <button class="tab-btn ${state.activeTab === t.id ? "active" : ""}" data-tab="${t.id}" type="button">
            ${t.label}
          </button>
        `
          )
          .join("")}
      </div>
    `;

    let bodyHtml = "";
    if (state.activeTab === "investigate") {
      const pinsHtml = (c.hotspots || [])
        .map((h) => {
          const isFound = prog.foundClues.includes(h.id);
          return `
            <button
              class="hotspot-pin ${isFound ? "found" : ""}"
              style="left:${h.xPercent}%;top:${h.yPercent}%;"
              data-clue-id="${h.id}"
              title="Inspect pin ${h.label}"
              type="button"
            >${h.label}</button>
          `;
        })
        .join("");

      const docHtml = (c.documentSegments || [])
        .map((seg) => {
          if (seg.type === "text") return seg.value;
          const isFound = prog.foundClues.includes(seg.id);
          return `
            <button class="inline-clue-btn ${isFound ? "found" : ""}" data-clue-id="${seg.id}" type="button">
              ${seg.label}${isFound ? " [Logged]" : " [Inspect]"}
            </button>
          `;
        })
        .join("");

      const discoveredList = allClues.filter((cl) => prog.foundClues.includes(cl.id));

      bodyHtml = `
        <div class="panel grid-two">
          <div>
            <h3>Visual File</h3>
            <div class="hotspot-stage">
              ${c.svgDiagram}
              ${pinsHtml}
            </div>
            <div class="doc-box">
              <h4>${c.documentTitle}</h4>
              <p>${docHtml}</p>
            </div>
          </div>
          <div>
            <h3>Newly Uncovered Clues (${discoveredList.length})</h3>
            ${
              discoveredList.length === 0
                ? "<p>Click numbered pins on the diagram or underlined phrases in the record to log clues.</p>"
                : discoveredList
                    .map(
                      (cl) => `
                  <div class="clue-item">
                    <strong>${cl.title}</strong>
                    <p>${cl.detail}</p>
                  </div>
                `
                    )
                    .join("")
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
                  <strong>${unlocked ? cl.title : "Undiscovered Clue"}</strong>
                  <p>${
                    unlocked
                      ? cl.detail
                      : "Find this clue in the Investigate tab to unlock its details."
                  }</p>
                  ${
                    unlocked
                      ? `
                    <div class="clue-controls">
                      <label>
                        Tag:
                        <select data-clue-tag="${cl.id}">
                          <option value="untagged" ${tag === "untagged" ? "selected" : ""}>Unassigned</option>
                          <option value="key" ${tag === "key" ? "selected" : ""}>Key Evidence</option>
                          <option value="circumstantial" ${tag === "circumstantial" ? "selected" : ""}>Circumstantial</option>
                          <option value="ruled-out" ${tag === "ruled-out" ? "selected" : ""}>Ruled Out</option>
                        </select>
                      </label>
                    </div>
                  `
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
              .map(
                (item) => `
              <li>
                <div class="timeline-time">${item.time}</div>
                <div>${item.event}</div>
              </li>
            `
              )
              .join("")}
          </ul>
        </div>
      `;
    } else if (state.activeTab === "theory") {
      const chosen = c.theories.find((t) => t.id === prog.selectedTheory) || c.theories[0];
      bodyHtml = `
        <div class="panel">
          <h3>Evaluate a Hypothesis</h3>
          <p>Clues uncovered so far: <strong>${prog.foundClues.length} / ${allClues.length}</strong></p>
          <label for="theorySelect"><strong>Choose a hypothesis:</strong></label><br />
          <select id="theorySelect" style="margin:0.4rem 0 0.9rem;padding:0.45rem;border-radius:6px;border:1px solid var(--border);background:var(--bg);">
            ${c.theories
              .map(
                (t) =>
                  `<option value="${t.id}" ${t.id === prog.selectedTheory ? "selected" : ""}>${t.name}</option>`
              )
              .join("")}
          </select>
          <div>
            <label for="caseNotes"><strong>Your investigative notes:</strong></label><br />
            <textarea id="caseNotes" rows="3" style="width:100%;margin-top:0.4rem;padding:0.55rem;border-radius:6px;border:1px solid var(--border);background:var(--bg);">${prog.notes || ""}</textarea>
          </div>
          <button id="checkTheoryBtn" class="btn btn-primary" style="margin-top:0.75rem;" type="button">Test Deduction</button>
          ${
            prog.checkedResult
              ? `
            <div class="feedback-box">
              <strong>Assessment for "${chosen.name}":</strong>
              <p>${chosen.evaluation}</p>
              <p><em>${
                prog.foundClues.length < allClues.length
                  ? "Tip: You haven't collected every clue in this file yet—check the remaining pins or highlighted phrases."
                  : "All clues in this file have been inspected."
              }</em></p>
            </div>
          `
              : ""
          }
        </div>
      `;
    }

    ws.innerHTML = headerHtml + tabsHtml + bodyHtml;

    document.getElementById("resetCaseBtn")?.addEventListener("click", () => {
      state.progress[c.id] = {
        foundClues: [],
        clueTags: {},
        selectedTheory: c.theories[0]?.id || "",
        notes: "",
        checkedResult: null
      };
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

    document.getElementById("theorySelect")?.addEventListener("change", (e) => {
      prog.selectedTheory = e.target.value;
      prog.checkedResult = null;
      saveState();
    });

    document.getElementById("caseNotes")?.addEventListener("input", (e) => {
      prog.notes = e.target.value;
      saveState();
    });

    document.getElementById("checkTheoryBtn")?.addEventListener("click", () => {
      prog.checkedResult = true;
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
      document
        .querySelectorAll(".filter-btn")
        .forEach((b) => b.classList.toggle("active", b === btn));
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
