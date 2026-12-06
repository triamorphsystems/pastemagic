import React from 'react';
import { X } from 'lucide-react';

interface ShortcutsModalProps {
  onClose: () => void;
}

export const ShortcutsModal: React.FC<ShortcutsModalProps> = ({ onClose }) => {
  const shortcuts = [
    { key: 'Ctrl+V / Cmd+V', desc: 'Paste and clean from anywhere on the page' },
    { key: 'Ctrl+C / Cmd+C', desc: 'Copy clean formatted text back' },
    { key: 'Alt+M', desc: 'Copy as Markdown' },
    { key: 'Alt+T', desc: 'Copy as plain text' },
    { key: 'Alt+C', desc: 'Clear both sides' },
    { key: 'Esc', desc: 'Close popups' },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Keyboard shortcuts"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs"
    >
      <div className="bg-[#FDFBF7] dark:bg-[#1C1A18] border border-[#1F1B16]/12 dark:border-[#EFE9DE]/12 rounded-2xl max-w-sm w-full p-5 shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold text-[#1F1B16] dark:text-[#EFE9DE] text-sm">
            Keyboard shortcuts
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shortcuts"
            className="p-1.5 rounded-lg text-[#7B7266] hover:text-[#1F1B16] dark:hover:text-[#EFE9DE] hover:bg-[#EFE9DF] dark:hover:bg-[#262421] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-2">
          {shortcuts.map((s, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between gap-3 py-2 border-b last:border-b-0 border-[#1F1B16]/8 dark:border-[#EFE9DE]/8 text-xs"
            >
              <span className="text-[#5E554A] dark:text-[#AAA398]">{s.desc}</span>
              <kbd className="px-2 py-1 rounded bg-[#EFE9DF] dark:bg-[#262421] border border-[#1F1B16]/10 dark:border-[#EFE9DE]/10 font-mono text-[11px] text-[#1F1B16] dark:text-[#EFE9DE] shrink-0">
                {s.key}
              </kbd>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-full py-2.5 rounded-lg bg-[#1F1B16] hover:bg-[#332D26] text-[#FDFBF7] dark:bg-[#EFE9DE] dark:text-[#161513] dark:hover:bg-white font-medium text-xs transition-colors cursor-pointer"
        >
          Close
        </button>
      </div>
    </div>
  );
};
