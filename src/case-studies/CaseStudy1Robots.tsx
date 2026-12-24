import React, { useState } from 'react';
import { MathBlock } from '../components/MathBlock';

interface RobotProfile {
  id: string;
  name: string;
  jointsNotation: string;
  domain: 'Spatial (λ=6)' | 'Planar (λ=3)';
  linksN: number;
  lowerPairsJ1: number;
  expectedDof: number;
  taskSpaceDof: string;
  coupledVsIndep: string;
  jointLimits: string;
  workspaceShape: string;
  industrialTasks: string[];
  advantages: string;
  limitations: string;
}

const ROBOT_PROFILES: RobotProfile[] = [
  {
    id: 'cartesian',
    name: 'Cartesian / Gantry Robot',
    jointsNotation: 'PPP (3 Orthogonal Prismatic Axes)',
    domain: 'Spatial (λ=6)',
    linksN: 4,
    lowerPairsJ1: 3,
    expectedDof: 3,
    taskSpaceDof: '3 Translational DOFs (X, Y, Z)',
    coupledVsIndep: 'Completely decoupled orthogonal axes; zero inverse kinematic branching.',
    jointLimits: 'Linear rails bounded by physical gantry beam travel (±400–2500 mm).',
    workspaceShape: 'Rectangular Cuboid (Box)',
    industrialTasks: ['3D Printing & CNC Gantry Milling', 'High-load Palletizing', 'Optical Inspection Stages'],
    advantages: 'Uniform high structural stiffness across workspace; trivial 1-to-1 linear kinematics.',
    limitations: 'Large external frame footprint relative to reachable work envelope.',
  },
  {
    id: 'scara',
    name: 'SCARA Robot',
    jointsNotation: 'RRPR (Selective Compliance Assembly Robot Arm)',
    domain: 'Spatial (λ=6)',
    linksN: 5,
    lowerPairsJ1: 4,
    expectedDof: 4,
    taskSpaceDof: '4 DOFs (X, Y, Z + Yaw θ_z)',
    coupledVsIndep: 'XY planar reach coupled via dual vertical R-arms; vertical Z & yaw independent.',
    jointLimits: 'Shoulder ±130°, Elbow ±145°, Vertical Quill 150–400 mm, Wrist ±360°.',
    workspaceShape: 'Kidney-Shaped Annular Cylinder',
    industrialTasks: ['High-speed PCB Insertion', 'Vertical Screw Driving', 'Electronic Packaging'],
    advantages: 'Rigid along vertical Z insertion axis while horizontally compliant in X–Y.',
    limitations: 'Restricted to top-down 4-DOF assembly (no pitch or roll tilt).',
  },
  {
    id: 'six-axis',
    name: 'Six-Axis Articulated Industrial Robot',
    jointsNotation: '6R (Six Serial Revolute Motors)',
    domain: 'Spatial (λ=6)',
    linksN: 7,
    lowerPairsJ1: 6,
    expectedDof: 6,
    taskSpaceDof: 'Full 6-DOF Pose SE(3) (3 Pos + 3 Ori)',
    coupledVsIndep: '3 shoulder/arm joints locate wrist center; 3 intersecting wrist axes decouple orientation.',
    jointLimits: 'Continuous base ±170°, Shoulder ±135°, Wrist roll ±360° (caution: θ₅=0° wrist singularity).',
    workspaceShape: 'Spherical Shell with Overhead & Rear Dead Zones',
    industrialTasks: ['Automotive Spot Welding', 'Body Spray Painting', 'CNC Machine Tending'],
    advantages: 'Reaches arbitrary 3D poses around obstacles with high volumetric compactness.',
    limitations: 'Lower cantilevered rigidity than parallel mechanisms; exhibits boundary & wrist singularities.',
  },
  {
    id: 'delta',
    name: 'Delta Parallel Robot',
    jointsNotation: '3 × (R–SS Parallelogram Limbs) + Central Yaw Shaft',
    domain: 'Spatial (λ=6)',
    linksN: 17,
    lowerPairsJ1: 3,
    expectedDof: 4,
    taskSpaceDof: '4 DOFs (Pure X, Y, Z Translation + θ_z)',
    coupledVsIndep: 'Closed parallelogram rods couple and cancel all pitch/roll tilts mechanically.',
    jointLimits: 'Upper arm sweep typically −45° to +90° avoiding ball-joint cage lock.',
    workspaceShape: 'Inverted Truncated Cone / Dome',
    industrialTasks: ['150+ picks/min Food Sorting', 'Pharmaceutical Blister Packing', 'Solar Cell Handling'],
    advantages: 'Heavy actuators anchored on fixed ceiling frame → ultralight arms → unmatched acceleration.',
    limitations: 'Naive Kutzbach gives ≤ 0 unless redundant parallelogram constraints & idle rod spins are handled.',
  },
  {
    id: 'cobot',
    name: 'Collaborative Robot (7R Cobot)',
    jointsNotation: '7R (Redundant 7-Axis Serial Torque-Sensing Chain)',
    domain: 'Spatial (λ=6)',
    linksN: 8,
    lowerPairsJ1: 7,
    expectedDof: 7,
    taskSpaceDof: '6 DOFs SE(3) + 1 Null-Space Self-Motion',
    coupledVsIndep: '7 joint angles > 6 task coords create infinite IK branches to swing elbow clear of human coworkers.',
    jointLimits: 'Continuous ±360° low-inertia joints with torque/force-limiting safety skin.',
    workspaceShape: 'Symmetric Sphere Minus Pedestal Column',
    industrialTasks: ['Human–Shared Assembly', 'Torque-Controlled Polishing', 'Lab Pipetting'],
    advantages: 'Kinematic redundancy lets elbow re-orient around obstacles without disturbing gripper pose.',
    limitations: 'Lower peak speed/payload vs. caged 6-axis industrial arms due to ISO/TS 15066 force safety caps.',
  },
  {
    id: 'planar-parallel',
    name: 'Planar 3-RRR / 3-RPR Parallel Robot',
    jointsNotation: '3 Closed Planar RRR Limbs + Ground + Platform',
    domain: 'Planar (λ=3)',
    linksN: 8,
    lowerPairsJ1: 9,
    expectedDof: 3,
    taskSpaceDof: '3 Planar DOFs SE(2) (X, Y, φ)',
    coupledVsIndep: 'Three grounded motors cooperatively share all X, Y, φ loads in a stiff closed loop.',
    jointLimits: 'Constrained by leg reachability |L₁−L₂| ≤ d ≤ L₁+L₂ & elbow collision.',
    workspaceShape: 'Reuleaux-Like Intersection of Three Annuli (X-Y Plane)',
    industrialTasks: ['Micron Precision Optical Alignment', 'High-Stiffness Wafer Stage', 'Vibration Isolation'],
    advantages: 'Zero heavy motors on moving stage; high planar natural frequency and repeatability.',
    limitations: 'Strict 2D plane motion plus interior Type II Gosselin–Angeles singularities where |det J_x| → 0.',
  },
];

const SELECTION_SCENARIOS = [
  {
    id: 'sel-1',
    scenario: 'Sort 140 chocolates/minute off a conveyor belt into blister trays in clean vertical top-down drops.',
    options: ['6-Axis Articulated Robot', 'Delta Parallel Robot', '7R Collaborative Robot', 'Cartesian Gantry'],
    correctIdx: 1,
    reason: 'Delta places motors on the static overhead base for ultra-low moving inertia and 150+ cycles/min speed.',
  },
  {
    id: 'sel-2',
    scenario: 'Weld brackets inside an enclosed automotive door cavity requiring varied 3D torch tilt angles around pillars.',
    options: ['SCARA Robot', 'Delta Robot', '6-Axis Articulated Industrial Robot', 'Planar 3-RRR Robot'],
    correctIdx: 2,
    reason: 'Full 6-DOF SE(3) position + roll/pitch/yaw orientation lets the torch navigate obstructed 3D interiors.',
  },
  {
    id: 'sel-3',
    scenario: 'Reach safely over a workbench edge next to human technicians while keeping an inspection camera aimed steadily at one bolt.',
    options: ['Collaborative 7R Robot (Redundant)', 'Cartesian PPP Robot', 'SCARA RRPR', 'Planar 3-RRR'],
    correctIdx: 0,
    reason: 'The 7th redundant joint provides null-space elbow self-motion around obstacles without disturbing end-effector pose.',
  },
];

export const CaseStudy1Robots: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('scara');
  const [studentAnswer, setStudentAnswer] = useState<string>('');
  const [checked, setChecked] = useState<boolean>(false);
  const [scenarioPicks, setScenarioPicks] = useState<Record<string, number>>({});

  const active = ROBOT_PROFILES.find((r) => r.id === selectedId) ?? ROBOT_PROFILES[0];
  const isDelta = active.id === 'delta';
  const kutzbachNaive = active.domain.startsWith('Planar')
    ? 3 * (active.linksN - 1) - 2 * active.lowerPairsJ1
    : 6 * (active.linksN - 1) - 5 * active.lowerPairsJ1;

  return (
    <section className="space-y-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div>
        <span className="rounded bg-amber-100 px-2 py-0.5 text-xs font-bold uppercase text-amber-800 dark:bg-amber-950 dark:text-amber-300">
          Advanced Case Study 1 (Session 10 • CO1)
        </span>
        <h2 className="mt-2 text-xl font-extrabold text-slate-900 dark:text-white">
          Degrees of Freedom of Industrial Robots: Architecture, C-Space &amp; Singularities
        </h2>
        <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
          Compare six industrial serial and parallel architectures, apply planar (<MathBlock latex="\lambda = 3" />) vs.
          spatial (<MathBlock latex="\lambda = 6" />) mobility criteria, distinguish joint-space vs. task-space DOF, and
          inspect Jacobian singularities [1], [2], [3].
        </p>
      </div>

      {/* Selector Tabs */}
      <div className="flex flex-wrap gap-2">
        {ROBOT_PROFILES.map((r) => (
          <button
            key={r.id}
            type="button"
            onClick={() => {
              setSelectedId(r.id);
              setStudentAnswer('');
              setChecked(false);
            }}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              r.id === selectedId
                ? 'bg-brand-600 text-white'
                : 'border border-slate-300 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            {r.name}
          </button>
        ))}
      </div>

      {/* Interactive Profile Card + Schematic SVG */}
      <div className="grid gap-4 rounded-xl border border-slate-200 bg-slate-50 p-5 lg:grid-cols-3 dark:border-slate-800 dark:bg-slate-950/60">
        <div className="space-y-2 text-xs lg:col-span-2">
          <div className="text-base font-bold text-slate-900 dark:text-white">{active.name}</div>
          <div className="grid gap-1.5 sm:grid-cols-2">
            <div><strong>Joint Sequence:</strong> <span className="font-mono">{active.jointsNotation}</span></div>
            <div><strong>Domain:</strong> {active.domain}</div>
            <div><strong>Task-Space Mobility:</strong> {active.taskSpaceDof}</div>
            <div><strong>Workspace Envelope:</strong> {active.workspaceShape}</div>
          </div>
          <div><strong>Independent vs. Coupled Motion:</strong> {active.coupledVsIndep}</div>
          <div><strong>Typical Joint Limits:</strong> {active.jointLimits}</div>
          <div><strong>Industrial Tasks:</strong> {active.industrialTasks.join(' • ')}</div>
          <div className="text-emerald-700 dark:text-emerald-300"><strong>Advantages:</strong> {active.advantages}</div>
          <div className="text-amber-700 dark:text-amber-300"><strong>Limitations / Paradoxes:</strong> {active.limitations}</div>
        </div>

        <div className="space-y-3 rounded-lg border border-slate-200 bg-white p-4 text-xs dark:border-slate-800 dark:bg-slate-900">
          {/* Architecture Mini Schematic */}
          <svg viewBox="0 0 220 110" className="h-28 w-full rounded bg-slate-50 dark:bg-slate-950" role="img" aria-label={`${active.name} kinematic sketch`}>
            {active.id === 'cartesian' && (
              <g>
                <line x1="25" y1="88" x2="195" y2="88" className="stroke-slate-500" strokeWidth="3" />
                <line x1="55" y1="22" x2="55" y2="88" className="stroke-brand-600" strokeWidth="5" />
                <line x1="55" y1="35" x2="155" y2="35" className="stroke-emerald-600" strokeWidth="5" />
                <line x1="145" y1="35" x2="145" y2="70" className="stroke-amber-500" strokeWidth="4" />
                <rect x="46" y="28" width="18" height="14" className="fill-rose-500" />
                <text x="110" y="102" textAnchor="middle" className="fill-slate-600 text-[9px] font-bold dark:fill-slate-400">3 Orthogonal Prismatic (P–P–P)</text>
              </g>
            )}
            {active.id === 'scara' && (
              <g>
                <rect x="35" y="75" width="24" height="20" className="fill-slate-700" />
                <line x1="47" y1="75" x2="47" y2="36" className="stroke-brand-600" strokeWidth="5" />
                <line x1="47" y1="36" x2="115" y2="36" className="stroke-emerald-600" strokeWidth="5" />
                <line x1="115" y1="36" x2="165" y2="48" className="stroke-amber-500" strokeWidth="5" />
                <line x1="165" y1="32" x2="165" y2="82" className="stroke-rose-600" strokeWidth="4" />
                <circle cx="115" cy="36" r="4" className="fill-white stroke-slate-900" strokeWidth="2" />
                <text x="110" y="104" textAnchor="middle" className="fill-slate-600 text-[9px] font-bold dark:fill-slate-400">RRPR (Vertical Stiffness, XY Compliance)</text>
              </g>
            )}
            {(active.id === 'six-axis' || active.id === 'cobot') && (
              <g>
                <rect x="40" y="80" width="30" height="15" className="fill-slate-700" />
                <line x1="55" y1="80" x2="72" y2="38" className="stroke-brand-600" strokeWidth="5" strokeLinecap="round" />
                <line x1="72" y1="38" x2="140" y2="28" className="stroke-emerald-600" strokeWidth="5" strokeLinecap="round" />
                <line x1="140" y1="28" x2="175" y2="52" className="stroke-amber-500" strokeWidth="4" strokeLinecap="round" />
                <circle cx="72" cy="38" r="4" className="fill-white stroke-slate-900" strokeWidth="2" />
                <circle cx="140" cy="28" r="4" className="fill-white stroke-slate-900" strokeWidth="2" />
                <circle cx="175" cy="52" r="5" className="fill-rose-600" />
                <text x="110" y="104" textAnchor="middle" className="fill-slate-600 text-[9px] font-bold dark:fill-slate-400">
                  {active.id === 'cobot' ? '7R Redundant Serial Manipulator' : '6R Serial Wrist + Elbow'}
                </text>
              </g>
            )}
            {active.id === 'delta' && (
              <g>
                <line x1="40" y1="18" x2="180" y2="18" className="stroke-slate-700" strokeWidth="5" />
                <line x1="55" y1="18" x2="75" y2="45" className="stroke-brand-600" strokeWidth="4" />
                <line x1="165" y1="18" x2="145" y2="45" className="stroke-brand-600" strokeWidth="4" />
                <line x1="75" y1="45" x2="95" y2="78" className="stroke-emerald-600" strokeWidth="2.5" />
                <line x1="145" y1="45" x2="125" y2="78" className="stroke-emerald-600" strokeWidth="2.5" />
                <line x1="110" y1="18" x2="110" y2="78" className="stroke-amber-500" strokeWidth="2.5" strokeDasharray="3 2" />
                <rect x="88" y="76" width="44" height="10" rx="3" className="fill-rose-600" />
                <text x="110" y="103" textAnchor="middle" className="fill-slate-600 text-[9px] font-bold dark:fill-slate-400">Delta Closed Parallelogram Limbs</text>
              </g>
            )}
            {active.id === 'planar-parallel' && (
              <g>
                <circle cx="45" cy="84" r="4" className="fill-slate-800 dark:fill-white" />
                <circle cx="175" cy="84" r="4" className="fill-slate-800 dark:fill-white" />
                <circle cx="110" cy="18" r="4" className="fill-slate-800 dark:fill-white" />
                <polyline points="45,84 72,56 96,58" className="fill-none stroke-brand-600" strokeWidth="3" />
                <polyline points="175,84 148,56 124,58" className="fill-none stroke-brand-600" strokeWidth="3" />
                <polyline points="110,18 110,36 110,46" className="fill-none stroke-brand-600" strokeWidth="3" />
                <polygon points="96,58 124,58 110,42" className="fill-emerald-500/40 stroke-emerald-600" strokeWidth="2" />
                <text x="110" y="102" textAnchor="middle" className="fill-slate-600 text-[9px] font-bold dark:fill-slate-400">Planar 3-RRR (Sim 1.15)</text>
              </g>
            )}
          </svg>

          <div className="font-bold text-slate-900 dark:text-white">Interactive Mobility Check</div>
          <p className="text-slate-600 dark:text-slate-400">
            Given <strong>n = {active.linksN}</strong> links and <strong>j₁ = {active.lowerPairsJ1}</strong> actuated joints:
          </p>
          <div className="flex items-center gap-2">
            <input
              type="number"
              value={studentAnswer}
              onChange={(e) => {
                setStudentAnswer(e.target.value);
                setChecked(false);
              }}
              placeholder="Enter DOF"
              className="w-28 rounded border border-slate-300 bg-slate-50 px-2.5 py-1 font-mono text-xs dark:border-slate-700 dark:bg-slate-800"
            />
            <button
              type="button"
              onClick={() => setChecked(true)}
              className="rounded-lg bg-brand-600 px-3 py-1 font-semibold text-white hover:bg-brand-700"
            >
              Verify
            </button>
          </div>
          {checked && (
            <div
              className={`rounded-lg p-2.5 text-[11px] ${
                Number(studentAnswer) === active.expectedDof
                  ? 'bg-emerald-50 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200'
                  : 'bg-rose-50 text-rose-900 dark:bg-rose-950/60 dark:text-rose-200'
              }`}
            >
              {Number(studentAnswer) === active.expectedDof ? `Correct! M = ${active.expectedDof}. ` : `Expected M = ${active.expectedDof}. `}
              {isDelta
                ? 'Parallelogram loops remove 3 tilts identically across all 3 arms (M = 3 translation + 1 yaw = 4).'
                : `Kutzbach: ${active.domain.startsWith('Planar') ? '3' : '6'}(${active.linksN} - 1) - ${
                    active.domain.startsWith('Planar') ? '2' : '5'
                  }(${active.lowerPairsJ1}) = ${kutzbachNaive}.`}
            </div>
          )}
        </div>
      </div>

      {/* C-Space, FK/IK & Singularity Concept Box */}
      <div className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-5 text-xs dark:border-indigo-900 dark:bg-indigo-950/30">
        <h3 className="text-sm font-extrabold text-indigo-950 dark:text-indigo-200">
          Joint Space vs. Task Space, Configuration Space, Forward/Inverse Kinematics &amp; Singularities
        </h3>
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          <div className="rounded-lg bg-white/80 p-3 dark:bg-slate-900/80">
            <strong>1. Configuration Space (C-Space) vs. Task Space [2]:</strong> Joint vector{' '}
            <code>q = [q₁, …, q_n]ᵀ</code> spans the robot’s internal <em>Configuration Space</em> (dimension = joint mobility{' '}
            <em>M</em>). End-effector pose <code>x ∈ SE(3)</code> spans <em>Task Space</em> (dim 6 in 3D, dim 3 in 2D). When{' '}
            <em>n &gt; task dim</em> (e.g., 7R Cobot), the extra joint enables obstacle avoidance without moving the tool.
          </div>
          <div className="rounded-lg bg-white/80 p-3 dark:bg-slate-900/80">
            <strong>2. Forward vs. Inverse Kinematics &amp; Jacobians [2], [3]:</strong> <em>Forward Kinematics</em>{' '}
            <code>x = f(q)</code> gives one unique pose per joint set. <em>Inverse Kinematics</em> <code>q = f⁻¹(x)</code> has
            multiple branches (elbow-up vs. elbow-down). Velocity maps linearly via <code>ẋ = J(q)q̇</code>; whenever{' '}
            <code>det J → 0</code>, the robot hits a <strong>Singularity</strong> (boundary lock in serial arms; internal Type II
            uncontrollable twist in closed parallel robots — see Sim 1.15).
          </div>
        </div>
      </div>

      {/* Industrial Design Selection Problems */}
      <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-950/50">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white">
          Engineering Robot-Selection Exercises (Click to Verify)
        </h3>
        <div className="grid gap-3 md:grid-cols-3">
          {SELECTION_SCENARIOS.map((sc, i) => {
            const picked = scenarioPicks[sc.id];
            return (
              <div key={sc.id} className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-3.5 text-xs dark:border-slate-800 dark:bg-slate-900">
                <div>
                  <div className="font-bold text-brand-700 dark:text-brand-300">Selection Task #{i + 1}</div>
                  <p className="mt-1 text-slate-700 dark:text-slate-300">{sc.scenario}</p>
                  <div className="mt-2.5 space-y-1">
                    {sc.options.map((opt, idx) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setScenarioPicks((p) => ({ ...p, [sc.id]: idx }))}
                        className={`w-full rounded border px-2 py-1 text-left transition ${
                          picked === idx
                            ? idx === sc.correctIdx
                              ? 'border-emerald-500 bg-emerald-50 font-semibold text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200'
                              : 'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/60 dark:text-rose-200'
                            : 'border-slate-200 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
                {picked !== undefined && (
                  <p className="mt-2 rounded bg-slate-100 p-2 text-[11px] text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                    {picked === sc.correctIdx ? '✓ Correct: ' : '✗ Explanation: '}
                    {sc.reason}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Full 6-Robot Summary Table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-800/60">
              <th className="p-2.5">Architecture</th>
              <th className="p-2.5">Joint Sequence</th>
              <th className="p-2.5">Domain</th>
              <th className="p-2.5">Joint DOF</th>
              <th className="p-2.5">Task Space</th>
              <th className="p-2.5">Primary Fit</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
            {ROBOT_PROFILES.map((r) => (
              <tr key={r.id}>
                <td className="p-2.5 font-semibold">{r.name}</td>
                <td className="p-2.5 font-mono text-[11px]">{r.jointsNotation}</td>
                <td className="p-2.5">{r.domain}</td>
                <td className="p-2.5 font-mono font-bold text-brand-600">{r.expectedDof}</td>
                <td className="p-2.5 text-[11px]">{r.taskSpaceDof}</td>
                <td className="p-2.5">{r.industrialTasks[0]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};
