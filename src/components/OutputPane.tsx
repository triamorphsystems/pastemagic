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
  html: 'Copy HTML',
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
      message = 'Copied clean HTML';
    } else {
      ok = await copyPlainText(cleanText);
      message = 'Copied plain text';
    }

    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
      onShowToast(message, 'info');
    } else {
      onShowToast('Press Ctrl+C to copy', 'error');
    }
  };

  return (
    <div className="flex flex-col h-full min-w-0 bg-[#FDFBF7] dark:bg-[#1C1A18] transition-colors">
      {/* Clean sheet header */}
      <div className="px-4 sm:px-5 py-3 border-b border-[#1F1B16]/8 dark:border-[#EFE9DE]/8 flex flex-wrap items-center justify-between gap-2">
        <div role="tablist" aria-label="Output view" className="flex items-center gap-1">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'preview'}
            onClick={() => setActiveTab('preview')}
            className={`px-2.5 py-1.5 rounded-lg text-xs transition-colors cursor-pointer ${
              activeTab === 'preview'
                ? 'bg-[#EFE9DF] dark:bg-[#262421] text-[#1F1B16] dark:text-[#EFE9DE] font-medium'
                : 'text-[#7B7266] hover:text-[#1F1B16] dark:text-[#8A847A] dark:hover:text-[#EFE9DE]'
            }`}
          >
            Clean page
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'text'}
            onClick={() => setActiveTab('text')}
            className={`px-2.5 py-1.5 rounded-lg text-xs transition-colors cursor-pointer ${
              activeTab === 'text'
                ? 'bg-[#EFE9DF] dark:bg-[#262421] text-[#1F1B16] dark:text-[#EFE9DE] font-medium'
                : 'text-[#7B7266] hover:text-[#1F1B16] dark:text-[#8A847A] dark:hover:text-[#EFE9DE]'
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
                ? 'bg-[#EFE9DF] dark:bg-[#262421] text-[#1F1B16] dark:text-[#EFE9DE] font-medium'
                : 'text-[#7B7266] hover:text-[#1F1B16] dark:text-[#8A847A] dark:hover:text-[#EFE9DE]'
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
                ? 'bg-[#EFE9DF] dark:bg-[#262421] text-[#1F1B16] dark:text-[#EFE9DE] font-medium'
                : 'text-[#7B7266] hover:text-[#1F1B16] dark:text-[#8A847A] dark:hover:text-[#EFE9DE]'
            }`}
          >
            HTML
          </button>
        </div>

        {/* Single Terracotta / Cream primary action */}
        <button
          type="button"
          disabled={!hasContent}
          onClick={handleCopyActive}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
            hasContent
              ? 'bg-[#B84A27] hover:bg-[#9F3E1F] text-white dark:bg-[#EFE9DE] dark:text-[#161513] dark:hover:bg-white'
              : 'bg-[#EFE9DF] dark:bg-[#262421] text-[#7B7266] dark:text-[#8A847A] cursor-not-allowed'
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

      {/* Content view */}
      <div className="flex-1 p-5 overflow-y-auto min-h-[340px] max-h-[520px]">
        {!hasContent ? (
          <div className="h-full flex flex-col items-center justify-center p-8 text-center select-none">
            <p className="text-xs text-[#7B7266] dark:text-[#8A847A]">
              Your cleaned text appears here
            </p>
          </div>
        ) : (
          <>
            {activeTab === 'preview' && (
              <div
                suppressHydrationWarning
                className="sanitized-preview text-[#1F1B16] dark:text-[#EFE9DE]"
                dangerouslySetInnerHTML={{ __html: cleanHtml }}
              />
            )}

            {activeTab === 'text' && (
              <pre className="font-sans text-sm text-[#1F1B16] dark:text-[#EFE9DE] whitespace-pre-wrap leading-relaxed">
                {cleanText}
              </pre>
            )}

            {activeTab === 'markdown' && (
              <pre className="font-mono text-xs text-[#1F1B16] dark:text-[#EFE9DE] bg-[#F7F4EE] dark:bg-[#161513] p-4 rounded-xl overflow-x-auto whitespace-pre-wrap leading-relaxed border border-[#1F1B16]/8 dark:border-[#EFE9DE]/8">
                {cleanMarkdown}
              </pre>
            )}

            {activeTab === 'html' && (
              <pre className="font-mono text-xs text-[#1F1B16] dark:text-[#EFE9DE] bg-[#F7F4EE] dark:bg-[#161513] p-4 rounded-xl overflow-x-auto whitespace-pre-wrap leading-relaxed border border-[#1F1B16]/8 dark:border-[#EFE9DE]/8">
                {cleanHtml}
              </pre>
            )}
          </>
        )}
      </div>

      {/* Quiet footer summary */}
      <div className="px-4 sm:px-5 py-2.5 border-t border-[#1F1B16]/8 dark:border-[#EFE9DE]/8 flex items-center justify-between text-xs text-[#7B7266] dark:text-[#8A847A]">
        {hasContent ? (
          <div className="flex items-center gap-2 tabular-nums">
            {stats.stylesStrippedCount > 0 ? (
              <span>{stats.stylesStrippedCount} messy styles removed</span>
            ) : (
              <span>Clean and ready</span>
            )}
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={onOpenStats}
              className="text-[#B84A27] dark:text-[#E07A57] hover:underline cursor-pointer"
            >
              See details
            </button>
          </div>
        ) : (
          <span>Ready for Word, Docs, Notion, or email</span>
        )}
        <span>Ctrl+C to copy</span>
      </div>
    </div>
  );
};
