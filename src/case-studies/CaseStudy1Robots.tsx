import React, { useState } from 'react';
import { MathBlock } from '../components/MathBlock';

interface RobotProfile {
  id: string;
  name: string;
  jointsNotation: string;
  domain: 'Spatial' | 'Planar';
  linksN: number;
  lowerPairsJ1: number;
  expectedDof: number;
  workspaceShape: string;
  industrialTasks: string[];
  advantages: string;
  limitations: string;
}

const ROBOT_PROFILES: RobotProfile[] = [
  {
    id: 'cartesian',
    name: 'Cartesian / Gantry Robot',
    jointsNotation: 'PPP (3 Orthogonal Prismatic Joints)',
    domain: 'Spatial',
    linksN: 4,
    lowerPairsJ1: 3,
    expectedDof: 3,
    workspaceShape: 'Rectangular Cuboid (Box)',
    industrialTasks: ['CNC Pick-and-Place', '3D Printing / Gantry Milling', 'High-load Palletizing'],
    advantages: 'Uniform stiffness across workspace, trivial decoupled inverse kinematics.',
    limitations: 'Large structural footprint relative to stroke; no wrist orientation unless extra axes added.',
  },
  {
    id: 'scara',
    name: 'SCARA Robot',
    jointsNotation: 'RRPR (Selective Compliance Assembly Robot Arm)',
    domain: 'Spatial',
    linksN: 5,
    lowerPairsJ1: 4,
    expectedDof: 4,
    workspaceShape: 'Annular Cylinder',
    industrialTasks: ['High-speed PCB Assembly', 'Vertical Screw Driving', 'Electronic Packaging'],
    advantages: 'Rigid vertically (Z), compliant horizontally (XY) for vertical pin-in-hole insertion.',
    limitations: 'Restricted to top-down 4-DOF tasks (X, Y, Z, θ_z).',
  },
  {
    id: 'six-axis',
    name: 'Six-Axis Articulated Industrial Robot',
    jointsNotation: '6R (Six Serial Revolute Joints)',
    domain: 'Spatial',
    linksN: 7,
    lowerPairsJ1: 6,
    expectedDof: 6,
    workspaceShape: 'Spherical Shell with Rear Shadow',
    industrialTasks: ['Automotive Spot Welding', 'Spray Painting', 'Complex 3D Machine Tending'],
    advantages: 'Full 6-DOF pose (3 position + 3 orientation) to reach arbitrary obstacles/angles.',
    limitations: 'Lower rigidity than parallel robots; interior wrist singularities occur.',
  },
  {
    id: 'delta',
    name: 'Delta Parallel Robot',
    jointsNotation: '3 × (R-UU / R-SS) Closed Parallel Limbs + Rotary Wrist',
    domain: 'Spatial',
    linksN: 17,
    lowerPairsJ1: 3,
    expectedDof: 4,
    workspaceShape: 'Truncated Dome / Cylinder',
    industrialTasks: ['Ultra-fast Food Sorting', 'Pharmaceutical Blister Packing', 'Solar Cell Handling'],
    advantages: 'Motors stationary on base → tiny moving inertia → 150+ picks/min; parallel exception to naive Kutzbach.',
    limitations: 'Compact workspace; overconstrained unless parallelogram constraints are explicitly accounted for.',
  },
  {
    id: 'planar-pnp',
    name: 'Planar Pick-and-Place Mechanism',
    jointsNotation: 'RRP or 2R Serial Planar Chain',
    domain: 'Planar',
    linksN: 4,
    lowerPairsJ1: 3,
    expectedDof: 3,
    workspaceShape: '2D Annular Area (in X-Y Plane)',
    industrialTasks: ['Conveyor Diverting', 'Benchtop Sorting', 'Stamp Feeding'],
    advantages: 'Simple planar mobility M = 3(n-1) - 2j₁; low cost and easy CAD verification.',
    limitations: 'Motion restricted strictly to a single plane.',
  },
];

export const CaseStudy1Robots: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('scara');
  const [studentAnswer, setStudentAnswer] = useState<string>('');
  const [checked, setChecked] = useState<boolean>(false);

  const active = ROBOT_PROFILES.find((r) => r.id === selectedId) ?? ROBOT_PROFILES[0];
  const isDelta = active.id === 'delta';
  const kutzbachNaive =
    active.domain === 'Planar'
      ? 3 * (active.linksN - 1) - 2 * active.lowerPairsJ1
      : 6 * (active.linksN - 1) - 5 * active.lowerPairsJ1;

  return (
    <section className="space-y-5 rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div>
        <span className="rounded bg-amber-100 px-2 py-0.5 text-xs font-bold uppercase text-amber-800 dark:bg-amber-950 dark:text-amber-300">
          Advanced Case Study 1 (Syllabus-Mandated • CO1)
        </span>
        <h2 className="mt-2 text-xl font-extrabold text-slate-900 dark:text-white">
          Degrees of Freedom of Industrial Robots: Planar vs. Spatial Mobility Comparison
        </h2>
        <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
          Compare industrial robot architectures, distinguish planar (<MathBlock latex="\lambda = 3" />) vs. spatial (
          <MathBlock latex="\lambda = 6" />) mobility criteria, identify parallel exceptions (Delta), and relate
          independent joint DOFs to industrial manufacturing operations.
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

      {/* Interactive Profile Card */}
      <div className="grid gap-4 rounded-xl border border-slate-200 bg-slate-50 p-5 md:grid-cols-2 dark:border-slate-800 dark:bg-slate-950/60">
        <div className="space-y-2.5 text-xs">
          <div className="text-base font-bold text-slate-900 dark:text-white">{active.name}</div>
          <div>
            <strong>Kinematic Chain:</strong> <span className="font-mono">{active.jointsNotation}</span>
          </div>
          <div>
            <strong>Criterion Domain:</strong> {active.domain} (
            {active.domain === 'Planar' ? 'M = 3(n - 1) - 2j₁' : 'M = 6(n - 1) - 5j₁ - 4j₂'})
          </div>
          <div>
            <strong>Workspace Envelope:</strong> {active.workspaceShape}
          </div>
          <div>
            <strong>Industrial Applications:</strong> {active.industrialTasks.join(' • ')}
          </div>
          <div className="text-emerald-700 dark:text-emerald-300">
            <strong>Advantages:</strong> {active.advantages}
          </div>
          <div className="text-amber-700 dark:text-amber-300">
            <strong>Engineering Trade-off:</strong> {active.limitations}
          </div>
        </div>

        <div className="space-y-3 rounded-lg border border-slate-200 bg-white p-4 text-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="font-bold text-slate-900 dark:text-white">Interactive Mobility Verification</div>
          <p className="text-slate-600 dark:text-slate-400">
            Given <strong>n = {active.linksN}</strong> links and <strong>j₁ = {active.lowerPairsJ1}</strong> actuated
            1-DOF joints{isDelta ? ' (plus closed parallelogram universal/spherical joints)' : ''}, compute the true
            operational DOF of this robot:
          </p>
          <div className="flex items-center gap-2">
            <input
              type="number"
              value={studentAnswer}
              onChange={(e) => {
                setStudentAnswer(e.target.value);
                setChecked(false);
              }}
              placeholder="Enter DOF (e.g. 4)"
              className="w-36 rounded border border-slate-300 bg-slate-50 px-2.5 py-1.5 font-mono text-xs dark:border-slate-700 dark:bg-slate-800"
            />
            <button
              type="button"
              onClick={() => setChecked(true)}
              className="rounded-lg bg-brand-600 px-3 py-1.5 font-semibold text-white hover:bg-brand-700"
            >
              Verify DOF
            </button>
          </div>
          {checked && (
            <div
              className={`rounded-lg p-3 text-xs ${
                Number(studentAnswer) === active.expectedDof
                  ? 'bg-emerald-50 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200'
                  : 'bg-rose-50 text-rose-900 dark:bg-rose-950/60 dark:text-rose-200'
              }`}
            >
              {Number(studentAnswer) === active.expectedDof
                ? `Correct! Effective operational mobility is M = ${active.expectedDof}. `
                : `Expected M = ${active.expectedDof}. `}
              {isDelta
                ? 'Crucial Mobility Exception: Standard 3D Kutzbach yields 0 or negative DOF on closed parallel limbs due to identical redundant constraints; parallelogram links restrict platform orientation to pure (X, Y, Z) translation + 1 central wrist rotation (4 DOF).'
                : `Formula verification: ${active.domain === 'Planar' ? '3' : '6'}(${active.linksN} - 1) - ${
                    active.domain === 'Planar' ? '2' : '5'
                  }(${active.lowerPairsJ1}) = ${kutzbachNaive}.`}
            </div>
          )}
        </div>
      </div>

      {/* Full 5-Robot Summary Table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-800/60">
              <th className="p-2.5">Architecture</th>
              <th className="p-2.5">Joint Sequence</th>
              <th className="p-2.5">Domain</th>
              <th className="p-2.5">DOF (M)</th>
              <th className="p-2.5">Primary Task Fit</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
            {ROBOT_PROFILES.map((r) => (
              <tr key={r.id}>
                <td className="p-2.5 font-semibold">{r.name}</td>
                <td className="p-2.5 font-mono">{r.jointsNotation}</td>
                <td className="p-2.5">{r.domain}</td>
                <td className="p-2.5 font-mono font-bold text-brand-600">{r.expectedDof}</td>
                <td className="p-2.5">{r.industrialTasks[0]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};
