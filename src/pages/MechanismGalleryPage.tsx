import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Pause, Play, Search } from 'lucide-react';
import { MathBlock } from '../components/MathBlock';
import {
  GalleryMechanism,
  MECHANISM_GALLERY,
  MechanismSector,
  MechanismVisualType,
} from '../data/mechanismGalleryData';

const SECTORS: ('ALL' | MechanismSector)[] = [
  'ALL',
  'Automotive',
  'Robotics',
  'Industrial Automation',
  'Manufacturing',
  'Agricultural Machinery',
  'Aerospace',
  'Medical Devices',
  'Consumer Products',
];

const MechanismAnimatedSvg: React.FC<{ type: MechanismVisualType; angleDeg: number }> = ({ type, angleDeg }) => {
  const rad = (angleDeg * Math.PI) / 180;

  if (type === 'fourbar') {
    const ax = 55 + 24 * Math.cos(rad);
    const ay = 75 - 24 * Math.sin(rad);
    const bx = 135 + 14 * Math.cos(rad * 0.8);
    const by = 45 - 12 * Math.sin(rad);
    return (
      <svg viewBox="0 0 200 110" className="h-28 w-full rounded bg-slate-950">
        <line x1={55} y1={75} x2={135} y2={85} stroke="#475569" strokeDasharray="4 2" strokeWidth={2} />
        <line x1={55} y1={75} x2={ax} y2={ay} stroke="#38bdf8" strokeWidth={3} />
        <line x1={ax} y1={ay} x2={bx} y2={by} stroke="#fbbf24" strokeWidth={3} />
        <line x1={135} y1={85} x2={bx} y2={by} stroke="#34d399" strokeWidth={3} />
        <circle cx={55} cy={75} r={3.5} fill="#fff" />
        <circle cx={135} cy={85} r={3.5} fill="#fff" />
        <circle cx={ax} cy={ay} r={3} fill="#fbbf24" />
        <circle cx={bx} cy={by} r={3} fill="#34d399" />
      </svg>
    );
  }

  if (type === 'slider-crank') {
    const r = 22;
    const l = 68;
    const cx = 50 + r * Math.cos(rad);
    const cy = 58 - r * Math.sin(rad);
    const sx = cx + Math.sqrt(Math.max(10, l * l - (cy - 58) ** 2));
    return (
      <svg viewBox="0 0 200 110" className="h-28 w-full rounded bg-slate-950">
        <line x1={40} y1={58} x2={175} y2={58} stroke="#334155" strokeDasharray="3 3" strokeWidth={1.5} />
        <line x1={50} y1={58} x2={cx} y2={cy} stroke="#38bdf8" strokeWidth={3} />
        <line x1={cx} y1={cy} x2={sx} y2={58} stroke="#fbbf24" strokeWidth={3} />
        <rect x={sx - 10} y={48} width={20} height={20} rx={2} fill="#34d399" />
        <circle cx={50} cy={58} r={3.5} fill="#fff" />
        <circle cx={cx} cy={cy} r={3} fill="#fbbf24" />
      </svg>
    );
  }

  if (type === 'cam') {
    const lift = 14 * (0.5 * (1 - Math.cos(rad)));
    return (
      <svg viewBox="0 0 200 110" className="h-28 w-full rounded bg-slate-950">
        <g transform={`rotate(${angleDeg} 80 65)`}>
          <ellipse cx={80} cy={58} rx={20} ry={28} fill="#0284c7" fillOpacity={0.35} stroke="#38bdf8" strokeWidth={2} />
        </g>
        <circle cx={80} cy={65} r={3} fill="#fff" />
        <circle cx={80} cy={38 - lift} r={6} fill="#fbbf24" />
        <rect x={76} y={10 - lift * 0.4} width={8} height={24} fill="#34d399" rx={1} />
      </svg>
    );
  }

  if (type === 'gear' || type === 'geneva-indexer') {
    return (
      <svg viewBox="0 0 200 110" className="h-28 w-full rounded bg-slate-950">
        <g transform={`rotate(${angleDeg} 72 55)`}>
          <circle cx={72} cy={55} r={24} fill="#0284c7" fillOpacity={0.25} stroke="#38bdf8" strokeWidth={2.5} strokeDasharray="5 3" />
          <line x1={72} y1={55} x2={96} y2={55} stroke="#38bdf8" strokeWidth={2} />
        </g>
        <g transform={`rotate(${-angleDeg * 0.75} 126 55)`}>
          <circle cx={126} cy={55} r={30} fill="#059669" fillOpacity={0.25} stroke="#34d399" strokeWidth={2.5} strokeDasharray="6 3" />
          <line x1={126} y1={55} x2={156} y2={55} stroke="#34d399" strokeWidth={2} />
        </g>
      </svg>
    );
  }

  if (type === 'universal') {
    return (
      <svg viewBox="0 0 200 110" className="h-28 w-full rounded bg-slate-950">
        <line x1={25} y1={42} x2={75} y2={42} stroke="#38bdf8" strokeWidth={4} />
        <line x1={75} y1={42} x2={130} y2={68} stroke="#fbbf24" strokeWidth={4} />
        <line x1={130} y1={68} x2={175} y2={68} stroke="#34d399" strokeWidth={4} />
        <circle cx={75} cy={42} r={7} fill="#0f172a" stroke="#fff" strokeWidth={2} />
        <circle cx={130} cy={68} r={7} fill="#0f172a" stroke="#fff" strokeWidth={2} />
        <circle cx={75 + 5 * Math.cos(rad)} cy={42 + 5 * Math.sin(rad)} r={2} fill="#fbbf24" />
      </svg>
    );
  }

  // toggle-scissor
  const dy = 12 * (0.5 * (1 - Math.cos(rad)));
  return (
    <svg viewBox="0 0 200 110" className="h-28 w-full rounded bg-slate-950">
      <line x1={45} y1={85} x2={100} y2={60 - dy} stroke="#38bdf8" strokeWidth={3} />
      <line x1={155} y1={85} x2={100} y2={60 - dy} stroke="#38bdf8" strokeWidth={3} />
      <line x1={100} y1={60 - dy} x2={60} y2={35 - dy * 1.4} stroke="#34d399" strokeWidth={3} />
      <line x1={100} y1={60 - dy} x2={140} y2={35 - dy * 1.4} stroke="#34d399" strokeWidth={3} />
      <circle cx={100} cy={60 - dy} r={4} fill="#fbbf24" />
    </svg>
  );
};

export const MechanismGalleryPage: React.FC = () => {
  const [sector, setSector] = useState<'ALL' | MechanismSector>('ALL');
  const [query, setQuery] = useState('');
  const [animate, setAnimate] = useState(true);
  const [angleDeg, setAngleDeg] = useState(0);
  const [revealedAns, setRevealedAns] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!animate) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setAngleDeg((a) => (a + 90 * dt) % 360);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [animate]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MECHANISM_GALLERY.filter((m) => {
      const okSec = sector === 'ALL' || m.sector === sector;
      const okQ =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.workingPrinciple.toLowerCase().includes(q) ||
        m.applications.some((a) => a.toLowerCase().includes(q));
      return okSec && okQ;
    });
  }, [sector, query]);

  return (
    <div className="space-y-6">
      <header className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="mb-1 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400">
              <Compass className="h-4 w-4" /> Real-Life Engineering Encyclopedia ({MECHANISM_GALLERY.length} Mechanisms)
            </div>
            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              Real-Life Mechanism Gallery (8 Industry Sectors)
            </h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Original animated kinematic diagrams, components, DOF checks, governing equations, and conceptual study questions across 32 mechanisms.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              to="/real-world-mechanisms"
              className="inline-flex items-center gap-1.5 rounded-lg bg-brand-600 px-3 py-2 text-xs font-bold text-white hover:bg-brand-700"
            >
              Real-World Applications Lab (6 Full Sims) <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={() => setAnimate((a) => !a)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-2 text-xs font-bold hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
            >
              {animate ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              {animate ? 'Pause Models' : 'Animate Models'}
            </button>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search mechanism, application, or principle..."
              className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-8 pr-3 text-xs dark:border-slate-700 dark:bg-slate-800"
            />
          </div>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5 text-xs">
          {SECTORS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSector(s)}
              className={`rounded-lg px-2.5 py-1.5 font-semibold ${
                sector === s
                  ? 'bg-brand-600 text-white'
                  : 'border border-slate-300 hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800'
              }`}
            >
              {s === 'ALL' ? `All (${MECHANISM_GALLERY.length})` : s}
            </button>
          ))}
        </div>
      </header>

      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((m: GalleryMechanism) => (
          <article
            key={m.id}
            className="flex flex-col justify-between space-y-3 rounded-xl border border-slate-200 bg-white p-5 text-xs shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded bg-brand-100 px-2 py-0.5 font-bold text-brand-700 dark:bg-brand-950 dark:text-brand-200">
                  {m.sector}
                </span>
                <span className="rounded bg-slate-100 px-2 py-0.5 font-mono font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                  {m.dof}
                </span>
              </div>
              <h2 className="text-base font-extrabold text-slate-900 dark:text-white">{m.name}</h2>

              <MechanismAnimatedSvg type={m.visualType} angleDeg={angleDeg} />

              <p className="leading-relaxed text-slate-700 dark:text-slate-300">
                <strong>Principle:</strong> {m.workingPrinciple}
              </p>
              <p className="text-slate-600 dark:text-slate-400">
                <strong>Components:</strong> {m.components.join(' • ')}
              </p>
              <div className="rounded bg-slate-50 px-3 py-2 dark:bg-slate-950/60">
                <MathBlock latex={m.equationLatex} displayMode={false} />
              </div>
              <p className="text-slate-600 dark:text-slate-400">
                <strong>Applications:</strong> {m.applications.join(', ')}
              </p>
            </div>

            <div className="space-y-2 border-t border-slate-200 pt-3 dark:border-slate-800">
              <div className="rounded-lg bg-amber-50/70 p-2.5 dark:bg-amber-950/30">
                <div className="flex items-start justify-between gap-2 font-semibold text-amber-950 dark:text-amber-200">
                  <span>Check: {m.conceptualQuestion}</span>
                  <button
                    type="button"
                    onClick={() => setRevealedAns((p) => ({ ...p, [m.id]: !p[m.id] }))}
                    className="shrink-0 font-bold text-brand-600 hover:underline dark:text-brand-400"
                  >
                    {revealedAns[m.id] ? 'Hide' : 'Answer'}
                  </button>
                </div>
                {revealedAns[m.id] && (
                  <p className="mt-1 text-slate-700 dark:text-slate-300">{m.conceptualAnswer}</p>
                )}
              </div>

              <div className="flex items-center justify-between pt-1">
                <span className="font-mono text-[11px] text-slate-500">{m.syllabusTopic}</span>
                <Link to={m.unitRoute} className="inline-flex items-center gap-1 font-bold text-brand-600 hover:underline dark:text-brand-400">
                  Study Unit <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
