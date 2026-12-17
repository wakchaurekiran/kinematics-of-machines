import React, { useMemo, useState } from 'react';
import { BookMarked, Printer, Search } from 'lucide-react';
import { MathBlock } from '../components/MathBlock';
import { UnitId } from '../types/kinelab';

interface FormulaEntry {
  id: string;
  unitId: UnitId;
  unitLabel: string;
  name: string;
  latex: string;
  variables: string;
  siUnits: string;
  applicability: string;
  limitations: string;
  example: string;
  citation: string;
}

const FORMULA_HANDBOOK: FormulaEntry[] = [
  {
    id: 'f-u1-1',
    unitId: 'unit-1',
    unitLabel: 'Unit I (CO1)',
    name: 'Grübler / Kutzbach Planar Mobility',
    latex: 'M = 3(n - 1) - 2j_1 - j_2',
    variables: 'n = links, j₁ = full (1-DOF) pairs, j₂ = half (2-DOF) pairs',
    siUnits: 'Dimensionless integer DOF',
    applicability: 'Planar linkages with independent geometric constraints',
    limitations: 'Fails on over-constrained geometries (e.g., equal-link parallelogram redundancies)',
    example: '4-bar linkage: 3(4−1) − 2(4) = 1 DOF',
    citation: 'Myszka (4e), Ch. 1 §1.9, printed p. 11 (PDF p. 20)',
  },
  {
    id: 'f-u1-2',
    unitId: 'unit-1',
    unitLabel: 'Unit I (CO1)',
    name: 'Grashof Continuous Crank Criterion',
    latex: 's + l \\le p + q',
    variables: 's = shortest link, l = longest link, p,q = remaining intermediate links',
    siUnits: 'mm or m (consistent length units)',
    applicability: 'Planar 4R four-bar linkages',
    limitations: 'Change-point equality s + l = p + q encounters indeterminate folded alignment',
    example: 'Links 40, 120, 90, 80 -> 40+120=160 < 170 -> Class I Grashof',
    citation: 'Myszka (4e), Ch. 1 §1.10, printed p. 19 (PDF p. 28)',
  },
  {
    id: 'f-u1-3',
    unitId: 'unit-1',
    unitLabel: 'Unit I (CO1)',
    name: 'Quick-Return Time Ratio Q',
    latex: 'Q = \\frac{\\alpha_{\\text{cut}}}{\\beta_{\\text{return}}} = \\frac{360^\\circ - \\beta}{\\beta}',
    variables: 'α = cutting crank sweep, β = return crank sweep (β < 180°)',
    siUnits: 'Dimensionless (> 1.0)',
    applicability: 'Constant crank RPM shaper/slotter drives',
    limitations: 'Instantaneous cutting velocity still varies nonlinearly over stroke',
    example: 'Return arc β = 144° -> Q = 216 / 144 = 1.50',
    citation: 'Sadhu Singh (3e), Ch. 1 §1.13, printed p. 41 (PDF p. 64)',
  },
  {
    id: 'f-u2-1',
    unitId: 'unit-2',
    unitLabel: 'Unit II (CO2)',
    name: 'Number of Instantaneous Centres',
    latex: 'N = \\frac{n(n - 1)}{2}',
    variables: 'n = total rigid links including fixed frame',
    siUnits: 'Integer count',
    applicability: 'All planar n-link mechanisms',
    limitations: 'Sliding pairs push mutual ICR to ∞ perpendicular to slide axis',
    example: '6-bar linkage -> 6(5)/2 = 15 ICRs',
    citation: 'Myszka (4e), Ch. 6 §6.11, printed p. 146 (PDF p. 155)',
  },
  {
    id: 'f-u2-2',
    unitId: 'unit-2',
    unitLabel: 'Unit II (CO2)',
    name: 'Coriolis Acceleration Component',
    latex: 'a_{\\text{Coriolis}} = 2\\omega \\times v_{\\text{rel}}',
    variables: 'ω = angular velocity of rotating guide link, v_rel = sliding speed along link',
    siUnits: 'm/s² (rad/s × m/s)',
    applicability: 'Slotted links, quick-return guides, sliding coincident points',
    limitations: 'Direction MUST rotate v_rel by 90° in exact sense of ω',
    example: 'ω = 10 rad/s CCW, v_rel = 2 m/s outward -> 40 m/s² rotated 90° CCW',
    citation: 'Myszka (4e), Ch. 7 §7.11, printed p. 197 (PDF p. 206)',
  },
  {
    id: 'f-u2-3',
    unitId: 'unit-2',
    unitLabel: 'Unit II (CO2)',
    name: 'Relative Rigid-Link Acceleration Equation',
    latex: '\\vec{a}_B = \\vec{a}_A + (-\\omega^2 \\vec{r}_{B/A}) + (\\vec{\\alpha} \\times \\vec{r}_{B/A})',
    variables: 'ω² r directed radially toward A; α r perpendicular to link AB',
    siUnits: 'm/s²',
    applicability: 'Planar rigid bodies connected by revolute pins',
    limitations: 'Additional sliding & Coriolis terms arise for prismatic joints',
    example: 'r = 0.2 m, ω = 10 rad/s -> normal a^n = 20 m/s² toward pin A',
    citation: 'Uicker, Pennock & Shigley (3e), Ch. 4 §4.3, printed p. 146',
  },
  {
    id: 'f-u3-1',
    unitId: 'unit-3',
    unitLabel: 'Unit III (CO3)',
    name: 'Chebyshev Precision Spacing Nodes',
    latex: 'x_k = \\frac{a+b}{2} - \\frac{b-a}{2}\\cos\\left(\\frac{(2k-1)\\pi}{2n}\\right)',
    variables: '[a, b] = interval, n = precision points count, k = 1..n',
    siUnits: 'Domain variable units',
    applicability: 'Optimal 3- to 5-point function synthesis minimizing peak structural error',
    limitations: 'True optimal error minimization applies strictly to polynomial functions; linkage error nearly optimal',
    example: 'n=3 on [0, 10] -> nodes at 0.67, 5.00, 9.33',
    citation: 'Sadhu Singh (3e), Ch. 16 §16.9, printed p. 1037 (PDF p. 1060)',
  },
  {
    id: 'f-u3-2',
    unitId: 'unit-3',
    unitLabel: 'Unit III (CO3)',
    name: "Freudenstein's Analytical Synthesis Equation",
    latex: 'K_1\\cos\\phi - K_2\\cos\\theta + K_3 = \\cos(\\theta - \\phi)',
    variables: 'K₁=L₁/L₂, K₂=L₁/L₄, K₃=(L₁²+L₂²−L₃²+L₄²)/(2L₂L₄)',
    siUnits: 'Dimensionless ratios (normalized to L₁)',
    applicability: 'Exact 3-position function generator (θ_i, φ_i)',
    limitations: 'Must verify solved link proportions obey Grashof & circuit checks without negative L₃²',
    example: 'Solve 3×3 matrix for K₁, K₂, K₃ then set L₁ = 100 mm',
    citation: 'Stanišić (2015), Ch. 8 §8.2, printed p. 358 (PDF p. 378)',
  },
  {
    id: 'f-u4-1',
    unitId: 'unit-4',
    unitLabel: 'Unit IV (CO4)',
    name: 'Cycloidal Cam SVAJ Formulas',
    latex: 's(u) = h\\left(u - \\frac{\\sin 2\\pi u}{2\\pi}\\right), \\quad v_{\\max} = \\frac{2h\\omega}{\\beta}, \\quad a_{\\max} = \\frac{2\\pi h\\omega^2}{\\beta^2}',
    variables: 'h = lift (m), u = θ/β, ω = cam speed (rad/s), β = rise angle (rad)',
    siUnits: 'm, m/s, m/s²',
    applicability: 'High-speed dwell-rise-dwell cams requiring finite jerk everywhere',
    limitations: 'Higher peak acceleration factor (2π ≈ 6.283) than SHM (4.935) or UAD (4.0)',
    example: 'h=0.045 m, β=100°, 450 rpm -> v_max=2.43 m/s, a_max=206.1 m/s²',
    citation: 'Myszka (4e), Ch. 9 §9.5, Table 9.4, printed p. 236 (PDF p. 245)',
  },
  {
    id: 'f-u4-2',
    unitId: 'unit-4',
    unitLabel: 'Unit IV (CO4)',
    name: 'Offset Roller Cam Pressure Angle & Undercut Guard',
    latex: '\\tan\\phi = \\frac{ds/d\\theta - e}{\\sqrt{R_p^2 - e^2} + s}, \\quad \\rho_{\\text{pitch}} > R_r',
    variables: 'R_p = R_b + R_r, e = offset eccentricity, φ ≤ 30° recommended limit',
    siUnits: 'mm, deg',
    applicability: 'Translating knife-edge (R_r=0) and roller plate cams',
    limitations: 'Positive e helps rise pressure angle but worsens return pressure angle',
    example: 'ds/dθ=45, R_p=60, s=15, e=0 -> φ = 30.96° (>30° limit)',
    citation: 'Myszka (4e), Ch. 9 §9.7–9.8, printed pp. 242–243 (PDF pp. 251–252)',
  },
  {
    id: 'f-u5-1',
    unitId: 'unit-5',
    unitLabel: 'Unit V (CO5)',
    name: 'Spur Gear Contact Ratio & Minimum Rack Teeth',
    latex: 'm_c = \\frac{Z_a + Z_r}{\\pi m\\cos\\phi}, \\quad Z_{\\min,\\text{rack}} = \\frac{2 k_a}{\\sin^2\\phi}',
    variables: 'Z_a, Z_r = approach & recess paths, m = module, φ = pressure angle, k_a = addendum factor',
    siUnits: 'Dimensionless ratio, integer teeth',
    applicability: 'Standard involute external spur pairs',
    limitations: 'Maintain m_c >= 1.2; rack Z_min = 18 at 20°, 32 at 14.5°',
    example: 'm=5, Z₁=22, Z₂=44, φ=20° -> m_c = 1.656',
    citation: 'Myszka (4e), Ch. 10 §10.7–10.8, printed pp. 274–278 (PDF pp. 283–287)',
  },
  {
    id: 'f-u5-2',
    unitId: 'unit-5',
    unitLabel: 'Unit V (CO5)',
    name: 'Willis Epicyclic Equation & Differential Wheel Law',
    latex: '\\frac{\\omega_R - \\omega_C}{\\omega_S - \\omega_C} = -\\frac{Z_S}{Z_R}, \\quad N_L + N_R = 2 N_{\\text{crown}}',
    variables: 'ω_S, ω_R, ω_C = Sun, Ring, Carrier speeds; N_L, N_R = left/right wheel speeds',
    siUnits: 'rpm or rad/s',
    applicability: 'Coaxial planetary trains & automotive open bevel differentials',
    limitations: 'Requires integer assembly Z_R = Z_S + 2Z_P and (Z_S+Z_R)/N_p integer',
    example: 'Z_S=24, Z_R=72 fixed Ring, Sun 1200 rpm -> Carrier = +300 rpm',
    citation: 'Uicker, Pennock & Shigley (3e), Ch. 10 §10.6, printed p. 320',
  },
  {
    id: 'f-u5-3',
    unitId: 'unit-5',
    unitLabel: 'Unit V (CO5)',
    name: "Hooke's Universal Joint Speed Ratio & Fluctuation",
    latex: '\\frac{\\omega_2}{\\omega_1} = \\frac{\\cos\\alpha}{1 - \\sin^2\\alpha\\cos^2\\theta}, \\quad K = \\tan\\alpha\\sin\\alpha',
    variables: 'α = shaft bend angle, θ = input shaft angle',
    siUnits: 'Dimensionless ratio, fractional K',
    applicability: 'Single Cardan universal joints',
    limitations: 'Keep α <= 35°; cancel fluctuation completely with matched-angle Double Hooke CV layout',
    example: 'α = 22° -> K = tan 22° sin 22° = 15.14%',
    citation: 'Khurmi & Gupta, Ch. 9 §9.11–9.13, printed pp. 246–252 (PDF pp. 255–261)',
  },
];

export const FormulaHandbookPage: React.FC = () => {
  const [unitFilter, setUnitFilter] = useState<'ALL' | UnitId>('ALL');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FORMULA_HANDBOOK.filter((f) => {
      const okUnit = unitFilter === 'ALL' || f.unitId === unitFilter;
      const okQ =
        !q ||
        f.name.toLowerCase().includes(q) ||
        f.variables.toLowerCase().includes(q) ||
        f.applicability.toLowerCase().includes(q);
      return okUnit && okQ;
    });
  }, [unitFilter, query]);

  return (
    <div className="space-y-6">
      <header className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="mb-1 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400">
              <BookMarked className="h-4 w-4" /> Comprehensive Formula Reference (Units I–V)
            </div>
            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              MEPC203 Digital Formula Handbook
            </h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Searchable KaTeX equations with variable definitions, SI units, engineering assumptions, worked mini-examples, and textbook citations.
            </p>
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="no-print inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-2 text-xs font-bold hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
          >
            <Printer className="h-4 w-4" /> Print Formula Sheet
          </button>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search formula (e.g., Grashof, Coriolis, Freudenstein, Cycloidal, Willis, Hooke)..."
              className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-8 pr-3 text-xs dark:border-slate-700 dark:bg-slate-800"
            />
          </div>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5 text-xs">
          {(['ALL', 'unit-1', 'unit-2', 'unit-3', 'unit-4', 'unit-5'] as const).map((u) => (
            <button
              key={u}
              type="button"
              onClick={() => setUnitFilter(u)}
              className={`rounded-lg px-3 py-1.5 font-semibold ${
                unitFilter === u
                  ? 'bg-brand-600 text-white'
                  : 'border border-slate-300 hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800'
              }`}
            >
              {u === 'ALL' ? `All Units (${FORMULA_HANDBOOK.length})` : u.toUpperCase()}
            </button>
          ))}
        </div>
      </header>

      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((f) => (
          <article
            key={f.id}
            className="space-y-3 rounded-xl border border-slate-200 bg-white p-5 text-xs shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex items-center justify-between">
              <span className="rounded bg-brand-100 px-2 py-0.5 font-bold text-brand-700 dark:bg-brand-950 dark:text-brand-200">
                {f.unitLabel}
              </span>
              <span className="font-mono text-[11px] text-slate-500">SI: {f.siUnits}</span>
            </div>
            <h2 className="text-base font-extrabold text-slate-900 dark:text-white">{f.name}</h2>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/60">
              <MathBlock latex={f.latex} displayMode />
            </div>
            <p className="text-slate-700 dark:text-slate-300">
              <strong>Variables:</strong> {f.variables}
            </p>
            <p className="text-slate-600 dark:text-slate-400">
              <strong>Applicability:</strong> {f.applicability}
            </p>
            <p className="text-amber-800 dark:text-amber-300">
              <strong>Limitation:</strong> {f.limitations}
            </p>
            <p className="rounded bg-emerald-50/70 px-2.5 py-1.5 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200">
              <strong>Example:</strong> {f.example}
            </p>
            <div className="font-mono text-[11px] text-slate-500">Citation: {f.citation}</div>
          </article>
        ))}
      </div>
    </div>
  );
};
