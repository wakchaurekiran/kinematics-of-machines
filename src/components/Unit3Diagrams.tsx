import React from 'react';

export const Unit3Diagram: React.FC<{ topicId: string }> = ({ topicId }) => {
  if (topicId === 'u3-t1') {
    return (
      <svg viewBox="0 0 520 165" className="mx-auto w-full max-w-2xl" role="img" aria-label="Function, Path, and Motion Generation distinction">
        <g transform="translate(15,15)">
          <rect width="150" height="135" rx="8" className="fill-slate-50 stroke-slate-200 dark:fill-slate-950 dark:stroke-slate-700" />
          <text x="75" y="25" textAnchor="middle" className="fill-brand-700 text-xs font-bold dark:fill-brand-300">Function Generation</text>
          <path d="M 30 100 Q 75 45 120 55" className="fill-none stroke-brand-600" strokeWidth="3" />
          <text x="75" y="120" textAnchor="middle" className="fill-slate-600 text-[10px] dark:fill-slate-400">θ₄ = f(θ₂) Coordinated</text>
        </g>
        <g transform="translate(185,15)">
          <rect width="150" height="135" rx="8" className="fill-slate-50 stroke-slate-200 dark:fill-slate-950 dark:stroke-slate-700" />
          <text x="75" y="25" textAnchor="middle" className="fill-emerald-700 text-xs font-bold dark:fill-emerald-300">Path Generation</text>
          <path d="M 28 95 C 50 40, 100 40, 122 95 Z" className="fill-none stroke-emerald-600" strokeWidth="2.5" />
          <circle cx="75" cy="54" r="4" className="fill-rose-600" />
          <text x="75" y="120" textAnchor="middle" className="fill-slate-600 text-[10px] dark:fill-slate-400">Point P(x, y) Trajectory</text>
        </g>
        <g transform="translate(355,15)">
          <rect width="150" height="135" rx="8" className="fill-slate-50 stroke-slate-200 dark:fill-slate-950 dark:stroke-slate-700" />
          <text x="75" y="25" textAnchor="middle" className="fill-amber-700 text-xs font-bold dark:fill-amber-300">Motion (Body Guidance)</text>
          <line x1="25" y1="95" x2="60" y2="75" className="stroke-amber-600" strokeWidth="4" />
          <line x1="65" y1="70" x2="95" y2="42" className="stroke-amber-600" strokeWidth="4" />
          <line x1="98" y1="50" x2="128" y2="85" className="stroke-amber-600" strokeWidth="4" />
          <text x="75" y="120" textAnchor="middle" className="fill-slate-600 text-[10px] dark:fill-slate-400">Point P + Orientation θ₃</text>
        </g>
      </svg>
    );
  }
  if (topicId === 'u3-t2' || topicId === 'u3-t3') {
    return (
      <svg viewBox="0 0 520 165" className="mx-auto w-full max-w-2xl" role="img" aria-label="Three-position circumcentre bisector construction">
        <rect x="15" y="12" width="490" height="140" rx="10" className="fill-slate-50 stroke-slate-200 dark:fill-slate-950 dark:stroke-slate-700" />
        <circle cx="195" cy="118" r="65" className="fill-none stroke-brand-400" strokeDasharray="4 4" strokeWidth="1.5" />
        <line x1="138" y1="86" x2="195" y2="53" className="stroke-slate-400" strokeDasharray="2 2" />
        <line x1="195" y1="53" x2="255" y2="92" className="stroke-slate-400" strokeDasharray="2 2" />
        <circle cx="195" cy="118" r="5" className="fill-slate-900 dark:fill-white" />
        <circle cx="138" cy="86" r="4" className="fill-brand-600" />
        <circle cx="195" cy="53" r="4" className="fill-emerald-600" />
        <circle cx="255" cy="92" r="4" className="fill-amber-500" />
        <text x="204" y="122" className="fill-slate-800 text-xs font-bold dark:fill-slate-200">O₂ (Midnormal Intersection)</text>
        <text x="122" y="84" className="fill-brand-700 text-xs font-bold dark:fill-brand-300">A₁</text>
        <text x="195" y="45" textAnchor="middle" className="fill-emerald-700 text-xs font-bold dark:fill-emerald-300">A₂</text>
        <text x="263" y="95" className="fill-amber-700 text-xs font-bold dark:fill-amber-300">A₃</text>
      </svg>
    );
  }
  if (topicId === 'u3-t4') {
    return (
      <svg viewBox="0 0 520 165" className="mx-auto w-full max-w-2xl" role="img" aria-label="Freudenstein angle parameters">
        <rect x="15" y="12" width="490" height="140" rx="10" className="fill-slate-50 stroke-slate-200 dark:fill-slate-950 dark:stroke-slate-700" />
        <line x1="120" y1="120" x2="360" y2="120" className="stroke-slate-600" strokeWidth="3" />
        <line x1="120" y1="120" x2="175" y2="55" className="stroke-brand-600" strokeWidth="4.5" />
        <line x1="175" y1="55" x2="325" y2="48" className="stroke-emerald-600" strokeWidth="4.5" />
        <line x1="360" y1="120" x2="325" y2="48" className="stroke-amber-500" strokeWidth="4.5" />
        <text x="240" y="34" textAnchor="middle" className="fill-brand-700 text-xs font-bold dark:fill-brand-300">K₁ cos θ₄ − K₂ cos θ₂ + K₃ = cos(θ₂ − θ₄)</text>
        <text x="148" y="114" className="fill-brand-600 text-xs font-bold">θ₂</text>
        <text x="380" y="114" className="fill-amber-600 text-xs font-bold">θ₄</text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 520 165" className="mx-auto w-full max-w-2xl" role="img" aria-label="Chebyshev semicircle minimax spacing">
      <rect x="15" y="12" width="490" height="140" rx="10" className="fill-slate-50 stroke-slate-200 dark:fill-slate-950 dark:stroke-slate-700" />
      <path d="M 120 125 A 140 140 0 0 1 400 125" className="fill-brand-500/10 stroke-brand-600" strokeWidth="2.5" />
      <line x1="120" y1="125" x2="400" y2="125" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="2" />
      <circle cx="139" cy="125" r="4.5" className="fill-rose-600" />
      <circle cx="260" cy="125" r="4.5" className="fill-rose-600" />
      <circle cx="381" cy="125" r="4.5" className="fill-rose-600" />
      <line x1="139" y1="55" x2="139" y2="125" className="stroke-amber-500" strokeDasharray="3 2" />
      <line x1="260" y1="20" x2="260" y2="125" className="stroke-amber-500" strokeDasharray="3 2" />
      <line x1="381" y1="55" x2="381" y2="125" className="stroke-amber-500" strokeDasharray="3 2" />
      <text x="260" y="145" textAnchor="middle" className="fill-slate-700 text-xs font-bold dark:fill-slate-300">Chebyshev 3-Point Projection (Equalizes Peak Structural Error)</text>
    </svg>
  );
};
