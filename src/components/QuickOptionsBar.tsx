import React from 'react';
import { FilterOptions } from '../types';
import { RotateCcw, SlidersHorizontal, Check } from 'lucide-react';

interface QuickOptionsBarProps {
  options: FilterOptions;
  onChange: (options: FilterOptions) => void;
  onReset: () => void;
  showAllRules: boolean;
  onToggleAllRules: () => void;
}

export const QuickOptionsBar: React.FC<QuickOptionsBarProps> = ({
  options,
  onChange,
  onReset,
  showAllRules,
  onToggleAllRules,
}) => {
  const toggle = <K extends keyof FilterOptions>(key: K) => {
    onChange({
      ...options,
      [key]: !options[key],
    });
  };

  const areListsEnabled = options.keepUnorderedLists && options.keepOrderedLists;
  const toggleLists = () => {
    const next = !areListsEnabled;
    onChange({
      ...options,
      keepUnorderedLists: next,
      keepOrderedLists: next,
    });
  };

  return (
    <div className="bg-white dark:bg-[#1A1A1C] border border-stone-200 dark:border-neutral-800 rounded-2xl p-3 sm:px-4 transition-colors">
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Essential toggles */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[13px] text-zinc-500 dark:text-zinc-400 mr-1 select-none">
            Keep:
          </span>

          <ToolbarToggle label="Bold" checked={options.keepBold} onChange={() => toggle('keepBold')} />
          <ToolbarToggle label="Italic" checked={options.keepItalic} onChange={() => toggle('keepItalic')} />
          <ToolbarToggle label="Underline" checked={options.keepUnderline} onChange={() => toggle('keepUnderline')} />
          <ToolbarToggle label="Lists" checked={areListsEnabled} onChange={toggleLists} />
          <ToolbarToggle label="Headings" checked={options.keepHeadings} onChange={() => toggle('keepHeadings')} />
          <ToolbarToggle label="Links" checked={options.keepLinks} onChange={() => toggle('keepLinks')} />
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onReset}
            className="flex items-center gap-1.5 text-[13px] text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 px-2.5 py-1.5 rounded-lg hover:bg-stone-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
            title="Reset formatting options"
          >
            <RotateCcw className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
            <span>Reset</span>
          </button>

          <button
            type="button"
            onClick={onToggleAllRules}
            aria-expanded={showAllRules}
            className={`flex items-center gap-1.5 text-[13px] px-3 py-1.5 rounded-lg border transition-colors cursor-pointer ${
              showAllRules
                ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 border-zinc-900 dark:border-zinc-100 font-medium'
                : 'text-zinc-600 dark:text-zinc-300 border-stone-200 dark:border-neutral-700 hover:bg-stone-100 dark:hover:bg-neutral-800'
            }`}
          >
            <SlidersHorizontal className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
            <span>{showAllRules ? 'Fewer options' : 'More options'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

interface ToolbarToggleProps {
  label: string;
  checked: boolean;
  onChange: () => void;
}

const ToolbarToggle: React.FC<ToolbarToggleProps> = ({ label, checked, onChange }) => {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      onClick={onChange}
      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-[13px] border transition-colors cursor-pointer select-none ${
        checked
          ? 'bg-indigo-50/70 text-indigo-950 border-indigo-200 dark:bg-indigo-950/40 dark:text-indigo-200 dark:border-indigo-800/80 font-medium'
          : 'bg-transparent text-zinc-600 dark:text-zinc-400 border-stone-200 dark:border-neutral-800 hover:border-stone-300 dark:hover:border-neutral-700 hover:text-zinc-900 dark:hover:text-zinc-200'
      }`}
    >
      <span
        aria-hidden="true"
        className={`w-4 h-4 rounded flex items-center justify-center transition-colors ${
          checked
            ? 'bg-indigo-700 text-white dark:bg-indigo-500'
            : 'border border-stone-300 dark:border-neutral-600'
        }`}
      >
        {checked && <Check className="w-3 h-3 stroke-[2]" />}
      </span>
      <span>{label}</span>
    </button>
  );
};
