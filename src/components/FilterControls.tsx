import React from 'react';
import { FilterOptions } from '../types';
import { RotateCcw } from 'lucide-react';

interface FilterControlsProps {
  options: FilterOptions;
  onChange: (options: FilterOptions) => void;
  onReset: () => void;
}

export const FilterControls: React.FC<FilterControlsProps> = ({
  options,
  onChange,
  onReset,
}) => {
  const updateOption = <K extends keyof FilterOptions>(
    key: K,
    val: FilterOptions[K]
  ) => {
    onChange({
      ...options,
      [key]: val,
    });
  };

  return (
    <div className="bg-white dark:bg-[#1A1A1C] border border-stone-200 dark:border-neutral-800 rounded-2xl p-4 sm:p-5 transition-colors">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
            Detailed formatting options
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Fine-tune what stays and what gets cleaned up
          </p>
        </div>
        <button
          type="button"
          onClick={onReset}
          className="flex items-center gap-1.5 text-xs text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 cursor-pointer px-2.5 py-1.5 rounded-lg hover:bg-stone-100 dark:hover:bg-neutral-800 transition-colors"
        >
          <RotateCcw className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
          <span>Reset defaults</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Text styling */}
        <div className="bg-[#FAF9F6] dark:bg-[#141416] rounded-xl p-4 border border-stone-200/80 dark:border-neutral-800">
          <h3 className="text-[13px] font-medium text-zinc-900 dark:text-zinc-100 mb-3">
            Text styling
          </h3>
          <div className="space-y-3">
            <ToggleItem
              label="Keep bold"
              description="Preserves bold words and phrases"
              checked={options.keepBold}
              onChange={(c) => updateOption('keepBold', c)}
            />
            <ToggleItem
              label="Keep italic"
              description="Preserves italicized text"
              checked={options.keepItalic}
              onChange={(c) => updateOption('keepItalic', c)}
            />
            <ToggleItem
              label="Keep underline"
              description="Preserves underlined words"
              checked={options.keepUnderline}
              onChange={(c) => updateOption('keepUnderline', c)}
            />
            <ToggleItem
              label="Keep strikethrough"
              description="Preserves crossed-out text"
              checked={options.keepStrikethrough}
              onChange={(c) => updateOption('keepStrikethrough', c)}
            />
            <ToggleItem
              label="Keep sub and superscripts"
              description="Preserves footnotes and formulas"
              checked={options.keepSubSuper}
              onChange={(c) => updateOption('keepSubSuper', c)}
            />
            <ToggleItem
              label="Keep inline code"
              description="Preserves technical text formatting"
              checked={options.keepInlineCode}
              onChange={(c) => updateOption('keepInlineCode', c)}
            />
          </div>
        </div>

        {/* Headings & structure */}
        <div className="bg-[#FAF9F6] dark:bg-[#141416] rounded-xl p-4 border border-stone-200/80 dark:border-neutral-800">
          <h3 className="text-[13px] font-medium text-zinc-900 dark:text-zinc-100 mb-3">
            Headings and structure
          </h3>
          <div className="space-y-3">
            <ToggleItem
              label="Keep headings"
              description="Preserves section titles and sizes"
              checked={options.keepHeadings}
              onChange={(c) => updateOption('keepHeadings', c)}
            />
            {!options.keepHeadings && (
              <div className="ml-2 pl-3 border-l border-stone-200 dark:border-neutral-700 space-y-1.5 py-1">
                <span className="text-xs text-zinc-500">
                  When headings are turned off:
                </span>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => updateOption('headingHandling', 'flatten_to_bold')}
                    className={`text-xs px-2.5 py-1 rounded-md cursor-pointer ${
                      options.headingHandling === 'flatten_to_bold'
                        ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 font-medium'
                        : 'text-zinc-600 dark:text-zinc-400 bg-stone-200/60 dark:bg-neutral-800'
                    }`}
                  >
                    Make bold
                  </button>
                  <button
                    type="button"
                    onClick={() => updateOption('headingHandling', 'flatten_to_p')}
                    className={`text-xs px-2.5 py-1 rounded-md cursor-pointer ${
                      options.headingHandling === 'flatten_to_p'
                        ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 font-medium'
                        : 'text-zinc-600 dark:text-zinc-400 bg-stone-200/60 dark:bg-neutral-800'
                    }`}
                  >
                    Plain paragraph
                  </button>
                </div>
              </div>
            )}
            <ToggleItem
              label="Keep quote blocks"
              description="Preserves indented quotes"
              checked={options.keepBlockquotes}
              onChange={(c) => updateOption('keepBlockquotes', c)}
            />
            <ToggleItem
              label="Keep code blocks"
              description="Preserves multi-line code boxes"
              checked={options.keepCodeBlocks}
              onChange={(c) => updateOption('keepCodeBlocks', c)}
            />
            <ToggleItem
              label="Keep divider lines"
              description="Preserves horizontal separator lines"
              checked={options.keepHorizontalRules}
              onChange={(c) => updateOption('keepHorizontalRules', c)}
            />
          </div>
        </div>

        {/* Lists & tables */}
        <div className="bg-[#FAF9F6] dark:bg-[#141416] rounded-xl p-4 border border-stone-200/80 dark:border-neutral-800">
          <h3 className="text-[13px] font-medium text-zinc-900 dark:text-zinc-100 mb-3">
            Lists and tables
          </h3>
          <div className="space-y-3">
            <ToggleItem
              label="Keep bullet lists"
              description="Preserves bulleted points"
              checked={options.keepUnorderedLists}
              onChange={(c) => updateOption('keepUnorderedLists', c)}
            />
            <ToggleItem
              label="Keep numbered lists"
              description="Preserves numbered steps"
              checked={options.keepOrderedLists}
              onChange={(c) => updateOption('keepOrderedLists', c)}
            />
            <ToggleItem
              label="Keep tables"
              description="Preserves rows and columns"
              checked={options.keepTables}
              onChange={(c) => updateOption('keepTables', c)}
            />
            {options.keepTables && (
              <div className="ml-2 pl-3 border-l border-stone-200 dark:border-neutral-700 space-y-1.5 py-1">
                <span className="text-xs text-zinc-500">
                  Table style:
                </span>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => updateOption('tableHandling', 'clean_table')}
                    className={`text-xs px-2.5 py-1 rounded-md cursor-pointer ${
                      options.tableHandling === 'clean_table'
                        ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 font-medium'
                        : 'text-zinc-600 dark:text-zinc-400 bg-stone-200/60 dark:bg-neutral-800'
                    }`}
                  >
                    Clean table
                  </button>
                  <button
                    type="button"
                    onClick={() => updateOption('tableHandling', 'flatten_to_text')}
                    className={`text-xs px-2.5 py-1 rounded-md cursor-pointer ${
                      options.tableHandling === 'flatten_to_text'
                        ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 font-medium'
                        : 'text-zinc-600 dark:text-zinc-400 bg-stone-200/60 dark:bg-neutral-800'
                    }`}
                  >
                    Convert to text
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Links & images */}
        <div className="bg-[#FAF9F6] dark:bg-[#141416] rounded-xl p-4 border border-stone-200/80 dark:border-neutral-800">
          <h3 className="text-[13px] font-medium text-zinc-900 dark:text-zinc-100 mb-3">
            Links and images
          </h3>
          <div className="space-y-3">
            <ToggleItem
              label="Keep clickable links"
              description="Keeps hyperlinks (turns into plain text if off)"
              checked={options.keepLinks}
              onChange={(c) => updateOption('keepLinks', c)}
            />
            <ToggleItem
              label="Remove link tracking codes"
              description="Clears ad and marketing trackers from URLs"
              checked={options.stripTrackingParams}
              onChange={(c) => updateOption('stripTrackingParams', c)}
            />
            <ToggleItem
              label="Open links in a new tab"
              description="Makes pasted links open separately"
              checked={options.openLinksInNewTab}
              onChange={(c) => updateOption('openLinksInNewTab', c)}
            />
            <ToggleItem
              label="Keep images"
              description="Preserves embedded pictures"
              checked={options.keepImages}
              onChange={(c) => updateOption('keepImages', c)}
            />
          </div>
        </div>

        {/* Fonts & colors */}
        <div className="bg-[#FAF9F6] dark:bg-[#141416] rounded-xl p-4 border border-stone-200/80 dark:border-neutral-800">
          <h3 className="text-[13px] font-medium text-zinc-900 dark:text-zinc-100 mb-3">
            Fonts and colors
          </h3>
          <div className="space-y-3">
            <ToggleItem
              label="Remove all custom styling"
              description="Strips fonts, sizes, colors, and highlights"
              checked={options.stripInlineStyles}
              onChange={(c) => updateOption('stripInlineStyles', c)}
            />
            {!options.stripInlineStyles && (
              <div className="ml-3 space-y-2.5 pt-2 border-t border-stone-200 dark:border-neutral-800">
                <ToggleItem
                  label="Remove custom fonts"
                  description="Clears Arial, Times New Roman, etc."
                  checked={options.stripFontFamily}
                  onChange={(c) => updateOption('stripFontFamily', c)}
                />
                <ToggleItem
                  label="Remove font sizes"
                  description="Resets oversized or tiny text"
                  checked={options.stripFontSize}
                  onChange={(c) => updateOption('stripFontSize', c)}
                />
                <ToggleItem
                  label="Remove text colors"
                  description="Resets colored text to default"
                  checked={options.stripTextColor}
                  onChange={(c) => updateOption('stripTextColor', c)}
                />
                <ToggleItem
                  label="Remove highlight colors"
                  description="Clears background color fills"
                  checked={options.stripBackgroundColor}
                  onChange={(c) => updateOption('stripBackgroundColor', c)}
                />
              </div>
            )}
            <ToggleItem
              label="Remove hidden website tags"
              description="Strips layout tags left by web pages"
              checked={options.stripClassesAndIds}
              onChange={(c) => updateOption('stripClassesAndIds', c)}
            />
          </div>
        </div>

        {/* Spacing & cleanup */}
        <div className="bg-[#FAF9F6] dark:bg-[#141416] rounded-xl p-4 border border-stone-200/80 dark:border-neutral-800">
          <h3 className="text-[13px] font-medium text-zinc-900 dark:text-zinc-100 mb-3">
            Spacing and cleanup
          </h3>
          <div className="space-y-3">
            <ToggleItem
              label="Fix curly quotation marks"
              description="Converts curly quotes into standard quotes"
              checked={options.straightenQuotes}
              onChange={(c) => updateOption('straightenQuotes', c)}
            />
            <ToggleItem
              label="Remove invisible characters"
              description="Clears hidden gaps copied from editors"
              checked={options.removeZeroWidthChars}
              onChange={(c) => updateOption('removeZeroWidthChars', c)}
            />
            <ToggleItem
              label="Fix sticky spaces"
              description="Turns non-breaking spaces into normal spaces"
              checked={options.normalizeNonBreakingSpaces}
              onChange={(c) => updateOption('normalizeNonBreakingSpaces', c)}
            />
            <ToggleItem
              label="Remove extra blank lines"
              description="Keeps at most one empty line between paragraphs"
              checked={options.collapseBlankLines}
              onChange={(c) => updateOption('collapseBlankLines', c)}
            />
            <ToggleItem
              label="Remove empty formatting"
              description="Deletes leftover empty blocks"
              checked={options.removeEmptyTags}
              onChange={(c) => updateOption('removeEmptyTags', c)}
            />
            <ToggleItem
              label="Clean Microsoft Word clutter"
              description="Removes hidden Office tags and wrappers"
              checked={options.stripWordDocsArtifacts}
              onChange={(c) => updateOption('stripWordDocsArtifacts', c)}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

interface ToggleItemProps {
  label: string;
  description: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

const ToggleItem: React.FC<ToggleItemProps> = ({
  label,
  description,
  checked,
  onChange,
}) => {
  return (
    <label className="flex items-start justify-between gap-3 cursor-pointer group select-none">
      <div className="flex-1">
        <span className="text-xs font-medium text-zinc-800 dark:text-zinc-200 group-hover:text-zinc-950 dark:group-hover:text-white transition-colors">
          {label}
        </span>
        <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-snug mt-0.5">
          {description}
        </p>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={(e) => {
          e.preventDefault();
          onChange(!checked);
        }}
        className={`w-8 h-4.5 rounded-full transition-colors relative shrink-0 p-0.5 mt-0.5 cursor-pointer ${
          checked ? 'bg-indigo-700 dark:bg-indigo-500' : 'bg-stone-300 dark:bg-neutral-700'
        }`}
      >
        <div
          className={`w-3.5 h-3.5 rounded-full transition-transform bg-white ${
            checked ? 'translate-x-3.5' : 'translate-x-0'
          }`}
        />
      </button>
    </label>
  );
};
