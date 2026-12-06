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
    <div className="px-4 sm:px-5 py-3 border-b border-[#1F1B16]/8 dark:border-[#EFE9DE]/8 bg-[#FDFBF7] dark:bg-[#1C1A18] flex flex-wrap items-center justify-between gap-3">
      {/* Essential plain-English toggles */}
      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
        <span className="text-[13px] text-[#7B7266] dark:text-[#8A847A] mr-1 select-none">
          Keep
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
          className="flex items-center gap-1.5 text-[13px] text-[#5E554A] hover:text-[#1F1B16] dark:text-[#AAA398] dark:hover:text-[#EFE9DE] px-2.5 py-1.5 rounded-lg hover:bg-[#EFE9DF]/70 dark:hover:bg-[#262421] transition-colors cursor-pointer"
          title="Reset options"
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
              ? 'bg-[#1F1B16] text-[#FDFBF7] border-[#1F1B16] dark:bg-[#EFE9DE] dark:text-[#161513] dark:border-[#EFE9DE] font-medium'
              : 'text-[#5E554A] dark:text-[#AAA398] border-[#1F1B16]/10 dark:border-[#EFE9DE]/10 hover:bg-[#EFE9DF]/70 dark:hover:bg-[#262421]'
          }`}
        >
          <SlidersHorizontal className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
          <span>{showAllRules ? 'Hide options' : 'Customize'}</span>
        </button>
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
      className={`inline-flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[13px] transition-colors cursor-pointer select-none ${
        checked
          ? 'bg-[#EFE9DF] dark:bg-[#262421] text-[#1F1B16] dark:text-[#EFE9DE] font-medium'
          : 'text-[#7B7266] dark:text-[#8A847A] hover:text-[#1F1B16] dark:hover:text-[#EFE9DE] hover:bg-[#EFE9DF]/50 dark:hover:bg-[#262421]/50'
      }`}
    >
      <span
        aria-hidden="true"
        className={`w-4 h-4 rounded-[5px] flex items-center justify-center transition-colors ${
          checked
            ? 'bg-[#B84A27] text-white dark:bg-[#E07A57] dark:text-[#161513]'
            : 'border border-[#1F1B16]/20 dark:border-[#EFE9DE]/20'
        }`}
      >
        {checked && <Check className="w-3 h-3 stroke-[2.25]" />}
      </span>
      <span>{label}</span>
    </button>
  );
};
