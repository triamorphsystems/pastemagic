import React from 'react';
import { ArrowRight, Check, Minus } from 'lucide-react';
import { PageConfig, PAGE_LIST, RoutePath, OWNER_URL, OWNER_NAME, REPO_URL } from '../data/pages';

interface PageSectionsProps {
  page: PageConfig;
  currentPath: RoutePath;
  onNavigate: (path: RoutePath) => void;
}

export const PageSections: React.FC<PageSectionsProps> = ({
  page,
  currentPath,
  onNavigate,
}) => {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: RoutePath) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div
      className={
        page.showWorkspace
          ? 'mt-8 pt-8 border-t border-stone-200/80 dark:border-neutral-800/80 space-y-8'
          : 'space-y-8'
      }
    >
      {/* Direct Answer + Action on non-workspace pages */}
      <section aria-label={page.directAnswerTitle} className="max-w-3xl space-y-3">
        <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
          {page.directAnswerTitle}
        </h2>
        <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
          {page.directAnswer}
        </p>
        {!page.showWorkspace && (
          <div className="pt-2">
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, '/')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium bg-indigo-700 hover:bg-indigo-800 text-white dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white transition-colors"
            >
              <span>Open clipboard cleaner</span>
              <ArrowRight className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
            </a>
          </div>
        )}
      </section>

      {/* Clean Comparison Table (Home page only to avoid repetition) */}
      {page.showComparisonTable && (
        <section
          aria-label="PasteMagic compared to Notepad and normal paste"
          className="rounded-2xl bg-white dark:bg-[#1A1A1C] border border-stone-200 dark:border-neutral-800 overflow-hidden"
        >
          <div className="px-5 py-3.5 border-b border-stone-100 dark:border-neutral-800/80">
            <h2 className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
              How PasteMagic compares
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-[13px]">
              <thead>
                <tr className="border-b border-stone-100 dark:border-neutral-800/80 bg-[#FAF9F6] dark:bg-[#141416] text-zinc-600 dark:text-zinc-300">
                  <th className="py-3 px-5 font-medium">What happens when you paste</th>
                  <th className="py-3 px-5 font-semibold text-indigo-800 dark:text-indigo-300">
                    PasteMagic
                  </th>
                  <th className="py-3 px-5 font-medium">Notepad / Plain paste</th>
                  <th className="py-3 px-5 font-medium">Regular Ctrl+V</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 dark:divide-neutral-800/70 text-zinc-600 dark:text-zinc-400">
                <tr>
                  <td className="py-3 px-5 font-medium text-zinc-800 dark:text-zinc-200">
                    Removes mismatched fonts and highlight colors
                  </td>
                  <td className="py-3 px-5 text-emerald-700 dark:text-emerald-400 font-medium">
                    <span className="inline-flex items-center gap-1.5">
                      <Check className="w-4 h-4 stroke-[1.5]" aria-hidden="true" /> Yes
                    </span>
                  </td>
                  <td className="py-3 px-5">Yes</td>
                  <td className="py-3 px-5">No</td>
                </tr>
                <tr>
                  <td className="py-3 px-5 font-medium text-zinc-800 dark:text-zinc-200">
                    Keeps bold, italics, headings, and lists
                  </td>
                  <td className="py-3 px-5 text-emerald-700 dark:text-emerald-400 font-medium">
                    <span className="inline-flex items-center gap-1.5">
                      <Check className="w-4 h-4 stroke-[1.5]" aria-hidden="true" /> Your choice
                    </span>
                  </td>
                  <td className="py-3 px-5">
                    <span className="inline-flex items-center gap-1.5">
                      <Minus className="w-4 h-4 stroke-[1.5]" aria-hidden="true" /> Lost
                    </span>
                  </td>
                  <td className="py-3 px-5">Yes, with extra clutter</td>
                </tr>
                <tr>
                  <td className="py-3 px-5 font-medium text-zinc-800 dark:text-zinc-200">
                    Keeps clickable links without tracking tags
                  </td>
                  <td className="py-3 px-5 text-emerald-700 dark:text-emerald-400 font-medium">
                    <span className="inline-flex items-center gap-1.5">
                      <Check className="w-4 h-4 stroke-[1.5]" aria-hidden="true" /> Clean links
                    </span>
                  </td>
                  <td className="py-3 px-5">Removes links</td>
                  <td className="py-3 px-5">Keeps tracking tags</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Steps & FAQ */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section
          aria-label={page.howToTitle}
          className="p-5 rounded-2xl bg-white dark:bg-[#1A1A1C] border border-stone-200 dark:border-neutral-800"
        >
          <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 mb-4">
            {page.howToTitle}
          </h2>
          <ol className="space-y-4">
            {page.howToSteps.map((step, idx) => (
              <li key={idx} className="flex items-start gap-3 text-xs">
                <span className="w-6 h-6 rounded-full bg-[#FAF9F6] dark:bg-neutral-800 border border-stone-200 dark:border-neutral-700 text-zinc-700 dark:text-zinc-300 font-medium text-[11px] flex items-center justify-center shrink-0 tabular-nums">
                  {idx + 1}
                </span>
                <div>
                  <h3 className="text-[13px] font-medium text-zinc-900 dark:text-zinc-100">
                    {step.name}
                  </h3>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed mt-0.5">
                    {step.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section
          aria-label="Common questions"
          className="p-5 rounded-2xl bg-white dark:bg-[#1A1A1C] border border-stone-200 dark:border-neutral-800"
        >
          <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 mb-4">
            Common questions
          </h2>
          <dl className="space-y-4">
            {page.faqs.map((faq, idx) => (
              <div
                key={idx}
                className="pb-4 last:pb-0 border-b last:border-b-0 border-stone-100 dark:border-neutral-800/80"
              >
                <dt className="text-[13px] font-medium text-zinc-900 dark:text-zinc-100">
                  {faq.question}
                </dt>
                <dd className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed mt-1">
                  {faq.answer}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      {/* Quiet Mode Links Strip */}
      <section aria-label="Specific cleaners and guides" className="pt-2">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <h2 className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
            More PasteMagic tools and guides
          </h2>
          {currentPath === '/about' && (
            <div className="flex items-center gap-3 text-xs text-zinc-600 dark:text-zinc-400">
              <a
                href={OWNER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-700 dark:text-indigo-400 hover:underline font-medium"
              >
                {OWNER_NAME}
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-zinc-900 dark:hover:text-zinc-200 hover:underline"
              >
                GitHub
              </a>
            </div>
          )}
        </div>

        <nav aria-label="PasteMagic pages" className="flex flex-wrap items-center gap-2">
          {PAGE_LIST.map((item) => {
            const active = item.path === currentPath;
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleLinkClick(e, item.path)}
                aria-current={active ? 'page' : undefined}
                className={`px-3 py-1.5 rounded-lg text-xs border transition-colors ${
                  active
                    ? 'bg-zinc-900 text-white border-zinc-900 dark:bg-zinc-100 dark:text-zinc-900 dark:border-zinc-100 font-medium'
                    : 'bg-white dark:bg-[#1A1A1C] border-stone-200 dark:border-neutral-800 text-zinc-600 dark:text-zinc-300 hover:border-stone-300 dark:hover:border-neutral-700 hover:text-zinc-900 dark:hover:text-zinc-100'
                }`}
              >
                {item.navLabel}
              </a>
            );
          })}
        </nav>
      </section>
    </div>
  );
};
