import React, { useMemo, useState } from 'react';
import { SimulationShell } from '../../components/SimulationShell';
import { generateInvoluteToothProfile } from '../../solvers/unit5Solvers';
import { downloadCsv } from '../../utils/csvExport';

interface Props {
  isCompleted?: boolean;
  onMarkCompleted?: () => void;
}

export const InvoluteGearSim: React.FC<Props> = ({ isCompleted, onMarkCompleted }) => {
  const [moduleMm, setModuleMm] = useState(5);
  const [teeth, setTeeth] = useState(18);
  const [phiDeg, setPhiDeg] = useState(20);
  const [zoomTooth, setZoomTooth] = useState(false);

  const res = useMemo(
    () => generateInvoluteToothProfile({ moduleMm, teeth, pressureAngleDeg: phiDeg }),
    [moduleMm, teeth, phiDeg]
  );

  const scale = useMemo(() => {
    if (!res.valid) return 1;
    if (zoomTooth) return 120 / (moduleMm * 3.5);
    return 145 / Math.max(res.addendumRadiusMm, 20);
  }, [res, zoomTooth, moduleMm]);

  const cx = zoomTooth ? 80 : 200;
  const cy = 170;

  const gearPath = useMemo(() => {
    if (!res.valid) return '';
    return res.allTeethPolygons
      .map((poly) =>
        poly
          .map((p, i) => `${i === 0 ? 'M' : 'L'} ${(cx + p.x * scale).toFixed(2)} ${(cy - p.y * scale).toFixed(2)}`)
          .join(' ')
      )
      .join(' ') + ' Z';
  }, [res, cx, cy, scale]);

  const singleToothPath = useMemo(() => {
    if (!res.valid) return '';
    return (
      res.toothOutline
        .map((p, i) => `${i === 0 ? 'M' : 'L'} ${(cx + p.x * scale).toFixed(2)} ${(cy - p.y * scale).toFixed(2)}`)
        .join(' ') + ' Z'
    );
  }, [res, cx, cy, scale]);

  return (
    <SimulationShell
      id="u5-involute-gear"
      title="Involute Spur Gear Profile Generator"
      subtitle="Trace true involute tooth flanks from base circle R_b = R_p cos φ with addendum/dedendum & root check"
      equations={[
        'R_p = \\frac{m Z}{2}, \\quad R_b = R_p \\cos\\phi',
        'R_a = R_p + m, \\quad R_f = R_p - 1.25 m',
        '\\text{inv}(\\phi) = \\tan\\phi - \\phi',
      ]}
      warnings={res.warnings}
      onReset={() => {
        setModuleMm(5);
        setTeeth(18);
        setPhiDeg(20);
        setZoomTooth(false);
      }}
      onExportCsv={() =>
        downloadCsv(
          `involute_tooth_m${moduleMm}_z${teeth}.csv`,
          ['x_mm', 'y_mm'],
          res.toothOutline.map((p) => [p.x.toFixed(4), p.y.toFixed(4)])
        )
      }
      isCompleted={isCompleted}
      onMarkCompleted={onMarkCompleted}
      controls={
        <div className="space-y-3 text-xs">
          <label className="block">
            <span className="font-semibold">Module m: {moduleMm} mm</span>
            <input type="range" min={2} max={10} step={0.5} value={moduleMm} onChange={(e) => setModuleMm(Number(e.target.value))} className="mt-1 w-full" />
          </label>
          <label className="block">
            <span className="font-semibold">Number of Teeth Z: {teeth}</span>
            <input type="range" min={10} max={48} step={1} value={teeth} onChange={(e) => setTeeth(Number(e.target.value))} className="mt-1 w-full" />
          </label>
          <div>
            <span className="font-semibold">Pressure Angle φ</span>
            <div className="mt-1 flex gap-1.5">
              {[14.5, 20, 25].map((a) => (
                <button
                  key={a}
                  type="button"
                  onClick={() => setPhiDeg(a)}
                  className={`flex-1 rounded border py-1 font-bold ${
                    phiDeg === a ? 'border-brand-600 bg-brand-600 text-white' : 'border-slate-300 dark:border-slate-700'
                  }`}
                >
                  {a}°
                </button>
              ))}
            </div>
          </div>
          <label className="flex cursor-pointer items-center gap-2 font-semibold">
            <input type="checkbox" checked={zoomTooth} onChange={(e) => setZoomTooth(e.target.checked)} />
            Zoom onto Single Tooth Flank
          </label>
        </div>
      }
      visualization={
        <svg viewBox="0 0 400 340" className="h-80 w-full rounded-lg bg-slate-950">
          {res.valid && (
            <>
              <circle cx={cx} cy={cy} r={res.addendumRadiusMm * scale} fill="none" stroke="#475569" strokeDasharray="4 4" strokeWidth={1} />
              <circle cx={cx} cy={cy} r={res.pitchRadiusMm * scale} fill="none" stroke="#f59e0b" strokeDasharray="5 3" strokeWidth={1.3} />
              <circle cx={cx} cy={cy} r={res.baseRadiusMm * scale} fill="none" stroke="#22d3ee" strokeWidth={1.4} />
              <circle cx={cx} cy={cy} r={res.dedendumRadiusMm * scale} fill="none" stroke="#f43f5e" strokeDasharray="3 3" strokeWidth={1.1} />
              {zoomTooth ? (
                <path d={singleToothPath} fill="#38bdf8" fillOpacity={0.28} stroke="#38bdf8" strokeWidth={2} />
              ) : (
                <>
                  <circle cx={cx} cy={cy} r={res.dedendumRadiusMm * scale} fill="#0284c7" fillOpacity={0.18} />
                  <path d={gearPath} fill="#38bdf8" fillOpacity={0.25} stroke="#38bdf8" strokeWidth={1.4} />
                  <circle cx={cx} cy={cy} r={Math.max(4, res.dedendumRadiusMm * scale * 0.25)} fill="#0f172a" stroke="#94a3b8" strokeWidth={1.5} />
                </>
              )}
              <text x={12} y={20} fontSize={10} fill="#f59e0b">Pitch Circle (R_p = {res.pitchRadiusMm.toFixed(1)} mm)</text>
              <text x={12} y={34} fontSize={10} fill="#22d3ee">Base Circle (R_b = {res.baseRadiusMm.toFixed(1)} mm)</text>
              <text x={12} y={48} fontSize={10} fill="#f43f5e">Root Circle (R_f = {res.dedendumRadiusMm.toFixed(1)} mm)</text>
            </>
          )}
        </svg>
      }
      readout={
        <div className="grid grid-cols-2 gap-2 text-xs sm:grid-cols-4">
          <div className="rounded bg-slate-100 p-2 dark:bg-slate-800">
            <div className="text-slate-500">Pitch Radius R_p</div>
            <div className="font-mono font-bold">{res.pitchRadiusMm.toFixed(2)} mm</div>
          </div>
          <div className="rounded bg-slate-100 p-2 dark:bg-slate-800">
            <div className="text-slate-500">Base Radius R_b</div>
            <div className="font-mono font-bold text-cyan-700 dark:text-cyan-300">{res.baseRadiusMm.toFixed(2)} mm</div>
          </div>
          <div className="rounded bg-slate-100 p-2 dark:bg-slate-800">
            <div className="text-slate-500">Circular Pitch p</div>
            <div className="font-mono font-bold">{res.circularPitchMm.toFixed(2)} mm</div>
          </div>
          <div className="rounded bg-slate-100 p-2 dark:bg-slate-800">
            <div className="text-slate-500">Root vs Base</div>
            <div className={`font-mono font-bold ${res.dedendumRadiusMm < res.baseRadiusMm ? 'text-amber-600' : 'text-emerald-600'}`}>
              {res.dedendumRadiusMm < res.baseRadiusMm ? 'R_f < R_b (Fillet)' : 'R_f >= R_b (Pure Inv)'}
            </div>
          </div>
        </div>
      }
    />
  );
};
