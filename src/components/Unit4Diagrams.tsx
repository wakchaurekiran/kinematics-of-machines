import React from 'react';

interface Props {
  topicId: string;
}

export const Unit4Diagram: React.FC<Props> = ({ topicId }) => {
  if (topicId === 'u4-t1') {
    return (
      <figure className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
        <svg viewBox="0 0 640 280" className="mx-auto w-full max-w-2xl text-slate-800 dark:text-slate-200">
          <defs>
            <marker id="u4arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor" />
            </marker>
          </defs>
          {/* Cam center */}
          <circle cx="210" cy="155" r="95" fill="none" stroke="#94a3b8" strokeDasharray="6 4" strokeWidth="1.5" />
          <circle cx="210" cy="155" r="72" fill="#e0f2fe" fillOpacity="0.45" stroke="#0284c7" strokeWidth="2" />
          {/* Cam lobe outline */}
          <path
            d="M 210 83 C 275 83, 305 110, 305 155 C 305 205, 255 232, 210 227 C 165 227, 138 196, 138 155 C 138 112, 165 83, 210 83 Z"
            fill="#0284c7"
            fillOpacity="0.14"
            stroke="#0369a1"
            strokeWidth="2.5"
          />
          <circle cx="210" cy="155" r="4" fill="#0f172a" />
          {/* Roller & Follower */}
          <circle cx="210" cy="60" r="23" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
          <circle cx="210" cy="60" r="3.5" fill="#b45309" />
          <rect x="202" y="10" width="16" height="45" rx="2" fill="#cbd5e1" stroke="#334155" strokeWidth="1.5" />
          <line x1="210" y1="155" x2="210" y2="60" stroke="#475569" strokeDasharray="3 3" strokeWidth="1.2" />
          {/* Labels */}
          <text x="330" y="55" fontSize="12" fontWeight="700" fill="currentColor">Cam & Roller Follower Nomenclature</text>
          <text x="330" y="82" fontSize="11" fill="#0284c7">1. Base Circle (radius R_b) — smallest tangent circle</text>
          <text x="330" y="102" fontSize="11" fill="#64748b">2. Prime Circle (R_p = R_b + R_r) — dashed</text>
          <text x="330" y="122" fontSize="11" fill="#b45309">3. Trace Point — roller center; generates Pitch Curve</text>
          <text x="330" y="142" fontSize="11" fill="currentColor">4. Pitch Point — point of maximum pressure angle φ</text>
          <text x="330" y="162" fontSize="11" fill="currentColor">5. Offset e — distance from cam center to follower line</text>
          <text x="172" y="268" fontSize="10" fill="currentColor">Camshaft Center O₂</text>
        </svg>
        <figcaption className="mt-2 text-center text-xs text-slate-600 dark:text-slate-400">
          Original Diagram: Radial plate cam terminology showing base circle, prime circle, roller radius, and trace point.
        </figcaption>
      </figure>
    );
  }

  if (topicId === 'u4-t2' || topicId === 'u4-t3') {
    return (
      <figure className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
        <svg viewBox="0 0 640 260" className="mx-auto w-full max-w-2xl text-slate-800 dark:text-slate-200">
          <text x="20" y="24" fontSize="13" fontWeight="700" fill="currentColor">
            {topicId === 'u4-t2'
              ? 'SVAJ Comparison: Uniform Velocity vs. Simple Harmonic Motion (SHM)'
              : 'SVAJ Comparison: Parabolic (UAD) vs. Cycloidal Jerk Elimination'}
          </text>
          {/* Displacement plot */}
          <rect x="30" y="42" width="180" height="175" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
          <text x="90" y="60" fontSize="11" fontWeight="700" fill="#0f172a">Displacement s(θ)</text>
          <line x1="45" y1="195" x2="195" y2="75" stroke="#dc2626" strokeWidth="2" strokeDasharray="5 3" />
          <path d="M 45 195 C 95 195, 145 75, 195 75" fill="none" stroke="#0284c7" strokeWidth="2.5" />
          <text x="46" y="212" fontSize="10" fill="#64748b">0°</text>
          <text x="178" y="212" fontSize="10" fill="#64748b">β</text>

          {/* Velocity plot */}
          <rect x="230" y="42" width="180" height="175" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
          <text x="295" y="60" fontSize="11" fontWeight="700" fill="#0f172a">Velocity v(θ)</text>
          <line x1="245" y1="195" x2="395" y2="195" stroke="#94a3b8" strokeWidth="1" />
          <path d="M 245 195 L 245 135 L 395 135 L 395 195" fill="none" stroke="#dc2626" strokeWidth="1.8" strokeDasharray="5 3" />
          <path d="M 245 195 Q 320 45 395 195" fill="none" stroke="#0284c7" strokeWidth="2.5" />
          <text x="285" y="212" fontSize="10" fill="#0284c7">Peak at θ = β/2</text>

          {/* Acceleration plot */}
          <rect x="430" y="42" width="185" height="175" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
          <text x="485" y="60" fontSize="11" fontWeight="700" fill="#0f172a">Acceleration a(θ)</text>
          <line x1="445" y1="135" x2="600" y2="135" stroke="#94a3b8" strokeWidth="1" />
          {topicId === 'u4-t2' ? (
            <>
              <path d="M 445 135 L 445 78 C 500 85, 545 185, 600 192 L 600 135" fill="none" stroke="#0284c7" strokeWidth="2.4" />
              <text x="448" y="74" fontSize="9.5" fill="#dc2626">+∞ impulse in UV; finite jump in SHM</text>
            </>
          ) : (
            <>
              <path d="M 445 90 L 522 90 L 522 180 L 600 180" fill="none" stroke="#d97706" strokeWidth="2" strokeDasharray="4 3" />
              <path d="M 445 135 Q 483 68 522 135 Q 561 202 600 135" fill="none" stroke="#059669" strokeWidth="2.5" />
              <text x="450" y="205" fontSize="9.5" fill="#059669">Cycloidal = 0 at ends; UAD jumps</text>
            </>
          )}
        </svg>
        <figcaption className="mt-2 text-center text-xs text-slate-600 dark:text-slate-400">
          Original Diagram: Continuity hierarchy of cam SVAJ diagrams demonstrating why zero boundary acceleration prevents dynamic shock.
        </figcaption>
      </figure>
    );
  }

  return (
    <figure className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
      <svg viewBox="0 0 640 265" className="mx-auto w-full max-w-2xl text-slate-800 dark:text-slate-200">
        <text x="20" y="24" fontSize="13" fontWeight="700" fill="currentColor">
          {topicId === 'u4-t4'
            ? 'Inversion Method & Analytical Cam Contact Geometry'
            : 'Pressure Angle φ and Curvature Undercutting Condition (ρ_pitch < R_r)'}
        </text>
        {/* Left: Pressure angle vector triangle */}
        <circle cx="155" cy="175" r="52" fill="#e0f2fe" fillOpacity="0.4" stroke="#0284c7" strokeWidth="2" />
        <circle cx="155" cy="175" r="3" fill="#0f172a" />
        <circle cx="190" cy="108" r="14" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
        <line x1="190" y1="108" x2="190" y2="42" stroke="#334155" strokeWidth="2" />
        <line x1="190" y1="108" x2="232" y2="55" stroke="#dc2626" strokeWidth="2" />
        <text x="198" y="64" fontSize="11" fontWeight="700" fill="#dc2626">Normal F_n</text>
        <text x="195" y="90" fontSize="11" fontWeight="700" fill="#0284c7">φ</text>
        <text x="115" y="245" fontSize="10.5" fill="currentColor">tan φ = (ds/dθ − e) / (√(R_p² − e²) + s) ≤ tan 30°</text>

        {/* Right: Undercutting threshold */}
        <path d="M 385 180 Q 465 65 545 180" fill="none" stroke="#94a3b8" strokeWidth="2" strokeDasharray="5 3" />
        <circle cx="465" cy="135" r="24" fill="#fee2e2" fillOpacity="0.6" stroke="#dc2626" strokeWidth="2" />
        <path d="M 412 185 L 465 135 L 518 185" fill="none" stroke="#dc2626" strokeWidth="2.5" />
        <text x="372" y="55" fontSize="11" fontWeight="700" fill="#0f172a">Safe Profile: ρ_pitch &gt; R_r</text>
        <text x="372" y="74" fontSize="11" fontWeight="700" fill="#dc2626">Cusp / Undercut: ρ_pitch ≤ R_r</text>
        <text x="372" y="218" fontSize="10.5" fill="currentColor">Remedy: Increase base circle R_b or reduce R_r</text>
      </svg>
      <figcaption className="mt-2 text-center text-xs text-slate-600 dark:text-slate-400">
        Original Diagram: Transmission force decomposition and geometric pitch-curve radius limit against cam cusping.
      </figcaption>
    </figure>
  );
};
