import React, { useMemo, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { BookOpen, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { ALL_NAV_SECTIONS, INSTITUTIONAL_META } from '../data/navigation';
import { LECTURE_PLAN_45 } from '../data/lecturePlan45';
import { SYLLABUS_TOPICS } from '../data/syllabusData';
import { NavCategory } from '../types/kinelab';

interface AppLayoutProps {
  darkMode: boolean;
  onToggleDarkMode: () => void;
  children: React.ReactNode;
}

const CATEGORIES: NavCategory[] = [
  'Core',
  'Learning Units',
  'Laboratories & Gallery',
  'Practice & Assessment',
  'Resources & Progress',
];

export const AppLayout: React.FC<AppLayoutProps> = ({ darkMode, onToggleDarkMode, children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const navMatches = ALL_NAV_SECTIONS.filter(
      (n) => n.title.toLowerCase().includes(q) || n.description.toLowerCase().includes(q)
    ).map((n) => ({ label: n.title, sub: n.category, path: n.path }));

    const topicMatches = SYLLABUS_TOPICS.filter(
      (t) =>
        t.topic.toLowerCase().includes(q) ||
        t.subtopics.some((s) => s.toLowerCase().includes(q)) ||
        t.co.toLowerCase().includes(q)
    ).map((t) => ({ label: t.topic, sub: `${t.unitLabel} • ${t.co}`, path: `/${t.unitId}` }));

    const lectureMatches = LECTURE_PLAN_45.filter(
      (l) =>
        `l${l.number}`.includes(q) ||
        `lecture ${l.number}`.includes(q) ||
        l.title.toLowerCase().includes(q) ||
        l.detailedContent.toLowerCase().includes(q)
    ).map((l) => ({
      label: `L${l.number}: ${l.title}`,
      sub: `Unit ${l.unitNumber} • ${l.co}`,
      path: `/lecture/${l.number}`,
    }));

    return [...navMatches, ...lectureMatches, ...topicMatches].slice(0, 10);
  }, [query]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {/* Top Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur dark:border-slate-800 dark:bg-slate-900/95">
        <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-3 px-4 py-2.5">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen((s) => !s)}
              aria-label="Toggle navigation menu"
              className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 lg:hidden dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>

            <Link to="/" className="flex items-center gap-2.5">
              {/* Original KineLab / Sanjivani MEPC203 Gear-Linkage Emblem */}
              <svg
                viewBox="0 0 40 40"
                className="h-9 w-9 shrink-0"
                role="img"
                aria-label="KineLab Sanjivani University Emblem"
              >
                <rect width="40" height="40" rx="10" className="fill-brand-700 dark:fill-brand-600" />
                <circle cx="13" cy="26" r="5" className="fill-none stroke-amber-400" strokeWidth="2.2" />
                <circle cx="28" cy="14" r="4" className="fill-none stroke-white" strokeWidth="2.2" />
                <line x1="13" y1="26" x2="21" y2="12" className="stroke-amber-400" strokeWidth="2.4" strokeLinecap="round" />
                <line x1="21" y1="12" x2="28" y2="14" className="stroke-white" strokeWidth="2.4" strokeLinecap="round" />
                <circle cx="21" cy="12" r="2.2" className="fill-amber-400" />
              </svg>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-base font-extrabold tracking-tight text-slate-900 dark:text-white">
                    {INSTITUTIONAL_META.platformName}
                  </span>
                  <span className="hidden rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold uppercase text-amber-800 sm:inline dark:bg-amber-900/50 dark:text-amber-300">
                    {INSTITUTIONAL_META.courseCode}
                  </span>
                </div>
                <p className="hidden text-[11px] text-slate-500 sm:block dark:text-slate-400">
                  {INSTITUTIONAL_META.university} • {INSTITUTIONAL_META.department}
                </p>
              </div>
            </Link>
          </div>

          {/* Search & Theme Controls */}
          <div className="flex min-w-0 items-center gap-1.5 sm:gap-2.5">
            <div className="relative w-32 min-w-0 sm:w-72">
              <Search className="pointer-events-none absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search sections..."
                aria-label="Global curriculum search"
                className="w-full rounded-lg border border-slate-200 bg-slate-50 py-1.5 pl-8 pr-2.5 text-xs outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 dark:border-slate-700 dark:bg-slate-800"
              />
              {searchResults.length > 0 && (
                <div className="absolute right-0 mt-1.5 w-72 max-w-[calc(100vw-2rem)] rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl sm:w-80 dark:border-slate-700 dark:bg-slate-900">
                  {searchResults.map((res, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        navigate(res.path);
                        setQuery('');
                      }}
                      className="block w-full rounded-lg px-3 py-2 text-left hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                      <div className="text-xs font-semibold text-slate-900 dark:text-white">{res.label}</div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">{res.sub}</div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={onToggleDarkMode}
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              className="shrink-0 rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              {darkMode ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Container with Sticky Sidebar */}
      <div className="mx-auto flex max-w-[1600px]">
        <aside
          className={`fixed inset-y-0 left-0 z-30 w-72 shrink-0 overflow-y-auto border-r border-slate-200 bg-white px-3 pb-10 pt-20 transition-transform lg:sticky lg:top-14 lg:h-[calc(100vh-3.5rem)] lg:translate-x-0 lg:pt-4 dark:border-slate-800 dark:bg-slate-900 ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="mb-3 flex items-center gap-2 rounded-lg bg-brand-50 px-3 py-2 text-xs font-semibold text-brand-800 dark:bg-brand-950/60 dark:text-brand-200">
            <BookOpen className="h-4 w-4 shrink-0" />
            <span>Pattern 2026 • 22 Sections</span>
          </div>

          <nav aria-label="Primary 22-section navigation" className="space-y-4">
            {CATEGORIES.map((category) => {
              const items = ALL_NAV_SECTIONS.filter((item) => item.category === category);
              return (
                <div key={category}>
                  <div className="mb-1 px-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    {category}
                  </div>
                  <ul className="space-y-0.5">
                    {items.map((item) => (
                      <li key={item.id}>
                        <NavLink
                          to={item.path}
                          end={item.path === '/'}
                          onClick={() => setSidebarOpen(false)}
                          className={({ isActive }) =>
                            `flex items-center justify-between rounded-lg px-2.5 py-1.5 text-xs font-medium transition ${
                              isActive
                                ? 'bg-brand-600 text-white'
                                : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                            }`
                          }
                        >
                          <span className="truncate">{item.title}</span>
                          <span
                            className={`ml-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                              item.phaseStatus === 'active'
                                ? 'bg-emerald-400'
                                : item.phaseStatus === 'unit-phase'
                                ? 'bg-amber-400'
                                : 'bg-slate-400'
                            }`}
                            title={
                              item.phaseStatus === 'active'
                                ? 'Active in Phase 1'
                                : item.phaseStatus === 'unit-phase'
                                ? 'Full module scheduled in Phases 2–6'
                                : 'Cross-unit hub scheduled in Phase 7'
                            }
                          />
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </nav>
        </aside>

        {/* Page Content */}
        <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {children}

          <footer className="mt-12 border-t border-slate-200 pt-6 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p>
                <strong>{INSTITUTIONAL_META.platformName}</strong> — Developed by{' '}
                <strong>{INSTITUTIONAL_META.developer}</strong>, {INSTITUTIONAL_META.department},{' '}
                {INSTITUTIONAL_META.university}.
              </p>
              <p>Code: MIT License • Original OER Notes: CC BY 4.0 (Subject to Institutional Approval)</p>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
};
