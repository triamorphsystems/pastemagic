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
    { key: 'Alt+C', desc: 'Clear both boxes' },
    { key: 'Esc', desc: 'Close popups' },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Keyboard shortcuts"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs"
    >
      <div className="bg-white dark:bg-[#1A1A1C] border border-stone-200 dark:border-neutral-800 rounded-2xl max-w-sm w-full p-5 shadow-lg space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold text-zinc-900 dark:text-zinc-100 text-sm">
            Keyboard shortcuts
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shortcuts"
            className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 hover:bg-stone-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-2">
          {shortcuts.map((s, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between gap-3 py-2 border-b last:border-b-0 border-stone-100 dark:border-neutral-800 text-xs"
            >
              <span className="text-zinc-600 dark:text-zinc-300">{s.desc}</span>
              <kbd className="px-2 py-1 rounded bg-stone-100 dark:bg-neutral-800 border border-stone-200 dark:border-neutral-700 font-mono text-[11px] text-zinc-700 dark:text-zinc-300 shrink-0">
                {s.key}
              </kbd>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-full py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-white dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white font-medium text-xs transition-colors cursor-pointer"
        >
          Close
        </button>
      </div>
    </div>
  );
};
