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
      <div className="bg-white dark:bg-[#1A1A1C] border border-stone-200 dark:border-neutral-800 rounded-2xl max-w-md w-full p-5 shadow-lg space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-semibold text-zinc-900 dark:text-zinc-100 text-sm">
              What was cleaned
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
              Summary of clutter removed from your copied text
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close summary"
            className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 hover:bg-stone-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="p-3.5 rounded-xl bg-[#FAF9F6] dark:bg-[#141416] border border-stone-200/80 dark:border-neutral-800">
            <span className="text-xs text-zinc-500">Size reduced</span>
            <div className="text-2xl font-medium text-zinc-900 dark:text-zinc-100 tabular-nums mt-1">
              {stats.reductionPercentage}%
            </div>
            <p className="text-[11px] text-zinc-500 mt-1 tabular-nums">
              {stats.charactersSaved.toLocaleString()} extra characters cleared
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#FAF9F6] dark:bg-[#141416] border border-stone-200/80 dark:border-neutral-800">
            <span className="text-xs text-zinc-500">Styles removed</span>
            <div className="text-2xl font-medium text-zinc-900 dark:text-zinc-100 tabular-nums mt-1">
              {stats.stylesStrippedCount}
            </div>
            <p className="text-[11px] text-zinc-500 mt-1">
              Fonts, colors, and highlights
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#FAF9F6] dark:bg-[#141416] border border-stone-200/80 dark:border-neutral-800">
            <span className="text-xs text-zinc-500">Link trackers</span>
            <div className="text-2xl font-medium text-zinc-900 dark:text-zinc-100 tabular-nums mt-1">
              {stats.trackingParamsRemovedCount}
            </div>
            <p className="text-[11px] text-zinc-500 mt-1">
              Tracking codes removed
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#FAF9F6] dark:bg-[#141416] border border-stone-200/80 dark:border-neutral-800">
            <span className="text-xs text-zinc-500">Hidden clutter</span>
            <div className="text-2xl font-medium text-zinc-900 dark:text-zinc-100 tabular-nums mt-1">
              {stats.tagsRemovedCount}
            </div>
            <p className="text-[11px] text-zinc-500 mt-1">
              Empty wrappers cleaned
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-full py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-white dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white font-medium text-xs transition-colors cursor-pointer"
        >
          Done
        </button>
      </div>
    </div>
  );
};
