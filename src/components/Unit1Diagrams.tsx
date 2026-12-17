import React from 'react';

interface DiagramProps {
  topicId: string;
}

export const Unit1Diagram: React.FC<DiagramProps> = ({ topicId }) => {
  if (topicId === 'u1-t1') {
    return (
      <svg viewBox="0 0 520 175" className="mx-auto w-full max-w-2xl" role="img" aria-label="Lower vs Higher Kinematic Pairs and Compliant Flexure">
        {/* Revolute Pair */}
        <g transform="translate(20,25)">
          <rect x="0" y="0" width="145" height="125" rx="8" className="fill-slate-50 stroke-slate-200 dark:fill-slate-950 dark:stroke-slate-700" />
          <line x1="25" y1="75" x2="72" y2="55" className="stroke-brand-600" strokeWidth="6" strokeLinecap="round" />
          <line x1="72" y1="55" x2="120" y2="80" className="stroke-emerald-600" strokeWidth="6" strokeLinecap="round" />
          <circle cx="72" cy="55" r="7" className="fill-white stroke-slate-900" strokeWidth="2.5" />
          <path d="M 60 35 A 16 16 0 0 1 85 35" className="fill-none stroke-amber-500" strokeWidth="2" markerEnd="url(#arrow)" />
          <text x="72" y="108" textAnchor="middle" className="fill-slate-800 text-[11px] font-bold dark:fill-slate-200">Revolute Pair (j₁ = 1, 1 DOF)</text>
        </g>

        {/* Higher Pair Cam-Follower */}
        <g transform="translate(185,25)">
          <rect x="0" y="0" width="150" height="125" rx="8" className="fill-slate-50 stroke-slate-200 dark:fill-slate-950 dark:stroke-slate-700" />
          <ellipse cx="62" cy="78" rx="34" ry="20" transform="rotate(-20 62 78)" className="fill-brand-500/20 stroke-brand-600" strokeWidth="2.5" />
          <line x1="92" y1="22" x2="92" y2="62" className="stroke-emerald-600" strokeWidth="5" strokeLinecap="round" />
          <circle cx="92" cy="62" r="4" className="fill-rose-600" />
          <text x="75" y="112" textAnchor="middle" className="fill-slate-800 text-[11px] font-bold dark:fill-slate-200">Higher Pair Point Contact (j₂ = 1)</text>
        </g>

        {/* Compliant Flexure */}
        <g transform="translate(355,25)">
          <rect x="0" y="0" width="145" height="125" rx="8" className="fill-slate-50 stroke-slate-200 dark:fill-slate-950 dark:stroke-slate-700" />
          <rect x="18" y="45" width="24" height="40" rx="3" className="fill-slate-700" />
          <path d="M 42 65 Q 72 65 96 48" className="fill-none stroke-amber-500" strokeWidth="3.5" />
          <rect x="96" y="34" width="28" height="28" rx="3" className="fill-emerald-600" />
          <text x="72" y="110" textAnchor="middle" className="fill-slate-800 text-[11px] font-bold dark:fill-slate-200">Compliant Living Hinge</text>
        </g>
      </svg>
    );
  }

  if (topicId === 'u1-t2') {
    return (
      <svg viewBox="0 0 520 170" className="mx-auto w-full max-w-2xl" role="img" aria-label="Coincident ternary joint and Gruebler mobility cases">
        {/* Binary vs Ternary Joint */}
        <g transform="translate(20,20)">
          <rect x="0" y="0" width="225" height="130" rx="8" className="fill-slate-50 stroke-slate-200 dark:fill-slate-950 dark:stroke-slate-700" />
          <line x1="35" y1="85" x2="110" y2="45" className="stroke-brand-600" strokeWidth="5" />
          <line x1="110" y1="45" x2="190" y2="75" className="stroke-emerald-600" strokeWidth="5" />
          <line x1="110" y1="45" x2="115" y2="100" className="stroke-amber-500" strokeWidth="5" />
          <circle cx="110" cy="45" r="7" className="fill-white stroke-rose-600" strokeWidth="2.5" />
          <text x="112" y="120" textAnchor="middle" className="fill-slate-800 text-[11px] font-bold dark:fill-slate-200">Ternary Pin (k = 3 links → j₁ = k − 1 = 2)</text>
        </g>
        {/* Parallelogram Exception */}
        <g transform="translate(265,20)">
          <rect x="0" y="0" width="235" height="130" rx="8" className="fill-slate-50 stroke-slate-200 dark:fill-slate-950 dark:stroke-slate-700" />
          <line x1="40" y1="92" x2="180" y2="92" className="stroke-slate-500" strokeWidth="3" strokeDasharray="4 3" />
          <line x1="40" y1="92" x2="65" y2="38" className="stroke-brand-600" strokeWidth="4" />
          <line x1="110" y1="92" x2="135" y2="38" className="stroke-brand-600" strokeWidth="4" />
          <line x1="180" y1="92" x2="205" y2="38" className="stroke-brand-600" strokeWidth="4" />
          <line x1="65" y1="38" x2="205" y2="38" className="stroke-emerald-600" strokeWidth="5" />
          <text x="117" y="118" textAnchor="middle" className="fill-slate-800 text-[11px] font-bold dark:fill-slate-200">Redundant Link Exception (M_formula = 0, Actual = 1)</text>
        </g>
      </svg>
    );
  }

  if (topicId === 'u1-t3') {
    return (
      <svg viewBox="0 0 520 170" className="mx-auto w-full max-w-2xl" role="img" aria-label="Four-bar Grashof inversions and notation">
        <rect x="15" y="15" width="490" height="140" rx="10" className="fill-slate-50 stroke-slate-200 dark:fill-slate-950 dark:stroke-slate-700" />
        <line x1="110" y1="125" x2="360" y2="125" className="stroke-slate-500" strokeDasharray="5 4" strokeWidth="2" />
        <line x1="110" y1="125" x2="145" y2="55" className="stroke-brand-600" strokeWidth="6" strokeLinecap="round" />
        <line x1="145" y1="55" x2="310" y2="42" className="stroke-emerald-600" strokeWidth="6" strokeLinecap="round" />
        <line x1="360" y1="125" x2="310" y2="42" className="stroke-amber-500" strokeWidth="6" strokeLinecap="round" />
        <circle cx="110" cy="125" r="6" className="fill-slate-900 dark:fill-white" />
        <circle cx="360" cy="125" r="6" className="fill-slate-900 dark:fill-white" />
        <circle cx="145" cy="55" r="5" className="fill-white stroke-slate-900" strokeWidth="2" />
        <circle cx="310" cy="42" r="5" className="fill-white stroke-slate-900" strokeWidth="2" />
        <text x="108" y="143" className="fill-slate-700 text-xs font-bold dark:fill-slate-300">O₂ (Ground L₁)</text>
        <text x="355" y="143" className="fill-slate-700 text-xs font-bold dark:fill-slate-300">O₄</text>
        <text x="115" y="85" className="fill-brand-700 text-xs font-bold dark:fill-brand-300">L₂ (s)</text>
        <text x="225" y="38" className="fill-emerald-700 text-xs font-bold dark:fill-emerald-300">Coupler L₃</text>
        <text x="342" y="88" className="fill-amber-700 text-xs font-bold dark:fill-amber-300">L₄</text>
      </svg>
    );
  }

  if (topicId === 'u1-t4') {
    return (
      <svg viewBox="0 0 520 165" className="mx-auto w-full max-w-2xl" role="img" aria-label="Quick-return extreme tangent geometry">
        <rect x="15" y="12" width="490" height="140" rx="10" className="fill-slate-50 stroke-slate-200 dark:fill-slate-950 dark:stroke-slate-700" />
        <circle cx="260" cy="65" r="38" className="fill-none stroke-slate-400" strokeWidth="1.5" />
        <line x1="260" y1="132" x2="180" y2="30" className="stroke-emerald-600" strokeWidth="4" />
        <line x1="260" y1="132" x2="340" y2="30" className="stroke-emerald-600" strokeWidth="4" />
        <line x1="260" y1="65" x2="230" y2="41" className="stroke-brand-600" strokeWidth="3.5" />
        <line x1="260" y1="65" x2="290" y2="41" className="stroke-brand-600" strokeWidth="3.5" />
        <circle cx="260" cy="132" r="5" className="fill-slate-900 dark:fill-white" />
        <circle cx="260" cy="65" r="5" className="fill-slate-900 dark:fill-white" />
        <text x="268" y="136" className="fill-slate-700 text-[11px] font-bold dark:fill-slate-300">A (Slotted Lever Pivot)</text>
        <text x="268" y="69" className="fill-slate-700 text-[11px] font-bold dark:fill-slate-300">C (Crank Centre)</text>
        <text x="260" y="24" textAnchor="middle" className="fill-rose-600 text-[11px] font-bold">Return Arc β | Cutting Arc α = 360° − β</text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 520 165" className="mx-auto w-full max-w-2xl" role="img" aria-label="Dead centre vs transmission angle diagram">
      <rect x="15" y="12" width="490" height="140" rx="10" className="fill-slate-50 stroke-slate-200 dark:fill-slate-950 dark:stroke-slate-700" />
      <line x1="80" y1="115" x2="180" y2="75" className="stroke-brand-600" strokeWidth="5" />
      <line x1="180" y1="75" x2="310" y2="40" className="stroke-emerald-600" strokeWidth="5" />
      <line x1="390" y1="115" x2="310" y2="40" className="stroke-amber-500" strokeWidth="5" />
      <path d="M 290 46 A 22 22 0 0 0 326 54" className="fill-none stroke-rose-600" strokeWidth="2.5" />
      <text x="310" y="28" textAnchor="middle" className="fill-rose-600 text-xs font-bold">γ (Optimal = 90°, Min ≥ 45°)</text>
      <circle cx="80" cy="115" r="5" className="fill-slate-900 dark:fill-white" />
      <circle cx="390" cy="115" r="5" className="fill-slate-900 dark:fill-white" />
    </svg>
  );
};
