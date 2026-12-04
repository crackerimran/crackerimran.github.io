/* ==========================================================================
   Centralized Portfolio Data — Projects & Design Gallery
   Swap image paths, GitHub URLs, or copy here without touching DOM logic.
   ========================================================================== */

const PORTFOLIO_DATA = {
  projects: [
    {
      id: "serms",
      number: "Project 01",
      category: "developed",
      statusBadge: null,
      tag: "Software Development | Academic C Project",
      title: "SERMS — Smart Event Registration & Management System",
      overview:
        "A structured console application engineered in C to streamline campus event registration and participant administration.",
      highlights: [
        "Role-separated Admin authentication and Student event registration portals",
        "Complete CRUD record lifecycle with duplicate Student ID validation",
        "Persistent binary record storage (.dat) serialized via C structs"
      ],
      techStack: ["C", "Structs", "File I/O (.dat)", "Data Validation", "CLI"],
      githubUrl: "https://github.com/crackerimran",
      architectureSummary:
        "Built around modular C functions and fixed-layout binary struct serialization to guarantee deterministic read/write performance without external database dependencies. Input sanitization routines prevent duplicate Student ID entries and malformed record states.",
      specs: [
        "Authentication Layer: Credential-verified Admin menu isolating destructive record edits from student registration workflows.",
        "Persistence Engine: Direct binary file operations (fopen, fread, fwrite) writing structured participant records to .dat storage.",
        "Validation Pipeline: Linear scan verification across stored Student IDs prior to committing new registration entries."
      ]
    },
    {
      id: "cansat-pocketqube",
      number: "Project 02",
      category: "concepts",
      statusBadge: "Concept / In Development",
      tag: "Aerospace Engineering | Satellite Systems | Embedded Systems",
      title: "CanSat & 2P PocketQube Deployment System",
      overview:
        "A ride-share sounding rocket payload simulation consisting of a stack-agnostic cylindrical Container System (parachute, telemetry, deployment rail, release mechanism) and an ejectable 2P PocketQube Satellite (independent parachute, deployable solar panels, extendable magnetometer boom, nadir-stabilized camera, environmental sensors, GNSS, and radio).",
      highlights: [
        "Stack-agnostic cylindrical Container System with dedicated deployment rail & release mechanism",
        "Ejectable 2P PocketQube featuring deployable solar panels, 2× magnetometer boom & nadir-stabilized camera",
        "10-stage CONOPS mission timeline with adaptive 4 Hz → 1 Hz telemetry rate transitions"
      ],
      techStack: [
        "Aerospace CONOPS",
        "2P PocketQube",
        "Embedded Telemetry",
        "GNSS & Radio",
        "Attitude Stabilization"
      ],
      githubUrl: null,
      architectureSummary:
        "Dual-body sounding rocket payload architecture designed to simulate orbital PocketQube deployment mechanics during atmospheric descent while maintaining continuous ground-station telemetry and stabilized nadir imaging.",
      specs: [
        "Stage 01–02 (Pad & Ascent): 4 Hz container telemetry activation on pad; apogee detection followed by container parachute deployment stabilizing descent at ~10 m/s (±3 m/s).",
        "Stage 03–04 (Separation): PocketQube ejection at 90% apogee via internal deployment rail; container telemetry steps down to 1 Hz.",
        "Stage 05–06 (Deployment & Stabilization): Solar panel deployment at T+5s; PocketQube parachute stabilizes descent at 3–5 m/s within a ±10° video rotation envelope.",
        "Stage 07–08 (Payload Ops): Ground-commanded 2× length magnetometer boom deployment verified inside camera FOV; 90° nadir camera rotation at T+30s.",
        "Stage 09–10 (Recovery): Continuous GNSS, environmental, and attitude downlink until touchdown, followed by automated post-landing beacon cutoff."
      ]
    },
    {
      id: "fish-fidder",
      number: "Project 03",
      category: "concepts",
      statusBadge: "Concept / In Development",
      tag: "IoT | Smart Aquaculture | Computer Vision",
      title: "Fish Fidder — Autonomous Floating Fish Feeder & AI Aquatic Protection System",
      overview:
        "An autonomous four-pontoon pond platform combining insect-attracting light/fan feeding, real-time water quality telemetry, and underwater AI predator detection.",
      highlights: [
        "Feeding Unit: Top optical lure + downdraft fan channeling insects as natural protein feed",
        "Floating Water Monitoring Unit: ESP32-driven Dissolved Oxygen (DO), pH & temperature telemetry",
        "AI Aquatic Protection Unit: Waterproof underwater camera running CV predator detection & farmer alerts"
      ],
      techStack: [
        "ESP32",
        "IoT Telemetry",
        "Computer Vision",
        "Water Quality Sensors",
        "Smart Aquaculture"
      ],
      githubUrl: null,
      architectureSummary:
        "Tri-module autonomous surface vessel engineered for sustainable pond aquaculture—reducing commercial feed overhead through nocturnal insect harvesting while safeguarding stock against water hypoxia and aquatic predators.",
      specs: [
        "Module 01 — Insect-Attracting Feeding Unit: Low-power top lure lamp paired with a downward airflow fan directing attracted insects directly onto the water surface.",
        "Module 02 — Floating Water Monitoring Unit: ESP32 microcontroller polling Dissolved Oxygen (DO), pH, and water temperature probes with real-time sync to a web/mobile dashboard.",
        "Module 03 — AI Aquatic Protection Unit: Sealed underwater camera module executing computer vision inference to detect snakes and predatory fish, dispatching immediate farmer alerts."
      ]
    }
  ],

  designs: [
    {
      id: "design-01",
      title: "IIH Geometric Monogram & Brand System",
      category: "Logo & Brand Identity",
      image: "assets/images/design-brand.svg",
      client: "Personal Brand Architecture",
      tools: "Vector Grid Construction • Golden Ratio Geometry",
      brief:
        "Minimalist geometric monogram combining architectural letterforms with technical grid proportions, engineered for legibility from 16px favicons to large-format print."
    },
    {
      id: "design-02",
      title: "Systems & Signal Architecture Poster",
      category: "Print & Posters",
      image: "assets/images/design-poster.svg",
      client: "Academic Engineering Exhibition",
      tools: "Swiss Typographic Grid • High-Contrast Print Layout",
      brief:
        "Editorial A2 exhibition poster built on an asymmetric modular grid, pairing bold grotesque display typography with technical schematic linework."
    },
    {
      id: "design-03",
      title: "Executive Minimalist Business Card Suite",
      category: "Corporate & Business Cards",
      image: "assets/images/design-cards.svg",
      client: "Software & IT Consulting Identity",
      tools: "3.5 × 2.0 in Print Spec • CMYK / Spot Accent",
      brief:
        "Double-sided corporate stationery system balancing generous negative space, crisp typographic hierarchy, and restrained emerald accent rules."
    },
    {
      id: "design-04",
      title: "Structured Engineering Keynote Deck",
      category: "Social Media & Presentations",
      image: "assets/images/design-social.svg",
      client: "Technical Presentation System",
      tools: "16:9 Modular Slide System • WCAG AA+ Contrast",
      brief:
        "Reusable 16:9 presentation and social carousel templates structured around a 24px baseline rhythm for clear communication of technical architectures."
    },
    {
      id: "design-05",
      title: "Telemetry & Aquaculture Ops Dashboard UI",
      category: "UI/UX Concepts",
      image: "assets/images/design-ui.svg",
      client: "IoT Monitoring Interface Concept",
      tools: "Design Tokens • Dark-Mode Data Visualization",
      brief:
        "High-contrast dark-mode interface concept translating multi-sensor water telemetry and alert states into scannable, low-glare operator cards."
    },
    {
      id: "design-06",
      title: "CUB_Orbitron Mission Emblem & Patch",
      category: "Logo & Brand Identity",
      image: "assets/images/design-badge.svg",
      client: "Aerospace Engineering Team Concept",
      tools: "Hexagonal Vector Crest • Scalable Linework",
      brief:
        "Hexagonal aerospace mission patch emblem designed for team apparel, technical documentation headers, and payload hardware decals."
    }
  ]
};
