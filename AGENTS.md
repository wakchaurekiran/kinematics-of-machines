# AGENTS.md — Engineering Guidelines for KineLab (MEPC203)

## Institutional & Course Context
- **Platform**: KineLab – Interactive Kinematics of Machines (*Learn. Visualize. Simulate. Design. Innovate.*)
- **Institution**: Sanjivani University, Kopargaon — School of Engineering and Technology, Department of Mechanical Engineering
- **Programme / Pattern**: B.Tech. Mechanical Engineering, Academic Pattern 2026
- **Course**: MEPC203 — Kinematics of Machines
- **Author / Faculty Lead**: Dr. Kiran N. Wakchaure

## Critical Architecture & Academic Integrity Rules
1. **Deterministic Solver Separation**:
   - Keep all pure kinematic mathematics inside `src/solvers/` (pure TypeScript functions, zero React/DOM imports).
   - Visualization components live inside `src/simulations/` and consume solver outputs.
   - Every solver must emit explicit warnings/status flags for impossible assemblies, non-Grashof configurations, singularities/dead-centres, cam undercutting/excessive pressure angle ($\phi > 30^\circ$), or gear interference.
   - Every solver must be verified with Vitest unit tests (`src/tests/`) against closed-form analytical solutions.
2. **Academic Integrity & Citations**:
   - Citation format: `[Author, Book Title, Edition, Chapter, Page Number]` with explicit distinction between **printed page numbers** and **PDF page numbers** when derived from digital copies.
   - NEVER fabricate textbook references, page numbers, or edition details. Mark any unverified textbook PDF as `[PENDING FACULTY REVIEW — PDF not yet uploaded]`.
   - NEVER commit copyrighted textbook PDFs, chapters, or proprietary figures (`*.pdf` is gitignored).
   - Create original engineering SVG/Canvas/Three.js diagrams and original worked examples.
3. **Open-Source & Third-Party Hygiene**:
   - Distinguish MIT/BSD/Apache dependencies (`src/solvers`, npm packages) from GPL/AGPL external tools (`LinkLab`, `CamLab`, `Pyslvs`, Virtual Labs) and freely-hosted proprietary tools (`MotionGen`, `SOLIDWORKS Motion`, `507movements.com` modern animations).
   - Link externally to GPL/AGPL/proprietary tools and record all metadata in `RESOURCE_REGISTRY.json` and `THIRD_PARTY_NOTICES.md`. Do NOT copy GPL/AGPL source code into this MIT codebase.
4. **GitHub Pages Static Deployment**:
   - Vite `base` must match the repository name: `'/kinematics-of-machines/'`.
   - Use `HashRouter` from `react-router-dom` so direct deep links and browser refreshes never return 404 on GitHub Pages.
   - No backend server, no secrets, no exposed API keys. Student progress lives strictly in `localStorage` with JSON export/import.
5. **Local Development Environment (Windows PowerShell)**:
   - Use `npm.cmd` instead of `npm` if PowerShell execution policy blocks `npm.ps1`.
   - Commands: `npm.cmd install`, `npm.cmd run dev`, `npm.cmd test`, `npm.cmd run build`.
6. **Phased Delivery Standard**:
   - Work phase-by-phase (Phase 1 Foundation -> Phase 2 Unit I -> Phase 3 Unit II -> Phase 4 Unit III -> Phase 5 Unit IV -> Phase 6 Unit V -> Phase 7 Cross-Unit Modules -> Phase 8 QA & Deploy).
   - Do not mark unfinished features or placeholder pages as complete in validation logs.
