import React from 'react';
import { RealWorldMechanismId } from '../../content/realWorldMechanismsData';
import {
  AmtState,
  BonnetState,
  DoorDamperState,
  EllipticalMachineState,
  FrontLoaderState,
  SlidingArmDoorState,
  Vec2,
} from '../../solvers/realWorldMechanismsSolvers';

export type VisualizationMode = 'machine' | 'skeleton' | 'combined';

export type SolvedMechanismAny =
  | { id: 'bonnet-opening'; state: BonnetState }
  | { id: 'door-damper'; state: DoorDamperState }
  | { id: 'hydraulic-front-loader'; state: FrontLoaderState }
  | { id: 'sliding-arm-door'; state: SlidingArmDoorState }
  | { id: 'elliptical-machine'; state: EllipticalMachineState }
  | { id: 'adaptive-motion-trainer'; state: AmtState };

interface CanvasProps {
  solved: SolvedMechanismAny;
  mode: VisualizationMode;
  machineOpacity: number; // 0..100
  selectedLinkNo: number | null;
  onSelectLink?: (linkNo: number | null) => void;
  showLabels: boolean;
  showDimensions: boolean;
  showTrajectory: boolean;
  trajectory: Vec2[];
  zoom: number;
}

const GroundSymbol: React.FC<{ x: number; y: number; angleDeg?: number; label?: string; showLabel?: boolean }> = ({
  x,
  y,
  angleDeg = 0,
  label = '1',
  showLabel = true,
}) => (
  <g transform={`translate(${x},${y}) rotate(${angleDeg})`}>
    <line x1="-11" y1="8" x2="11" y2="8" stroke="#0284c7" strokeWidth="2.5" />
    <line x1="-9" y1="8" x2="-13" y2="14" stroke="#0284c7" strokeWidth="1.6" />
    <line x1="-3" y1="8" x2="-7" y2="14" stroke="#0284c7" strokeWidth="1.6" />
    <line x1="3" y1="8" x2="-1" y2="14" stroke="#0284c7" strokeWidth="1.6" />
    <line x1="9" y1="8" x2="5" y2="14" stroke="#0284c7" strokeWidth="1.6" />
    {showLabel && (
      <text x="14" y="12" className="fill-sky-600 text-[10px] font-bold dark:fill-sky-400">
        {label}
      </text>
    )}
  </g>
);

const RevolutePin: React.FC<{ x: number; y: number; ternary?: boolean; active?: boolean }> = ({
  x,
  y,
  ternary = false,
  active = false,
}) => (
  <g>
    {ternary && <circle cx={x} cy={y} r="9" fill="none" stroke="#dc2626" strokeWidth="2" strokeDasharray="3 2" />}
    <circle
      cx={x}
      cy={y}
      r="4.8"
      fill={active ? '#fbbf24' : '#ffffff'}
      stroke={ternary ? '#dc2626' : '#0f172a'}
      strokeWidth="2.2"
    />
  </g>
);

const LinkBadge: React.FC<{
  x: number;
  y: number;
  num: number;
  highlighted?: boolean;
  onClick?: () => void;
}> = ({ x, y, num, highlighted, onClick }) => (
  <g onClick={onClick} style={{ cursor: onClick ? 'pointer' : 'default' }}>
    <circle
      cx={x}
      cy={y}
      r="9"
      fill={highlighted ? '#f59e0b' : '#0f172a'}
      stroke="#ffffff"
      strokeWidth="1.5"
    />
    <text x={x} y={y + 3.5} textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="700">
      {num}
    </text>
  </g>
);

function mapWorld(id: RealWorldMechanismId): { ox: number; oy: number; scale: number } {
  switch (id) {
    case 'bonnet-opening':
      return { ox: 250, oy: 270, scale: 0.72 };
    case 'door-damper':
      return { ox: 215, oy: 120, scale: 1.05 };
    case 'hydraulic-front-loader':
      return { ox: 145, oy: 315, scale: 1.05 };
    case 'sliding-arm-door':
      return { ox: 155, oy: 95, scale: 1.0 };
    case 'elliptical-machine':
      return { ox: 125, oy: 315, scale: 0.92 };
    case 'adaptive-motion-trainer':
      return { ox: 145, oy: 335, scale: 0.92 };
  }
}

export const RealWorldMechanismCanvas: React.FC<CanvasProps> = ({
  solved,
  mode,
  machineOpacity,
  selectedLinkNo,
  onSelectLink,
  showLabels,
  showDimensions,
  showTrajectory,
  trajectory,
  zoom,
}) => {
  const { ox, oy, scale } = mapWorld(solved.id);
  const px = (v: Vec2) => ox + v.x * scale;
  const py = (v: Vec2) => oy - v.y * scale;
  const showMachine = mode === 'machine' || mode === 'combined';
  const showSkeleton = mode === 'skeleton' || mode === 'combined';
  const op = mode === 'machine' ? 1 : machineOpacity / 100;

  const isHl = (n: number) => selectedLinkNo === n;
  const mid = (a: Vec2, b: Vec2): Vec2 => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });

  const trajPts = trajectory.map((pt) => `${px(pt).toFixed(1)},${py(pt).toFixed(1)}`).join(' ');

  return (
    <div className="relative w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
      <svg viewBox="0 0 600 380" className="h-[340px] w-full sm:h-[380px]" role="img" aria-label={solved.id}>
        <defs>
          <pattern id="engGrid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(148,163,184,0.16)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="600" height="380" fill="url(#engGrid)" />

        <g transform={`translate(300,190) scale(${zoom}) translate(-300,-190)`}>
          {/* Trajectory trace behind foreground */}
          {showTrajectory && trajPts && (
            <polyline points={trajPts} fill="none" stroke="#f59e0b" strokeWidth="2.2" strokeDasharray="5 3" />
          )}

          {/* ================= A. AUTOMOBILE BONNET ================= */}
          {solved.id === 'bonnet-opening' && (() => {
            const st = solved.state;
            const o2 = { x: px(st.O2), y: py(st.O2) };
            const o4 = { x: px(st.O4), y: py(st.O4) };
            const a = { x: px(st.A), y: py(st.A) };
            const b = { x: px(st.B), y: py(st.B) };
            const tip = { x: px(st.bonnetFrontTip), y: py(st.bonnetFrontTip) };
            const tail = { x: px(st.bonnetRearTail), y: py(st.bonnetRearTail) };
            const th3Rad = Math.atan2(b.y - a.y, b.x - a.x);
            const nx = -Math.sin(th3Rad) * 10;
            const ny = Math.cos(th3Rad) * 10;

            return (
              <g>
                {showMachine && (
                  <g opacity={op}>
                    {/* Car body fender & windshield sill */}
                    <path
                      d={`M 35 ${o2.y + 42} L 35 ${o2.y + 6} L ${o2.x - 15} ${o2.y + 2} L ${o4.x + 28} ${o4.y + 2} L ${o4.x + 85} ${o4.y - 42} L 540 ${o4.y - 44} L 540 ${o4.y + 42} Z`}
                      fill="#1e3a8a"
                      fillOpacity={0.18}
                      stroke={isHl(1) ? '#f59e0b' : '#334155'}
                      strokeWidth={isHl(1) ? 3.5 : 2}
                    />
                    <rect x={o2.x - 24} y={o2.y - 8} width={o4.x - o2.x + 48} height={22} rx={5} fill="#475569" />
                    {/* Mechanical arms 2 & 4 */}
                    <line x1={o2.x} y1={o2.y} x2={a.x} y2={a.y} stroke={isHl(2) ? '#f59e0b' : '#64748b'} strokeWidth={10} strokeLinecap="round" />
                    <line x1={o4.x} y1={o4.y} x2={b.x} y2={b.y} stroke={isHl(4) ? '#f59e0b' : '#64748b'} strokeWidth={9} strokeLinecap="round" />
                    {/* Rigid Automobile Bonnet Sheet Metal Panel (Link 3) */}
                    <polygon
                      points={`${tip.x},${tip.y} ${tail.x},${tail.y} ${tail.x + nx * 1.4},${tail.y + ny * 1.4} ${tip.x + nx * 0.9},${tip.y + ny * 0.9}`}
                      fill="#0284c7"
                      fillOpacity={0.78}
                      stroke={isHl(3) ? '#f59e0b' : '#0f172a'}
                      strokeWidth={isHl(3) ? 3.5 : 2}
                    />
                    <circle cx={tip.x} cy={tip.y} r="5" fill="#f59e0b" stroke="#ffffff" strokeWidth="1.5" />
                  </g>
                )}

                {showSkeleton && (
                  <g>
                    <line x1={o2.x} y1={o2.y} x2={o4.x} y2={o4.y} stroke="#0284c7" strokeWidth="3" strokeDasharray="5 3" />
                    <line x1={o2.x} y1={o2.y} x2={a.x} y2={a.y} stroke={isHl(2) ? '#f59e0b' : '#2563eb'} strokeWidth="4.5" strokeLinecap="round" />
                    <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={isHl(3) ? '#f59e0b' : '#059669'} strokeWidth="4.5" strokeLinecap="round" />
                    <line x1={a.x} y1={a.y} x2={tip.x} y2={tip.y} stroke="#059669" strokeWidth="2.5" strokeDasharray="3 2" />
                    <line x1={o4.x} y1={o4.y} x2={b.x} y2={b.y} stroke={isHl(4) ? '#f59e0b' : '#d97706'} strokeWidth="4.5" strokeLinecap="round" />
                    <GroundSymbol x={o2.x} y={o2.y} showLabel={showLabels} />
                    <GroundSymbol x={o4.x} y={o4.y} showLabel={showLabels} />
                    <RevolutePin x={o2.x} y={o2.y} active={isHl(2)} />
                    <RevolutePin x={o4.x} y={o4.y} active={isHl(4)} />
                    <RevolutePin x={a.x} y={a.y} />
                    <RevolutePin x={b.x} y={b.y} />
                    {showLabels && (
                      <>
                        <LinkBadge x={(o2.x + o4.x) / 2} y={o2.y + 22} num={1} highlighted={isHl(1)} onClick={() => onSelectLink?.(1)} />
                        <LinkBadge x={(o2.x + a.x) / 2 - 14} y={(o2.y + a.y) / 2} num={2} highlighted={isHl(2)} onClick={() => onSelectLink?.(2)} />
                        <LinkBadge x={(a.x + b.x) / 2} y={(a.y + b.y) / 2 - 15} num={3} highlighted={isHl(3)} onClick={() => onSelectLink?.(3)} />
                        <LinkBadge x={(o4.x + b.x) / 2 + 14} y={(o4.y + b.y) / 2} num={4} highlighted={isHl(4)} onClick={() => onSelectLink?.(4)} />
                        <text x={tip.x - 10} y={tip.y - 12} className="fill-amber-600 text-[10px] font-bold">Nose Point P</text>
                      </>
                    )}
                  </g>
                )}
              </g>
            );
          })()}

          {/* ================= B. DOOR DAMPER (OVERHEAD) ================= */}
          {solved.id === 'door-damper' && (() => {
            const st = solved.state;
            const o2 = { x: px(st.O2), y: py(st.O2) };
            const o4 = { x: px(st.O4), y: py(st.O4) };
            const a = { x: px(st.A), y: py(st.A) };
            const b = { x: px(st.B), y: py(st.B) };
            const dtip = { x: px(st.doorTip), y: py(st.doorTip) };
            const dAng = Math.atan2(dtip.y - o2.y, dtip.x - o2.x);
            const dnx = -Math.sin(dAng) * 7;
            const dny = Math.cos(dAng) * 7;

            return (
              <g>
                {showMachine && (
                  <g opacity={op}>
                    {/* Overhead corridor wall & door stop frame */}
                    <rect x={o2.x - 14} y={o2.y - 95} width="14" height="95" fill="#475569" />
                    <rect x={o2.x - 14} y={o2.y + 8} width="14" height="245" fill="#cbd5e1" stroke="#64748b" strokeDasharray="4 4" />
                    <text x={o2.x + 8} y={o2.y + 240} className="fill-slate-400 text-[10px] font-semibold">Closed Wall Line (-90°)</text>
                    {/* Rotary Damper Housing at O4 */}
                    <rect x={o4.x - 20} y={o4.y - 16} width="40" height="32" rx="6" fill="#0f4c81" stroke={isHl(1) ? '#f59e0b' : '#0f172a'} strokeWidth="2" />
                    {/* Door Leaf (Link 2) */}
                    <polygon
                      points={`${o2.x - dnx},${o2.y - dny} ${dtip.x - dnx},${dtip.y - dny} ${dtip.x + dnx},${dtip.y + dny} ${o2.x + dnx},${o2.y + dny}`}
                      fill="#b45309"
                      fillOpacity={0.75}
                      stroke={isHl(2) ? '#f59e0b' : '#451a03'}
                      strokeWidth={isHl(2) ? 3.5 : 2}
                    />
                    {/* Damper Arm 4 & Connecting Arm 3 */}
                    <line x1={o4.x} y1={o4.y} x2={b.x} y2={b.y} stroke={isHl(4) ? '#f59e0b' : '#64748b'} strokeWidth="8" strokeLinecap="round" />
                    <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={isHl(3) ? '#f59e0b' : '#94a3b8'} strokeWidth="7" strokeLinecap="round" />
                  </g>
                )}

                {showSkeleton && (
                  <g>
                    <line x1={o2.x} y1={o2.y} x2={o4.x} y2={o4.y} stroke="#0284c7" strokeWidth="2.5" strokeDasharray="4 3" />
                    <line x1={o2.x} y1={o2.y} x2={dtip.x} y2={dtip.y} stroke={isHl(2) ? '#f59e0b' : '#2563eb'} strokeWidth="4.5" strokeLinecap="round" />
                    <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={isHl(3) ? '#f59e0b' : '#059669'} strokeWidth="4.5" strokeLinecap="round" />
                    <line x1={o4.x} y1={o4.y} x2={b.x} y2={b.y} stroke={isHl(4) ? '#f59e0b' : '#d97706'} strokeWidth="4.5" strokeLinecap="round" />
                    <GroundSymbol x={o2.x} y={o2.y} angleDeg={90} showLabel={showLabels} />
                    <GroundSymbol x={o4.x} y={o4.y} angleDeg={90} showLabel={showLabels} />
                    <RevolutePin x={o2.x} y={o2.y} />
                    <RevolutePin x={o4.x} y={o4.y} />
                    <RevolutePin x={a.x} y={a.y} />
                    <RevolutePin x={b.x} y={b.y} />
                    {showLabels && (
                      <>
                        <LinkBadge x={o4.x - 24} y={o4.y - 20} num={1} highlighted={isHl(1)} onClick={() => onSelectLink?.(1)} />
                        <LinkBadge x={(o2.x + dtip.x) / 2} y={(o2.y + dtip.y) / 2 - 14} num={2} highlighted={isHl(2)} onClick={() => onSelectLink?.(2)} />
                        <LinkBadge x={(a.x + b.x) / 2 + 12} y={(a.y + b.y) / 2} num={3} highlighted={isHl(3)} onClick={() => onSelectLink?.(3)} />
                        <LinkBadge x={(o4.x + b.x) / 2 - 12} y={(o4.y + b.y) / 2} num={4} highlighted={isHl(4)} onClick={() => onSelectLink?.(4)} />
                      </>
                    )}
                  </g>
                )}
              </g>
            );
          })()}

          {/* ================= C. HYDRAULIC FRONT LOADER (9 LINKS) ================= */}
          {solved.id === 'hydraulic-front-loader' && (() => {
            const st = solved.state;
            const ob = { x: px(st.O_boom), y: py(st.O_boom) };
            const ol = { x: px(st.O_lift), y: py(st.O_lift) };
            const pl = { x: px(st.P_liftLug), y: py(st.P_liftLug) };
            const pt = { x: px(st.P_tiltBase), y: py(st.P_tiltBase) };
            const pr = { x: px(st.P_rockerPivot), y: py(st.P_rockerPivot) };
            const kk = { x: px(st.K_678), y: py(st.K_678) };
            const tt = { x: px(st.T_boomTip), y: py(st.T_boomTip) };
            const bb = { x: px(st.B_bucketLug), y: py(st.B_bucketLug) };
            const se = { x: px(st.shovelEdge), y: py(st.shovelEdge) };
            const sh = { x: px(st.shovelHeel), y: py(st.shovelHeel) };
            const mLift = mid(ol, pl);
            const mTilt = mid(pt, kk);

            return (
              <g>
                {showMachine && (
                  <g opacity={op}>
                    {/* Ground level */}
                    <line x1="20" y1="322" x2="580" y2="322" stroke="#94a3b8" strokeWidth="2" strokeDasharray="6 4" />
                    {/* Tractor Frame Body (Link 1) */}
                    <polygon
                      points={`${ob.x - 95},${ob.y - 10} ${ob.x + 15},${ob.y - 12} ${ob.x + 28},${ol.y + 42} ${ob.x - 105},${ol.y + 42}`}
                      fill="#1d4ed8"
                      fillOpacity={0.78}
                      stroke={isHl(1) ? '#f59e0b' : '#0f172a'}
                      strokeWidth="2"
                    />
                    {/* Tractor Rear & Front Wheels */}
                    <circle cx={ob.x - 68} cy="284" r="38" fill="#1e293b" stroke="#475569" strokeWidth="6" />
                    <circle cx={ob.x - 68} cy="284" r="14" fill="#cbd5e1" />
                    <circle cx={ol.x + 24} cy="296" r="25" fill="#1e293b" stroke="#475569" strokeWidth="5" />
                    <circle cx={ol.x + 24} cy="296" r="9" fill="#cbd5e1" />
                    {/* Lift Cylinder Barrel 2 & Chrome Rod 3 */}
                    <line x1={ol.x} y1={ol.y} x2={mLift.x + (pl.x - ol.x) * 0.08} y2={mLift.y + (pl.y - ol.y) * 0.08} stroke={isHl(2) ? '#f59e0b' : '#1e293b'} strokeWidth="11" strokeLinecap="round" />
                    <line x1={mLift.x} y1={mLift.y} x2={pl.x} y2={pl.y} stroke={isHl(3) ? '#f59e0b' : '#cbd5e1'} strokeWidth="5.5" strokeLinecap="round" />
                    {/* Main Heavy Boom Casting (Link 4) */}
                    <polygon
                      points={`${ob.x - 6},${ob.y - 8} ${pt.x},${pt.y - 8} ${tt.x},${tt.y - 6} ${tt.x},${tt.y + 6} ${pr.x},${pr.y + 8} ${pl.x},${pl.y + 8} ${ob.x - 6},${ob.y + 10}`}
                      fill="#2563eb"
                      fillOpacity={0.85}
                      stroke={isHl(4) ? '#f59e0b' : '#0f172a'}
                      strokeWidth={isHl(4) ? 3 : 1.8}
                    />
                    {/* Tilt Cylinder 5 & Rod 6 */}
                    <line x1={pt.x} y1={pt.y} x2={mTilt.x} y2={mTilt.y} stroke={isHl(5) ? '#f59e0b' : '#1e293b'} strokeWidth="9" strokeLinecap="round" />
                    <line x1={mTilt.x} y1={mTilt.y} x2={kk.x} y2={kk.y} stroke={isHl(6) ? '#f59e0b' : '#cbd5e1'} strokeWidth="4.5" strokeLinecap="round" />
                    {/* Rocker 7 & Push Link 8 */}
                    <line x1={pr.x} y1={pr.y} x2={kk.x} y2={kk.y} stroke={isHl(7) ? '#f59e0b' : '#475569'} strokeWidth="8" strokeLinecap="round" />
                    <line x1={kk.x} y1={kk.y} x2={bb.x} y2={bb.y} stroke={isHl(8) ? '#f59e0b' : '#64748b'} strokeWidth="7" strokeLinecap="round" />
                    {/* Heavy Shovel Bucket (Link 9) */}
                    <polygon
                      points={`${tt.x},${tt.y} ${se.x},${se.y} ${sh.x},${sh.y} ${bb.x},${bb.y}`}
                      fill="#eab308"
                      fillOpacity={0.85}
                      stroke={isHl(9) ? '#dc2626' : '#713f12'}
                      strokeWidth="2.5"
                    />
                  </g>
                )}

                {showSkeleton && (
                  <g>
                    <line x1={ob.x} y1={ob.y} x2={ol.x} y2={ol.y} stroke="#0284c7" strokeWidth="2.5" strokeDasharray="4 3" />
                    <line x1={ol.x} y1={ol.y} x2={mLift.x} y2={mLift.y} stroke={isHl(2) ? '#f59e0b' : '#0f172a'} strokeWidth="5.5" />
                    <line x1={mLift.x} y1={mLift.y} x2={pl.x} y2={pl.y} stroke={isHl(3) ? '#f59e0b' : '#38bdf8'} strokeWidth="3" />
                    <polygon
                      points={`${ob.x},${ob.y} ${pt.x},${pt.y} ${tt.x},${tt.y} ${pr.x},${pr.y} ${pl.x},${pl.y}`}
                      fill="#38bdf8"
                      fillOpacity={0.18}
                      stroke={isHl(4) ? '#f59e0b' : '#2563eb'}
                      strokeWidth="3"
                    />
                    <line x1={pt.x} y1={pt.y} x2={mTilt.x} y2={mTilt.y} stroke={isHl(5) ? '#f59e0b' : '#0f172a'} strokeWidth="5" />
                    <line x1={mTilt.x} y1={mTilt.y} x2={kk.x} y2={kk.y} stroke={isHl(6) ? '#f59e0b' : '#38bdf8'} strokeWidth="3" />
                    <line x1={pr.x} y1={pr.y} x2={kk.x} y2={kk.y} stroke={isHl(7) ? '#f59e0b' : '#059669'} strokeWidth="4" />
                    <line x1={kk.x} y1={kk.y} x2={bb.x} y2={bb.y} stroke={isHl(8) ? '#f59e0b' : '#d97706'} strokeWidth="4" />
                    <polygon points={`${tt.x},${tt.y} ${se.x},${se.y} ${bb.x},${bb.y}`} fill="#fbbf24" fillOpacity={0.25} stroke={isHl(9) ? '#dc2626' : '#d97706'} strokeWidth="3" />
                    <GroundSymbol x={ob.x} y={ob.y} angleDeg={90} showLabel={showLabels} />
                    <GroundSymbol x={ol.x} y={ol.y} angleDeg={90} showLabel={showLabels} />
                    {[ob, ol, pl, pt, pr, tt, bb].map((ptPin, i) => (
                      <RevolutePin key={i} x={ptPin.x} y={ptPin.y} />
                    ))}
                    <RevolutePin x={kk.x} y={kk.y} ternary />
                    {showLabels && (
                      <>
                        <LinkBadge x={ol.x - 16} y={ol.y} num={1} highlighted={isHl(1)} onClick={() => onSelectLink?.(1)} />
                        <LinkBadge x={(ol.x + mLift.x) / 2} y={ol.y + 14} num={2} highlighted={isHl(2)} onClick={() => onSelectLink?.(2)} />
                        <LinkBadge x={(mLift.x + pl.x) / 2} y={pl.y + 14} num={3} highlighted={isHl(3)} onClick={() => onSelectLink?.(3)} />
                        <LinkBadge x={(ob.x + pr.x) / 2} y={(ob.y + pr.y) / 2 - 14} num={4} highlighted={isHl(4)} onClick={() => onSelectLink?.(4)} />
                        <LinkBadge x={(pt.x + mTilt.x) / 2 + 12} y={(pt.y + mTilt.y) / 2 - 10} num={5} highlighted={isHl(5)} onClick={() => onSelectLink?.(5)} />
                        <LinkBadge x={(mTilt.x + kk.x) / 2 + 12} y={(mTilt.y + kk.y) / 2} num={6} highlighted={isHl(6)} onClick={() => onSelectLink?.(6)} />
                        <LinkBadge x={(pr.x + kk.x) / 2 - 14} y={(pr.y + kk.y) / 2} num={7} highlighted={isHl(7)} onClick={() => onSelectLink?.(7)} />
                        <LinkBadge x={(kk.x + bb.x) / 2 + 14} y={(kk.y + bb.y) / 2} num={8} highlighted={isHl(8)} onClick={() => onSelectLink?.(8)} />
                        <LinkBadge x={(tt.x + se.x) / 2 + 12} y={(tt.y + se.y) / 2 + 6} num={9} highlighted={isHl(9)} onClick={() => onSelectLink?.(9)} />
                        <text x={kk.x + 14} y={kk.y - 12} className="fill-rose-600 text-[10px] font-bold">Pin 6-7-8 (k=3)</text>
                      </>
                    )}
                  </g>
                )}
              </g>
            );
          })()}

          {/* ================= D. SLIDING-ARM DOOR MECHANISM (RRRP) ================= */}
          {solved.id === 'sliding-arm-door' && (() => {
            const st = solved.state;
            const o4 = { x: px(st.O4), y: py(st.O4) };
            const o2 = { x: px(st.O2), y: py(st.O2) };
            const sl = { x: px(st.A_slider), y: py(st.A_slider) };
            const dt = { x: px(st.doorTip), y: py(st.doorTip) };
            const dDeg = Math.atan2(dt.y - o4.y, dt.x - o4.x) * (180 / Math.PI);

            return (
              <g>
                {showMachine && (
                  <g opacity={op}>
                    {/* Top Corridor Wall Frame (Link 1) */}
                    <rect x="65" y={o4.y - 26} width="455" height="24" rx="4" fill="#475569" stroke={isHl(1) ? '#f59e0b' : '#1e293b'} strokeWidth="2" />
                    {/* Rotating Door Slab with Recessed Channel Track (Link 4) */}
                    <g transform={`translate(${o4.x},${o4.y}) rotate(${dDeg})`}>
                      <rect x="-4" y="-12" width={Math.hypot(dt.x - o4.x, dt.y - o4.y) + 8} height="24" rx="4" fill="#92400e" fillOpacity={0.82} stroke={isHl(4) ? '#f59e0b' : '#451a03'} strokeWidth="2" />
                      <rect x="18" y="-5" width={Math.hypot(dt.x - o4.x, dt.y - o4.y) - 28} height="10" rx="2" fill="#e2e8f0" />
                    </g>
                    {/* Steel Slider Shoe (Link 3) moving strictly inside Door Track */}
                    <g transform={`translate(${sl.x},${sl.y}) rotate(${dDeg})`}>
                      <rect x="-15" y="-9" width="30" height="18" rx="3" fill="#f59e0b" stroke={isHl(3) ? '#dc2626' : '#78350f'} strokeWidth="2" />
                    </g>
                    {/* Connecting Steel Arm (Link 2) */}
                    <line x1={o2.x} y1={o2.y} x2={sl.x} y2={sl.y} stroke={isHl(2) ? '#f59e0b' : '#64748b'} strokeWidth="8" strokeLinecap="round" />
                  </g>
                )}

                {showSkeleton && (
                  <g>
                    <line x1={o4.x} y1={o4.y} x2={o2.x} y2={o2.y} stroke="#0284c7" strokeWidth="2.5" strokeDasharray="5 3" />
                    <line x1={o4.x} y1={o4.y} x2={dt.x} y2={dt.y} stroke={isHl(4) ? '#f59e0b' : '#059669'} strokeWidth="4.5" strokeLinecap="round" />
                    <line x1={o2.x} y1={o2.y} x2={sl.x} y2={sl.y} stroke={isHl(2) ? '#f59e0b' : '#2563eb'} strokeWidth="4.5" strokeLinecap="round" />
                    <g transform={`translate(${sl.x},${sl.y}) rotate(${dDeg})`}>
                      <rect x="-13" y="-7.5" width="26" height="15" rx="2" fill="#ffffff" stroke="#d97706" strokeWidth="2.5" />
                    </g>
                    <GroundSymbol x={o4.x} y={o4.y} angleDeg={180} showLabel={showLabels} />
                    <GroundSymbol x={o2.x} y={o2.y} angleDeg={180} showLabel={showLabels} />
                    <RevolutePin x={o4.x} y={o4.y} />
                    <RevolutePin x={o2.x} y={o2.y} />
                    <RevolutePin x={sl.x} y={sl.y} />
                    {showLabels && (
                      <>
                        <LinkBadge x={(o4.x + o2.x) / 2} y={o4.y - 16} num={1} highlighted={isHl(1)} onClick={() => onSelectLink?.(1)} />
                        <LinkBadge x={(o2.x + sl.x) / 2 + 12} y={(o2.y + sl.y) / 2} num={2} highlighted={isHl(2)} onClick={() => onSelectLink?.(2)} />
                        <LinkBadge x={sl.x} y={sl.y - 18} num={3} highlighted={isHl(3)} onClick={() => onSelectLink?.(3)} />
                        <LinkBadge x={dt.x - 16} y={dt.y} num={4} highlighted={isHl(4)} onClick={() => onSelectLink?.(4)} />
                        {showDimensions && (
                          <text x={sl.x + 14} y={sl.y + 18} className="fill-amber-600 text-[10px] font-bold">
                            s = {st.sliderDistS.toFixed(1)} mm
                          </text>
                        )}
                      </>
                    )}
                  </g>
                )}
              </g>
            );
          })()}

          {/* ================= E. ELLIPTICAL MACHINE (PRECOR EFX) ================= */}
          {solved.id === 'elliptical-machine' && (() => {
            const st = solved.state;
            const o2 = { x: px(st.O2), y: py(st.O2) };
            const a = { x: px(st.A), y: py(st.A) };
            const b = { x: px(st.B_rollerCenter), y: py(st.B_rollerCenter) };
            const rc = { x: px(st.rollerContactPt), y: py(st.rollerContactPt) };
            const c = { x: px(st.C_couplerPin), y: py(st.C_couplerPin) };
            const d = { x: px(st.D_handleBottom), y: py(st.D_handleBottom) };
            const o6 = { x: px(st.O6_handlePivot), y: py(st.O6_handlePivot) };
            const grip = { x: px(st.handleTopGrip), y: py(st.handleTopGrip) };
            const fp = { x: px(st.footPadCenter), y: py(st.footPadCenter) };
            const rs = { x: px(st.rampStart), y: py(st.rampStart) };
            const re = { x: px(st.rampEnd), y: py(st.rampEnd) };
            const barAng = Math.atan2(b.y - a.y, b.x - a.x) * (180 / Math.PI);

            return (
              <g>
                {showMachine && (
                  <g opacity={op}>
                    {/* Floor Rail, Rear Flywheel Housing & Console Mast (Link 1) */}
                    <line x1={o2.x - 40} y1="358" x2={o6.x + 35} y2="358" stroke={isHl(1) ? '#f59e0b' : '#475569'} strokeWidth="10" strokeLinecap="round" />
                    <path d={`M ${o6.x - 8} 358 L ${o6.x + 12} ${o6.y - 40} L ${o6.x - 32} ${o6.y - 68}`} fill="none" stroke="#94a3b8" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" />
                    <circle cx={o2.x} cy={o2.y} r="68" fill="#334155" fillOpacity={0.22} stroke="#475569" strokeWidth="2.5" />
                    {/* Inclined Ramp Guide Track */}
                    <line x1={rs.x} y1={rs.y + 5} x2={re.x} y2={re.y + 5} stroke="#1d4ed8" strokeWidth="12" strokeLinecap="round" />
                    {/* Crank 2 */}
                    <line x1={o2.x} y1={o2.y} x2={a.x} y2={a.y} stroke={isHl(2) ? '#f59e0b' : '#0284c7'} strokeWidth="9" strokeLinecap="round" />
                    {/* Foot Support Bar 3 & Black Ergonomic Footpad */}
                    <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={isHl(3) ? '#f59e0b' : '#64748b'} strokeWidth="8" strokeLinecap="round" />
                    <g transform={`translate(${fp.x},${fp.y}) rotate(${barAng})`}>
                      <rect x="-26" y="-8" width="52" height="14" rx="4" fill="#0f172a" />
                    </g>
                    {/* Roller Wheel 4 */}
                    <circle cx={b.x} cy={b.y} r={18 * scale} fill="#0284c7" fillOpacity={0.45} stroke={isHl(4) ? '#f59e0b' : '#0f172a'} strokeWidth="2.5" />
                    {/* Handlebar Link 6 & Connecting Link 5 */}
                    <line x1={c.x} y1={c.y} x2={d.x} y2={d.y} stroke={isHl(5) ? '#f59e0b' : '#475569'} strokeWidth="6" strokeLinecap="round" />
                    <line x1={d.x} y1={d.y} x2={grip.x} y2={grip.y} stroke={isHl(6) ? '#f59e0b' : '#334155'} strokeWidth="8" strokeLinecap="round" />
                  </g>
                )}

                {showSkeleton && (
                  <g>
                    <line x1={rs.x} y1={rs.y} x2={re.x} y2={re.y} stroke="#0284c7" strokeWidth="3.5" />
                    <line x1={o2.x} y1={o2.y} x2={a.x} y2={a.y} stroke={isHl(2) ? '#f59e0b' : '#2563eb'} strokeWidth="4.5" strokeLinecap="round" />
                    <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={isHl(3) ? '#f59e0b' : '#059669'} strokeWidth="4.5" strokeLinecap="round" />
                    <circle cx={b.x} cy={b.y} r={18 * scale} fill="none" stroke={isHl(4) ? '#f59e0b' : '#0284c7'} strokeWidth="2.5" />
                    <circle cx={rc.x} cy={rc.y} r="4" fill="#dc2626" />
                    <line x1={c.x} y1={c.y} x2={d.x} y2={d.y} stroke={isHl(5) ? '#f59e0b' : '#d97706'} strokeWidth="3.5" />
                    <line x1={d.x} y1={d.y} x2={grip.x} y2={grip.y} stroke={isHl(6) ? '#f59e0b' : '#7c3aed'} strokeWidth="4.5" strokeLinecap="round" />
                    <GroundSymbol x={o2.x} y={o2.y} showLabel={showLabels} />
                    <GroundSymbol x={o6.x} y={o6.y} angleDeg={-90} showLabel={showLabels} />
                    <RevolutePin x={o2.x} y={o2.y} />
                    <RevolutePin x={a.x} y={a.y} />
                    <RevolutePin x={b.x} y={b.y} />
                    <RevolutePin x={c.x} y={c.y} />
                    <RevolutePin x={d.x} y={d.y} />
                    <RevolutePin x={o6.x} y={o6.y} />
                    {showLabels && (
                      <>
                        <LinkBadge x={(rs.x + re.x) / 2} y={re.y + 18} num={1} highlighted={isHl(1)} onClick={() => onSelectLink?.(1)} />
                        <LinkBadge x={(o2.x + a.x) / 2 - 12} y={(o2.y + a.y) / 2} num={2} highlighted={isHl(2)} onClick={() => onSelectLink?.(2)} />
                        <LinkBadge x={fp.x} y={fp.y - 16} num={3} highlighted={isHl(3)} onClick={() => onSelectLink?.(3)} />
                        <LinkBadge x={b.x + 14} y={b.y - 18} num={4} highlighted={isHl(4)} onClick={() => onSelectLink?.(4)} />
                        <LinkBadge x={(c.x + d.x) / 2} y={(c.y + d.y) / 2 + 12} num={5} highlighted={isHl(5)} onClick={() => onSelectLink?.(5)} />
                        <LinkBadge x={(o6.x + d.x) / 2 + 12} y={(o6.y + d.y) / 2} num={6} highlighted={isHl(6)} onClick={() => onSelectLink?.(6)} />
                        <text x={rc.x + 8} y={rc.y + 14} className="fill-rose-600 text-[10px] font-bold">H(1,4) Contact</text>
                      </>
                    )}
                  </g>
                )}
              </g>
            );
          })()}

          {/* ================= F. ADAPTIVE MOTION TRAINER (PRECOR AMT 7-LINK) ================= */}
          {solved.id === 'adaptive-motion-trainer' && (() => {
            const st = solved.state;
            const o2 = { x: px(st.O2), y: py(st.O2) };
            const o4 = { x: px(st.O4), y: py(st.O4) };
            const a = { x: px(st.A_crankPin), y: py(st.A_crankPin) };
            const c = { x: px(st.C_rockerLeft), y: py(st.C_rockerLeft) };
            const d = { x: px(st.D_rockerRight), y: py(st.D_rockerRight) };
            const e = { x: px(st.E_pendulumBottom), y: py(st.E_pendulumBottom) };
            const f = { x: px(st.F_footEnd), y: py(st.F_footEnd) };
            const fp = { x: px(st.footPad), y: py(st.footPad) };
            const fAng = Math.atan2(f.y - e.y, f.x - e.x) * (180 / Math.PI);

            return (
              <g>
                {showMachine && (
                  <g opacity={op}>
                    {/* Machine Base Rail & Diagonal Upright Mast (Link 1) */}
                    <line x1={o2.x - 45} y1="358" x2="540" y2="358" stroke={isHl(1) ? '#f59e0b' : '#475569'} strokeWidth="10" strokeLinecap="round" />
                    <line x1={o2.x} y1="358" x2={o4.x} y2={o4.y} stroke="#94a3b8" strokeWidth="16" strokeLinecap="round" />
                    {/* Crank Wheel 2 & Rod 3 */}
                    <circle cx={o2.x} cy={o2.y} r="44" fill="#334155" fillOpacity={0.22} stroke="#475569" strokeWidth="2" />
                    <line x1={o2.x} y1={o2.y} x2={a.x} y2={a.y} stroke={isHl(2) ? '#f59e0b' : '#0284c7'} strokeWidth="8" strokeLinecap="round" />
                    <line x1={a.x} y1={a.y} x2={c.x} y2={c.y} stroke={isHl(3) ? '#f59e0b' : '#64748b'} strokeWidth="6" strokeLinecap="round" />
                    {/* Top Beam 4 & Pendulum Stride Arm 7 */}
                    <line x1={c.x} y1={c.y} x2={d.x} y2={d.y} stroke={isHl(4) ? '#f59e0b' : '#334155'} strokeWidth="10" strokeLinecap="round" />
                    <line x1={o4.x} y1={o4.y} x2={e.x} y2={e.y} stroke={isHl(7) ? '#f59e0b' : '#0ea5e9'} strokeWidth="9" strokeLinecap="round" />
                    {/* Hanging Strut 5 & Lower Foot Bar 6 + Footpad */}
                    <line x1={d.x} y1={d.y} x2={f.x} y2={f.y} stroke={isHl(5) ? '#f59e0b' : '#475569'} strokeWidth="6" strokeLinecap="round" />
                    <line x1={e.x} y1={e.y} x2={f.x} y2={f.y} stroke={isHl(6) ? '#f59e0b' : '#64748b'} strokeWidth="9" strokeLinecap="round" />
                    <g transform={`translate(${fp.x},${fp.y}) rotate(${fAng})`}>
                      <rect x="-26" y="-8" width="52" height="14" rx="4" fill="#0f172a" />
                    </g>
                  </g>
                )}

                {showSkeleton && (
                  <g>
                    <line x1={o2.x} y1={o2.y} x2={o4.x} y2={o4.y} stroke="#0284c7" strokeWidth="2.5" strokeDasharray="5 3" />
                    <line x1={o2.x} y1={o2.y} x2={a.x} y2={a.y} stroke={isHl(2) ? '#f59e0b' : '#2563eb'} strokeWidth="4.5" strokeLinecap="round" />
                    <line x1={a.x} y1={a.y} x2={c.x} y2={c.y} stroke={isHl(3) ? '#f59e0b' : '#059669'} strokeWidth="3.5" strokeLinecap="round" />
                    <line x1={c.x} y1={c.y} x2={d.x} y2={d.y} stroke={isHl(4) ? '#f59e0b' : '#d97706'} strokeWidth="4.5" strokeLinecap="round" />
                    <line x1={d.x} y1={d.y} x2={f.x} y2={f.y} stroke={isHl(5) ? '#f59e0b' : '#7c3aed'} strokeWidth="3.5" strokeLinecap="round" />
                    <line x1={e.x} y1={e.y} x2={f.x} y2={f.y} stroke={isHl(6) ? '#f59e0b' : '#059669'} strokeWidth="4.5" strokeLinecap="round" />
                    <line x1={o4.x} y1={o4.y} x2={e.x} y2={e.y} stroke={isHl(7) ? '#f59e0b' : '#0284c7'} strokeWidth="4" strokeLinecap="round" />
                    <GroundSymbol x={o2.x} y={o2.y} showLabel={showLabels} />
                    <GroundSymbol x={o4.x} y={o4.y} angleDeg={-35} showLabel={showLabels} />
                    {[o2, a, c, d, e, f].map((p, idx) => (
                      <RevolutePin key={idx} x={p.x} y={p.y} />
                    ))}
                    <RevolutePin x={o4.x} y={o4.y} ternary />
                    {showLabels && (
                      <>
                        <LinkBadge x={(o2.x + o4.x) / 2 - 14} y={(o2.y + o4.y) / 2} num={1} highlighted={isHl(1)} onClick={() => onSelectLink?.(1)} />
                        <LinkBadge x={a.x - 14} y={a.y} num={2} highlighted={isHl(2)} onClick={() => onSelectLink?.(2)} />
                        <LinkBadge x={(a.x + c.x) / 2 - 14} y={(a.y + c.y) / 2} num={3} highlighted={isHl(3)} onClick={() => onSelectLink?.(3)} />
                        <LinkBadge x={(o4.x + d.x) / 2} y={o4.y - 18} num={4} highlighted={isHl(4)} onClick={() => onSelectLink?.(4)} />
                        <LinkBadge x={(d.x + f.x) / 2 + 14} y={(d.y + f.y) / 2} num={5} highlighted={isHl(5)} onClick={() => onSelectLink?.(5)} />
                        <LinkBadge x={fp.x} y={fp.y + 18} num={6} highlighted={isHl(6)} onClick={() => onSelectLink?.(6)} />
                        <LinkBadge x={(o4.x + e.x) / 2 + 14} y={(o4.y + e.y) / 2 + 10} num={7} highlighted={isHl(7)} onClick={() => onSelectLink?.(7)} />
                        <text x={o4.x + 14} y={o4.y - 12} className="fill-rose-600 text-[10px] font-bold">Pin 1-4-7 (k=3)</text>
                      </>
                    )}
                  </g>
                )}
              </g>
            );
          })()}
        </g>
      </svg>
    </div>
  );
};
