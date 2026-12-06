import React, { useRef, useEffect } from 'react';
import { Clipboard, Trash2 } from 'lucide-react';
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
        onShowToast('Clipboard is empty', 'info');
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

  const isHtml = /<\/?[a-z][\s\S]*>/i.test(rawInput);

  return (
    <div className="flex flex-col h-full min-w-0 bg-[#EFE9DF]/45 dark:bg-[#161513]/60 transition-colors">
      {/* Draft sheet header */}
      <div className="px-4 sm:px-5 py-3 border-b border-[#1F1B16]/8 dark:border-[#EFE9DE]/8 flex items-center justify-between gap-2">
        <span className="text-[13px] font-medium text-[#5E554A] dark:text-[#AAA398]">
          What you copied
        </span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleManualPasteClick}
            className="flex items-center gap-1.5 text-xs px-2.5 py-1.5 rounded-lg text-[#1F1B16] dark:text-[#EFE9DE] bg-[#FDFBF7] dark:bg-[#262421] border border-[#1F1B16]/10 dark:border-[#EFE9DE]/10 hover:bg-white dark:hover:bg-[#2E2B28] cursor-pointer transition-colors"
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
              className="flex items-center gap-1 text-xs px-2 py-1.5 rounded-lg text-[#7B7266] hover:text-[#1F1B16] dark:text-[#8A847A] dark:hover:text-[#EFE9DE] transition-colors cursor-pointer"
              title="Clear"
              aria-label="Clear pasted text"
            >
              <Trash2 className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
              <span>Clear</span>
            </button>
          )}
        </div>
      </div>

      {/* Draft body */}
      <div className="relative flex-1 p-5 overflow-y-auto min-h-[340px] max-h-[520px]">
        {!rawInput && (
          <div
            onClick={() => editableRef.current?.focus()}
            className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center cursor-text select-none"
          >
            <p className="text-sm font-medium text-[#1F1B16] dark:text-[#EFE9DE]">
              Paste anywhere on this page
            </p>
            <p className="text-xs text-[#5E554A] dark:text-[#AAA398] mt-1.5 max-w-xs leading-relaxed">
              Press{' '}
              <kbd className="px-1.5 py-0.5 rounded bg-[#FDFBF7] dark:bg-[#262421] border border-[#1F1B16]/12 dark:border-[#EFE9DE]/12 font-mono text-[11px] text-[#1F1B16] dark:text-[#EFE9DE]">
                Ctrl+V
              </kbd>{' '}
              and PasteMagic cleans it right away
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs text-[#7B7266] dark:text-[#8A847A]">
              <span>Try an example:</span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onLoadSample('messy-article');
                }}
                className="text-[#B84A27] dark:text-[#E07A57] hover:underline cursor-pointer font-medium"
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
                className="text-[#B84A27] dark:text-[#E07A57] hover:underline cursor-pointer font-medium"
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
                className="text-[#B84A27] dark:text-[#E07A57] hover:underline cursor-pointer font-medium"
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
          aria-label="Original pasted text"
          onPaste={handlePasteEvent}
          onInput={handleInput}
          className={`min-h-full text-sm text-[#1F1B16] dark:text-[#EFE9DE] outline-none break-words font-sans leading-relaxed ${
            isHtml ? 'whitespace-normal space-y-2' : 'whitespace-pre-wrap'
          }`}
          tabIndex={0}
        />
      </div>

      {/* Quiet footer */}
      <div className="px-4 sm:px-5 py-2.5 border-t border-[#1F1B16]/8 dark:border-[#EFE9DE]/8 flex items-center justify-between text-xs text-[#7B7266] dark:text-[#8A847A]">
        <span className="tabular-nums font-mono">{wordCount.toLocaleString()} words</span>
        <span>Ctrl+V to paste</span>
      </div>
    </div>
  );
};
