import React from 'react';
import { ArrowRight } from 'lucide-react';

/**
 * Editorial before/after paper specimen rendered in PasteMagic's own material:
 * messy copied formatting tucked behind a cleanly typeset cream page.
 */
export const HeroSpecimen: React.FC = () => {
  return (
    <div className="relative pt-3 pb-4 select-none" aria-hidden="true">
      {/* Back scrap: messy copied source */}
      <div className="ml-6 sm:ml-10 mr-1 rounded-xl bg-[#EFE9DF] dark:bg-[#262421] border border-[#1F1B16]/10 dark:border-[#EFE9DE]/10 p-4 text-[12px] leading-relaxed text-[#5E554A] dark:text-[#AAA398] -rotate-1">
        <div className="flex items-center justify-between text-[11px] font-mono text-[#7B7266] dark:text-[#8A847A] mb-2">
          <span>Copied from web</span>
          <span>18 extra styles</span>
        </div>
        <p className="truncate">
          <span className="bg-amber-200/80 dark:bg-amber-500/20 text-[#1F1B16] dark:text-[#EFE9DE] px-1 rounded-xs">
            Quarterly Notes
          </span>{' '}
          <span className="line-through opacity-60">Arial 14pt · yellow highlight</span>
        </p>
        <p className="mt-1 truncate text-[11px] text-[#7B7266] dark:text-[#8A847A]">
          Long link with marketing tracking codes attached
        </p>
      </div>

      {/* Front sheet: clean typeset result */}
      <div className="relative -mt-6 mr-3 sm:mr-5 rounded-2xl bg-[#FDFBF7] dark:bg-[#1C1A18] border border-[#1F1B16]/12 dark:border-[#EFE9DE]/12 shadow-[0_10px_28px_rgba(31,27,22,0.07)] dark:shadow-none p-5 transition-colors">
        <div className="flex items-center justify-between text-[11px] text-[#7B7266] dark:text-[#8A847A] pb-3 mb-3 border-b border-[#1F1B16]/8 dark:border-[#EFE9DE]/8">
          <span className="font-medium text-[#1F1B16] dark:text-[#EFE9DE]">Clean page</span>
          <span className="font-mono text-[#B84A27] dark:text-[#E07A57] inline-flex items-center gap-1">
            <span>Ready to paste</span>
            <ArrowRight className="w-3 h-3 stroke-[1.5]" />
          </span>
        </div>

        <div className="space-y-2 text-[13px] text-[#1F1B16] dark:text-[#EFE9DE]">
          <p className="font-display text-[19px] leading-snug">
            Quarterly Notes
          </p>
          <p className="text-[#5E554A] dark:text-[#AAA398] leading-relaxed">
            Keep <strong className="font-semibold text-[#1F1B16] dark:text-[#EFE9DE]">bold emphasis</strong>, bullet points, and{' '}
            <span className="text-[#B84A27] dark:text-[#E07A57] underline underline-offset-3">
              clean links
            </span>{' '}
            without stray fonts.
          </p>
          <ul className="list-disc pl-4 space-y-1 text-xs text-[#5E554A] dark:text-[#AAA398] pt-0.5">
            <li>Matches your document font automatically</li>
            <li>Strips background highlights and link trackers</li>
          </ul>
        </div>
      </div>
    </div>
  );
};
