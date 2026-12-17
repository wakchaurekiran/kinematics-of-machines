import { StandardTopicContent, TextbookCitation } from '../../types/kinelab';

const C_MYSZKA_CH10: TextbookCitation = {
  id: 'cit-myszka-ch10',
  author: 'David H. Myszka',
  bookTitle: 'Machines and Mechanisms: Applied Kinematic Analysis',
  edition: '4th Edition, Pearson (2012)',
  chapter: 'Chapter 10: Gears & Gear Trains',
  section: '§10.1–§10.15',
  printedPages: 'pp. 260–294',
  pdfPages: 'PDF pp. 269–303 (printed = PDF - 9)',
  status: 'verified',
};

const C_UICKER_CH6_7: TextbookCitation = {
  id: 'cit-uicker-ch6-7',
  author: 'J. J. Uicker, G. R. Pennock & J. E. Shigley',
  bookTitle: 'Theory of Machines and Mechanisms',
  edition: '3rd Edition, Oxford University Press (2003)',
  chapter: 'Chapters 6 & 7: Spur & Helical Gears',
  section: '§6.1–§7.4',
  printedPages: 'pp. 252–290',
  status: 'verified',
};

const C_SADHU_CH14_15: TextbookCitation = {
  id: 'cit-sadhu-ch14-15',
  author: 'Sadhu Singh',
  bookTitle: 'Theory of Machines: Kinematics and Dynamics',
  edition: '3rd Edition, Pearson India',
  chapter: 'Chapters 14 & 15: Gears and Gear Trains',
  section: '§14.1–§15.8',
  printedPages: 'pp. 877–970',
  pdfPages: 'PDF pp. 900–993 (printed = PDF - 23)',
  status: 'verified',
};

const C_KHURMI_CH9_HOOKE: TextbookCitation = {
  id: 'cit-khurmi-hooke',
  author: 'R. S. Khurmi & J. K. Gupta',
  bookTitle: 'Theory of Machines',
  edition: 'S. Chand',
  chapter: 'Chapter 9: Lower Pairs (Hooke’s & Double Hooke’s Joint)',
  section: '§9.11–§9.14',
  printedPages: 'pp. 246–254',
  pdfPages: 'PDF pp. 255–263 (printed = PDF - 9)',
  status: 'verified',
};

const C_STANISIC_CH3: TextbookCitation = {
  id: 'cit-stanisic-ch3',
  author: 'Michael M. Stanišić',
  bookTitle: 'Mechanisms and Machines: Kinematics, Dynamics, and Synthesis',
  edition: 'Cengage Learning (2015)',
  chapter: 'Chapter 3: Automotive Transmissions & Differentials',
  section: '§3.5.1–§3.5.3',
  printedPages: 'pp. 114–136',
  pdfPages: 'PDF pp. 134–156 (printed = PDF - 20)',
  status: 'verified',
};

const C_NORTON_PEND_U5: TextbookCitation = {
  id: 'cit-norton-u5-pending',
  author: 'Robert L. Norton',
  bookTitle: 'Design of Machinery',
  edition: 'Syllabus Primary Reference',
  chapter: 'Gear Trains Chapter',
  printedPages: '[PENDING FACULTY REVIEW — PDF not yet uploaded]',
  status: 'pending-faculty-review',
};

export const UNIT5_TOPICS: StandardTopicContent[] = [
  {
    id: 'u5-t1',
    unitId: 'unit-5',
    title: 'Gear Classification, Terminology & Spur/Helical Geometry (L37)',
    co: 'CO5',
    btl: 'BTL 2–3',
    hours: 1.5,
    A_learningObjectives: [
      'Classify toothed gears by shaft orientation (parallel: spur/helical; intersecting: bevel; skew: worm/crossed-helical).',
      'Define module m, diametral pitch P, circular pitch p, pitch diameter, addendum, dedendum, backlash, and clearance.',
      'Relate normal module m_n and transverse module m_t via helix angle ψ in helical gearing.',
    ],
    B_prerequisites: [
      'Pure rolling friction disks vs. positive toothed drives.',
      'Angular velocity ratio ω₁/ω₂ = R₂/R₁.',
    ],
    C_realWorldMotivation:
      'Industrial motors deliver efficient torque around 1440–3000 rpm, while conveyors, machine spindles, and vehicle axles require high torque at lower speeds. Standardized metric modules allow interchangeable off-the-shelf gear meshing.',
    D_fundamentalTheory:
      'Two meshing gears behave kinematically as two tangent pitch cylinders rolling without slip at center distance C = (m/2)(Z₁ + Z₂). Standard full-depth metric teeth set addendum a = 1.0 m and dedendum b = 1.25 m. For helical gears cut at helix angle ψ, normal cutter pitch m_n produces wider transverse module m_t = m_n / cos ψ.',
    E_definitions: [
      { term: 'Module', symbol: 'm = D_p / Z', definition: 'Ratio of pitch circle diameter (mm) to number of teeth Z; must match identically between mating spur gears.' },
      { term: 'Circular Pitch', symbol: 'p = π m', definition: 'Arc distance measured along the pitch circle from a point on one tooth to the corresponding point on the next.' },
      { term: 'Backlash', symbol: 'B', definition: 'Circumferential clearance between tooth space width and mating tooth thickness at the pitch circle to prevent thermal/manufacturing binding.' },
    ],
    F_diagramNote: 'Annotated spur gear tooth nomenclature showing pitch circle, base circle, addendum, dedendum, and helical transverse angle ψ.',
    G_equations: [
      { label: 'Pitch Diameter & Center Distance', latex: 'D_p = m Z, \\quad C = \\frac{m(Z_1 + Z_2)}{2}', units: 'mm' },
      { label: 'Circular & Diametral Pitch', latex: 'p = \\pi m, \\quad P = \\frac{Z}{D_{\\text{in}}} = \\frac{25.4}{m}', units: 'mm, teeth/in' },
      { label: 'Helical Gear Pitch Diameter', latex: 'D_p = \\frac{m_n Z}{\\cos\\psi}', units: 'mm' },
    ],
    H_derivationSteps: [
      'Equate circumference π D_p = p Z -> D_p / Z = p / π = m.',
      'For two external meshing cylinders touching at the pitch point, C = R_p1 + R_p2 = m(Z₁ + Z₂)/2.',
      'On a helical cylinder rotated by helix angle ψ, normal spacing m_n projects obliquely onto the transverse plane as m_n / cos ψ.',
    ],
    I_simulationNote: 'Use the Involute Spur Gear Profile Generator below to toggle module m, teeth Z, and zoom into a single tooth.',
    J_applications: [
      'Parallel-shaft helical reduction gearboxes in industrial conveyors (low noise via gradual line engagement).',
      'Bevel and hypoid axle drives shifting torque 90° into vehicle axles.',
    ],
    K_workedExamplesNote: 'Worked Problem 1 verifies metric spur pitch diameters, base circles, and exact center distance.',
    L_misconceptions: [
      { myth: 'Two spur gears of different modules m₁ ≠ m₂ can mesh smoothly if their teeth count ratio matches.', correction: 'Mating gears MUST share identical module m (and identical pressure angle φ) so circular pitches match at the pitch circle.' },
    ],
    M_practiceProblems: [
      'Find center distance C for a 20° spur pair with m = 4 mm, Z₁ = 18, Z₂ = 52.',
      'Calculate pitch diameter of a helical gear with Z = 25 teeth, normal module m_n = 4 mm, and helix angle ψ = 30°.',
    ],
    N_conceptualQuestions: [
      'Why do helical gears generate smoother, quieter engagement than straight spur gears yet require thrust bearings?',
    ],
    O_quizNote: 'Covered in Quiz 5.1 and Lecture 37.',
    P_summary: 'Consistent module m and pressure angle φ guarantee matched tooth pitch along tangent rolling pitch cylinders.',
    Q_formulaSheet: [
      { name: 'Spur Center Distance', latex: 'C = \\frac{m(Z_1 + Z_2)}{2}', applicability: 'External spur pair' },
      { name: 'Helical Pitch Diameter', latex: 'd = \\frac{m_n Z}{\\cos\\psi}', applicability: 'Single helical gear' },
    ],
    R_references: [C_MYSZKA_CH10, C_UICKER_CH6_7, C_SADHU_CH14_15, C_NORTON_PEND_U5],
  },
  {
    id: 'u5-t2',
    unitId: 'unit-5',
    title: 'Law of Gearing, Conjugate Action & Involute Profiles (L38)',
    co: 'CO5',
    btl: 'BTL 4',
    hours: 1.5,
    A_learningObjectives: [
      'State and derive the Fundamental Law of Gearing for constant angular velocity transmission.',
      'Generate involute tooth coordinates radially from base circle R_b = R_p cos φ.',
      'Explain why involute gears tolerate slight center-distance variations without losing constant velocity ratio.',
    ],
    B_prerequisites: [
      'Instantaneous center / Aronhold-Kennedy theorem from Unit II.',
      'Normal vector projection along contacting cam/gear surfaces.',
    ],
    C_realWorldMotivation:
      'Bearing clearance, thermal shaft expansion, and housing tolerances inevitably perturb center distance C by 0.05–0.2 mm. Involute tooth geometry was universally adopted over cycloidal teeth because conjugate constant speed holds intact even when center distance drifts!',
    D_fundamentalTheory:
      'The Fundamental Law of Gearing requires that the common normal to mating tooth surfaces at EVERY contact point always intersects the fixed line of centers O₁O₂ at the stationary Pitch Point P. An involute — traced by unwrapping a taut string from base cylinder R_b — uniquely generates normals that always run tangent to both base circles along the straight Line of Action inclined at pressure angle φ.',
    E_definitions: [
      { term: 'Law of Gearing', symbol: 'ω₁/ω₂ = O₂P/O₁P = const', definition: 'Common surface normal at mesh contact must pass through a fixed pitch point P on the line of centers.' },
      { term: 'Conjugate Profiles', symbol: 'Involute / Cycloidal', definition: 'Matched pairs of tooth flank curves satisfying the constant velocity law of gearing.' },
      { term: 'Involute Function', symbol: 'inv(φ) = tan φ − φ', definition: 'Angular sweep in radians from base-circle involute origin to pitch-circle intersection.' },
    ],
    F_diagramNote: 'Unwrapped taut cord involute trace from base circle R_b intersecting pitch circle at pressure angle φ.',
    G_equations: [
      { label: 'Law of Gearing Speed Ratio', latex: '\\frac{\\omega_1}{\\omega_2} = \\frac{O_2 P}{O_1 P} = \\frac{R_{p2}}{R_{p1}} = \\frac{Z_2}{Z_1}', units: 'rad/s' },
      { label: 'Base Circle Radius', latex: 'R_b = R_p \\cos\\phi', units: 'mm' },
      { label: 'Involute Parametric Polar Curve', latex: 'r(\\alpha) = R_b\\sqrt{1 + \\alpha^2}, \\quad \\theta_{inv}(\\alpha) = \\alpha - \\arctan\\alpha', units: 'mm, rad' },
    ],
    H_derivationSteps: [
      'Project contact velocities V_1C and V_2C along common normal nn: equal normal components enforce O₁N₁ / O₂N₂ = O₁P / O₂P -> P stays fixed.',
      'For a taut string unwinding from R_b, instantaneous center of the string tip lies at tangency point T on R_b, so contact normal is always tangent line T₁T₂.',
      'Because common tangent T₁T₂ intersects O₁O₂ at fixed P (since cos φ′ = R_b / R′ = R_p cos φ / R′ remains single-valued for slight ΔC), velocity ratio ω₁/ω₂ = R_b2/R_b1 stays strictly constant.',
    ],
    I_simulationNote: 'Zoom onto the involute tooth flank in the Involute Gear Generator and observe where R_f falls below R_b.',
    J_applications: [
      'Universal industrial spur & helical power transmissions (14.5°, 20°, 25° involute systems).',
      'Straight-sided rack-cutter hobbing (an infinite-radius involute becomes a straight trapezoidal rack!).',
    ],
    K_workedExamplesNote: 'Worked Problem 1 illustrates base-radius separation vs. pitch radius.',
    L_misconceptions: [
      { myth: 'Increasing center distance C alters the velocity ratio ω₁/ω₂ of involute gears.', correction: 'Because base circle radii R_b1, R_b2 are rigid machined properties, ω₁/ω₂ = R_b2/R_b1 = Z₂/Z₁ remains invariant under small ΔC (only operating pressure angle φ′ increases slightly alongside backlash).' },
    ],
    M_practiceProblems: [
      'Prove from geometry that an involute with infinite pitch radius simplifies to a straight-flanked rack inclined at φ.',
      'If a 20° pair shifts outward so new operating center distance increases by 1%, compute the new operating pressure angle φ′.',
    ],
    N_conceptualQuestions: [
      'Why does the common normal of involute teeth remain fixed in orientation throughout the entire mesh cycle, whereas cycloidal tooth normals tilt continuously?',
    ],
    O_quizNote: 'Tested in Quiz 5.1 and Lecture 38.',
    P_summary: 'Involute curves automatically satisfy the Law of Gearing via a fixed straight Line of Action while tolerating center-distance tolerances.',
    Q_formulaSheet: [
      { name: 'Base Circle', latex: 'R_b = R_p \\cos\\phi', applicability: 'Involute origin limit' },
      { name: 'Center Perturbation Angle', latex: 'C\' \\cos\\phi\' = C \\cos\\phi', applicability: 'Modified center distance' },
    ],
    R_references: [C_MYSZKA_CH10, C_UICKER_CH6_7, C_SADHU_CH14_15],
  },
  {
    id: 'u5-t3',
    unitId: 'unit-5',
    title: 'Gear Mesh Characteristics, Contact Ratio, Sliding & Interference (L39–L40)',
    co: 'CO5',
    btl: 'BTL 4–5',
    hours: 2,
    A_learningObjectives: [
      'Compute Path of Approach, Path of Recess, Path of Contact, Arc of Contact, and Contact Ratio m_c.',
      'Determine tooth sliding velocity across the line of action (zero pure rolling at Pitch Point P, maximum at mesh entry/exit).',
      'Diagnose involute interference, compute minimum teeth Z_min before undercutting, and apply profile modification remedies.',
    ],
    B_prerequisites: [
      'Base circle vs. addendum circle intersections along the Line of Action.',
    ],
    C_realWorldMotivation:
      'Continuous smooth torque transfer requires a second tooth pair to engage before the leading pair disengages (Contact Ratio m_c ≥ 1.2–1.4). Meanwhile, cutting a compact high-ratio 10-tooth pinion with a standard 20° rack removes material at the tooth root (undercutting) and weakens bending strength.',
    D_fundamentalTheory:
      'Contact begins where the driven addendum circle enters the Line of Action (approach Z_a) and terminates where the driving addendum exits (recess Z_r). Dividing total contact length by base pitch p_b = π m cos φ gives the average number of teeth in mesh m_c. Sliding velocity varies linearly with distance x from pitch point P: v_s = (ω₁ + ω₂) x. Interference occurs whenever addendum tips exceed tangency points T₁ or T₂.',
    E_definitions: [
      { term: 'Contact Ratio', symbol: 'm_c = Z / (π m cos φ)', definition: 'Average number of tooth pairs simultaneously sharing load (minimum 1.20–1.40 recommended for quiet spur drives).' },
      { term: 'Interference', symbol: 'Z_a > R_p1 sin φ', definition: 'Non-involute flank below base circle fouling against the mating tooth tip, causing binding and wear.' },
      { term: 'Minimum Teeth (Rack)', symbol: 'Z_min = 2 k_a / sin²φ', definition: 'Minimum full-depth teeth (18 for 20°, 32 for 14.5°) to avoid undercutting when cut by a rack hob.' },
    ],
    F_diagramNote: 'Line of Action bounded by base-circle tangents T₁ and T₂ vs. addendum intersections.',
    G_equations: [
      { label: 'Approach & Recess', latex: 'Z_a = \\sqrt{R_{a2}^2 - R_{b2}^2} - R_{p2}\\sin\\phi, \\quad Z_r = \\sqrt{R_{a1}^2 - R_{b1}^2} - R_{p1}\\sin\\phi', units: 'mm' },
      { label: 'Contact Ratio & Arc', latex: 'm_c = \\frac{Z_a + Z_r}{\\pi m\\cos\\phi} = \\frac{\\text{Arc of Contact}}{\\pi m}', units: '-' },
      { label: 'Sliding Velocity & Min Teeth', latex: 'v_s(x) = (\\omega_1 + \\omega_2)x, \\quad Z_{\\min,\\text{rack}} = \\frac{2 k_a}{\\sin^2\\phi}', units: 'm/s, teeth' },
    ],
    H_derivationSteps: [
      'Apply Pythagoras to right triangle O₂T₂A where hypotenuse = R_a2 and leg O₂T₂ = R_b2, then subtract T₂P = R_p2 sin φ.',
      'Enforce condition that engagement point lies strictly between T₁ and T₂ (Z_a ≤ R_p1 sin φ) -> yields quadratic limit on Z₁.',
      'Solve for Z₁_min against rack (G -> ∞) to recover 2 k_a / sin²φ = 17.1 -> 18 integer teeth at φ = 20°.',
    ],
    I_simulationNote: 'Use the Spur Gear Meshing Lab to sweep Z₁ down to 12 and observe Interference Warnings + Contact Ratio drop.',
    J_applications: [
      'Profile-shifted (+x addendum modification) compact pinions in automotive starter motors and e-axle reducers.',
      'Tip relief / stub teeth avoiding interference in high-load industrial gearboxes.',
    ],
    K_workedExamplesNote: 'Worked Problems 2 (Contact Ratio), 3 (Sliding Velocity), and 4 (Minimum Teeth Checks) cover every formula.',
    L_misconceptions: [
      { myth: 'Gears experience sliding wear primarily right at the pitch point P.', correction: 'At pitch point P (x = 0), relative sliding velocity is ZERO (pure rolling!); maximum sliding occurs at approach start and recess end.' },
    ],
    M_practiceProblems: [
      'Compute Z_a, Z_r, and m_c for m = 5 mm, Z₁ = 22, Z₂ = 44, φ = 20°, k_a = 1.',
      'Explain three practical ways to prevent interference when a 14-tooth pinion is required at φ = 20°.',
    ],
    N_conceptualQuestions: [
      'Why does raising pressure angle from 14.5° to 20° cut minimum rack teeth from 32 to 18 while slightly lowering contact ratio?',
    ],
    O_quizNote: 'Tested in Quiz 5.2 and Lectures 39–40.',
    P_summary: 'Reliable gear mesh guarantees m_c > 1.2 without exceeding tangent limits T₁, T₂ along the line of action.',
    Q_formulaSheet: [
      { name: 'Contact Ratio', latex: 'm_c = \\frac{Z_a + Z_r}{\\pi m\\cos\\phi}', applicability: 'Full-depth spur pairs' },
      { name: 'Minimum Rack Teeth', latex: 'Z_{\\min} = \\frac{2 k_a}{\\sin^2\\phi}', applicability: '14.5° -> 32; 20° -> 18' },
    ],
    R_references: [C_MYSZKA_CH10, C_UICKER_CH6_7, C_SADHU_CH14_15],
  },
  {
    id: 'u5-t4',
    unitId: 'unit-5',
    title: 'Simple, Compound, Reverted & Epicyclic (Planetary) Gear Trains (L41–L42)',
    co: 'CO5',
    btl: 'BTL 4–5',
    hours: 2.5,
    A_learningObjectives: [
      'Compute train values and directions for simple (with/without idlers) and multi-stage compound trains.',
      'Design coaxial reverted gear trains enforcing C = m₁(Z₁+Z₂)/2 = m₂(Z₃+Z₄)/2.',
      'Solve epicyclic planetary gear trains cleanly using the Willis Relative-Velocity Equation and 4-Row Tabular Method.',
    ],
    B_prerequisites: [
      'Relative angular velocity ω_A/C = ω_A − ω_C.',
      'Pitch-circle meshing compatibility from Lecture 37.',
    ],
    C_realWorldMotivation:
      'Every automatic vehicle transmission, helicopter main rotor gearbox, electric hub motor, and precision planetary servo actuator relies on epicyclic trains because sharing load across 3–5 planet gears cuts weight and volume dramatically while keeping input and output shafts coaxial.',
    D_fundamentalTheory:
      'In a simple train, intermediate idler teeth cancel in ratio magnitude and flip sign. Compound trains key two different gears onto one countershaft (N₂ = N₃) to multiply ratios. In epicyclic trains, gear centers themselves revolve on a carrier arm C: fixing arm C virtually via relative speeds reduces the mechanism to an ordinary gear train obeying Willis’s law: (ω_last − ω_C)/(ω_first − ω_C) = e_arm_fixed = −Z_S/Z_R.',
    E_definitions: [
      { term: 'Train Value', symbol: 'e = ω_out / ω_in', definition: 'Signed ratio of final driven speed to first driving speed (+ same sense, − opposite).' },
      { term: 'Reverted Gear Train', symbol: 'Coaxial axes', definition: 'Compound train whose output shaft axis aligns collinearly with its input shaft axis.' },
      { term: 'Epicyclic (Planetary) Train', symbol: 'Z_R = Z_S + 2Z_P', definition: 'Two-DOF gear cluster (Sun, Planets, Carrier, Ring) becoming single-DOF when one member is grounded or two are driven.' },
    ],
    F_diagramNote: 'Coaxial reverted countershaft architecture paired with Sun–Planet–Ring planetary coaxial constraint.',
    G_equations: [
      { label: 'Compound Train Ratio', latex: 'e = \\frac{\\omega_{\\text{out}}}{\\omega_{\\text{in}}} = \\frac{\\prod Z_{\\text{drivers}}}{\\prod Z_{\\text{driven}}}', units: '-' },
      { label: 'Reverted Center Match', latex: 'm_1(Z_1 + Z_2) = m_2(Z_3 + Z_4)', units: 'mm' },
      { label: 'Willis Epicyclic Equation', latex: '\\frac{\\omega_R - \\omega_C}{\\omega_S - \\omega_C} = -\\frac{Z_S}{Z_R}', units: '-' },
    ],
    H_derivationSteps: [
      'Lock all links and rotate whole epicyclic unit by +x rev.',
      'Hold carrier arm fixed (x = 0) and turn Sun by +y rev -> Ring turns −(Z_S/Z_R)y rev.',
      'Superpose both motions: ω_C = x, ω_S = x+y, ω_R = x − (Z_S/Z_R)y; apply boundary condition (e.g., ω_R = 0 -> ω_C = ω_S Z_S / (Z_S + Z_R)).',
    ],
    I_simulationNote: 'Test Simple, Compound, Reverted, and Planetary Simulators interactively (watch tabular steps update live!).',
    J_applications: [
      'Manual 4th-direct automotive synchromesh gearboxes (reverted layshaft).',
      'Wind turbine rotor speed-up gearboxes and Toyota Prius hybrid planetary power-split device.',
    ],
    K_workedExamplesNote: 'Worked Problems 5 (Compound), 6 (Reverted), and 7 (Planetary) verify tabular solutions step by step.',
    L_misconceptions: [
      { myth: 'Adding an idler gear reduces the speed ratio magnitude of a simple train.', correction: 'Idler tooth count Z_idler cancels numerator/denominator; it only alters rotation sign and bridges center distance.' },
      { myth: 'Any arbitrary Z_S, Z_R, and N_planets can be assembled into a planetary carrier.', correction: 'Requires BOTH coaxial match (Z_R − Z_S) even (Z_R = Z_S + 2Z_P) AND symmetric spacing (Z_S + Z_R)/N_planets integer!' },
    ],
    M_practiceProblems: [
      'A reverted train has m₁=m₂=4 mm, Z₁=20, Z₂=60, Z₃=24. Find Z₄ and overall speed ratio.',
      'In a planetary train with Z_S = 24 and Z_R = 72, find carrier speed if Sun rotates at +1200 rpm and Ring is held fixed.',
    ],
    N_conceptualQuestions: [
      'Explain why fixing the ring gear in a Sun-in / Carrier-out planetary set produces forward reduction without reversing rotation direction.',
    ],
    O_quizNote: 'Tested in Quizzes 5.3 & 5.4 and Lectures 41–42.',
    P_summary: 'Compound/reverted layouts compact large ratios on parallel/coaxial shafts, while Willis’s tabular rule resolves all planetary train modes.',
    Q_formulaSheet: [
      { name: 'Ring-Fixed Planetary', latex: '\\frac{\\omega_S}{\\omega_C} = 1 + \\frac{Z_R}{Z_S}', applicability: 'Input Sun, Output Carrier' },
      { name: 'Planet Spacing Check', latex: '\\frac{Z_S + Z_R}{N_p} \\in \\mathbb{Z}', applicability: 'Equal angular spacing' },
    ],
    R_references: [C_MYSZKA_CH10, C_UICKER_CH6_7, C_SADHU_CH14_15],
  },
  {
    id: 'u5-t5',
    unitId: 'unit-5',
    title: 'Automotive Differential & Single / Double Hooke’s Universal Joint (L43–L45)',
    co: 'CO5',
    btl: 'BTL 4–5',
    hours: 2,
    A_learningObjectives: [
      'Analyze bevel-gear automotive differentials during straight driving and cornering turns (N_L + N_R = 2 N_Crown).',
      'Derive angular velocity variation ω₂/ω₁ = cos α / (1 − sin²α cos²θ) and speed fluctuation coefficient K = tan α sin α for Hooke’s joint.',
      'Apply the Double Hooke’s Constant-Velocity (CV) alignment criteria (|α₁| = |α₂| and coplanar intermediate yokes).',
    ],
    B_prerequisites: [
      'Epicyclic bevel relative motion from Lecture 42.',
      '3D spherical trigonometry of orthogonal cross-pin yokes.',
    ],
    C_realWorldMotivation:
      'During vehicle cornering, the outer wheel travels a wider arc than the inner wheel; without an epicyclic bevel differential, tires scrub violently and axle shafts twist. Simultaneously, propeller shafts flex over suspension travel via Cardan/Hooke universal joints—requiring matched Double Hooke phasing to stop drivetrain shudder!',
    D_fundamentalTheory:
      'In a rear differential, bevel spider planets carried inside the crown housing enforce N_L − N_C = −(N_R − N_C), yielding N_L + N_R = 2 N_C regardless of turn radius. For a single Hooke’s joint inclined at angle α, spherical projection of cross-pin orthogonality yields tan θ₂ = tan θ₁ / cos α (convention dependent up to π/2 shift), giving cyclic twice-per-revolution speed pulsation between ω₁ cos α and ω₁ / cos α. Pairing two identical joints symmetrically cancels the distortion completely.',
    E_definitions: [
      { term: 'Automotive Differential', symbol: 'N_L + N_R = 2 N_C', definition: 'Epicyclic bevel gear mechanism splitting input crown torque equally while allowing unequal wheel speeds during turns.' },
      { term: 'Hooke’s Joint Fluctuation', symbol: 'K = tan α sin α', definition: 'Normalized cyclic peak-to-peak speed variation (sec α − cos α) of a single Cardan joint.' },
      { term: 'Double Hooke CV Conditions', symbol: 'α₁=α₂ & Coplanar Yokes', definition: 'Parallel intermediate-shaft forks with equal joint bend angles guaranteeing exact constant velocity ω₃ ≡ ω₁.' },
    ],
    F_diagramNote: 'Top-down differential wheel split alongside Z/W-layout double Hooke constant-velocity coupling.',
    G_equations: [
      { label: 'Differential Wheel Law', latex: 'N_L + N_R = 2 N_{\\text{crown}}', units: 'rpm' },
      { label: 'Single Hooke’s Velocity Ratio', latex: '\\frac{\\omega_2}{\\omega_1} = \\frac{\\cos\\alpha}{1 - \\sin^2\\alpha \\cos^2\\theta}', units: '-' },
      { label: 'Fluctuation Coefficient', latex: 'K = \\frac{\\omega_{2,\\max} - \\omega_{2,\\min}}{\\omega_1} = \\sec\\alpha - \\cos\\alpha = \\tan\\alpha\\sin\\alpha', units: '-' },
    ],
    H_derivationSteps: [
      'Take spherical dot product of orthogonal spider arms: tan θ_out vs. tan θ_in involves factor cos α.',
      'Differentiate wrt time -> ω₂/ω₁ oscillates twice per shaft turn between cos α (min) and 1/cos α (max).',
      'Orient Joint 2 intermediate fork coplanar with Joint 1 intermediate fork (90° phase shift on trigonometric curve) with α₁ = α₂ -> product ratio reduces identically to 1.000.',
    ],
    I_simulationNote: 'Use Differential Cornering, Single Hooke’s Fluctuation, and Double Hooke Phasing simulators + Case Study 5 Transmission Explorer.',
    J_applications: [
      'Truck & RWD rear-axle Cardan propeller shafts (double universal joint phasing marks stamped on splines!).',
      'All automotive passenger car drive axles and motorcycle/car gearboxes (Case Study 5).',
    ],
    K_workedExamplesNote: 'Worked Problems 8 (Differential), 9 (Hooke’s Joint), and 10 (Vehicle Road Speed) validate full calculations.',
    L_misconceptions: [
      { myth: 'An open differential sends ALL engine speed AND torque to the faster outer wheel during a turn.', correction: 'An ideal frictionless bevel differential splits TORQUE symmetrically (50/50) even when wheel SPEEDS differ (on ice, total torque caps at 2 × slipping-wheel grip!).' },
      { myth: 'Two Hooke’s joints automatically cancel speed ripple regardless of how they are slid onto splines.', correction: 'Installing the slip-yoke rotated 90° out of phase DOUBLES speed fluctuation instead of canceling it!' },
    ],
    M_practiceProblems: [
      'Find left and right wheel speeds when N_crown = 500 rpm, track W = 1.6 m, and turn radius R = 8.0 m.',
      'Find maximum permissible shaft angle α in a single Hooke’s joint if total fluctuation (ω_max − ω_min)/ω₁ must stay <= 10%.',
    ],
    N_conceptualQuestions: [
      'Why does an open differential immobilize a car if one driven wheel rests on glare ice, and how does a limited-slip differential intervene?',
    ],
    O_quizNote: 'Assessed in Quizzes 5.4 & 5.5 and Lectures 43–45.',
    P_summary: 'Bevel differentials enable differential cornering under equal torque, while properly phased double Hooke’s joints eliminate Cardan cyclic speed fluctuation.',
    Q_formulaSheet: [
      { name: 'Turn Wheel Speeds', latex: 'N_{L,R} = N_C\\left(1 \\pm \\frac{W}{2R}\\right)', applicability: 'Pure rolling turn' },
      { name: 'Hooke Speed Extrema', latex: '\\omega_{\\max} = \\frac{\\omega_1}{\\cos\\alpha}, \\quad \\omega_{\\min} = \\omega_1\\cos\\alpha', applicability: 'Single Cardan joint' },
    ],
    R_references: [C_KHURMI_CH9_HOOKE, C_SADHU_CH14_15, C_STANISIC_CH3],
  },
];
