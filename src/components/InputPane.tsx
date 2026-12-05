import React, { useRef, useEffect } from 'react';
import { Clipboard, Trash2, FileText } from 'lucide-react';
import { readClipboard } from '../utils/clipboard';

interface InputPaneProps {
  rawInput: string;
  onInputChange: (newRaw: string) => void;
  onClear: () => void;
  onLoadSample: (sampleId: string) => void;
  onShowToast: (msg: string, type?: 'success' | 'info' | 'error') => void;
}

export const InputPane: React.FC<InputPaneProps> = ({
  rawInput,
  onInputChange,
  onClear,
  onLoadSample,
  onShowToast,
}) => {
  const editableRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (editableRef.current && editableRef.current.innerHTML !== rawInput) {
      editableRef.current.innerHTML = rawInput;
    }
  }, [rawInput]);

  const handlePasteEvent = (e: React.ClipboardEvent<HTMLDivElement>) => {
    e.preventDefault();
    const html = e.clipboardData.getData('text/html');
    const text = e.clipboardData.getData('text/plain');
    const contentToUse = html && html.trim() ? html : text;
    onInputChange(contentToUse);
    onShowToast('Pasted and cleaned', 'info');
  };

  const handleManualPasteClick = async () => {
    try {
      const clip = await readClipboard();
      if (!clip || (!clip.html && !clip.text)) {
        onShowToast('Your clipboard is empty', 'info');
        return;
      }
      const content = clip.html && clip.html.trim() ? clip.html : clip.text;
      onInputChange(content);
      onShowToast('Pasted and cleaned', 'info');
    } catch {
      onShowToast('Press Ctrl+V or Cmd+V to paste', 'info');
    }
  };

  const handleInput = () => {
    if (editableRef.current) {
      onInputChange(editableRef.current.innerHTML);
    }
  };

  const wordCount = rawInput
    .replace(/<[^>]*>/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  return (
    <div className="flex flex-col h-full bg-white dark:bg-[#1A1A1C] border border-stone-200 dark:border-neutral-800 rounded-2xl overflow-hidden transition-colors">
      {/* Pane Header */}
      <div className="px-4 py-3 border-b border-stone-100 dark:border-neutral-800/80 flex items-center justify-between gap-2">
        <span className="text-[13px] font-medium text-zinc-900 dark:text-zinc-100">
          Original text
        </span>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleManualPasteClick}
            className="flex items-center gap-1.5 text-xs px-2.5 py-1.5 rounded-lg text-zinc-700 dark:text-zinc-300 border border-stone-200 dark:border-neutral-700 hover:bg-stone-100 dark:hover:bg-neutral-800 cursor-pointer transition-colors"
            title="Paste from clipboard"
            aria-label="Paste from clipboard"
          >
            <Clipboard className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
            <span>Paste</span>
          </button>

          {rawInput && (
            <button
              type="button"
              onClick={onClear}
              className="flex items-center gap-1 text-xs px-2.5 py-1.5 rounded-lg text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 hover:bg-stone-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
              title="Clear text"
              aria-label="Clear text"
            >
              <Trash2 className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
              <span>Clear</span>
            </button>
          )}
        </div>
      </div>

      {/* Editor Body */}
      <div className="relative flex-1 p-5 overflow-y-auto min-h-[360px] max-h-[540px]">
        {!rawInput && (
          <div
            onClick={() => editableRef.current?.focus()}
            className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center cursor-text select-none"
          >
            <div className="w-10 h-10 rounded-xl bg-stone-100 dark:bg-neutral-800/80 flex items-center justify-center text-zinc-500 dark:text-zinc-400 mb-3">
              <FileText className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
            </div>
            <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
              Paste anything you copied
            </p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1.5 max-w-xs leading-relaxed">
              Press{' '}
              <kbd className="px-1.5 py-0.5 rounded bg-stone-100 dark:bg-neutral-800 border border-stone-200 dark:border-neutral-700 font-mono text-[11px] text-zinc-700 dark:text-zinc-300">
                Ctrl+V
              </kbd>{' '}
              anywhere on this page
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
              <span>Or try an example:</span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onLoadSample('messy-article');
                }}
                className="text-indigo-700 dark:text-indigo-400 hover:underline cursor-pointer font-medium"
              >
                Web article
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onLoadSample('google-docs');
                }}
                className="text-indigo-700 dark:text-indigo-400 hover:underline cursor-pointer font-medium"
              >
                Google Doc
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onLoadSample('word-doc');
                }}
                className="text-indigo-700 dark:text-indigo-400 hover:underline cursor-pointer font-medium"
              >
                Word note
              </button>
            </div>
          </div>
        )}

        <div
          ref={editableRef}
          contentEditable
          suppressHydrationWarning
          role="textbox"
          aria-multiline="true"
          aria-label="Original text input"
          onPaste={handlePasteEvent}
          onInput={handleInput}
          className="min-h-full text-sm text-zinc-800 dark:text-zinc-200 outline-none whitespace-pre-wrap break-words font-sans leading-relaxed"
          tabIndex={0}
        />
      </div>

      {/* Quiet Footer */}
      <div className="px-4 py-2.5 border-t border-stone-100 dark:border-neutral-800/80 flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
        <span className="tabular-nums">{wordCount.toLocaleString()} words</span>
        <span>Paste with Ctrl+V</span>
      </div>
    </div>
  );
};
