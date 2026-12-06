import React from 'react';
import { SanitizerStats } from '../types';
import { X } from 'lucide-react';

interface StatsModalProps {
  stats: SanitizerStats;
  onClose: () => void;
}

export const StatsModal: React.FC<StatsModalProps> = ({ stats, onClose }) => {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Cleanup summary"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs"
    >
      <div className="bg-[#FDFBF7] dark:bg-[#1C1A18] border border-[#1F1B16]/12 dark:border-[#EFE9DE]/12 rounded-2xl max-w-md w-full p-5 shadow-xl space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-semibold text-[#1F1B16] dark:text-[#EFE9DE] text-sm">
              What was cleaned
            </h2>
            <p className="text-xs text-[#5E554A] dark:text-[#AAA398] mt-0.5">
              Summary of clutter removed from your copied text
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close summary"
            className="p-1.5 rounded-lg text-[#7B7266] hover:text-[#1F1B16] dark:hover:text-[#EFE9DE] hover:bg-[#EFE9DF] dark:hover:bg-[#262421] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="p-3.5 rounded-xl bg-[#EFE9DF]/55 dark:bg-[#262421] border border-[#1F1B16]/8 dark:border-[#EFE9DE]/8">
            <span className="text-xs text-[#5E554A] dark:text-[#AAA398]">Size reduced</span>
            <div className="text-2xl font-medium text-[#1F1B16] dark:text-[#EFE9DE] tabular-nums mt-1">
              {stats.reductionPercentage}%
            </div>
            <p className="text-[11px] text-[#7B7266] dark:text-[#8A847A] mt-1 tabular-nums">
              {stats.charactersSaved.toLocaleString()} extra characters cleared
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#EFE9DF]/55 dark:bg-[#262421] border border-[#1F1B16]/8 dark:border-[#EFE9DE]/8">
            <span className="text-xs text-[#5E554A] dark:text-[#AAA398]">Styles removed</span>
            <div className="text-2xl font-medium text-[#1F1B16] dark:text-[#EFE9DE] tabular-nums mt-1">
              {stats.stylesStrippedCount}
            </div>
            <p className="text-[11px] text-[#7B7266] dark:text-[#8A847A] mt-1">
              Fonts, colors, and highlights
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#EFE9DF]/55 dark:bg-[#262421] border border-[#1F1B16]/8 dark:border-[#EFE9DE]/8">
            <span className="text-xs text-[#5E554A] dark:text-[#AAA398]">Link trackers</span>
            <div className="text-2xl font-medium text-[#1F1B16] dark:text-[#EFE9DE] tabular-nums mt-1">
              {stats.trackingParamsRemovedCount}
            </div>
            <p className="text-[11px] text-[#7B7266] dark:text-[#8A847A] mt-1">
              Tracking codes removed
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#EFE9DF]/55 dark:bg-[#262421] border border-[#1F1B16]/8 dark:border-[#EFE9DE]/8">
            <span className="text-xs text-[#5E554A] dark:text-[#AAA398]">Hidden clutter</span>
            <div className="text-2xl font-medium text-[#1F1B16] dark:text-[#EFE9DE] tabular-nums mt-1">
              {stats.tagsRemovedCount}
            </div>
            <p className="text-[11px] text-[#7B7266] dark:text-[#8A847A] mt-1">
              Empty wrappers cleaned
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-full py-2.5 rounded-lg bg-[#1F1B16] hover:bg-[#332D26] text-[#FDFBF7] dark:bg-[#EFE9DE] dark:text-[#161513] dark:hover:bg-white font-medium text-xs transition-colors cursor-pointer"
        >
          Done
        </button>
      </div>
    </div>
  );
};
