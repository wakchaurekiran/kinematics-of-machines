# CONTENT_VALIDATION.md — Academic & Structural Verification Log

**Validation Policy:** A module may only be marked **`VERIFIED`** after all 18 standard sections (A–R), diagrams, worked numericals, quiz answers, and textbook citations are authored and reviewed. Unfinished phases remain marked **`PLANNED`** or **`PHASE 1 SHELL`**.

## Summary Status
| Component | Target | Current Status | Notes |
|---|---|---|---|
| Phase 1 Governance & Syllabus Mapping | 100% Syllabus | **VERIFIED** | Mapped against 9-page PDF, `.docx`, `kom index.pdf`, and 6 verified books |
| Website Shell & 22 Routes | 22 Sections | **VERIFIED (Phase 1)** | `tsc -b && vite build` passed cleanly; all 22 HashRouter routes active |
| Unit I Content & Quiz (50 Qs / 10 Num) | 18-Part Topics | **VERIFIED (Phase 2)** | 5 full 18-part topics + SVG diagrams + Robot Case Study + 10 numericals + 52 BTL 3–5 quiz questions |
| Unit I Digital Textbook Upgrade | 11 Sessions / 17 Sims / 26 Ex / 65 Qs / 7 PDFs | **VERIFIED (Enhanced Unit I)** | Consolidated `unit_1_final.pptx` + IIT KGP NPTEL Lec 1–7 & 9 (`Lec 8` noted not supplied); 11 structured sessions; Why-Study + pre-theory 4-bar opener; 17 deterministic sims; 26 numericals (Hint/Show/Similar); 6-robot Case Study + C-space/FK/IK/Singularities; 5 Research Spotlights; Virtual Lab & 7 Challenges; Quizzes 1–5 (65 Qs); 7 A4 PDFs + Academic Correction Log + Reference Mapping Table |
| Real-World Mechanisms Module (Figs 1.14–1.23) | 6 Interactive Multi-View Labs | **VERIFIED** | 6 machines (Bonnet, Door Damper, 9-link 2-DOF Front Loader, Sliding-Arm Door, 6-link Elliptical EFX, 7-link 2-DOF Precor AMT); synchronized Machine / Skeleton / Combined Opacity views + clickable highlighting + CSV plots + Predict & Verify + Build Challenge + 30 MCQs |
| Unit II Content & Quiz (50 Qs / 10 Num) | 18-Part Topics | **VERIFIED (Phase 3)** | 5 full 18-part topics + SVGs + SOLIDWORKS/GeoGebra Case Study 2 + 10 numericals + 52 BTL 3–5 quiz questions |
| Unit III Content & Quiz (50 Qs / 10 Num) | 18-Part Topics | **VERIFIED (Phase 4)** | 5 full 18-part topics + SVGs + MotionGen/PMKS+/LinkLab Case Study 3 + 10 numericals + 52 BTL 3–5 quiz questions |
| Unit IV Content & Quiz (55 Qs / 10 Num) | 18-Part Topics | **VERIFIED (Phase 5)** | 5 full 18-part topics (L28–L36) + SVGs + Bottle-Filling Case Study 4 + 10 Python-verified numericals + 55 BTL 1–6 questions (Quizzes 4.1–4.5) |
| 45-Lecture Architecture & Quiz Runner | 45 Lectures / Sec 22 | **VERIFIED (Phase 5)** | L1–L36 verified active modules + Prev/Next/Print/Progress; L37–L45 cleanly gated to Phase 6; Learning vs Test Mode quiz runner |
| Unit V Content & Quiz (55 Qs / 10 Num) | 18-Part Topics | **VERIFIED (Phase 6)** | 5 full 18-part topics (L37–L45) + SVGs + Vehicle Transmission Case Study 5 + 10 Python-verified numericals + 55 BTL 1–6 questions (Quizzes 5.1–5.5); all 45 lectures active |
| Virtual Lab (10 Exps) / Gallery (32) / Projects (10) | Cross-Unit Hubs | **VERIFIED (Phase 7)** | 10 Virtual Lab experiments + HTML worksheets; 32 animated gallery mechanisms (8 sectors); 10 Tinkerers' Lab Challenges + Mini Projects; 10 `.ipynb` notebooks; Searchable Formula Handbook; Parameterized Drills; GATE/CIA/End-Sem mock hubs |
| Phase 8 QA & GitHub Pages Readiness | Production Release | **VERIFIED (Phase 8)** | `43/43` Vitest passed; `tsc -b && vite build` passed (1,696 modules); `14/14` OER URLs HTTP 200; live preview desktop + `390×844` mobile & HashRouter reload verified; zero `.pdf`/`.docx` in build/public |
