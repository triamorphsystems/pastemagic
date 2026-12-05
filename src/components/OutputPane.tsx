import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { SanitizerResult } from '../types';
import { copyRichText, copyPlainText } from '../utils/clipboard';

interface OutputPaneProps {
  sanitized: SanitizerResult;
  onShowToast: (msg: string, type?: 'success' | 'info' | 'error') => void;
  onOpenStats: () => void;
  defaultTab?: 'preview' | 'markdown' | 'html' | 'text';
}

type TabType = 'preview' | 'markdown' | 'html' | 'text';

const COPY_LABELS: Record<TabType, string> = {
  preview: 'Copy clean text',
  text: 'Copy plain text',
  markdown: 'Copy Markdown',
  html: 'Copy code',
};

export const OutputPane: React.FC<OutputPaneProps> = ({
  sanitized,
  onShowToast,
  onOpenStats,
  defaultTab = 'preview',
}) => {
  const [activeTab, setActiveTab] = useState<TabType>(defaultTab);
  const [copied, setCopied] = useState<boolean>(false);

  React.useEffect(() => {
    setActiveTab(defaultTab);
  }, [defaultTab]);

  const { cleanHtml, cleanText, cleanMarkdown, stats } = sanitized;
  const hasContent = Boolean(cleanHtml && cleanHtml.trim());

  const handleCopyActive = async () => {
    if (!hasContent) return;

    let ok = false;
    let message = 'Copied clean text';

    if (activeTab === 'preview') {
      ok = await copyRichText(cleanHtml, cleanText);
      message = 'Copied clean formatted text';
    } else if (activeTab === 'markdown') {
      ok = await copyPlainText(cleanMarkdown);
      message = 'Copied Markdown';
    } else if (activeTab === 'html') {
      ok = await copyPlainText(cleanHtml);
      message = 'Copied clean code';
    } else {
      ok = await copyPlainText(cleanText);
      message = 'Copied plain text';
    }

    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
      onShowToast(message, 'info');
    } else {
      onShowToast('Could not copy automatically — please try Ctrl+C', 'error');
    }
  };

  return (
    <div className="flex flex-col h-full bg-white dark:bg-[#1A1A1C] border border-stone-200 dark:border-neutral-800 rounded-2xl overflow-hidden transition-colors">
      {/* Pane Header */}
      <div className="px-4 py-3 border-b border-stone-100 dark:border-neutral-800/80 flex flex-wrap items-center justify-between gap-2">
        {/* Human-friendly view tabs */}
        <div role="tablist" aria-label="Output format" className="flex items-center gap-1">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'preview'}
            onClick={() => setActiveTab('preview')}
            className={`px-2.5 py-1.5 rounded-lg text-xs transition-colors cursor-pointer ${
              activeTab === 'preview'
                ? 'bg-stone-100 dark:bg-neutral-800 text-zinc-900 dark:text-zinc-100 font-medium'
                : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200'
            }`}
          >
            Clean text
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'text'}
            onClick={() => setActiveTab('text')}
            className={`px-2.5 py-1.5 rounded-lg text-xs transition-colors cursor-pointer ${
              activeTab === 'text'
                ? 'bg-stone-100 dark:bg-neutral-800 text-zinc-900 dark:text-zinc-100 font-medium'
                : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200'
            }`}
          >
            Plain text
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'markdown'}
            onClick={() => setActiveTab('markdown')}
            className={`px-2.5 py-1.5 rounded-lg text-xs transition-colors cursor-pointer ${
              activeTab === 'markdown'
                ? 'bg-stone-100 dark:bg-neutral-800 text-zinc-900 dark:text-zinc-100 font-medium'
                : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200'
            }`}
          >
            Markdown
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'html'}
            onClick={() => setActiveTab('html')}
            className={`px-2.5 py-1.5 rounded-lg text-xs transition-colors cursor-pointer ${
              activeTab === 'html'
                ? 'bg-stone-100 dark:bg-neutral-800 text-zinc-900 dark:text-zinc-100 font-medium'
                : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200'
            }`}
          >
            Code
          </button>
        </div>

        {/* Single Clear Copy Button */}
        <button
          type="button"
          disabled={!hasContent}
          onClick={handleCopyActive}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
            hasContent
              ? 'bg-indigo-700 hover:bg-indigo-800 text-white dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white'
              : 'bg-stone-100 dark:bg-neutral-800 text-zinc-400 dark:text-zinc-500 cursor-not-allowed'
          }`}
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
              <span>{COPY_LABELS[activeTab]}</span>
            </>
          )}
        </button>
      </div>

      {/* Content View */}
      <div className="flex-1 p-5 overflow-y-auto min-h-[360px] max-h-[540px]">
        {!hasContent ? (
          <div className="h-full flex flex-col items-center justify-center p-8 text-center select-none">
            <p className="text-xs text-zinc-400 dark:text-zinc-500">
              Your cleaned text will appear here
            </p>
          </div>
        ) : (
          <>
            {activeTab === 'preview' && (
              <div
                suppressHydrationWarning
                className="sanitized-preview text-zinc-900 dark:text-zinc-100"
                dangerouslySetInnerHTML={{ __html: cleanHtml }}
              />
            )}

            {activeTab === 'text' && (
              <pre className="font-sans text-sm text-zinc-800 dark:text-zinc-200 whitespace-pre-wrap leading-relaxed">
                {cleanText}
              </pre>
            )}

            {activeTab === 'markdown' && (
              <pre className="font-mono text-xs text-zinc-800 dark:text-zinc-200 bg-[#FAF9F6] dark:bg-[#141416] p-4 rounded-xl overflow-x-auto whitespace-pre-wrap leading-relaxed border border-stone-200/80 dark:border-neutral-800">
                {cleanMarkdown}
              </pre>
            )}

            {activeTab === 'html' && (
              <pre className="font-mono text-xs text-zinc-800 dark:text-zinc-200 bg-[#FAF9F6] dark:bg-[#141416] p-4 rounded-xl overflow-x-auto whitespace-pre-wrap leading-relaxed border border-stone-200/80 dark:border-neutral-800">
                {cleanHtml}
              </pre>
            )}
          </>
        )}
      </div>

      {/* Calm Footer Summary */}
      <div className="px-4 py-2.5 border-t border-stone-100 dark:border-neutral-800/80 flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
        {hasContent ? (
          <div className="flex items-center gap-2 tabular-nums">
            {stats.stylesStrippedCount > 0 ? (
              <span>{stats.stylesStrippedCount} messy styles removed</span>
            ) : (
              <span>Clean and ready to paste</span>
            )}
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={onOpenStats}
              className="text-indigo-700 dark:text-indigo-400 hover:underline cursor-pointer"
            >
              See details
            </button>
          </div>
        ) : (
          <span>Ready for Word, Docs, Notion, or email</span>
        )}
        <span>Copy with Ctrl+C</span>
      </div>
    </div>
  );
};
