import json
import html
import os
import re
import fitz

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_PATH = os.path.join(ROOT, "scripts", ".cache", "unit1_data.json")
OUT_DIR = os.path.join(ROOT, "public", "downloads", "unit-01")
LOGO_PATH = os.path.join(ROOT, "public", "images", "sanjivani-university-logo.png")

os.makedirs(OUT_DIR, exist_ok=True)

with open(DATA_PATH, "r", encoding="utf-8") as f:
    DATA = json.load(f)


def esc(text):
    return html.escape(str(text or ""), quote=True)


def tex_to_readable(tex):
    """Clean human-readable mathematical formatting for A4 HTML/PDF without raw TeX backslashes."""
    s = str(tex)
    repl = [
        (r"\\text\{([^}]*)\}", r"\1"),
        (r"\\mathrm\{([^}]*)\}", r"\1"),
        (r"\\mathbf\{([^}]*)\}", r"\1"),
        (r"\\left\(", "("),
        (r"\\right\)", ")"),
        (r"\\frac\{([^}]*)\}\{([^}]*)\}", r"(\1) / (\2)"),
        (r"\\sqrt\{([^}]*)\}", r"sqrt(\1)"),
        (r"\\arccos", "arccos"),
        (r"\\cos", "cos"),
        (r"\\sin", "sin"),
        (r"\\tan", "tan"),
        (r"\\cot", "cot"),
        (r"\\implies", "⇒"),
        (r"\\iff", "⇔"),
        (r"\\theta", "θ"),
        (r"\\alpha", "α"),
        (r"\\beta", "β"),
        (r"\\gamma", "γ"),
        (r"\\delta", "δ"),
        (r"\\phi", "φ"),
        (r"\\omega", "ω"),
        (r"\\mu", "μ"),
        (r"\\pi", "π"),
        (r"\\le", "≤"),
        (r"\\ge", "≥"),
        (r"\\times", "×"),
        (r"\\cdot", "·"),
        (r"\\sum", "Σ"),
        (r"\\dot\{x\}", "ẋ"),
        (r"\\dot\{q\}", "q̇"),
        (r"\\det", "det"),
        (r"\\quad", "   "),
        (r"\\qquad", "     "),
        (r"\\;", " "),
        (r"\\,", " "),
        (r"\^\\circ", "°"),
        (r"\\land", "AND"),
        (r"\\to", "→"),
        (r"\\|", "|"),
        (r"\\", ""),
        (r"\{", ""),
        (r"\}", ""),
    ]
    for pat, rep in repl:
        s = re.sub(pat, rep, s)
    return esc(s)


BASE_CSS = """
body {
  font-family: Helvetica, Arial, sans-serif;
  font-size: 9.5pt;
  line-height: 1.45;
  color: #1e293b;
}
h1 {
  font-size: 16pt;
  color: #0f4c81;
  margin: 0 0 6pt 0;
  border-bottom: 1.5pt solid #0f4c81;
  padding-bottom: 4pt;
}
h2 {
  font-size: 12pt;
  color: #0f4c81;
  margin: 14pt 0 6pt 0;
  border-left: 3pt solid #0284c7;
  padding-left: 7pt;
}
h3 {
  font-size: 10.2pt;
  color: #0f172a;
  margin: 10pt 0 4pt 0;
}
p { margin: 4pt 0; }
ul, ol { margin: 4pt 0 6pt 16pt; padding: 0; }
li { margin-bottom: 2.5pt; }
table {
  width: 100%;
  border-collapse: collapse;
  margin: 8pt 0 10pt 0;
  font-size: 8.5pt;
}
th {
  background-color: #0f4c81;
  color: #ffffff;
  text-align: left;
  padding: 5pt 6pt;
  border: 0.6pt solid #0f4c81;
}
td {
  padding: 4.5pt 6pt;
  border: 0.6pt solid #cbd5e1;
  vertical-align: top;
}
.toc-box {
  background-color: #f8fafc;
  border: 0.8pt solid #cbd5e1;
  padding: 8pt 12pt;
  margin: 8pt 0 12pt 0;
}
.eq-box {
  background-color: #f0f9ff;
  border-left: 3pt solid #0284c7;
  padding: 5pt 9pt;
  margin: 5pt 0;
  font-family: Courier, monospace;
  font-size: 8.8pt;
  color: #0c4a6e;
}
.callout {
  background-color: #fffbeb;
  border: 0.8pt solid #fde68a;
  padding: 6pt 9pt;
  margin: 6pt 0;
  font-size: 8.8pt;
}
.ans-box {
  background-color: #ecfdf5;
  border: 0.8pt solid #a7f3d0;
  padding: 5pt 9pt;
  margin: 5pt 0;
  font-weight: bold;
  color: #065f46;
}
.meta {
  font-size: 8.2pt;
  color: #475569;
}
.fig-box {
  border: 0.8pt solid #cbd5e1;
  background-color: #ffffff;
  padding: 6pt;
  margin: 8pt 0;
  text-align: center;
}
.fig-cap {
  font-size: 8.2pt;
  color: #475569;
  font-style: italic;
  margin-top: 4pt;
}
.ref-item {
  font-size: 8.3pt;
  margin-bottom: 3.5pt;
}
"""

SVG_FOURBAR = """
<div class="fig-box">
<svg width="360" height="108" viewBox="0 0 360 108">
  <line x1="65" y1="88" x2="295" y2="88" stroke="#64748b" stroke-width="2" stroke-dasharray="4 3"/>
  <line x1="65" y1="88" x2="105" y2="28" stroke="#0284c7" stroke-width="4"/>
  <line x1="105" y1="28" x2="255" y2="22" stroke="#059669" stroke-width="4"/>
  <line x1="295" y1="88" x2="255" y2="22" stroke="#d97706" stroke-width="4"/>
  <circle cx="65" cy="88" r="4" fill="#0f172a"/>
  <circle cx="295" cy="88" r="4" fill="#0f172a"/>
  <circle cx="105" cy="28" r="3.5" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
  <circle cx="255" cy="22" r="3.5" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
  <text x="55" y="102" font-size="8" fill="#334155">O2 (Ground L1)</text>
  <text x="288" y="102" font-size="8" fill="#334155">O4</text>
  <text x="68" y="55" font-size="8" fill="#0284c7">Crank L2</text>
  <text x="165" y="18" font-size="8" fill="#059669">Coupler L3</text>
  <text x="280" y="55" font-size="8" fill="#d97706">Rocker L4 (γ)</text>
</svg>
<div class="fig-cap">Figure 1.1: Four-bar planar kinematic chain notation showing ground L1, crank L2, coupler L3, rocker L4, and transmission angle γ.</div>
</div>
"""

SVG_SLIDER = """
<div class="fig-box">
<svg width="360" height="96" viewBox="0 0 360 96">
  <line x1="35" y1="72" x2="325" y2="72" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>
  <line x1="70" y1="72" x2="108" y2="30" stroke="#0284c7" stroke-width="4"/>
  <line x1="108" y1="30" x2="265" y2="72" stroke="#059669" stroke-width="4"/>
  <rect x="247" y="60" width="36" height="24" rx="3" fill="#fde68a" stroke="#d97706" stroke-width="2"/>
  <circle cx="70" cy="72" r="4" fill="#0f172a"/>
  <circle cx="108" cy="30" r="3.5" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
  <text x="58" y="88" font-size="8" fill="#334155">O2</text>
  <text x="72" y="45" font-size="8" fill="#0284c7">r</text>
  <text x="180" y="44" font-size="8" fill="#059669">Connecting Rod l</text>
  <text x="255" y="54" font-size="8" fill="#b45309">Slider 4</text>
</svg>
<div class="fig-cap">Figure 1.2: Single slider-crank 3R1P chain used in IC engines, reciprocating compressors, and quick-return inversions.</div>
</div>
"""


def build_cover_banner(doc_title, subtitle):
    return f"""
    <table style="border: 1.2pt solid #0f4c81; background-color: #f8fafc; margin-bottom: 10pt;">
      <tr>
        <td style="border: none; padding: 10pt 12pt;">
          <div style="font-size: 8.5pt; font-weight: bold; color: #0284c7; letter-spacing: 0.5pt;">
            SANJIVANI UNIVERSITY, KOPARGAON • SCHOOL OF ENGINEERING &amp; TECHNOLOGY
          </div>
          <div style="font-size: 15pt; font-weight: bold; color: #0f172a; margin: 3pt 0;">
            {esc(doc_title)}
          </div>
          <div style="font-size: 9.5pt; color: #334155; margin-bottom: 4pt;">
            {esc(subtitle)}
          </div>
          <div class="meta">
            <strong>Course:</strong> MEPC203 — Kinematics of Machines (CO1) &nbsp;|&nbsp;
            <strong>Programme:</strong> B.Tech. Mechanical Engineering (Pattern 2026)<br/>
            <strong>Faculty Author:</strong> Dr. Kiran N. Wakchaure &nbsp;|&nbsp;
            <strong>Academic Year:</strong> 2026–27 &nbsp;|&nbsp;
            <strong>Platform:</strong> KineLab Open Educational Resource
          </div>
        </td>
      </tr>
    </table>
    """


def render_pdf(filename, doc_title, subtitle, body_html):
    out_path = os.path.join(OUT_DIR, filename)
    full_html = f"<html><head><style>{BASE_CSS}</style></head><body>{build_cover_banner(doc_title, subtitle)}{body_html}</body></html>"
    story = fitz.Story(html=full_html)

    mediabox = fitz.paper_rect("a4")  # 595 x 842 pt
    content_rect = fitz.Rect(46, 56, 549, 796)
    tmp_path = os.path.join(ROOT, "scripts", ".cache", filename + ".tmp.pdf")
    writer = fitz.DocumentWriter(tmp_path)

    more = True
    page_idx = 0
    while more:
        dev = writer.begin_page(mediabox)
        more, _ = story.place(content_rect)
        story.draw(dev, None)
        writer.end_page()
        page_idx += 1
        if page_idx > 120:
            break
    writer.close()
    del writer

    # Post-pass: stamp Sanjivani logo + headers & footer page X of Y
    with open(tmp_path, "rb") as tfp:
        pdf_bytes = tfp.read()
    try:
        os.remove(tmp_path)
    except OSError:
        pass
    doc = fitz.open(stream=pdf_bytes, filetype="pdf")
    total = len(doc)
    for i, page in enumerate(doc):
        if i == 0 and os.path.exists(LOGO_PATH):
            logo_rect = fitz.Rect(475, 62, 539, 126)
            page.insert_image(logo_rect, filename=LOGO_PATH, keep_proportion=True)
        # Top running header
        page.insert_text(
            fitz.Point(46, 36),
            f"KineLab (MEPC203) • Unit I: {doc_title}",
            fontsize=8,
            color=(0.39, 0.45, 0.55),
        )
        page.draw_line(fitz.Point(46, 42), fitz.Point(549, 42), color=(0.8, 0.85, 0.9), width=0.6)
        # Bottom footer with Page i+1 of total
        page.draw_line(fitz.Point(46, 806), fitz.Point(549, 806), color=(0.8, 0.85, 0.9), width=0.6)
        page.insert_text(
            fitz.Point(46, 820),
            "Sanjivani University, Kopargaon | Dr. Kiran N. Wakchaure (AY 2026–27)",
            fontsize=8,
            color=(0.39, 0.45, 0.55),
        )
        page.insert_text(
            fitz.Point(488, 820),
            f"Page {i + 1} of {total}",
            fontsize=8,
            color=(0.06, 0.30, 0.51),
        )
    doc.save(out_path, deflate=True, garbage=4)
    doc.close()
    print(f"Generated {filename} ({total} pages)")


def ieee_refs_html():
    items = "".join(
        f"<li class='ref-item'><strong>[{r['id']}]</strong> {esc(r['citationText'])}"
        + (f" — <a href='{esc(r['url'])}'>{esc(r['url'])}</a>" if r.get("url") else "")
        + f" <em>({esc(r['verificationStatus'])})</em></li>"
        for r in DATA["UNIT1_IEEE_REFERENCES"]
    )
    return f"<h2>Verified IEEE-Style Academic References</h2><ol>{items}</ol>"


# 1. Unit_01_Complete_Notes.pdf
def gen_complete_notes():
    toc = "<div class='toc-box'><strong>Table of Contents</strong><ol>"
    toc += "<li>Why Should an Engineer Study Kinematics of Machines?</li>"
    for s in DATA["UNIT1_SESSIONS_11"]:
        toc += f"<li>Session {s['sessionNumber']}: {esc(s['title'])}</li>"
    toc += "<li>Academic Correction Log &amp; Reference Mapping Table</li><li>Verified IEEE References</li></ol></div>"

    domains_rows = "".join(
        f"<tr><td><strong>{esc(d['domain'])}</strong></td><td>{esc(d['applications'])}</td><td>{esc(d['kinematicPrinciple'])}</td></tr>"
        for d in DATA["WHY_STUDY_DOMAINS"]
    )
    body = toc
    body += "<h1>Why Should an Engineer Study Kinematics of Machines?</h1>"
    body += "<table><thead><tr><th>Engineering Domain</th><th>Applications</th><th>Core Unit I Principle</th></tr></thead><tbody>" + domains_rows + "</tbody></table>"
    body += SVG_FOURBAR + SVG_SLIDER

    eq_counter = 1
    for s in DATA["UNIT1_SESSIONS_11"]:
        body += f"<h1>Session {s['sessionNumber']}: {esc(s['title'])}</h1>"
        if s.get("crossRefNote"):
            body += f"<p class='meta'><em>Cross-Reference: {esc(s['crossRefNote'])}</em></p>"
        body += "<p><strong>Engineering Motivation:</strong> " + esc(s["engineeringMotivation"]) + "</p>"
        body += "<h3>Learning Outcomes</h3><ul>" + "".join(f"<li>{esc(x)}</li>" for x in s["learningOutcomes"]) + "</ul>"
        body += "<h3>Fundamental Theory</h3><ul>" + "".join(f"<li>{esc(x)}</li>" for x in s["fundamentalConcepts"]) + "</ul>"
        if s["definitions"]:
            body += "<h3>Key Definitions</h3><ul>" + "".join(f"<li><strong>{esc(d['term'])}:</strong> {esc(d['meaning'])}</li>" for d in s["definitions"]) + "</ul>"
        for drv in s["derivations"]:
            body += f"<h3>Derivation: {esc(drv['title'])}</h3>"
            for eq in drv["equationsLatex"]:
                body += f"<div class='eq-box'><strong>Eq. (1.{eq_counter}):</strong> {tex_to_readable(eq)}</div>"
                eq_counter += 1
            body += "<ol>" + "".join(f"<li>{esc(st)}</li>" for st in drv["steps"]) + "</ol>"
        body += "<h3>Real-World Applications &amp; Key Takeaways</h3><ul>" + "".join(f"<li>{esc(a)}</li>" for a in s["realWorldApplications"]) + "</ul>"
        body += "<div class='callout'><strong>Common Misconceptions:</strong> " + " | ".join(esc(m) for m in s["commonMisconceptions"]) + "</div>"
        body += "<p class='meta'><strong>IEEE Citations:</strong> " + ", ".join(esc(c) for c in s["ieeeCitations"]) + "</p>"

    corr_rows = "".join(
        f"<tr><td>{esc(c['id'])}</td><td>{esc(c['sourceLocation'])}</td><td>{esc(c['technicalIssue'])}</td><td>{esc(c['correctedFormulation'])}</td></tr>"
        for c in DATA["UNIT1_CORRECTION_LOG"]
    )
    body += "<h1>Academic Correction Log (vs. Original Lecture Slides)</h1>"
    body += "<table><thead><tr><th>ID</th><th>Source</th><th>Issue</th><th>Corrected Formulation</th></tr></thead><tbody>" + corr_rows + "</tbody></table>"
    body += ieee_refs_html()
    render_pdf("Unit_01_Complete_Notes.pdf", "Unit I — Complete Digital Textbook Notes", "All 11 Academic Sessions, Derivations, Diagrams & IEEE Citations", body)


# 2. Unit_01_Solved_Problems.pdf
def gen_solved_problems():
    toc = "<div class='toc-box'><strong>Contents (26 Worked Engineering Numericals)</strong><ul>"
    for p in DATA["UNIT1_NUMERICALS_26"]:
        toc += f"<li>Problem #{p['number']}: {esc(p['title'])} ({esc(p['difficulty'])})</li>"
    toc += "</ul></div>"
    body = toc
    for p in DATA["UNIT1_NUMERICALS_26"]:
        body += f"<h2>Problem #{p['number']}: {esc(p['title'])} [{esc(p['difficulty'])}]</h2>"
        body += f"<p>{esc(p['statement'])}</p>"
        body += "<p><strong>Given:</strong> " + "; ".join(esc(g) for g in p["givenData"]) + "<br/><strong>Required:</strong> " + "; ".join(esc(r) for r in p["required"]) + "</p>"
        for eq in p["equationsLatex"]:
            body += f"<div class='eq-box'>{tex_to_readable(eq)}</div>"
        if p.get("linkJointTable"):
            rows = "".join(f"<tr><td>{esc(r['element'])}</td><td><strong>{esc(r['count'])}</strong></td><td>{esc(r['role'])}</td></tr>" for r in p["linkJointTable"])
            body += "<table><thead><tr><th>Element</th><th>Count</th><th>Role</th></tr></thead><tbody>" + rows + "</tbody></table>"
        body += "<ol>" + "".join(f"<li>{esc(s)}</li>" for s in p["steps"]) + "</ol>"
        body += f"<div class='ans-box'>Final Answer: {esc(p['finalAnswer'])}</div>"
        body += f"<p class='meta'><strong>Interpretation:</strong> {esc(p['interpretation'])} | <strong>Avoid:</strong> {esc('; '.join(p['commonMistakes']))} | <strong>Ref:</strong> {esc(p['citation'])}</p>"
    body += ieee_refs_html()
    render_pdf("Unit_01_Solved_Problems.pdf", "Unit I — 26 Solved Real-Life & Exam Numericals", "Foundation to Advanced Step-by-Step Worked Engineering Examples", body)


# 3. Unit_01_Practice_Workbook.pdf
def gen_practice_workbook():
    body = "<div class='toc-box'><strong>Workbook Contents</strong><ol><li>Session-Wise Self-Study Practice Drills</li><li>Unit I Quantitative Drills (Quick Verification Answers Included)</li><li>7 Hands-On Design &amp; Fabrication Challenges (Tinkerers' Lab)</li></ol></div>"
    body += "<h1>1. Session-Wise Conceptual &amp; Diagram Drills</h1>"
    for s in DATA["UNIT1_SESSIONS_11"]:
        body += f"<h3>Session {s['sessionNumber']}: {esc(s['title'])}</h3><ul>" + "".join(f"<li>{esc(q)}</li>" for q in s["practicePrompts"]) + "</ul>"
    body += "<h1>2. Practice Follow-Up Problems (With Verification Keys)</h1>"
    for p in DATA["UNIT1_NUMERICALS_26"]:
        if p.get("similarVariant"):
            body += f"<p><strong>Drill #{p['number']} ({esc(p['topic'])}):</strong> {esc(p['similarVariant']['question'])}<br/><span class='meta'><em>Verify Key:</em> {esc(p['similarVariant']['answer'])}</span></p>"
    body += "<h1>3. Hands-On CAD &amp; Prototyping Design Challenges</h1>"
    for ch in DATA["UNIT1_DESIGN_CHALLENGES"]:
        body += f"<h3>Challenge #{ch['number']}: {esc(ch['title'])}</h3>"
        body += f"<p>{esc(ch['problemStatement'])}</p>"
        body += "<p><strong>Constraints:</strong> " + "; ".join(esc(c) for c in ch["designConstraints"]) + "<br/><strong>Materials:</strong> " + "; ".join(esc(m) for m in ch["suggestedMaterials"]) + "</p>"
        body += f"<p><strong>Validation &amp; Rubric:</strong> {esc(ch['validationMethod'])} — <em>{esc(ch['rubricSummary'])}</em></p>"
    render_pdf("Unit_01_Practice_Workbook.pdf", "Unit I — Practice Workbook & Design Challenges", "Self-Study Exercises & Sanjivani Tinkerers' Lab Prototyping Briefs", body)


# 4. Unit_01_Formula_Sheet.pdf
def gen_formula_sheet():
    rows = [
        ("Eq. (1.1)", "Planar Kutzbach Mobility", "M = 3(n - 1) - 2j1 - j2 - Fr", "n >= 2 links, coplanar R/P joints j1, higher pairs j2", "Redundant parallelogram / 3P loops give false low count"),
        ("Eq. (1.2)", "Spatial Kutzbach Mobility", "M = 6(n - 1 - J) + sum(f_i)", "3D rigid links; f_i = 1..5 pair freedoms", "Fails negatively on spherical 4R Hooke & Delta loops (λ = 3)"),
        ("Eq. (1.3)", "Coincident Pin Equivalence", "j_eq = k - 1", "k rigid links sharing one single axis hinge", "Only applies when all hinges share same plane normal"),
        ("Eq. (1.4)", "Closed 4-Bar Assembly", "l < s + p + q", "Must satisfy BEFORE applying Grashof check", "Collinear l = s+p+q freezes strictly at 0 DOF"),
        ("Eq. (1.5)", "Grashof Four-Bar Law", "s + l <= p + q", "Equality s+l=p+q is Change-Point; > gives Triple-Rocker", "Uncontrolled branch flip occurs at collinearity unless guided"),
        ("Eq. (1.6)", "Offset 3R1P Grashof", "r + |e| <= l_conrod", "NPTEL Lec 9 condition for 360° input crank sweep", "Equality coincides crank dead-centre with coupler colinearity"),
        ("Eq. (1.7)", "Transmission Angle γ", "cos γ = (L3² + L4² - S²) / (2 L3 L4)", "Extremes at θ₂ = 0°, 180°; keep γ in [45°, 135°]", "At γ → 0°/180° rocker toggles and bearing friction diverges"),
        ("Eq. (1.8)", "Quick-Return Time Ratio", "cos(β/2) = min(r,d)/max(r,d); Q = (360-β)/β", "Crank & Slotted (r<d) vs. Whitworth (r>d)", "Verify Whitworth pin radius rp < connecting rod lc"),
        ("Eq. (1.9)", "Toggle Ideal MA", "IMA = 1 / (2 tan α)", "Symmetric frictionless strut toggle angle α", "Physical force capped by strut buckling & pin compliance"),
        ("Eq. (1.10)", "External Geneva Wheel", "C = R / sin(π/Z); Dwell = (Z+2)/(2Z)", "Zero-shock tangential entry for Z >= 3 radial slots", "Dynamic shock spike if C deviates from R / sin(π/Z)"),
        ("Eq. (1.11)", "Ackermann Steering", "cot(δ_o) - cot(δ_i) = W / L", "Low-speed zero-slip pure tire rolling around rear ICR", "Trapezoidal tie-rod approximates curve over ±35° lock"),
        ("Eq. (1.12)", "Oldham Coupler Orbit", "C(θ) = (e/2)(cos 2θ, sin 2θ); ω₂ = ω₁", "Parallel shafts with fixed radial eccentricity e", "Disc orbits at 2ω causing imbalance at high RPM"),
    ]
    tbl = "".join(f"<tr><td><strong>{esc(r[0])}</strong></td><td>{esc(r[1])}</td><td><code>{esc(r[2])}</code></td><td>{esc(r[3])}</td><td>{esc(r[4])}</td></tr>" for r in rows)
    body = "<div class='toc-box'><strong>Quick Navigation:</strong> Table 1.1 summarizes every governing Unit I equation with SI units, validity scope, and physical limitations.</div>"
    body += SVG_FOURBAR
    body += "<h2>Table 1.1: Master Unit I Kinematic Equations &amp; Assumptions</h2>"
    body += "<table><thead><tr><th>Eq.</th><th>Name</th><th>Governing Equation</th><th>Scope &amp; Units</th><th>Assumptions / Limitations</th></tr></thead><tbody>" + tbl + "</tbody></table>"
    body += ieee_refs_html()
    render_pdf("Unit_01_Formula_Sheet.pdf", "Unit I — Master Formula & Assumption Sheet", "Printable Reference Sheet for Examinations & Mechanism Design", body)


# 5. Unit_01_Robot_Mobility_Case_Study.pdf
def gen_robot_case_study():
    robots = [
        ("Cartesian / Gantry", "PPP", "Spatial (λ=6)", "4", "3", "3", "3 (X, Y, Z)", "Uniform stiffness, decoupled IK", "Large external gantry footprint"),
        ("SCARA", "RRPR", "Spatial (λ=6)", "5", "4", "4", "4 (X, Y, Z, θz)", "Fast vertical insertion, XY compliance", "No pitch/roll orientation"),
        ("Six-Axis Articulated", "6R", "Spatial (λ=6)", "7", "6", "6", "6 SE(3) Pose", "Full 3D dexterity around obstacles", "Elbow/wrist singularities (θ₅=0°)"),
        ("Delta Parallel", "3×(R-SS)+Yaw", "Spatial (λ=6)", "17", "3+S", "4", "4 (X, Y, Z, θz)", "Ultra-fast >150 picks/min, base motors", "Overconstrained 3D Kutzbach paradox"),
        ("Collaborative Robot", "7R Redundant", "Spatial (λ=6)", "8", "7", "7", "6 + 1 Self-Motion", "Human-safe elbow obstacle dodging", "Speed capped by ISO/TS 15066 force"),
        ("Planar 3-RRR Parallel", "3×RRR Closed", "Planar (λ=3)", "8", "9", "3", "3 SE(2) (X, Y, φ)", "High stiffness, static base motors", "Gosselin–Angeles Type II singularities"),
    ]
    rows = "".join(f"<tr><td><strong>{esc(r[0])}</strong></td><td><code>{esc(r[1])}</code></td><td>{esc(r[2])}</td><td>{r[3]} / {r[4]}</td><td><strong>{r[5]}</strong></td><td>{esc(r[6])}</td><td>{esc(r[7])} / <em>{esc(r[8])}</em></td></tr>" for r in robots)
    body = "<div class='toc-box'><strong>Case Study Contents</strong><ol><li>Architectural Comparison (6 Robot Classes)</li><li>C-Space, Forward/Inverse Kinematics &amp; Jacobians</li><li>Gosselin–Angeles Singularities &amp; Selection Criteria</li></ol></div>"
    body += "<h1>Table 1.1: Six Industrial Robot Architectures Compared</h1>"
    body += "<table><thead><tr><th>Architecture</th><th>Joints</th><th>Domain</th><th>n / j₁</th><th>DOF</th><th>Task Space</th><th>Trade-offs</th></tr></thead><tbody>" + rows + "</tbody></table>"
    body += "<h1>Configuration Space, FK/IK &amp; Jacobian Singularities</h1>"
    body += "<p>Joint coordinates <code>q = [q₁ … q_n]ᵀ</code> define the intrinsic <strong>Configuration Space (C-space)</strong> [2], whose dimension equals joint DOF <em>M</em>. End-effector coordinates span Task Space SE(3) (dim 6) or SE(2) (dim 3). When velocity Jacobian <code>ẋ = J(q)q̇</code> loses full rank (<code>det J = 0</code>), serial robots lose motion along workspace boundaries (Type I) while closed-loop parallel robots (3-RRR) gain uncontrollable internal platform twist when passive strut lines meet at one concurrent point (Type II) [3].</p>"
    body += ieee_refs_html()
    render_pdf("Unit_01_Robot_Mobility_Case_Study.pdf", "Unit I — Industrial Robot Mobility Case Study", "Planar vs. Spatial Mobility, C-Space & Parallel Singularities (Session 10)", body)


# 6. Unit_01_Research_and_Further_Reading.pdf
def gen_research():
    areas = "".join(f"<tr><td><strong>{esc(a['area'])}</strong></td><td>{esc(a['explorationFocus'])}</td><td>{esc(a['syllabusBridge'])}</td></tr>" for a in DATA["RESEARCH_AREAS_TABLE"])
    body = "<div class='toc-box'><strong>Advanced Learning – Beyond the Syllabus</strong><ul><li>12 Emerging Research Frontiers in Mechanism Science</li><li>5 Undergraduate Research Spotlights</li><li>Complete Reference-Mapping Table &amp; IEEE Citations</li></ul></div>"
    body += "<h1>Table 1.1: 12 Mechanism Research Frontiers</h1><table><thead><tr><th>Research Area</th><th>Key Scientific Focus</th><th>Bridge to Unit I Fundamentals</th></tr></thead><tbody>" + areas + "</tbody></table>"
    for sp in DATA["UNIT1_RESEARCH_SPOTLIGHTS"]:
        body += f"<h2>{esc(sp['title'])} <span class='meta'>[{esc(sp['badge'])}]</span></h2>"
        body += f"<p><strong>Research Problem:</strong> {esc(sp['researchProblem'])}</p>"
        body += f"<p><strong>Why It Matters:</strong> {esc(sp['whyItMatters'])}</p>"
        body += f"<p><strong>Relation to Unit I:</strong> {esc(sp['relationToUnit1'])}</p>"
        body += "<ul>" + "".join(f"<li>{esc(p)}</li>" for p in sp["principlesInvolved"]) + "</ul>"
        body += f"<div class='callout'><strong>UG Mini-Investigation:</strong> {esc(sp['undergradInvestigation'])}<br/><strong>Source:</strong> {esc(sp['verifiedResource'])}</div>"
    map_rows = "".join(f"<tr><td>{esc(m['sessionRange'])}</td><td>{esc(m['conceptOrDiagram'])}</td><td>{esc(m['primarySources'])}</td></tr>" for m in DATA["UNIT1_REFERENCE_MAPPING"])
    body += "<h1>Reference-Mapping Table</h1><table><thead><tr><th>Sessions</th><th>Concept / Adapted Figure</th><th>Verified Sources</th></tr></thead><tbody>" + map_rows + "</tbody></table>"
    body += ieee_refs_html()
    render_pdf("Unit_01_Research_and_Further_Reading.pdf", "Unit I — Research Spotlights & Verified Bibliography", "Beyond-the-Syllabus Research Exploration (Advanced Learning)", body)


# 7. Unit_01_Quick_Revision.pdf
def gen_quick_revision():
    body = """
    <div class='toc-box'><strong>High-Yield Examination Checklist (CIA-1 &amp; End-Semester)</strong></div>
    <h1>1. Rapid Rules &amp; Trap Busters</h1>
    <ul>
      <li><strong>Hydraulic Cylinder Trap:</strong> 1 telescoping hydraulic cylinder = <strong>2 rigid links</strong> (barrel + piston rod) joined by <strong>1 Prismatic (P) pair</strong>.</li>
      <li><strong>Ternary Pin Trap:</strong> Where k links pivot on one single hinge pin, count <strong>j_eq = k − 1</strong> equivalent binary lower pairs.</li>
      <li><strong>Idle Spin Trap (F_r):</strong> Cam roller rotation on its own pin or axial rotation of an S–S floating rod subtracts <strong>F_r = 1</strong> per idle loop.</li>
      <li><strong>Negative Kutzbach Trap:</strong> M_formula &lt; 0 NEVER means negative physical motion—it signals overconstrained loops or spherical/planar subspace symmetries (e.g. Hooke 4R gives −2 vs physical 1).</li>
      <li><strong>Grashof Gatekeeper Check:</strong> ALWAYS verify assembly closure <code>l &lt; s + p + q</code> BEFORE classifying Grashof invariants <code>s + l ≤ p + q</code>.</li>
      <li><strong>Quick-Return Cosine Rule:</strong> In <code>cos(β/2)</code>, ALWAYS put the smaller center/crank distance in the numerator so <code>cos(β/2) ≤ 1</code>.</li>
    </ul>
    <h1>2. Four-Bar, Slider-Crank &amp; Double-Slider Inversions Summary</h1>
    <table>
      <thead><tr><th>Chain (Pairs)</th><th>Fixed Link</th><th>Industrial Mechanism</th><th>Key Application</th></tr></thead>
      <tbody>
        <tr><td>4-Bar (4R)</td><td>Adjacent to s / s / Opposite s</td><td>Crank-Rocker / Drag-Link / Double-Rocker</td><td>Wipers, pumps, rotary coupler, Watt beam</td></tr>
        <tr><td>1-Slider (3R1P)</td><td>Frame / Crank / Conrod / Slider</td><td>IC Engine / Whitworth QR / Crank-Slotted QR / Pendulum Pump</td><td>Engines, shapers (Q&gt;1), oscillating drives</td></tr>
        <tr><td>2-Slider (2R2P)</td><td>Slotted Frame / Slider / Coupler</td><td>Elliptical Trammel / Scotch Yoke / Oldham Coupling</td><td>Ellipse scribe, pure SHM, 1:1 parallel offset shafts</td></tr>
      </tbody>
    </table>
    """
    body += ieee_refs_html()
    render_pdf("Unit_01_Quick_Revision.pdf", "Unit I — Rapid Exam Revision Sheet", "High-Yield Rules, Inversion Maps & Common Traps Checklist", body)


if __name__ == "__main__":
    gen_complete_notes()
    gen_solved_problems()
    gen_practice_workbook()
    gen_formula_sheet()
    gen_robot_case_study()
    gen_research()
    gen_quick_revision()
