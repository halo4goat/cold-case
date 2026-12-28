window.MYSTERY_CASES = [
  {
    id: "midnight-gala",
    title: "The Missing Gala Jewel",
    status: "solved",
    year: "Case File #01",
    location: "Harborview Manor",
    brief: "A priceless sapphire brooch vanished during a charity gala before the final toast. Inspect the floor plan, suspect profiles, and witness notes to spot what happened.",
    characters: [
      {
        name: "Clara Vance",
        role: "Event Curator",
        alibi: "Claims she checked guest lists in the west foyer at 9:15 PM.",
        secret: "Borrowed the display key earlier in the evening to polish the glass case."
      },
      {
        name: "Julian Reed",
        role: "Stage Lighting Tech",
        alibi: "Says he stayed by the control booth the entire night.",
        secret: "Cut power to the gallery lamp for two minutes during a cue change."
      },
      {
        name: "Nadia Chen",
        role: "Archival Photographer",
        alibi: "Was photographing the main staircase around 9:10 PM.",
        secret: "Noticed a side door latch unfastened right after the lights dimmed."
      }
    ],
    svgDiagram: `
      <svg viewBox="0 0 600 300" role="img" aria-label="Floor plan of Harborview Manor">
        <rect width="600" height="300" fill="#e8e2d5" />
        <rect x="50" y="50" width="220" height="200" fill="#fbf9f5" stroke="#4a443b" stroke-width="2.5" />
        <text x="160" y="80" text-anchor="middle" font-size="13" font-weight="bold" fill="#1c1d1f">GALLERY ROOM</text>
        <rect x="270" y="50" width="140" height="200" fill="#f3efe6" stroke="#4a443b" stroke-width="2.5" />
        <text x="340" y="80" text-anchor="middle" font-size="13" font-weight="bold" fill="#1c1d1f">FOYER</text>
        <rect x="410" y="50" width="140" height="200" fill="#e2dccb" stroke="#4a443b" stroke-width="2.5" />
        <text x="480" y="80" text-anchor="middle" font-size="13" font-weight="bold" fill="#1c1d1f">BOOTH</text>
        <text x="24" y="28" font-size="12" font-weight="bold" fill="#7c2d12">MANOR FLOOR PLAN — CLICK PINS TO INSPECT</text>
      </svg>
    `,
    hotspots: [
      {
        id: "mg-1",
        label: "1",
        xPercent: 25,
        yPercent: 52,
        clueTitle: "Display Pedestal Latch",
        detail: "The pedestal lock showed no forced prying—it had been opened with a matching key."
      },
      {
        id: "mg-2",
        label: "2",
        xPercent: 57,
        yPercent: 52,
        clueTitle: "Foyer Guest Sign-In",
        detail: "A time-stamped coat check stub lists a visitor entering the gallery two minutes before the blackout."
      },
      {
        id: "mg-3",
        label: "3",
        xPercent: 80,
        yPercent: 52,
        clueTitle: "Lighting Console Log",
        detail: "The console recorded a manual circuit switch at 9:14 PM, contradicting a claim of zero booth movement."
      }
    ],
    documentTitle: "Security & Witness Notes — 9:20 PM",
    documentSegments: [
      { type: "text", value: "During the brief blackout, " },
      {
        type: "clue",
        id: "mg-4",
        label: "the gallery lamp flickered off right as the foyer latch clicked",
        clueTitle: "Timing Overlap",
        detail: "The blackout and foyer movement overlapped within a narrow window, pointing to coordinated timing."
      },
      { type: "text", value: " before guests returned to their seats." }
    ],
    timeline: [
      { time: "8:30 PM", event: "Guests gather for the charity gala and brooch display." },
      { time: "9:14 PM", event: "Gallery lamp briefly goes dark; foyer activity is noted." },
      { time: "9:20 PM", event: "Missing brooch is reported to event staff." }
    ],
    challengeQuestion: "Which clue best challenges a story of an outside smash-and-grab?",
    options: [
      {
        id: "a",
        label: "The display case had no pry marks and was unlocked cleanly around the brief blackout.",
        correct: true
      },
      {
        id: "b",
        label: "The gala served punch in the main hall.",
        correct: false
      },
      {
        id: "c",
        label: "Photos were taken earlier in the evening.",
        correct: false
      }
    ],
    hint: "Check how the display case opened and when the lamp went out.",
    debrief:
      "Combining the unlocked pedestal, the 9:14 PM lighting log, and witness timing narrows down who had access and opportunity during the brief dark window."
  },
  {
    id: "mary-celeste",
    title: "The Mary Celeste Drift",
    status: "unsolved",
    year: "1872",
    location: "Atlantic Ocean (Azores)",
    brief: "A merchant ship was found drifting with no crew aboard. Hunt clues across the deck diagram and inquiry record before forming a theory.",
    characters: [
      {
        name: "Capt. Benjamin Briggs",
        role: "Ship Master",
        alibi: "Last logged near Santa Maria Island on November 25, 1872.",
        secret: "Experienced master mariner with no history of recklessness."
      },
      {
        name: "Sarah & Sophia Briggs",
        role: "Passengers",
        alibi: "Traveling aboard with the captain.",
        secret: "A child's small items and personal belongings remained in the cabin."
      }
    ],
    svgDiagram: `
      <svg viewBox="0 0 600 300" role="img" aria-label="Deck diagram of Mary Celeste">
        <rect width="600" height="300" fill="#d9e6ec" />
        <ellipse cx="300" cy="150" rx="245" ry="95" fill="#8b5a2b" stroke="#4a2e14" stroke-width="4" />
        <ellipse cx="300" cy="150" rx="225" ry="78" fill="#c99e6b" />
        <rect x="200" y="122" width="54" height="56" fill="#7c5329" stroke="#3d2710" stroke-width="2" />
        <text x="227" y="154" text-anchor="middle" font-size="11" fill="#fff">Hold</text>
        <rect x="330" y="124" width="60" height="52" fill="#7c5329" stroke="#3d2710" stroke-width="2" />
        <text x="360" y="154" text-anchor="middle" font-size="11" fill="#fff">Cabin</text>
        <text x="24" y="28" font-size="12" font-weight="bold" fill="#1c1d1f">DECK PLAN — CLICK PINS TO INSPECT</text>
      </svg>
    `,
    hotspots: [
      {
        id: "mc-1",
        label: "1",
        xPercent: 38,
        yPercent: 50,
        clueTitle: "Cargo Cask Count",
        detail: "Nine barrels were empty while most of the alcohol cargo remained sealed."
      },
      {
        id: "mc-2",
        label: "2",
        xPercent: 60,
        yPercent: 50,
        clueTitle: "Cabin & Logbook",
        detail: "Personal items stayed aboard, while log entries stopped days before the ship was boarded."
      }
    ],
    documentTitle: "Salvage Inquiry Excerpt — Dec 1872",
    documentSegments: [
      { type: "text", value: "Boarders noted " },
      {
        type: "clue",
        id: "mc-3",
        label: "the single ship's boat missing",
        clueTitle: "Missing Boat",
        detail: "The only boat was gone alongside a damaged compass, while water and provisions remained."
      },
      { type: "text", value: " as the vessel drifted." }
    ],
    timeline: [
      { time: "Nov 7, 1872", event: "Departs New York with ten people aboard." },
      { time: "Nov 25, 1872", event: "Final recorded entry near the Azores." },
      { time: "Dec 4–5, 1872", event: "Found adrift with no crew." }
    ],
    challengeQuestion: "What makes a simple robbery theory hard to support?",
    options: [
      {
        id: "a",
        label: "Provisions, personal belongings, and most cargo were left behind.",
        correct: true
      },
      {
        id: "b",
        label: "The ship was found in a dry dock.",
        correct: false
      },
      {
        id: "c",
        label: "No calendar date existed in 1872.",
        correct: false
      }
    ],
    hint: "Compare what was missing against what remained untouched aboard.",
    debrief:
      "The case remains unsolved in history: cargo vapors, sea conditions, or another sudden alarm have been proposed, though untouched goods argue against typical robbery."
  },
  {
    id: "franklin-expedition",
    title: "Franklin's Arctic Search",
    status: "solved",
    year: "1845–1848 (Wrecks 2014 & 2016)",
    location: "King William Island",
    brief: "Two Arctic exploration ships disappeared in northern ice. Examine the search map and note to test what happened.",
    characters: [
      {
        name: "HMS Erebus & Terror Crews",
        role: "Expedition",
        alibi: "Sailed in May 1845 to chart the Northwest Passage.",
        secret: "Ships became beset in ice off King William Island starting in September 1846."
      }
    ],
    svgDiagram: `
      <svg viewBox="0 0 600 300" role="img" aria-label="Arctic search grid">
        <rect width="600" height="300" fill="#dcebf2" />
        <rect x="90" y="55" width="420" height="195" rx="8" fill="#eef6fa" stroke="#476c82" stroke-width="2.5" />
        <circle cx="230" cy="120" r="10" fill="#1f5c3a" />
        <text x="230" y="103" text-anchor="middle" font-size="11" fill="#1c1d1f">Site 1</text>
        <circle cx="385" cy="185" r="10" fill="#1f5c3a" />
        <text x="385" y="206" text-anchor="middle" font-size="11" fill="#1c1d1f">Site 2</text>
        <text x="24" y="28" font-size="12" font-weight="bold" fill="#1c1d1f">SEARCH GRID — CLICK PINS TO INSPECT</text>
      </svg>
    `,
    hotspots: [
      {
        id: "fr-1",
        label: "1",
        xPercent: 38,
        yPercent: 40,
        clueTitle: "First Wreck Confirmed (2014)",
        detail: "Sonar located HMS Erebus in cold Arctic waters."
      },
      {
        id: "fr-2",
        label: "2",
        xPercent: 64,
        yPercent: 62,
        clueTitle: "Second Wreck Confirmed (2016)",
        detail: "HMS Terror was found farther south, matching Inuit oral accounts."
      }
    ],
    documentTitle: "Cairn Note — April 1848",
    documentSegments: [
      { type: "text", value: "Officers noted the ships were locked in ice and that " },
      {
        type: "clue",
        id: "fr-3",
        label: "survivors were abandoning ship to march south",
        clueTitle: "Southward March Note",
        detail: "The note documented leadership losses and an overland march after prolonged ice entrapment."
      },
      { type: "text", value: "." }
    ],
    timeline: [
      { time: "May 1845", event: "Expedition departs England." },
      { time: "Sept 1846", event: "Ships become beset in sea ice." },
      { time: "2014 & 2016", event: "Both wrecks located by sonar." }
    ],
    challengeQuestion: "Which evidence confirms the ships never cleared the ice pack?",
    options: [
      {
        id: "a",
        label: "Both shipwrecks were found in Arctic waters alongside a note describing ice entrapment and an overland march.",
        correct: true
      },
      {
        id: "b",
        label: "Both vessels docked in California in 1847.",
        correct: false
      },
      {
        id: "c",
        label: "No written note was ever found.",
        correct: false
      }
    ],
    hint: "Look at the wreck pins and the April 1848 shore note.",
    debrief:
      "Wreck discoveries in 2014 and 2016, written cairn notes, and Inuit oral accounts established that the ships were trapped in ice and later abandoned for an overland march."
  }
];
