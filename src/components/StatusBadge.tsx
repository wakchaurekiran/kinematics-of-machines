import React from 'react';

interface StatusBadgeProps {
  variant: 'active' | 'unit-phase' | 'cross-phase' | 'verified' | 'pending';
  label?: string;
}

const STYLES: Record<StatusBadgeProps['variant'], string> = {
  active: 'bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800',
  verified: 'bg-blue-100 text-blue-800 border-blue-300 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800',
  'unit-phase': 'bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800',
  'cross-phase': 'bg-slate-100 text-slate-700 border-slate-300 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700',
  pending: 'bg-rose-100 text-rose-800 border-rose-300 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800',
};

const DEFAULT_LABELS: Record<StatusBadgeProps['variant'], string> = {
  active: 'Active (Phase 1)',
  verified: 'Verified',
  'unit-phase': 'Unit Module (Phase 2–6)',
  'cross-phase': 'Planned (Phase 7)',
  pending: 'Pending Faculty Review',
};

export const StatusBadge: React.FC<StatusBadgeProps> = ({ variant, label }) => (
  <span
    className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${STYLES[variant]}`}
  >
    {label ?? DEFAULT_LABELS[variant]}
  </span>
);
