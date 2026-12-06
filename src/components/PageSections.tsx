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
          ? 'min-w-0 mt-12 pt-10 border-t border-[#1F1B16]/10 dark:border-[#EFE9DE]/10 space-y-10'
          : 'min-w-0 space-y-10 pt-2'
      }
    >
      {/* Editorial explanation */}
      <section aria-label={page.directAnswerTitle} className="max-w-3xl space-y-3">
        <h2 className="font-display text-2xl sm:text-[28px] leading-snug text-[#1F1B16] dark:text-[#EFE9DE]">
          {page.directAnswerTitle}
        </h2>
        <p className="text-[15px] text-[#5E554A] dark:text-[#AAA398] leading-relaxed">
          {page.directAnswer}
        </p>
        {!page.showWorkspace && (
          <div className="pt-2">
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, '/')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-[13px] font-medium bg-[#1F1B16] hover:bg-[#332D26] text-[#FDFBF7] dark:bg-[#EFE9DE] dark:text-[#161513] dark:hover:bg-white transition-colors"
            >
              <span>Open clipboard cleaner</span>
              <ArrowRight className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
            </a>
          </div>
        )}
      </section>

      {/* Comparison Table (Home page only) */}
      {page.showComparisonTable && (
        <section
          aria-label="PasteMagic compared to Notepad and normal paste"
          className="min-w-0 w-full rounded-2xl bg-[#FDFBF7] dark:bg-[#1C1A18] border border-[#1F1B16]/10 dark:border-[#EFE9DE]/10 overflow-hidden"
        >
          <div className="px-5 py-4 border-b border-[#1F1B16]/8 dark:border-[#EFE9DE]/8">
            <h2 className="text-sm font-medium text-[#1F1B16] dark:text-[#EFE9DE]">
              How PasteMagic compares
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-[13px]">
              <thead>
                <tr className="border-b border-[#1F1B16]/8 dark:border-[#EFE9DE]/8 bg-[#EFE9DF]/45 dark:bg-[#262421]/50 text-[#5E554A] dark:text-[#AAA398]">
                  <th className="py-3 px-5 font-medium">When you paste</th>
                  <th className="py-3 px-5 font-semibold text-[#B84A27] dark:text-[#E07A57]">
                    PasteMagic
                  </th>
                  <th className="py-3 px-5 font-medium">Notepad / Plain paste</th>
                  <th className="py-3 px-5 font-medium">Regular Ctrl+V</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1F1B16]/8 dark:divide-[#EFE9DE]/8 text-[#5E554A] dark:text-[#AAA398]">
                <tr>
                  <td className="py-3 px-5 font-medium text-[#1F1B16] dark:text-[#EFE9DE]">
                    Removes stray fonts and highlight colors
                  </td>
                  <td className="py-3 px-5 text-[#16A34A] dark:text-[#4CC38A] font-medium">
                    <span className="inline-flex items-center gap-1.5">
                      <Check className="w-4 h-4 stroke-[1.5]" aria-hidden="true" /> Yes
                    </span>
                  </td>
                  <td className="py-3 px-5">Yes</td>
                  <td className="py-3 px-5">No</td>
                </tr>
                <tr>
                  <td className="py-3 px-5 font-medium text-[#1F1B16] dark:text-[#EFE9DE]">
                    Keeps bold, italics, headings, and lists
                  </td>
                  <td className="py-3 px-5 text-[#16A34A] dark:text-[#4CC38A] font-medium">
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
                  <td className="py-3 px-5 font-medium text-[#1F1B16] dark:text-[#EFE9DE]">
                    Keeps clickable links without tracking tags
                  </td>
                  <td className="py-3 px-5 text-[#16A34A] dark:text-[#4CC38A] font-medium">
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
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 min-w-0">
        <section
          aria-label={page.howToTitle}
          className="min-w-0 p-6 rounded-2xl bg-[#FDFBF7] dark:bg-[#1C1A18] border border-[#1F1B16]/10 dark:border-[#EFE9DE]/10"
        >
          <h2 className="font-display text-xl text-[#1F1B16] dark:text-[#EFE9DE] mb-4">
            {page.howToTitle}
          </h2>
          <ol className="space-y-4">
            {page.howToSteps.map((step, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-[#EFE9DF] dark:bg-[#262421] text-[#1F1B16] dark:text-[#EFE9DE] font-mono text-[11px] flex items-center justify-center shrink-0 tabular-nums mt-0.5">
                  {idx + 1}
                </span>
                <div>
                  <h3 className="text-[14px] font-medium text-[#1F1B16] dark:text-[#EFE9DE]">
                    {step.name}
                  </h3>
                  <p className="text-[13px] text-[#5E554A] dark:text-[#AAA398] leading-relaxed mt-0.5">
                    {step.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section
          aria-label="Common questions"
          className="p-6 rounded-2xl bg-[#FDFBF7] dark:bg-[#1C1A18] border border-[#1F1B16]/10 dark:border-[#EFE9DE]/10"
        >
          <h2 className="font-display text-xl text-[#1F1B16] dark:text-[#EFE9DE] mb-4">
            Common questions
          </h2>
          <dl className="space-y-4">
            {page.faqs.map((faq, idx) => (
              <div
                key={idx}
                className="pb-4 last:pb-0 border-b last:border-b-0 border-[#1F1B16]/8 dark:border-[#EFE9DE]/8"
              >
                <dt className="text-[14px] font-medium text-[#1F1B16] dark:text-[#EFE9DE]">
                  {faq.question}
                </dt>
                <dd className="text-[13px] text-[#5E554A] dark:text-[#AAA398] leading-relaxed mt-1">
                  {faq.answer}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      {/* Quiet Directory Links */}
      <section aria-label="Specific cleaners and guides" className="pt-2">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <h2 className="text-xs font-medium text-[#7B7266] dark:text-[#8A847A]">
            Dedicated tools and guides
          </h2>
          {currentPath === '/about' && (
            <div className="flex items-center gap-3 text-xs text-[#5E554A] dark:text-[#AAA398]">
              <a
                href={OWNER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#B84A27] dark:text-[#E07A57] hover:underline font-medium"
              >
                {OWNER_NAME}
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#1F1B16] dark:hover:text-[#EFE9DE] hover:underline"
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
                    ? 'bg-[#1F1B16] text-[#FDFBF7] border-[#1F1B16] dark:bg-[#EFE9DE] dark:text-[#161513] dark:border-[#EFE9DE] font-medium'
                    : 'bg-[#FDFBF7] dark:bg-[#1C1A18] border-[#1F1B16]/10 dark:border-[#EFE9DE]/10 text-[#5E554A] dark:text-[#AAA398] hover:border-[#1F1B16]/25 dark:hover:border-[#EFE9DE]/25 hover:text-[#1F1B16] dark:hover:text-[#EFE9DE]'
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
