# KineLab — Interactive Kinematics of Machines (MEPC203)

**Learn. Visualize. Simulate. Design. Innovate.**

An interactive digital textbook, virtual mechanism laboratory, and Open Educational Resource (OER) developed for **MEPC203: Kinematics of Machines** (B.Tech. Mechanical Engineering, Pattern 2026) at **Sanjivani University, Kopargaon** (School of Engineering and Technology, Department of Mechanical Engineering).

**Course Developed By:** Dr. Kiran N. Wakchaure, Sanjivani University

## Current Build Status
**Phases 1–8 Complete (Production-Ready OER Release)** — Complete digital textbook & virtual mechanism laboratory across **all 5 syllabus units (CO1–CO5)**, **45 dedicated lecture modules (`L1–L45`)**, **41 deterministic interactive simulators** (`43/43` Vitest unit checks passing), **5 advanced industrial case studies**, **10 Virtual Lab experiments + HTML worksheets**, **32 animated real-life gallery mechanisms**, **50 step-by-step solved numericals**, **266 validated original questions** (Topic Quizzes `4.1–5.5`, CIA-1/2, End-Sem & GATE sets), **10 Tinkerers' Lab fabrication challenges**, and **10 downloadable `.ipynb` Python notebooks**.

## Tech Stack
- React + TypeScript + Vite (`base: '/kinematics-of-machines/'`)
- Tailwind CSS (responsive, light/dark modes, print-friendly stylesheets)
- `HashRouter` for zero-404 GitHub Pages static routing
- KaTeX for rigorous engineering equations
- Deterministic pure-TypeScript kinematic solvers (`src/solvers/`) separated from visualization canvases (`src/simulations/`) and tested with Vitest (`src/tests/`)

## Local Setup (Windows / macOS / Linux)
```bash
# On Windows PowerShell where npm.ps1 may be policy-restricted, use npm.cmd:
npm.cmd install
npm.cmd run dev
npm.cmd test
npm.cmd run build
```

## Repository Structure
- `src/solvers/` — Deterministic kinematic & synthesis solvers (no UI dependencies)
- `src/simulations/` — Interactive 2D/3D Canvas/SVG visualizations & controls
- `src/components/` — Navigation, TopicLayout (18-part A–R structure), SimulationShell, KaTeX math blocks
- `src/pages/` — Views for all 22 sections of KineLab
- `src/data/` — Syllabus metadata, curriculum coverage, verified references, OER registry
- `src/tests/` — Analytical validation test suites (Vitest)
- `CURRICULUM_COVERAGE.md`, `REFERENCES.md`, `RESOURCE_REGISTRY.json`, `THIRD_PARTY_NOTICES.md`, `CONTENT_VALIDATION.md`, `SIMULATION_VALIDATION.md`

## Licensing & Copyright Policy
- **Code**: MIT License (see [LICENSE](./LICENSE)), pending final institutional approval.
- **Original Academic Content**: Intended for CC BY 4.0 Open Educational Resource sharing, pending Sanjivani University approval.
- **External Resources & Textbooks**: See [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md) and [REFERENCES.md](./REFERENCES.md). Copyrighted textbooks are never stored in or published from this repository.
