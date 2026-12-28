window.MYSTERY_CASES = [
  {
    id: "mary-celeste",
    title: "The Mary Celeste Drift",
    status: "unsolved",
    year: "1872",
    location: "Atlantic Ocean (Azores)",
    summary:
      "Discovered adrift with sails partly set, ample provisions, and no crew aboard. Historians still debate why the ship was abandoned.",
    historicalNote:
      "Officially unsolved: no single theory explains every surviving detail from the 1872 salvage inquiry.",
    svgDiagram: `
      <svg viewBox="0 0 600 300" role="img" aria-label="Diagram of Mary Celeste deck and cabin layout">
        <rect width="600" height="300" fill="#d9e6ec" />
        <ellipse cx="300" cy="150" rx="245" ry="95" fill="#8b5a2b" stroke="#4a2e14" stroke-width="4" />
        <ellipse cx="300" cy="150" rx="225" ry="78" fill="#c99e6b" />
        <rect x="200" y="122" width="54" height="56" fill="#7c5329" stroke="#3d2710" stroke-width="2" />
        <text x="227" y="154" text-anchor="middle" font-size="11" fill="#fff">Forward</text>
        <rect x="330" y="124" width="60" height="52" fill="#7c5329" stroke="#3d2710" stroke-width="2" />
        <text x="360" y="154" text-anchor="middle" font-size="11" fill="#fff">Cabin</text>
        <circle cx="145" cy="150" r="14" fill="#3d2710" />
        <text x="145" y="180" text-anchor="middle" font-size="11" fill="#1c1d1f">Pump</text>
        <text x="24" y="28" font-size="13" font-weight="bold" fill="#1c1d1f">SHIP DECK PLAN — CLICK NUMBERED PINS TO INSPECT</text>
      </svg>
    `,
    hotspots: [
      {
        id: "mc-1",
        label: "1",
        xPercent: 24,
        yPercent: 50,
        clueTitle: "Forward Hatch & Cargo Casks",
        detail:
          "Nine of the 1,700+ barrels of denatured alcohol were empty, though the remaining cargo was intact."
      },
      {
        id: "mc-2",
        label: "2",
        xPercent: 60,
        yPercent: 50,
        clueTitle: "Captain's Cabin & Chronometer",
        detail:
          "Personal belongings and navigation tools were left behind, while the ship's logbook ended abruptly days earlier."
      },
      {
        id: "mc-3",
        label: "3",
        xPercent: 24,
        yPercent: 50,
        clueTitle: "Sounding Rod & Bilge Check",
        detail:
          "Water in the hold was shallow for a vessel of its age, suggesting it was not sinking rapidly when left."
      }
    ],
    documentTitle: "Salvage Inquiry Excerpt — November 1872",
    documentSegments: [
      { type: "text", value: "Boarding crew reported the " },
      {
        type: "clue",
        id: "mc-4",
        label: "ship's boat missing",
        clueTitle: "Missing Lifeboat",
        detail:
          "The single lifeboat was gone and the binnacle compass was damaged, indicating a hurried departure rather than piracy."
      },
      { type: "text", value: ", while fresh water and tinned rations remained in the galley." }
    ],
    timeline: [
      { time: "Nov 7, 1872", event: "Mary Celeste departs New York bound for Genoa with ten people aboard." },
      { time: "Nov 25, 1872", event: "Final entry recorded on the slate/logbook near Santa Maria Island." },
      { time: "Dec 4–5, 1872", event: "Spotted and boarded by the brig Dei Gratia with no crew found." }
    ],
    theories: [
      {
        id: "fumes",
        name: "Fear of alcohol vapor / hatch explosion",
        evaluation:
          "Strong historical candidate: vented or leaking alcohol casks could raise alarm about an explosion, prompting a hasty move to the boat that later drifted away."
      },
      {
        id: "piracy",
        name: "Pirate raid",
        evaluation:
          "Weak fit: valuables, cargo, and provisions were mostly untouched, which argues against typical robbery."
      },
      {
        id: "mutiny",
        name: "Crew mutiny",
        evaluation:
          "Unlikely: the captain had a strong reputation, and no signs of struggle were recorded during inspection."
      }
    ],
    bestTheoryId: "fumes"
  },
  {
    id: "roanoke-colony",
    title: "The Roanoke Colony Disappearance",
    status: "unsolved",
    year: "1587–1590",
    location: "Roanoke Island (Outer Banks)",
    summary:
      "Over 100 English settlers vanished between 1587 and 1590, leaving behind a carved word on a wooden post.",
    historicalNote:
      "Officially unsolved: historians weigh assimilation into local tribes against maritime misadventure.",
    svgDiagram: `
      <svg viewBox="0 0 600 300" role="img" aria-label="Sketch map of Roanoke Island and nearby sounds">
        <rect width="600" height="300" fill="#cfe2eb" />
        <polygon points="160,70 360,60 410,165 250,225 130,160" fill="#e5d5b5" stroke="#6b583b" stroke-width="3" />
        <text x="265" y="135" text-anchor="middle" font-size="15" font-weight="bold" fill="#2c2419">ROANOKE ISLAND</text>
        <text x="265" y="156" text-anchor="middle" font-size="11" fill="#4a3d2b">Palisade Site &amp; Landing</text>
        <text x="470" y="255" text-anchor="middle" font-size="12" fill="#1e3a5f">Croatoan Sound</text>
        <text x="24" y="28" font-size="13" font-weight="bold" fill="#1c1d1f">SURVEY SKETCH — CLICK NUMBERED PINS TO INSPECT</text>
      </svg>
    `,
    hotspots: [
      {
        id: "rk-1",
        label: "1",
        xPercent: 45,
        yPercent: 45,
        clueTitle: "Carved 'CROATOAN' Post",
        detail:
          "John White found 'CROATOAN' carved into a palisade post without the agreed distress cross."
      },
      {
        id: "rk-2",
        label: "2",
        xPercent: 78,
        yPercent: 84,
        clueTitle: "Route Toward Croatoan Island",
        detail:
          "Croatoan lay roughly 50 miles south along the outer barrier islands, where Manteo's community lived."
      }
    ],
    documentTitle: "Governor John White's Return Account — August 1590",
    documentSegments: [
      { type: "text", value: "Houses were dismantled rather than burned, and " },
      {
        type: "clue",
        id: "rk-3",
        label: "heavy chests were buried",
        clueTitle: "Buried Iron & Chests",
        detail:
          "Heavy items like iron bars and chests had been dug up or left behind, pointing to a planned relocation rather than a sudden attack."
      },
      { type: "text", value: " before bad weather forced White's ship away." }
    ],
    timeline: [
      { time: "July 1587", event: "Settlers arrive at Roanoke Island under Governor John White." },
      { time: "Late 1587", event: "White sails back to England for supplies; war and storms delay his return." },
      { time: "Aug 1590", event: "White returns to find the settlement empty and 'CROATOAN' carved." }
    ],
    theories: [
      {
        id: "relocation",
        name: "Planned move to Croatoan or inland allies",
        evaluation:
          "Best-supported theory: dismantling structures, omitting a distress cross, and naming 'CROATOAN' fit a deliberate relocation."
      },
      {
        id: "storm-loss",
        name: "Lost at sea during an attempt to sail",
        evaluation:
          "Possible secondary factor: if some tried traveling by small boat in rough weather, storms could have caused losses."
      }
    ],
    bestTheoryId: "relocation"
  },
  {
    id: "franklin-expedition",
    title: "Franklin's Northwest Passage Expedition",
    status: "solved",
    year: "1845–1848 (Wrecks Found 2014 & 2016)",
    location: "King William Island, Canadian Arctic",
    summary:
      "HMS Erebus and HMS Terror vanished in Arctic ice with 129 crew members until sonar searches located both wrecks.",
    historicalNote:
      "Solved in key physical details: both ships were located in 2014 and 2016, alongside notes and artifacts explaining the abandonment.",
    svgDiagram: `
      <svg viewBox="0 0 600 300" role="img" aria-label="Arctic ice and search grid diagram">
        <rect width="600" height="300" fill="#dcebf2" />
        <rect x="90" y="55" width="420" height="195" rx="8" fill="#eef6fa" stroke="#476c82" stroke-width="2.5" />
        <line x1="90" y1="120" x2="510" y2="120" stroke="#9db8c7" stroke-dasharray="6 4" />
        <line x1="90" y1="185" x2="510" y2="185" stroke="#9db8c7" stroke-dasharray="6 4" />
        <circle cx="230" cy="120" r="10" fill="#1f5c3a" />
        <text x="230" y="103" text-anchor="middle" font-size="11" fill="#1c1d1f">Erebus Site</text>
        <circle cx="385" cy="185" r="10" fill="#1f5c3a" />
        <text x="385" y="206" text-anchor="middle" font-size="11" fill="#1c1d1f">Terror Site</text>
        <text x="24" y="28" font-size="13" font-weight="bold" fill="#1c1d1f">ARCTIC SEARCH GRID — CLICK PINS TO INSPECT</text>
      </svg>
    `,
    hotspots: [
      {
        id: "fr-1",
        label: "1",
        xPercent: 38,
        yPercent: 40,
        clueTitle: "HMS Erebus Wreck (2014)",
        detail:
          "Sonar located HMS Erebus in Queen Maud Gulf, remarkably preserved in cold, dark water."
      },
      {
        id: "fr-2",
        label: "2",
        xPercent: 64,
        yPercent: 62,
        clueTitle: "HMS Terror Wreck (2016)",
        detail:
          "HMS Terror was found in Terror Bay, matching Inuit oral accounts that had pointed searchers south."
      }
    ],
    documentTitle: "Victory Point Cairn Note — April 1848",
    documentSegments: [
      { type: "text", value: "Officers recorded that the ships had been beset since September 1846 and that " },
      {
        type: "clue",
        id: "fr-3",
        label: "the crew abandoned ship to march south",
        clueTitle: "Overland March Note",
        detail:
          "The 1848 note confirmed Sir John Franklin had died in June 1847 and survivors were walking toward Back's Fish River."
      },
      { type: "text", value: " across sea ice and rocky ground." }
    ],
    timeline: [
      { time: "May 1845", event: "Erebus and Terror sail from England to chart the Northwest Passage." },
      { time: "Sept 1846 / June 1847", event: "Ships become locked in ice off King William Island; Franklin dies." },
      { time: "April 1848 & 2014–2016", event: "Cairn note left; both wrecks later confirmed by sonar." }
    ],
    theories: [
      {
        id: "ice-march",
        name: "Multi-year ice entrapment and arduous overland march",
        evaluation:
          "Confirmed by historical notes, Inuit testimony, and wreck discoveries: prolonged entrapment, scurvy/cold stress, and a grueling march explain the fate of the expedition."
      },
      {
        id: "open-water",
        name: "Sailed safely through to the Pacific",
        evaluation:
          "Ruled out: physical wrecks and written records establish the ships never cleared the ice pack."
      }
    ],
    bestTheoryId: "ice-march"
  },
  {
    id: "somerton-man",
    title: "The Somerton Man Identification",
    status: "solved",
    year: "1948 (Identified 2022)",
    location: "Adelaide, Australia",
    summary:
      "For over 70 years, an unidentified man found on Somerton Beach with a scrap of paper reading 'Tamam Shud' puzzled investigators.",
    historicalNote:
      "Solved in 2022: forensic genealogy researchers identified the man as Carl 'Charles' Webb, a Melbourne electrical engineer.",
    svgDiagram: `
      <svg viewBox="0 0 600 300" role="img" aria-label="Archival case file card diagram">
        <rect width="600" height="300" fill="#efe9dc" />
        <rect x="85" y="45" width="430" height="210" rx="6" fill="#fffdf8" stroke="#57534e" stroke-width="2" />
        <line x1="85" y1="85" x2="515" y2="85" stroke="#d6d3d1" />
        <text x="110" y="72" font-size="13" font-weight="bold" fill="#1c1d1f">ARCHIVE INDEX — SOMERTON BEACH FILE</text>
        <text x="110" y="120" font-size="12" fill="#292524">• Pocket Scrap: Persian phrase 'Tamam Shud' (ended/finished)</text>
        <text x="110" y="150" font-size="12" fill="#292524">• Suit Tags: Removed or worn down from travel</text>
        <text x="110" y="180" font-size="12" fill="#292524">• Forensic Breakthrough: DNA &amp; family tree matching</text>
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
        clueTitle: "Forensic Genealogy Breakthrough",
        detail:
          "Comparing DNA against extended family trees linked the remains to Carl Webb's relatives in Australia."
      }
    ],
    documentTitle: "Archival Summary — Cold Case Identification",
    documentSegments: [
      { type: "text", value: "Early leads focused on books and codes, but " },
      {
        type: "clue",
        id: "sm-2",
        label: "family-tree DNA analysis",
        clueTitle: "Genetic Genealogy Match",
        detail:
          "Constructing family lineages from shared DNA segments established Carl Webb's identity after decades of speculation."
      },
      { type: "text", value: " resolved who the man was in real life." }
    ],
    timeline: [
      { time: "Dec 1948", event: "Unidentified man found on Somerton Beach; 'Tamam Shud' scrap noted." },
      { time: "1949–2021", event: "Decades of public speculation, cipher theories, and archival searches." },
      { time: "July 2022", event: "Forensic genealogists identify the man as Carl Webb." }
    ],
    theories: [
      {
        id: "genealogy",
        name: "Genetic genealogy established his true identity",
        evaluation:
          "Supported by the 2022 identification: DNA and family-tree reconstruction solved the long-standing identity mystery."
      },
      {
        id: "spy-ring",
        name: "Foreign espionage agent as primary explanation",
        evaluation:
          "Unproven: spy theories were popular speculation before genetic genealogy identified an ordinary engineer."
      }
    ],
    bestTheoryId: "genealogy"
  }
];
