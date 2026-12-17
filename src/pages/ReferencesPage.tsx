import React from 'react';
import { ExternalLink } from 'lucide-react';
import { EXTERNAL_OER_TOOLS, PENDING_SYLLABUS_BOOKS, VERIFIED_BOOKS } from '../data/syllabusData';
import { StatusBadge } from '../components/StatusBadge';

export const ReferencesPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <header className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          Verified References, Bibliography & License Registry
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Centralized academic citation policy: verified editions only, explicit distinction between printed and PDF page
          numbers, and strict separation of copyrighted books vs. open educational resources.
        </p>
      </header>

      {/* Verified Local / Prescribed Volumes */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h2 className="mb-4 text-lg font-bold text-slate-900 dark:text-white">
          Verified Textbook Editions (Audited Against Digital Volumes)
        </h2>
        <div className="grid gap-3 md:grid-cols-2">
          {Object.values(VERIFIED_BOOKS).map((book) => (
            <div
              key={book.id}
              className="rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-bold text-brand-700 dark:text-brand-300">{book.id}</span>
                <StatusBadge variant="verified" />
              </div>
              <div className="mt-1.5 text-sm font-bold text-slate-900 dark:text-white">{book.bookTitle}</div>
              <div className="text-xs text-slate-600 dark:text-slate-400">
                {book.author} • {book.edition}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 rounded-lg border border-rose-200 bg-rose-50 p-4 dark:border-rose-900 dark:bg-rose-950/40">
          <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase text-rose-800 dark:text-rose-300">
            <StatusBadge variant="pending" />
            <span>Prescribed Syllabus Titles Pending PDF Upload (No Unverified Pages Fabricated)</span>
          </div>
          <ul className="list-disc space-y-1 pl-5 text-xs text-rose-900 dark:text-rose-200">
            {PENDING_SYLLABUS_BOOKS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* External OER & Open-Source Registry */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h2 className="mb-4 text-lg font-bold text-slate-900 dark:text-white">
          Verified OER & Open-Source Tool Registry (<code>RESOURCE_REGISTRY.json</code>)
        </h2>
        <div className="space-y-3">
          {EXTERNAL_OER_TOOLS.map((tool) => (
            <div
              key={tool.id}
              className="flex flex-wrap items-start justify-between gap-3 rounded-lg border border-slate-200 p-4 dark:border-slate-800"
            >
              <div className="max-w-2xl space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">{tool.title}</h3>
                  <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-medium dark:bg-slate-800">
                    {tool.category}
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  <strong>{tool.institution}</strong> • {tool.units} • License: <code>{tool.license}</code>
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400">{tool.description}</p>
              </div>
              <a
                href={tool.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-brand-200 bg-brand-50 px-3 py-1.5 text-xs font-semibold text-brand-700 hover:bg-brand-100 dark:border-brand-800 dark:bg-brand-950/60 dark:text-brand-300"
              >
                Open <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
