# TODO.md — Phased Execution Checklist

## Phase 1: Analysis, Governance & Architecture
- [x] Inspect workspace and verify toolchain (`Node v22.11.0`, `Git 2.45.1`, `Python 3.12.2`; use `npm.cmd`)
- [x] Analyze official MEPC203 Pattern 2026 Syllabus (9-page PDF & `.docx`)
- [x] Audit available textbooks (`Myszka 4e`, `Uicker/Pennock/Shigley 3e`, `Stanišić 2015`, `Simón Mata et al. 2016`, `Khurmi & Gupta`, `Sadhu Singh 3e`) and historical Sanjivani lab index (`kom index.pdf`)
- [x] Verify external OER & tool URLs/licenses (`NPTEL`, `MIT OCW`, `Virtual Labs`, `LinkLab/CamLab`, `PMKS+`, `MotionGen`, `Pyslvs`, `507 Mechanical Movements`)
- [x] Write persistent project governance documents (`CURRICULUM_COVERAGE.md`, `REFERENCES.md`, `RESOURCE_REGISTRY.json`, `THIRD_PARTY_NOTICES.md`, `CONTENT_VALIDATION.md`, `SIMULATION_VALIDATION.md`)
- [x] Scaffold Vite + React + TypeScript + Tailwind CSS + KaTeX + Vitest project (`base: '/kinematics-of-machines/'`, `HashRouter`, `.github/workflows/deploy.yml`)
- [x] Build navigation for all 22 sections, Sanjivani University Home page, Course Overview, Complete Syllabus viewer, Global Search, reusable Topic Shell (18-part A–R structure), Simulation Shell, and Progress Dashboard (`localStorage` + JSON import/export)
- [x] Verify Phase 1 build (`npm.cmd run build`) and Vitest foundation checks

## Phase 2: Unit I — Mechanisms, Mobility & Kinematic Inversions
- [x] Pure TypeScript solvers (`src/solvers/unit1Solvers.ts`) + Vitest analytical validation tests
- [x] 9 Unit I interactive simulations + Case Study 1 (Robot DOF Comparator)
- [x] Comprehensive Unit I lessons (18-part A–R structure), 10 solved numericals, 52 quiz questions

## Phase 3: Unit II — Position, Velocity & Acceleration Analysis
- [x] Pure TypeScript solvers (`src/solvers/unit2Solvers.ts`) + Vitest analytical validation tests
- [x] 8 Unit II interactive simulations + Case Study 2 (SOLIDWORKS Motion / GeoGebra comparison)
- [x] Comprehensive Unit II lessons (18-part A–R structure), 10 solved numericals, 52 quiz questions

## Phase 4: Unit III — Kinematic Synthesis of Mechanisms
- [x] Pure TypeScript solvers (`src/solvers/unit3Solvers.ts`) + Vitest validation tests
- [x] 8 Unit III interactive simulations + Case Study 3 (Pick-and-place linkage with MotionGen/PMKS+/LinkLab)
- [x] Comprehensive Unit III lessons (18-part A–R structure), 10 solved numericals, 52 quiz questions

## Phase 5: Unit IV — Cams & Follower Mechanisms + 45-Lecture Architecture
- [x] Pure TypeScript solvers (`src/solvers/unit4Solvers.ts`) + Vitest validation tests (38/38 passing)
- [x] 7 Unit IV interactive simulations + Case Study 4 (Bottle-filling plant + CamLab)
- [x] Comprehensive Unit IV lessons (`unit4Topics.ts`), 10 solved numericals (`unit4Numericals.ts`), 55 quiz questions (`unit4Questions.ts` Quizzes 4.1–4.5)
- [x] 45-Lecture Teaching Plan (`lecturePlan45.ts`, `/lectures`, `/lecture/:num`, Prev/Next/Print/Progress) + Section 22 Learning/Test Mode Quiz Runner (`UnitQuizRunner.tsx`)

## Phase 6: Unit V — Gears, Gear Trains & Universal Joint
- [x] Pure TypeScript solvers (`src/solvers/unit5Solvers.ts`) + Vitest validation tests (43/43 passing)
- [x] 9 Unit V interactive simulations + Case Study 5 (Two-wheeler/four-wheeler transmissions & differential)
- [x] Comprehensive Unit V lessons (`unit5Topics.ts`), 10 solved numericals (`unit5Numericals.ts`), 55 quiz questions (`unit5Questions.ts` Quizzes 5.1–5.5) & Lectures L37–L45 active

## Phase 7: Cross-Unit Modules & OER Enhancements
- [x] 10 Virtual Lab experiments + downloadable HTML worksheets (`VirtualLabPage.tsx`)
- [x] 32 Real-Life Mechanism Gallery entries across 8 sectors with animated SVG schematics (`MechanismGalleryPage.tsx`)
- [x] 10 Tinkerers' Lab Design Challenges (`DesignChallengesPage.tsx`) & 10 downloadable `.ipynb` notebooks (`public/notebooks/`)
- [x] Searchable Formula Handbook (`FormulaHandbookPage.tsx`), Parameterized Practice Drills (`PracticeProblemsPage.tsx`), GATE Prep (`GatePrepPage.tsx`), Mock Assessment Hub (`QuizzesHubPage.tsx`) & Filterable OER Library (`SecondaryPages.tsx`)

## Phase 8: Quality Control & Deployment
- [x] Full syllabus, citation (`REFERENCES.md`), `.gitignore` (PDF/DOCX excluded), 14/14 external OER URL checks, and `43/43` Vitest solver validation
- [x] Live production preview (`vite preview`) desktop + mobile responsive audit (fixed mobile header overflow) & HashRouter zero-404 verification
- [x] Final production build (`tsc -b && vite build`) & GitHub Actions workflow (`.github/workflows/deploy.yml`) ready for GitHub Pages push
