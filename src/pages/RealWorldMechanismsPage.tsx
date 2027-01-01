import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Camera, ChevronRight, Compass, Cpu, Pause, Play } from 'lucide-react';
import { REAL_WORLD_MECHANISMS, RealWorldMechanismId } from '../content/realWorldMechanismsData';
import { useAnimationLoop } from '../hooks/useAnimationLoop';
import { RealWorldMechanismLab } from '../simulations/real-world/RealWorldMechanismLab';

const MechanismMiniThumb: React.FC<{ id: RealWorldMechanismId; phase: number }> = ({ id, phase }) => {
  const rad = (phase * Math.PI) / 180;
  const osc = Math.sin(rad);

  if (id === 'bonnet-opening') {
    const a2 = 1.9 - 0.55 * (0.5 + 0.5 * osc);
    const ax = 68 + 38 * Math.cos(a2);
    const ay = 78 - 38 * Math.sin(a2);
    const bx = 104 + 34 * Math.cos(a2 - 0.35);
    const by = 78 - 34 * Math.sin(a2 - 0.35);
    return (
      <svg viewBox="0 0 220 105" className="h-28 w-full rounded-lg bg-slate-950">
        <line x1="68" y1="78" x2="104" y2="78" stroke="#475569" strokeWidth="2.5" strokeDasharray="4 2" />
        <line x1="68" y1="78" x2={ax} y2={ay} stroke="#38bdf8" strokeWidth="3.5" />
        <line x1="104" y1="78" x2={bx} y2={by} stroke="#fbbf24" strokeWidth="3.5" />
        <line x1={ax - 35} y1={ay + 4} x2={bx + 18} y2={by - 2} stroke="#34d399" strokeWidth="5" strokeLinecap="round" />
        <circle cx="68" cy="78" r="3.5" fill="#fff" />
        <circle cx="104" cy="78" r="3.5" fill="#fff" />
      </svg>
    );
  }

  if (id === 'door-damper') {
    const dAng = (-90 + 100 * (0.5 + 0.5 * osc)) * (Math.PI / 180);
    const dx = 85 + 62 * Math.cos(dAng);
    const dy = 38 - 44 * Math.sin(dAng);
    return (
      <svg viewBox="0 0 220 105" className="h-28 w-full rounded-lg bg-slate-950">
        <rect x="76" y="10" width="8" height="84" fill="#334155" />
        <line x1="85" y1="38" x2={dx} y2={dy} stroke="#f59e0b" strokeWidth="5" strokeLinecap="round" />
        <line x1="62" y1="56" x2={(85 + dx) / 2 + 12} y2={(38 + dy) / 2 + 12} stroke="#38bdf8" strokeWidth="3" />
        <line x1={(85 + dx) / 2} y1={(38 + dy) / 2} x2={(85 + dx) / 2 + 12} y2={(38 + dy) / 2 + 12} stroke="#34d399" strokeWidth="3" />
        <circle cx="85" cy="38" r="3.5" fill="#fff" />
        <circle cx="62" cy="56" r="3.5" fill="#38bdf8" />
      </svg>
    );
  }

  if (id === 'hydraulic-front-loader') {
    const lift = 0.5 + 0.5 * osc;
    const bx = 148;
    const by = 66 - 38 * lift;
    return (
      <svg viewBox="0 0 220 105" className="h-28 w-full rounded-lg bg-slate-950">
        <rect x="28" y="54" width="38" height="24" rx="3" fill="#2563eb" />
        <circle cx="40" cy="84" r="12" fill="#64748b" />
        <circle cx="68" cy="86" r="8" fill="#64748b" />
        <line x1="58" y1="54" x2={bx} y2={by} stroke="#38bdf8" strokeWidth="5" strokeLinecap="round" />
        <line x1="62" y1="74" x2={100} y2={62 - 20 * lift} stroke="#94a3b8" strokeWidth="3.5" />
        <polygon points={`${bx},${by} ${bx + 26},${by + 8 - 10 * lift} ${bx + 12},${by + 20}`} fill="#fbbf24" />
      </svg>
    );
  }

  if (id === 'sliding-arm-door') {
    const open = (15 + 75 * (0.5 + 0.5 * osc)) * (Math.PI / 180);
    const tx = 58 + 100 * Math.cos(open);
    const ty = 22 + 70 * Math.sin(open);
    const sx = 58 + 56 * Math.cos(open);
    const sy = 22 + 39 * Math.sin(open);
    return (
      <svg viewBox="0 0 220 105" className="h-28 w-full rounded-lg bg-slate-950">
        <rect x="44" y="14" width="136" height="8" fill="#475569" />
        <line x1="58" y1="22" x2={tx} y2={ty} stroke="#34d399" strokeWidth="5" strokeLinecap="round" />
        <line x1="115" y1="22" x2={sx} y2={sy} stroke="#38bdf8" strokeWidth="3.5" strokeLinecap="round" />
        <rect x={sx - 6} y={sy - 5} width="12" height="10" rx="2" fill="#fbbf24" />
      </svg>
    );
  }

  if (id === 'elliptical-machine') {
    const cx = 62 + 16 * Math.cos(rad);
    const cy = 68 - 16 * Math.sin(rad);
    const rx = cx + 65;
    const ry = 74 - 16 * Math.cos(rad) * 0.25;
    return (
      <svg viewBox="0 0 220 105" className="h-28 w-full rounded-lg bg-slate-950">
        <line x1="110" y1="84" x2="175" y2="62" stroke="#2563eb" strokeWidth="4" />
        <line x1="62" y1="68" x2={cx} y2={cy} stroke="#38bdf8" strokeWidth="3.5" />
        <line x1={cx} y1={cy} x2={rx} y2={ry} stroke="#34d399" strokeWidth="3.5" />
        <circle cx={rx} cy={ry} r="6" fill="#0284c7" stroke="#fff" strokeWidth="1.5" />
        <line x1="158" y1="18" x2={145 + 10 * Math.cos(rad)} y2="80" stroke="#fbbf24" strokeWidth="3.5" strokeLinecap="round" />
      </svg>
    );
  }

  // adaptive-motion-trainer (2-DOF pendulum + step cycle)
  const cx = 64 + 12 * Math.cos(rad);
  const cy = 76 - 12 * Math.sin(rad);
  const pAng = -1.57 + 0.34 * Math.sin(rad);
  const px = 115 + 54 * Math.cos(pAng);
  const py = 24 - 54 * Math.sin(pAng);
  return (
    <svg viewBox="0 0 220 105" className="h-28 w-full rounded-lg bg-slate-950">
      <line x1="64" y1="76" x2="115" y2="24" stroke="#475569" strokeWidth="3" strokeDasharray="3 2" />
      <line x1="64" y1="76" x2={cx} y2={cy} stroke="#38bdf8" strokeWidth="3" />
      <line x1={cx} y1={cy} x2="88" y2={26 - 8 * Math.sin(rad)} stroke="#34d399" strokeWidth="2.5" />
      <line x1="88" y1={26 - 8 * Math.sin(rad)} x2="152" y2={22 + 8 * Math.sin(rad)} stroke="#fbbf24" strokeWidth="3.5" />
      <line x1="115" y1="24" x2={px} y2={py} stroke="#38bdf8" strokeWidth="3.5" />
      <line x1={px} y1={py} x2={px + 34} y2={py - 4} stroke="#34d399" strokeWidth="4" />
      <circle cx="115" cy="24" r="4" fill="#ef4444" />
    </svg>
  );
};

export const RealWorldMechanismsPage: React.FC = () => {
  const { mechanismId } = useParams<{ mechanismId?: string }>();
  const [animateThumbs, setAnimateThumbs] = useState(true);
  const [phase, setPhase] = useState(0);

  useAnimationLoop(animateThumbs && !mechanismId, (dt) => {
    setPhase((p) => (p + 85 * dt) % 360);
  });

  const activeDoc = mechanismId ? REAL_WORLD_MECHANISMS.find((m) => m.id === mechanismId) : undefined;

  if (activeDoc) {
    return (
      <div className="space-y-5">
        {/* Breadcrumb Bar */}
        <nav className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center gap-1.5 font-semibold text-slate-600 dark:text-slate-400">
            <Link to="/" className="hover:text-brand-600">KineLab</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link to="/mechanism-gallery" className="hover:text-brand-600">Mechanism Library</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link to="/real-world-mechanisms" className="hover:text-brand-600">Real-World Applications</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-bold text-slate-900 dark:text-white">{activeDoc.shortTitle}</span>
          </div>
          <Link
            to="/real-world-mechanisms"
            className="inline-flex items-center gap-1 font-bold text-brand-600 hover:underline dark:text-brand-400"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> All 6 Real-World Machines
          </Link>
        </nav>

        {/* Mechanism Switcher Strip */}
        <div className="flex flex-wrap gap-1.5">
          {REAL_WORLD_MECHANISMS.map((m) => (
            <Link
              key={m.id}
              to={`/real-world-mechanisms/${m.id}`}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                m.id === activeDoc.id
                  ? 'bg-brand-600 text-white'
                  : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              {m.shortTitle} (M={m.verifiedDof})
            </Link>
          ))}
        </div>

        <RealWorldMechanismLab doc={activeDoc} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-slate-500">
        <Link to="/" className="hover:text-brand-600">KineLab</Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link to="/mechanism-gallery" className="hover:text-brand-600">Mechanism Library</Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="font-bold text-slate-900 dark:text-white">Real-World Applications</span>
      </div>

      {/* Header */}
      <header className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="mb-1 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400">
              <Cpu className="h-4 w-4" /> KineLab → Mechanism Library → Real-World Applications
            </div>
            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              Real-World Mechanisms Interactive Simulation Laboratory
            </h1>
            <p className="mt-1.5 max-w-3xl text-sm text-slate-600 dark:text-slate-400">
              Six mathematically solved industrial &amp; biomechanical mechanisms (Figures 1.14–1.23) featuring synchronized{' '}
              <strong>Realistic Machine</strong>, <strong>Kinematic Skeleton</strong>, and <strong>Combined Overlay</strong>{' '}
              views, live velocity/acceleration charts, CSV export, and interactive Kutzbach experiments.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setAnimateThumbs((a) => !a)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-2 text-xs font-bold hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
            >
              {animateThumbs ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              {animateThumbs ? 'Pause Previews' : 'Animate Previews'}
            </button>
            <Link
              to="/mechanism-gallery"
              className="inline-flex items-center gap-1.5 rounded-lg border border-brand-300 bg-brand-50 px-3 py-2 text-xs font-bold text-brand-800 hover:bg-brand-100 dark:border-brand-800 dark:bg-brand-950/50 dark:text-brand-200"
            >
              <Compass className="h-4 w-4" /> 32-Mechanism Encyclopedia
            </Link>
          </div>
        </div>
      </header>

      {/* 6 Mechanism Cards */}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {REAL_WORLD_MECHANISMS.map((m) => (
          <article
            key={m.id}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-brand-500 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold">
                <span className="rounded bg-brand-100 px-2 py-0.5 text-brand-800 dark:bg-brand-950 dark:text-brand-200">
                  {m.category}
                </span>
                <span className="rounded bg-emerald-100 px-2 py-0.5 font-mono text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                  Verified DOF = {m.verifiedDof}
                </span>
              </div>

              <h2 className="text-base font-extrabold text-slate-900 dark:text-white">{m.name}</h2>
              <div className="grid grid-cols-2 gap-2">
                <div className="relative h-28 overflow-hidden rounded-lg border border-slate-200 bg-slate-100 dark:border-slate-700 dark:bg-slate-950">
                  <img
                    src={`./images/real-world-mechanisms/${m.id}-photo.jpg`}
                    alt={`Real-life hardware photograph of ${m.name}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-300 hover:scale-105"
                  />
                  <span className="absolute bottom-1 left-1 inline-flex items-center gap-1 rounded bg-slate-950/80 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-white">
                    <Camera className="h-2.5 w-2.5 text-brand-300" /> Real Hardware
                  </span>
                </div>
                <div className="relative h-28 overflow-hidden rounded-lg border border-slate-800 bg-slate-950">
                  <MechanismMiniThumb id={m.id} phase={phase} />
                  <span className="absolute bottom-1 left-1 rounded bg-brand-700/90 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-white">
                    Live Model
                  </span>
                </div>
              </div>

              <div className="space-y-1 text-xs">
                <div className="text-slate-500">{m.referenceLabel}</div>
                <div>
                  <strong>Joint Types:</strong> <span className="font-mono">{m.jointTypesSummary}</span>
                </div>
                <p className="line-clamp-2 text-slate-600 dark:text-slate-400">{m.realWorldApplication}</p>
              </div>
            </div>

            <Link
              to={`/real-world-mechanisms/${m.id}`}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-brand-700"
            >
              Launch Simulation <ArrowRight className="h-4 w-4" />
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
};
