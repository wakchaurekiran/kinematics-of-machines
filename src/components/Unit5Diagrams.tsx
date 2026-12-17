import React from 'react';

interface Props {
  topicId: string;
}

export const Unit5Diagram: React.FC<Props> = ({ topicId }) => {
  if (topicId === 'u5-t1' || topicId === 'u5-t2') {
    return (
      <figure className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
        <svg viewBox="0 0 640 270" className="mx-auto w-full max-w-2xl text-slate-800 dark:text-slate-200">
          <text x="20" y="24" fontSize="13" fontWeight="700" fill="currentColor">
            {topicId === 'u5-t1'
              ? 'Spur Gear Nomenclature: Addendum, Dedendum, Pitch & Base Circles'
              : 'Fundamental Law of Gearing & Involute Generation'}
          </text>
          {/* Base, Root, Pitch, Addendum concentric arcs */}
          <path d="M 100 220 A 180 180 0 0 1 340 220" fill="none" stroke="#94a3b8" strokeDasharray="5 3" strokeWidth="1.5" />
          <path d="M 110 175 A 195 195 0 0 1 330 175" fill="none" stroke="#f59e0b" strokeDasharray="6 4" strokeWidth="2" />
          <path d="M 120 140 A 210 210 0 0 1 320 140" fill="none" stroke="#0284c7" strokeWidth="2" />
          {/* Stylized Involute Tooth */}
          <path
            d="M 180 215 Q 190 175, 202 140 L 238 140 Q 250 175, 260 215"
            fill="#0284c7"
            fillOpacity="0.2"
            stroke="#0284c7"
            strokeWidth="2.5"
          />
          <circle cx="202" cy="140" r="3" fill="#dc2626" />
          <line x1="160" y1="195" x2="265" y2="115" stroke="#dc2626" strokeWidth="1.8" strokeDasharray="4 2" />
          <text x="355" y="75" fontSize="11.5" fontWeight="700" fill="#0284c7">1. Addendum Circle (R_a = R_p + m)</text>
          <text x="355" y="98" fontSize="11.5" fontWeight="700" fill="#d97706">2. Pitch Circle (R_p = m Z / 2)</text>
          <text x="355" y="121" fontSize="11.5" fill="#64748b">3. Base Circle (R_b = R_p cos φ)</text>
          <text x="355" y="144" fontSize="11.5" fill="#dc2626">4. Common Normal passes thru Pitch Pt P</text>
          <text x="355" y="172" fontSize="10.5" fill="currentColor">Law of Gearing: ω₁ / ω₂ = O₂P / O₁P = const</text>
          <text x="355" y="192" fontSize="10.5" fill="currentColor">Helical Transverse Module: m_t = m_n / cos ψ</text>
        </svg>
        <figcaption className="mt-2 text-center text-xs text-slate-600 dark:text-slate-400">
          Original Diagram: Spur involute gear tooth circles and constant-velocity pitch point condition.
        </figcaption>
      </figure>
    );
  }

  if (topicId === 'u5-t3') {
    return (
      <figure className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
        <svg viewBox="0 0 640 260" className="mx-auto w-full max-w-2xl text-slate-800 dark:text-slate-200">
          <text x="20" y="24" fontSize="13" fontWeight="700" fill="currentColor">
            Line of Action, Path of Contact (A–P–B) & Interference Points (T₁, T₂)
          </text>
          <circle cx="190" cy="70" r="3" fill="#0284c7" />
          <text x="172" y="58" fontSize="11" fontWeight="700" fill="#0284c7">O₁ (Pinion)</text>
          <circle cx="190" cy="70" r="65" fill="none" stroke="#94a3b8" strokeDasharray="4 3" strokeWidth="1.5" />
          <circle cx="190" cy="215" r="3" fill="#059669" />
          <text x="172" y="236" fontSize="11" fontWeight="700" fill="#059669">O₂ (Gear)</text>
          <circle cx="190" cy="215" r="80" fill="none" stroke="#94a3b8" strokeDasharray="4 3" strokeWidth="1.5" />
          {/* Pitch point */}
          <circle cx="190" cy="135" r="4" fill="#d97706" />
          {/* Tangent Line of Action */}
          <line x1="120" y1="100" x2="265" y2="173" stroke="#dc2626" strokeWidth="2.4" />
          <circle cx="145" cy="112" r="3.5" fill="#dc2626" />
          <circle cx="235" cy="158" r="3.5" fill="#dc2626" />
          <text x="138" y="96" fontSize="10.5" fontWeight="700" fill="#dc2626">T₁</text>
          <text x="234" y="176" fontSize="10.5" fontWeight="700" fill="#dc2626">T₂</text>
          <text x="198" y="132" fontSize="11" fontWeight="700" fill="#d97706">P (v_slide = 0)</text>
          <text x="320" y="75" fontSize="11" fontWeight="700" fill="currentColor">Contact Segments & Limits:</text>
          <text x="320" y="98" fontSize="10.5" fill="currentColor">• Path of Approach Z_a = √(R_a2² − R_b2²) − R_p2 sin φ</text>
          <text x="320" y="118" fontSize="10.5" fill="currentColor">• Path of Recess Z_r = √(R_a1² − R_b1²) − R_p1 sin φ</text>
          <text x="320" y="138" fontSize="10.5" fill="#059669">• Contact Ratio m_c = (Z_a + Z_r) / (π m cos φ) ≥ 1.2</text>
          <text x="320" y="160" fontSize="10.5" fill="#dc2626">• No Interference: R_a2 ≤ √(R_b2² + C² sin² φ)</text>
        </svg>
        <figcaption className="mt-2 text-center text-xs text-slate-600 dark:text-slate-400">
          Original Diagram: Base-circle tangent points T₁ and T₂ bounding non-interfering involute contact along the line of action.
        </figcaption>
      </figure>
    );
  }

  return (
    <figure className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
      <svg viewBox="0 0 640 260" className="mx-auto w-full max-w-2xl text-slate-800 dark:text-slate-200">
        <text x="20" y="24" fontSize="13" fontWeight="700" fill="currentColor">
          {topicId === 'u5-t4'
            ? 'Reverted Coaxial Train vs. Sun–Planet–Ring Epicyclic Train'
            : "Automotive Bevel Differential & Double Hooke's CV Phasing"}
        </text>
        {topicId === 'u5-t4' ? (
          <>
            <circle cx="155" cy="145" r="78" fill="none" stroke="#7c3aed" strokeWidth="5" strokeDasharray="6 3" />
            <circle cx="155" cy="145" r="24" fill="#0284c7" fillOpacity="0.28" stroke="#0284c7" strokeWidth="2" />
            <circle cx="155" cy="94" r="26" fill="#d97706" fillOpacity="0.28" stroke="#d97706" strokeWidth="2" />
            <circle cx="111" cy="171" r="26" fill="#d97706" fillOpacity="0.28" stroke="#d97706" strokeWidth="2" />
            <circle cx="199" cy="171" r="26" fill="#d97706" fillOpacity="0.28" stroke="#d97706" strokeWidth="2" />
            <text x="265" y="90" fontSize="11.5" fontWeight="700" fill="currentColor">Planetary Relations:</text>
            <text x="265" y="114" fontSize="11" fill="currentColor">1. Coaxial constraint: Z_R = Z_S + 2 Z_P</text>
            <text x="265" y="136" fontSize="11" fill="currentColor">2. Equal planet spacing: (Z_S + Z_R) / N_p ∈ ℤ</text>
            <text x="265" y="158" fontSize="11" fill="#0284c7">3. Willis Law: (ω_R − ω_C)/(ω_S − ω_C) = −Z_S / Z_R</text>
            <text x="265" y="182" fontSize="11" fill="#d97706">4. Reverted Gearbox: m₁(Z₁+Z₂) = m₂(Z₃+Z₄)</text>
          </>
        ) : (
          <>
            <line x1="65" y1="100" x2="155" y2="100" stroke="#0284c7" strokeWidth="4" />
            <line x1="155" y1="100" x2="265" y2="150" stroke="#d97706" strokeWidth="4" />
            <line x1="265" y1="150" x2="355" y2="150" stroke="#059669" strokeWidth="4" />
            <circle cx="155" cy="100" r="8" fill="#0f172a" stroke="#0284c7" strokeWidth="2" />
            <circle cx="265" cy="150" r="8" fill="#0f172a" stroke="#059669" strokeWidth="2" />
            <text x="85" y="88" fontSize="10.5" fontWeight="700" fill="#0284c7">α₁</text>
            <text x="300" y="168" fontSize="10.5" fontWeight="700" fill="#059669">α₂ = α₁</text>
            <text x="190" y="108" fontSize="10.5" fill="#d97706">Coplanar Yokes (Δφ=0°)</text>
            <text x="385" y="95" fontSize="11" fontWeight="700" fill="currentColor">Key Results:</text>
            <text x="385" y="118" fontSize="10.5" fill="currentColor">• Single joint: ω₂/ω₁ = cosα / (1 − sin²α cos²θ)</text>
            <text x="385" y="138" fontSize="10.5" fill="#059669">• Double CV: α₁ = α₂ &amp; parallel yokes ⇒ ω₃ = ω₁</text>
            <text x="385" y="158" fontSize="10.5" fill="#0284c7">• Differential: N_L + N_R = 2 N_Crown</text>
          </>
        )}
      </svg>
      <figcaption className="mt-2 text-center text-xs text-slate-600 dark:text-slate-400">
        Original Diagram: Compound/planetary epicyclic trains, differential wheel speed division, and constant-velocity double Hooke layout.
      </figcaption>
    </figure>
  );
};
