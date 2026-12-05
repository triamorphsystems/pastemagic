import React from 'react';
import { ArrowRight, Check, Minus, ExternalLink } from 'lucide-react';
import { PageConfig, PAGE_LIST, RoutePath, OWNER_URL, OWNER_NAME, REPO_URL } from '../data/pages';

interface PageSectionsProps {
  page: PageConfig;
  currentPath: RoutePath;
  onNavigate: (path: RoutePath) => void;
  onLoadSample?: (sampleId: string) => void;
}

export const PageSections: React.FC<PageSectionsProps> = ({
  page,
  currentPath,
  onNavigate,
  onLoadSample,
}) => {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: RoutePath) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="space-y-6 pt-2">
      {/* Tool-specific Hero Context Strip when on dedicated sub-pages */}
      {currentPath !== '/' && (
        <section
          aria-label="Page introduction"
          className="p-5 rounded-2xl bg-white dark:bg-[#16181d] border border-slate-200/90 dark:border-neutral-800/90 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="space-y-1 max-w-2xl">
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-neutral-400">
              <a
                href="/"
                onClick={(e) => handleLinkClick(e, '/')}
                className="hover:text-indigo-600 dark:hover:text-indigo-400 underline underline-offset-2"
              >
                PasteMagic
              </a>
              <span aria-hidden="true">/</span>
              <span className="text-slate-700 dark:text-neutral-300 font-medium">{page.navLabel}</span>
            </div>
            <h2 className="text-lg font-semibold tracking-tight text-slate-900 dark:text-neutral-100">
              {page.h1}
            </h2>
            <p className="text-xs text-slate-600 dark:text-neutral-400 leading-relaxed">
              {page.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {page.sampleId && onLoadSample && (
              <button
                type="button"
                onClick={() => onLoadSample(page.sampleId!)}
                className="px-3.5 py-2 rounded-lg text-xs font-medium bg-indigo-600 hover:bg-indigo-700 text-white dark:bg-indigo-500 dark:hover:bg-indigo-600 transition-colors cursor-pointer"
              >
                {page.sampleButtonLabel || 'Load sample'}
              </button>
            )}
            {!page.showWorkspace && (
              <a
                href="/"
                onClick={(e) => handleLinkClick(e, '/')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium bg-indigo-600 hover:bg-indigo-700 text-white dark:bg-indigo-500 dark:hover:bg-indigo-600 transition-colors"
              >
                <span>Open Sanitizer</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </section>
      )}

      {/* AEO Direct Answer + Key Capabilities */}
      <section aria-label={page.directAnswerTitle} className="space-y-4">
        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#16181d] border border-slate-200/80 dark:border-neutral-800/80">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-neutral-100 mb-1.5">
            {page.directAnswerTitle}
          </h2>
          <p className="text-xs sm:text-[13px] text-slate-600 dark:text-neutral-300 leading-relaxed">
            {page.directAnswer}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {page.highlights.map((item, idx) => (
            <article
              key={idx}
              className="p-4 rounded-xl bg-white/80 dark:bg-[#16181d]/80 border border-slate-200/70 dark:border-neutral-800/70"
            >
              <h3 className="text-xs font-semibold text-slate-900 dark:text-neutral-100 mb-1">
                {item.title}
              </h3>
              <p className="text-xs text-slate-600 dark:text-neutral-400 leading-relaxed">
                {item.body}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* GEO Structured Comparison Table (on Home and tool pages) */}
      {page.showWorkspace && (
        <section
          aria-label="Clipboard sanitizer comparison"
          className="rounded-2xl bg-white dark:bg-[#16181d] border border-slate-200/80 dark:border-neutral-800/80 overflow-hidden"
        >
          <div className="px-4 py-3 border-b border-slate-100 dark:border-neutral-800/80">
            <h2 className="text-xs font-semibold text-slate-900 dark:text-neutral-100">
              PasteMagic vs Plain Paste (Notepad / Ctrl+Shift+V) vs Standard Paste
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-100 dark:border-neutral-800/80 bg-slate-50/60 dark:bg-neutral-900/30 text-slate-600 dark:text-neutral-300">
                  <th className="py-2.5 px-4 font-medium">Behavior</th>
                  <th className="py-2.5 px-4 font-semibold text-indigo-700 dark:text-indigo-400">PasteMagic</th>
                  <th className="py-2.5 px-4 font-medium">Notepad / Ctrl+Shift+V</th>
                  <th className="py-2.5 px-4 font-medium">Standard Ctrl+V</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-neutral-800/70 text-slate-600 dark:text-neutral-400">
                <tr>
                  <td className="py-2.5 px-4 font-medium text-slate-800 dark:text-neutral-200">Strips unwanted fonts, sizes &amp; highlight colors</td>
                  <td className="py-2.5 px-4 text-emerald-700 dark:text-emerald-400 font-medium">
                    <span className="inline-flex items-center gap-1"><Check className="w-3.5 h-3.5" aria-hidden="true" /> Yes</span>
                  </td>
                  <td className="py-2.5 px-4">Yes</td>
                  <td className="py-2.5 px-4">No</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 font-medium text-slate-800 dark:text-neutral-200">Keeps bold, italics, headings &amp; bullet lists</td>
                  <td className="py-2.5 px-4 text-emerald-700 dark:text-emerald-400 font-medium">
                    <span className="inline-flex items-center gap-1"><Check className="w-3.5 h-3.5" aria-hidden="true" /> Selective toggles</span>
                  </td>
                  <td className="py-2.5 px-4"><span className="inline-flex items-center gap-1"><Minus className="w-3.5 h-3.5" aria-hidden="true" /> Strips everything</span></td>
                  <td className="py-2.5 px-4">Yes (with CSS bloat)</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 font-medium text-slate-800 dark:text-neutral-200">Preserves clickable links &amp; strips UTM tracking</td>
                  <td className="py-2.5 px-4 text-emerald-700 dark:text-emerald-400 font-medium">
                    <span className="inline-flex items-center gap-1"><Check className="w-3.5 h-3.5" aria-hidden="true" /> Clean URLs kept</span>
                  </td>
                  <td className="py-2.5 px-4">Deletes links</td>
                  <td className="py-2.5 px-4">Keeps tracking tags</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 font-medium text-slate-800 dark:text-neutral-200">Cleans Word MsoNormal &amp; Google Docs spans</td>
                  <td className="py-2.5 px-4 text-emerald-700 dark:text-emerald-400 font-medium">
                    <span className="inline-flex items-center gap-1"><Check className="w-3.5 h-3.5" aria-hidden="true" /> Automatic</span>
                  </td>
                  <td className="py-2.5 px-4">Plain text only</td>
                  <td className="py-2.5 px-4">Breaks destination layout</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 font-medium text-slate-800 dark:text-neutral-200">Exports Markdown, Clean HTML &amp; Plain text</td>
                  <td className="py-2.5 px-4 text-emerald-700 dark:text-emerald-400 font-medium">
                    <span className="inline-flex items-center gap-1"><Check className="w-3.5 h-3.5" aria-hidden="true" /> 100% Client-side</span>
                  </td>
                  <td className="py-2.5 px-4">Plain text only</td>
                  <td className="py-2.5 px-4">No</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* HowTo Steps + FAQ Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* HowTo Steps */}
        <section
          aria-label={page.howToTitle}
          className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#16181d] border border-slate-200/80 dark:border-neutral-800/80"
        >
          <h2 className="text-xs font-semibold text-slate-900 dark:text-neutral-100 mb-3">
            {page.howToTitle}
          </h2>
          <ol className="space-y-3">
            {page.howToSteps.map((step, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-xs">
                <span className="w-5 h-5 rounded-md bg-slate-100 dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 text-slate-700 dark:text-neutral-300 font-mono text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <div>
                  <h3 className="font-medium text-slate-800 dark:text-neutral-200">{step.name}</h3>
                  <p className="text-slate-600 dark:text-neutral-400 leading-relaxed mt-0.5">
                    {step.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* FAQ */}
        <section
          aria-label="Frequently asked questions"
          className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#16181d] border border-slate-200/80 dark:border-neutral-800/80"
        >
          <h2 className="text-xs font-semibold text-slate-900 dark:text-neutral-100 mb-3">
            Frequently asked questions
          </h2>
          <dl className="space-y-3">
            {page.faqs.map((faq, idx) => (
              <div
                key={idx}
                className="pb-3 last:pb-0 border-b last:border-b-0 border-slate-100 dark:border-neutral-800/70"
              >
                <dt className="text-xs font-medium text-slate-800 dark:text-neutral-200">
                  {faq.question}
                </dt>
                <dd className="text-xs text-slate-600 dark:text-neutral-400 leading-relaxed mt-1">
                  {faq.answer}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      {/* Specialized PasteMagic Tools & Guides Internal Links */}
      <section
        aria-label="PasteMagic specialized tools and guides"
        className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#16181d] border border-slate-200/80 dark:border-neutral-800/80"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <h2 className="text-xs font-semibold text-slate-900 dark:text-neutral-100">
            PasteMagic cleaners &amp; guides
          </h2>
          <a
            href={OWNER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs text-indigo-600 dark:text-indigo-400 hover:underline font-medium"
          >
            <span>Owned by {OWNER_NAME}</span>
            <ExternalLink className="w-3 h-3" aria-hidden="true" />
          </a>
        </div>

        <nav aria-label="Related PasteMagic pages" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {PAGE_LIST.map((item) => {
            const active = item.path === currentPath;
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleLinkClick(e, item.path)}
                aria-current={active ? 'page' : undefined}
                className={`p-3 rounded-xl border transition-colors text-xs block ${
                  active
                    ? 'bg-indigo-50/70 dark:bg-indigo-950/30 border-indigo-200 dark:border-indigo-800/80 text-indigo-950 dark:text-indigo-200'
                    : 'bg-slate-50/50 dark:bg-neutral-900/30 border-slate-200/70 dark:border-neutral-800 hover:border-slate-300 dark:hover:border-neutral-700 text-slate-700 dark:text-neutral-300'
                }`}
              >
                <div className="font-medium text-slate-900 dark:text-neutral-100">
                  {item.navLabel}
                </div>
                <p className="text-[11px] text-slate-500 dark:text-neutral-400 mt-0.5 line-clamp-2">
                  {item.subtitle}
                </p>
              </a>
            );
          })}
        </nav>

        {currentPath === '/about' && (
          <div className="mt-4 pt-4 border-t border-slate-100 dark:border-neutral-800/80 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600 dark:text-neutral-400">
            <p>
              PasteMagic is engineered, published, and maintained by{' '}
              <a
                href={OWNER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-indigo-600 dark:text-indigo-400 hover:underline"
              >
                Tria Morph Systems ({OWNER_URL})
              </a>
              .
            </p>
            <div className="flex items-center gap-3">
              <a
                href={REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-slate-900 dark:hover:text-neutral-200 underline underline-offset-2"
              >
                Source on GitHub
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="/llms-full.txt"
                className="hover:text-slate-900 dark:hover:text-neutral-200 underline underline-offset-2 font-mono text-[11px]"
              >
                llms-full.txt
              </a>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
