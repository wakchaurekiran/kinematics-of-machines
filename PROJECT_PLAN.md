# PROJECT_PLAN.md — KineLab Digital Textbook & Virtual Mechanism Laboratory

## 1. Mission & Educational Flow
Build **KineLab**, an interactive digital textbook, virtual laboratory, and computational OER platform for **MEPC203: Kinematics of Machines** (Sanjivani University, Pattern 2026) implementing the learning loop:
**Learn → Visualize → Calculate → Simulate → Design → Test → Evaluate**.

## 2. Curriculum Metadata & Observed Discrepancies (For Faculty Confirmation)
- **Course Code / Title**: MEPC203 — Kinematics of Machines (PCC, Theory + Laboratory)
- **Units**: 5 Units × 9 Theory Hours = 45 Theory Hours; 45 Self-Learning Hours.
- **Discrepancy Note A (Credits / Lab Hours)**:
  - Official MEPC203 Syllabus (`Kinematics_of_Machines_Updated_Syllabus_2026.docx`, pp. 3–7) specifies `Credit: 3 (3:0:0:0)`, `L: 3, T: 0, P: 2`, `CI: 45 hrs, LI: 00 hrs, SL: 45 hrs, Total: 120 hrs`, whereas the Master Prompt specifies `Credits: 4, Theory Hours: 45, Laboratory Hours: 30, Self-Learning Hours: 45`.
  - **Resolution**: Display the official syllabus hours clearly alongside the 2-hour weekly practical structure (10 Virtual Lab experiments totaling ~30 practical hours) and flag the 3 vs. 4 credit label for Dr. Kiran N. Wakchaure's confirmation.
- **Discrepancy Note B (Exact List of 10 Lab Experiments)**:
  - Official MEPC203 Syllabus p. 7 states *"ten experiments (2 marks each)"* without enumerating the 10 experiment titles.
  - Historical departmental manual `D:\ACADEMICS\KOM\expt\kom index.pdf` (Sanjivani COE AY 2020–21) lists 11 assignments/programs/drawings/experiments covering Units I–V.
  - **Resolution**: Map all 11 historical items into 10 Pattern-2026 Virtual Laboratory experiments aligned with CO1–CO5 and external tools (PMKS+, LinkLab, CamLab, MotionGen, SOLIDWORKS Motion), marked as `[PROPOSED MAPPING — Subject to Faculty Confirmation]`.

## 3. Technology Stack
- **Frontend**: React 18 + TypeScript + Vite 6 (`base: '/kinematics-of-machines/'`)
- **Styling**: Tailwind CSS + CSS custom properties (Light/Dark mode, print-friendly media rules, accessible contrast)
- **Routing**: `react-router-dom` `HashRouter` covering all 22 website sections
- **Math Rendering**: KaTeX (`katex`) for crisp inline/display LaTeX equations
- **2D / 3D Visualization & Plots**: Custom HTML5 Canvas / interactive SVG kinematic canvases (with Play/Pause/Step/Speed/Fullscreen/Trace/Vector overlays/CSV export), Chart.js or lightweight responsive SVG engineering plots (and Three.js reserved for 3D Hooke's joint / spatial robot / planetary gear visualizations in later phases)
- **Validation**: Vitest (`vitest`) for unit-testing all deterministic solvers against analytical textbook benchmarks
- **Deployment**: GitHub Actions (`.github/workflows/deploy.yml`) deploying `dist/` to GitHub Pages

## 4. Phased Roadmap (8 Phases)
- **Phase 1 (Current — Foundation & Architecture)**:
  - Audit uploaded/local textbooks & OERs; map printed vs. PDF page offsets.
  - Author persistent governance docs (`CURRICULUM_COVERAGE.md`, `REFERENCES.md`, `RESOURCE_REGISTRY.json`, `THIRD_PARTY_NOTICES.md`, `CONTENT_VALIDATION.md`, `SIMULATION_VALIDATION.md`, `PROJECT_PLAN.md`, `TODO.md`, `README.md`).
  - Scaffold React + Vite + TS + Tailwind + KaTeX + Vitest + HashRouter + GitHub Actions workflow.
  - Build navigation for all 22 sections, Sanjivani University Home page, Course Overview, Syllabus viewer, Global Search, reusable 18-part Topic Shell (`TopicLayout`), Simulation wrapper (`SimulationShell` with CSV export, warnings, fullscreen), Learning Progress Dashboard (`localStorage` + JSON import/export), and initial validated solver sanity checks.
- **Phase 2 (Unit I — Mechanisms, Mobility & Inversions)**:
  - Full 18-part lessons for all Unit I topics, 9 interactive simulations (DOF calculator, 4-bar, Grashof classifier, slider-crank, quick-return, scotch yoke, pantograph, toggle, robotic arm workspace), Case Study 1 (Industrial Robot DOF comparison), 10+ solved numericals, 50+ Unit I quiz questions.
- **Phase 3 (Unit II — Position, Velocity & Acceleration Analysis)**:
  - All Unit II 18-part lessons, 8 simulators (vector-loop solver, 4-bar velocity polygon, slider-crank P-V-A curves, Instant Center locator, Kennedy's theorem, acceleration polygon, Coriolis animation, Klein's construction), Case Study 2 (SOLIDWORKS Motion / GeoGebra comparison), 10+ solved numericals, 50+ Unit II quiz questions.
- **Phase 4 (Unit III — Kinematic Synthesis of Mechanisms)**:
  - Unit III lessons, 8 synthesis simulators (Freudenstein calculator, Chebyshev spacing, 2- & 3-position synthesis, path generator/coupler curve, quick-return designer, optimization), Case Study 3 (MotionGen/PMKS+/LinkLab pick-and-place), 10+ numericals, 50+ quiz questions.
- **Phase 5 (Unit IV — Cams & Follower Mechanisms)**:
  - Unit IV lessons, 7 cam simulators (SVAJ diagrams, knife-edge/roller/flat-faced cam profile generator, offset follower, pressure angle & undercutting visualizer), Case Study 4 (Bottle-filling plant + CamLab), 10+ numericals, 50+ quiz questions.
- **Phase 6 (Unit V — Gears, Gear Trains & Hooke's Joint)**:
  - Unit V lessons, 9 simulators (involute generator, spur meshing/contact ratio/interference, simple/compound/reverted/planetary trains, differential, single & double Hooke's joint), Case Study 5 (Two-wheeler/four-wheeler gearbox & differential), 10+ numericals, 50+ quiz questions.
- **Phase 7 (Cross-Unit Laboratories & Student Hubs)**:
  - Complete 10 Virtual Lab experiments + worksheets, 30+ Real-Life Mechanism Gallery models, 10 Tinkerers' Lab Design Challenges, 10 downloadable `.ipynb` + Pyodide computational notebooks, GATE Preparation hub, Mini Projects, Formula Handbook, Online Resource Library.
- **Phase 8 (QA, Solver Audit & GitHub Pages Deployment)**:
  - Full Vitest suite, responsive/a11y/dark-mode/print audit, link verification, production build verification, GitHub Pages test.
