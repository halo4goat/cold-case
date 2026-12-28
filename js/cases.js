window.MYSTERY_CASES = [
  {
    id: "mary-celeste",
    title: "The Mary Celeste Drift",
    status: "unsolved",
    year: "1872",
    location: "Atlantic Ocean (Azores)",
    brief: "A brigantine was found sailing without a crew near the Azores. Inspect the deck layout and inquiry text to spot anomalies before drawing conclusions.",
    svgDiagram: `
      <svg viewBox="0 0 600 300" role="img" aria-label="Deck layout of Mary Celeste">
        <rect width="600" height="300" fill="#d9e6ec" />
        <ellipse cx="300" cy="150" rx="245" ry="95" fill="#8b5a2b" stroke="#4a2e14" stroke-width="4" />
        <ellipse cx="300" cy="150" rx="225" ry="78" fill="#c99e6b" />
        <rect x="200" y="122" width="54" height="56" fill="#7c5329" stroke="#3d2710" stroke-width="2" />
        <text x="227" y="154" text-anchor="middle" font-size="11" fill="#fff">Hatch A</text>
        <rect x="330" y="124" width="60" height="52" fill="#7c5329" stroke="#3d2710" stroke-width="2" />
        <text x="360" y="154" text-anchor="middle" font-size="11" fill="#fff">Quarters</text>
        <circle cx="145" cy="150" r="14" fill="#3d2710" />
        <text x="145" y="180" text-anchor="middle" font-size="11" fill="#1c1d1f">Deck Gear</text>
        <text x="24" y="28" font-size="13" font-weight="bold" fill="#1c1d1f">DECK PLAN — LOCATE UNUSUAL DETAILS</text>
      </svg>
    `,
    hotspots: [
      {
        id: "mc-1",
        label: "1",
        xPercent: 24,
        yPercent: 50,
        clueTitle: "Cargo Hold Cask Count",
        detail: "Nine barrels in the cargo hold were empty while the rest of the alcohol shipment remained sealed."
      },
      {
        id: "mc-2",
        label: "2",
        xPercent: 60,
        yPercent: 50,
        clueTitle: "Cabin Log & Personal Effects",
        detail: "The captain's personal items and navigation gear stayed aboard, but daily entries stopped days earlier."
      },
      {
        id: "mc-3",
        label: "3",
        xPercent: 24,
        yPercent: 50,
        clueTitle: "Bilge Water Depth",
        detail: "Soundings showed minimal water in the hold, meaning the ship was not rapidly flooding when abandoned."
      }
    ],
    documentTitle: "Salvage Report Excerpt — Dec 1872",
    documentSegments: [
      { type: "text", value: "Surveyors noted " },
      {
        type: "clue",
        id: "mc-4",
        label: "one small boat missing from davits",
        clueTitle: "Missing Ship's Boat",
        detail: "The vessel's only boat was gone alongside a damaged binnacle compass, while rations and water remained stocked."
      },
      { type: "text", value: " and sails left partially set in light wind." }
    ],
    timeline: [
      { time: "Nov 7, 1872", event: "Vessel departs New York carrying ten people and cargo." },
      { time: "Nov 25, 1872", event: "Final recorded entry near Santa Maria Island." },
      { time: "Dec 4–5, 1872", event: "Boarded empty by another crew." }
    ],
    challengeQuestion: "Which contradiction makes a simple 'pirate robbery' explanation weak?",
    options: [
      {
        id: "a",
        label: "Provisions, personal gear, and most cargo were left behind while the ship's boat was gone.",
        correct: true
      },
      {
        id: "b",
        label: "The ship was spotted near land rather than open ocean.",
        correct: false
      },
      {
        id: "c",
        label: "No entries were written before November.",
        correct: false
      }
    ],
    hint: "Compare what was taken/missing against what stayed untouched in the hold and cabins.",
    debrief:
      "Historians still debate why the crew left—fear of cargo vapor/pressure, sea conditions, or another trigger remain unproven, though untouched cargo and personal items argue against standard piracy."
  },
  {
    id: "roanoke-colony",
    title: "The Roanoke Colony Disappearance",
    status: "unsolved",
    year: "1587–1590",
    location: "Roanoke Island (Outer Banks)",
    brief: "A settlement established in 1587 was found deserted three years later. Examine the survey map and account to piece together what changed.",
    svgDiagram: `
      <svg viewBox="0 0 600 300" role="img" aria-label="Survey map of Roanoke Island">
        <rect width="600" height="300" fill="#cfe2eb" />
        <polygon points="160,70 360,60 410,165 250,225 130,160" fill="#e5d5b5" stroke="#6b583b" stroke-width="3" />
        <text x="265" y="135" text-anchor="middle" font-size="15" font-weight="bold" fill="#2c2419">ROANOKE ISLAND</text>
        <text x="265" y="156" text-anchor="middle" font-size="11" fill="#4a3d2b">Settlement Site</text>
        <text x="470" y="255" text-anchor="middle" font-size="12" fill="#1e3a5f">Croatoan Sound</text>
        <text x="24" y="28" font-size="13" font-weight="bold" fill="#1c1d1f">SURVEY SKETCH — INSPECT MARKED SITES</text>
      </svg>
    `,
    hotspots: [
      {
        id: "rk-1",
        label: "1",
        xPercent: 45,
        yPercent: 45,
        clueTitle: "Wooden Post Carving",
        detail: "The word 'CROATOAN' appeared carved into a post without the prearranged cross symbol for danger."
      },
      {
        id: "rk-2",
        label: "2",
        xPercent: 78,
        yPercent: 84,
        clueTitle: "Nearby Barrier Island",
        detail: "Croatoan lay roughly 50 miles south along the outer islands, home to an allied community."
      }
    ],
    documentTitle: "Return Expedition Note — August 1590",
    documentSegments: [
      { type: "text", value: "Searchers observed that timber frames were taken down rather than burned, and " },
      {
        type: "clue",
        id: "rk-3",
        label: "heavy iron and chests had been buried or cached",
        clueTitle: "Cached Heavy Goods",
        detail: "Heavy items had been stored underground rather than scattered in a rushed battle."
      },
      { type: "text", value: " before storms cut short further searching." }
    ],
    timeline: [
      { time: "July 1587", event: "Settlers land at Roanoke Island." },
      { time: "Late 1587", event: "Leadership sails back for supplies; delays stretch to three years." },
      { time: "Aug 1590", event: "Return party finds an empty site and a single carved word." }
    ],
    challengeQuestion: "What do the dismantled structures and missing distress cross suggest?",
    options: [
      {
        id: "a",
        label: "A deliberate departure or relocation rather than an immediate ambush.",
        correct: true
      },
      {
        id: "b",
        label: "That no one ever lived at the site.",
        correct: false
      },
      {
        id: "c",
        label: "That the return ship arrived two weeks after departure.",
        correct: false
      }
    ],
    hint: "Look at how the buildings were left and what sign was absent on the post.",
    debrief:
      "The exact fate of all settlers remains unsolved—relocation to Croatoan or nearby areas and maritime misadventure are both studied by historians."
  },
  {
    id: "franklin-expedition",
    title: "Franklin's Northwest Passage Expedition",
    status: "solved",
    year: "1845–1848 (Wrecks Found 2014 & 2016)",
    location: "King William Island, Canadian Arctic",
    brief: "Two Arctic exploration ships disappeared in northern waters. Check the search grid and cairn note to test what happened.",
    svgDiagram: `
      <svg viewBox="0 0 600 300" role="img" aria-label="Arctic search grid">
        <rect width="600" height="300" fill="#dcebf2" />
        <rect x="90" y="55" width="420" height="195" rx="8" fill="#eef6fa" stroke="#476c82" stroke-width="2.5" />
        <line x1="90" y1="120" x2="510" y2="120" stroke="#9db8c7" stroke-dasharray="6 4" />
        <line x1="90" y1="185" x2="510" y2="185" stroke="#9db8c7" stroke-dasharray="6 4" />
        <circle cx="230" cy="120" r="10" fill="#1f5c3a" />
        <text x="230" y="103" text-anchor="middle" font-size="11" fill="#1c1d1f">Sector Alpha</text>
        <circle cx="385" cy="185" r="10" fill="#1f5c3a" />
        <text x="385" y="206" text-anchor="middle" font-size="11" fill="#1c1d1f">Sector Beta</text>
        <text x="24" y="28" font-size="13" font-weight="bold" fill="#1c1d1f">SEARCH GRID — INSPECT CONFIRMED SECTORS</text>
      </svg>
    `,
    hotspots: [
      {
        id: "fr-1",
        label: "1",
        xPercent: 38,
        yPercent: 40,
        clueTitle: "First Sonar Wreck Discovery (2014)",
        detail: "Sonar confirmed the hull of HMS Erebus in cold northern waters."
      },
      {
        id: "fr-2",
        label: "2",
        xPercent: 64,
        yPercent: 62,
        clueTitle: "Second Sonar Wreck Discovery (2016)",
        detail: "HMS Terror was located farther south, aligning with long-standing Inuit oral accounts."
      }
    ],
    documentTitle: "Cairn Record — April 1848",
    documentSegments: [
      { type: "text", value: "A written note left on shore stated the ships had been beset in ice and that " },
      {
        type: "clue",
        id: "fr-3",
        label: "survivors were abandoning ship to head south",
        clueTitle: "Overland Retreat Note",
        detail: "The note recorded leadership losses and an overland march toward mainland rivers."
      },
      { type: "text", value: " after more than a year trapped." }
    ],
    timeline: [
      { time: "May 1845", event: "Expedition sails to chart the Northwest Passage." },
      { time: "Sept 1846", event: "Both vessels become locked in sea ice." },
      { time: "April 1848 & 2014–2016", event: "Shore note left; both shipwrecks later found by sonar." }
    ],
    challengeQuestion: "Which evidence shows the crew did not sail clear through the passage?",
    options: [
      {
        id: "a",
        label: "Both shipwrecks were found in Arctic waters along with a note describing ice entrapment and an overland march.",
        correct: true
      },
      {
        id: "b",
        label: "The ships returned to port undamaged in 1846.",
        correct: false
      },
      {
        id: "c",
        label: "No ice existed near King William Island.",
        correct: false
      }
    ],
    hint: "Combine the physical wreck locations with the 1848 shore note.",
    debrief:
      "Physical wreck discoveries (2014 and 2016), written cairn records, and Inuit oral history confirmed multi-year ice entrapment and an arduous overland retreat."
  },
  {
    id: "somerton-man",
    title: "The Somerton Man Identification",
    status: "solved",
    year: "1948 (Identified 2022)",
    location: "Adelaide, Australia",
    brief: "An unidentified man found in 1948 sparked decades of speculation. Examine the archive card and clues to test how his identity was resolved.",
    svgDiagram: `
      <svg viewBox="0 0 600 300" role="img" aria-label="Archive card for Somerton Beach case">
        <rect width="600" height="300" fill="#efe9dc" />
        <rect x="85" y="45" width="430" height="210" rx="6" fill="#fffdf8" stroke="#57534e" stroke-width="2" />
        <line x1="85" y1="85" x2="515" y2="85" stroke="#d6d3d1" />
        <text x="110" y="72" font-size="13" font-weight="bold" fill="#1c1d1f">ARCHIVE INDEX — BEACH CASE FILE</text>
        <text x="110" y="125" font-size="12" fill="#292524">• Scrap of paper with foreign phrase</text>
        <text x="110" y="155" font-size="12" fill="#292524">• Clothing labels removed or altered</text>
        <text x="110" y="185" font-size="12" fill="#292524">• Modern laboratory lineage work</text>
        <circle cx="455" cy="180" r="14" fill="#7c2d12" />
        <text x="455" y="184" text-anchor="middle" font-size="11" fill="#fff">1</text>
      </svg>
    `,
    hotspots: [
      {
        id: "sm-1",
        label: "1",
        xPercent: 76,
        yPercent: 60,
        clueTitle: "Lineage & DNA Reconstruction",
        detail: "Modern genetic genealogy connected shared DNA segments to family trees in Australia."
      }
    ],
    documentTitle: "Case Review Note — 2022",
    documentSegments: [
      { type: "text", value: "For decades people debated secret codes, until " },
      {
        type: "clue",
        id: "sm-2",
        label: "extended family-tree matching",
        clueTitle: "Family Tree Match",
        detail: "Tracing relatives through shared genetic segments identified the man as Carl Webb."
      },
      { type: "text", value: " provided a concrete identification." }
    ],
    timeline: [
      { time: "Dec 1948", event: "Unidentified man found on Somerton Beach." },
      { time: "1949–2021", event: "Decades of theories and unanswered identity questions." },
      { time: "July 2022", event: "Forensic genealogy links him to Carl Webb." }
    ],
    challengeQuestion: "What finally broke the decades-long identity stalemate?",
    options: [
      {
        id: "a",
        label: "Forensic genetic genealogy linking DNA to family trees.",
        correct: true
      },
      {
        id: "b",
        label: "A signed confession found in 1949.",
        correct: false
      },
      {
        id: "c",
        label: "A ship's passenger list from the 1500s.",
        correct: false
      }
    ],
    hint: "Look at how modern investigators matched him to living/historical relatives.",
    debrief:
      "In 2022, forensic genealogy researchers identified the man as Carl 'Charles' Webb, shifting the mystery from an unidentified person to a documented individual."
  }
];
