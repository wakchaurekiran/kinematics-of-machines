import React from 'react';
import { Cpu, ExternalLink, Globe, GraduationCap, Linkedin } from 'lucide-react';

export const AuthorProfileSection: React.FC = () => {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
          <div className="relative shrink-0">
            <img
              src="./images/dr-kiran-wakchaure-hd.png"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src = './images/dr-kiran-wakchaure.jpg';
              }}
              alt="Dr. Kiran N. Wakchaure — Course Developer & Faculty Lead"
              className="h-28 w-28 rounded-2xl border-2 border-brand-500/40 bg-gradient-to-b from-slate-100 to-slate-200 object-cover object-top shadow-md dark:from-slate-800 dark:to-slate-900"
            />
            <img
              src="./images/sanjivani-university-logo.png"
              alt="Sanjivani University Crest"
              className="absolute -bottom-2 -right-2 h-10 w-10 rounded-lg border border-slate-200 bg-white object-contain p-0.5 shadow"
            />
          </div>

          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-brand-100 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-brand-700 dark:bg-brand-950 dark:text-brand-300">
              Course Author & Faculty Lead
            </div>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
              Dr. Kiran N. Wakchaure
            </h2>
            <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              Department of Mechanical Engineering • School of Engineering and Technology, Sanjivani University, Kopargaon
            </p>
            <p className="max-w-2xl text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              Ph.D. in Mechanical Engineering (2022) & M.E. Mechanical Design (2011) with 12+ years of academic and
              Tinkerers’ Lab fabrication experience across Kinematics & Mechanism Design, SOLIDWORKS CAD/Motion,
              Additive Manufacturing, Fab Academy Digital Fabrication, and Design Thinking.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 md:min-w-[300px] text-xs">
          <a
            href="https://wakchaurekiran.github.io/myprofile/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-semibold text-slate-800 transition hover:border-brand-500 hover:bg-brand-50 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-100 dark:hover:border-brand-500 dark:hover:bg-brand-950/50"
          >
            <span className="inline-flex items-center gap-1.5">
              <Globe className="h-3.5 w-3.5 text-brand-600" /> Academic Website
            </span>
            <ExternalLink className="h-3 w-3 text-slate-400" />
          </a>

          <a
            href="https://www.linkedin.com/in/dr-kiran-wakchaure/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-semibold text-slate-800 transition hover:border-sky-500 hover:bg-sky-50 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-100 dark:hover:border-sky-500 dark:hover:bg-sky-950/50"
          >
            <span className="inline-flex items-center gap-1.5">
              <Linkedin className="h-3.5 w-3.5 text-sky-600" /> LinkedIn Profile
            </span>
            <ExternalLink className="h-3 w-3 text-slate-400" />
          </a>

          <a
            href="https://fabacademy.org/2022/labs/vigyanashram/students/kiran-wakchaure/index.html"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-semibold text-slate-800 transition hover:border-emerald-500 hover:bg-emerald-50 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-100 dark:hover:border-emerald-500 dark:hover:bg-emerald-950/50"
          >
            <span className="inline-flex items-center gap-1.5">
              <Cpu className="h-3.5 w-3.5 text-emerald-600" /> Fab Academy (MIT CBA)
            </span>
            <ExternalLink className="h-3 w-3 text-slate-400" />
          </a>

          <a
            href="https://scholar.google.com/citations?hl=en&user=DdO3ybQAAAAJ&view_op=list_works&sortby=pubdate"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-semibold text-slate-800 transition hover:border-amber-500 hover:bg-amber-50 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-100 dark:hover:border-amber-500 dark:hover:bg-amber-950/50"
          >
            <span className="inline-flex items-center gap-1.5">
              <GraduationCap className="h-3.5 w-3.5 text-amber-600" /> Google Scholar
            </span>
            <ExternalLink className="h-3 w-3 text-slate-400" />
          </a>
        </div>
      </div>
    </section>
  );
};
