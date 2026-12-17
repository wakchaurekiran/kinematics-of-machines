import React from 'react';

export const Unit2Diagram: React.FC<{ topicId: string }> = ({ topicId }) => {
  if (topicId === 'u2-t1') {
    return (
      <svg viewBox="0 0 520 170" className="mx-auto w-full max-w-2xl" role="img" aria-label="Complex vector loop closure equation">
        <rect x="15" y="12" width="490" height="145" rx="10" className="fill-slate-50 stroke-slate-200 dark:fill-slate-950 dark:stroke-slate-700" />
        <line x1="90" y1="125" x2="380" y2="125" className="stroke-slate-600" strokeWidth="3" />
        <line x1="90" y1="125" x2="145" y2="55" className="stroke-brand-600" strokeWidth="4.5" />
        <line x1="145" y1="55" x2="320" y2="45" className="stroke-emerald-600" strokeWidth="4.5" />
        <line x1="380" y1="125" x2="320" y2="45" className="stroke-amber-500" strokeWidth="4.5" />
        <text x="115" y="84" className="fill-brand-700 text-xs font-bold dark:fill-brand-300">R₂ (θ₂)</text>
        <text x="230" y="38" className="fill-emerald-700 text-xs font-bold dark:fill-emerald-300">R₃ (θ₃)</text>
        <text x="362" y="84" className="fill-amber-700 text-xs font-bold dark:fill-amber-300">R₄ (θ₄)</text>
        <text x="230" y="142" textAnchor="middle" className="fill-slate-700 text-xs font-bold dark:fill-slate-300">R₁ (θ₁ = 0°): R₂ + R₃ = R₁ + R₄</text>
      </svg>
    );
  }
  if (topicId === 'u2-t2') {
    return (
      <svg viewBox="0 0 520 170" className="mx-auto w-full max-w-2xl" role="img" aria-label="Velocity polygon vector closure">
        <rect x="15" y="12" width="490" height="145" rx="10" className="fill-slate-50 stroke-slate-200 dark:fill-slate-950 dark:stroke-slate-700" />
        <line x1="160" y1="125" x2="210" y2="42" className="stroke-brand-600" strokeWidth="3.5" />
        <line x1="210" y1="42" x2="345" y2="85" className="stroke-emerald-600" strokeWidth="3.5" />
        <line x1="160" y1="125" x2="345" y2="85" className="stroke-amber-500" strokeWidth="3.5" />
        <circle cx="160" cy="125" r="4" className="fill-slate-900 dark:fill-white" />
        <text x="145" y="132" className="fill-slate-800 text-xs font-bold dark:fill-slate-200">o (pole)</text>
        <text x="212" y="34" className="fill-brand-700 text-xs font-bold dark:fill-brand-300">a (V_A = ω₂ L₂)</text>
        <text x="352" y="88" className="fill-amber-700 text-xs font-bold dark:fill-amber-300">b (V_B = oa + ab)</text>
      </svg>
    );
  }
  if (topicId === 'u2-t3') {
    return (
      <svg viewBox="0 0 520 170" className="mx-auto w-full max-w-2xl" role="img" aria-label="Kennedy collinear instantaneous centres">
        <rect x="15" y="12" width="490" height="145" rx="10" className="fill-slate-50 stroke-slate-200 dark:fill-slate-950 dark:stroke-slate-700" />
        <line x1="70" y1="115" x2="450" y2="115" className="stroke-slate-400" strokeDasharray="4 4" strokeWidth="1.5" />
        <circle cx="110" cy="115" r="5" className="fill-brand-600" />
        <circle cx="240" cy="115" r="5" className="fill-amber-500" />
        <circle cx="400" cy="115" r="5" className="fill-emerald-600" />
        <text x="110" y="138" textAnchor="middle" className="fill-brand-700 text-xs font-bold dark:fill-brand-300">I₁₂</text>
        <text x="240" y="138" textAnchor="middle" className="fill-amber-700 text-xs font-bold dark:fill-amber-300">I₂₃ (ω₂ r₂ = ω₃ r₃)</text>
        <text x="400" y="138" textAnchor="middle" className="fill-emerald-700 text-xs font-bold dark:fill-emerald-300">I₁₃</text>
        <text x="260" y="55" textAnchor="middle" className="fill-slate-700 text-xs font-bold dark:fill-slate-300">Collinear Axis of Three Instantaneous Centres (Kennedy&apos;s Theorem)</text>
      </svg>
    );
  }
  if (topicId === 'u2-t4') {
    return (
      <svg viewBox="0 0 520 170" className="mx-auto w-full max-w-2xl" role="img" aria-label="Normal and tangential acceleration components">
        <rect x="15" y="12" width="490" height="145" rx="10" className="fill-slate-50 stroke-slate-200 dark:fill-slate-950 dark:stroke-slate-700" />
        <line x1="120" y1="130" x2="290" y2="55" className="stroke-slate-400" strokeDasharray="3 3" strokeWidth="2" />
        <line x1="290" y1="55" x2="215" y2="88" className="stroke-blue-600" strokeWidth="3.5" />
        <line x1="215" y1="88" x2="245" y2="140" className="stroke-rose-600" strokeWidth="3.5" />
        <line x1="290" y1="55" x2="245" y2="140" className="stroke-emerald-600" strokeWidth="3" />
        <text x="232" y="62" className="fill-blue-600 text-[11px] font-bold">aⁿ = ω² r (toward pivot)</text>
        <text x="150" y="122" className="fill-rose-600 text-[11px] font-bold">aᵗ = α r (⊥ link)</text>
        <text x="275" y="112" className="fill-emerald-600 text-[11px] font-bold">a_total</text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 520 170" className="mx-auto w-full max-w-2xl" role="img" aria-label="Coriolis 90 degree rotation rule">
      <rect x="15" y="12" width="490" height="145" rx="10" className="fill-slate-50 stroke-slate-200 dark:fill-slate-950 dark:stroke-slate-700" />
      <line x1="120" y1="120" x2="360" y2="75" className="stroke-brand-600" strokeWidth="6" strokeLinecap="round" />
      <circle cx="250" cy="95" r="7" className="fill-amber-500 stroke-slate-900" strokeWidth="2" />
      <line x1="250" y1="95" x2="325" y2="81" className="stroke-emerald-600" strokeWidth="3" />
      <line x1="250" y1="95" x2="236" y2="30" className="stroke-rose-600" strokeWidth="3.5" />
      <text x="330" y="84" className="fill-emerald-700 text-xs font-bold dark:fill-emerald-300">v_rel</text>
      <text x="244" y="34" className="fill-rose-600 text-xs font-bold">aᶜ = 2 v_rel ω (90° CCW in sense of ω)</text>
    </svg>
  );
};
