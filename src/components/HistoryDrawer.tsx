import React from 'react';
import { X, Trash2, Clock, ArrowRight } from 'lucide-react';

export interface HistoryItem {
  id: string;
  timestamp: number;
  snippet: string;
  html: string;
  cleanText: string;
}

interface HistoryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  history: HistoryItem[];
  onSelect: (item: HistoryItem) => void;
  onClearAll: () => void;
  onDeleteItem: (id: string) => void;
}

export const HistoryDrawer: React.FC<HistoryDrawerProps> = ({
  isOpen,
  onClose,
  history,
  onSelect,
  onClearAll,
  onDeleteItem,
}) => {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Recent pastes"
      className="fixed inset-0 z-50 overflow-hidden bg-black/30 backdrop-blur-xs flex justify-end"
    >
      <div className="w-full max-w-sm bg-white dark:bg-[#141416] border-l border-stone-200 dark:border-neutral-800 h-full flex flex-col shadow-xl">
        <div className="p-4 border-b border-stone-200 dark:border-neutral-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-zinc-500 stroke-[1.5]" aria-hidden="true" />
            <h2 className="font-medium text-xs text-zinc-900 dark:text-zinc-100">
              Recent pastes
            </h2>
            <span className="text-[11px] text-zinc-500 tabular-nums">({history.length})</span>
          </div>

          <div className="flex items-center gap-1">
            {history.length > 0 && (
              <button
                type="button"
                onClick={onClearAll}
                className="p-1.5 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 rounded-lg transition-colors cursor-pointer"
                title="Clear all"
                aria-label="Clear all recent pastes"
              >
                <Trash2 className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close recent pastes"
              className="p-1.5 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 rounded-lg transition-colors cursor-pointer"
            >
              <X className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="px-4 py-2.5 border-b border-stone-100 dark:border-neutral-800/80 text-xs text-zinc-500 dark:text-zinc-400">
          Saved only on your device
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-2.5">
          {history.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6">
              <p className="text-xs text-zinc-500">Nothing saved yet</p>
            </div>
          ) : (
            history.map((item) => (
              <div
                key={item.id}
                onClick={() => {
                  onSelect(item);
                  onClose();
                }}
                className="group p-3.5 rounded-xl border border-stone-200 dark:border-neutral-800 hover:border-stone-400 dark:hover:border-neutral-600 bg-[#FAF9F6] dark:bg-[#1A1A1C] transition-colors cursor-pointer"
              >
                <div className="flex items-center justify-between text-[11px] text-zinc-500 mb-1.5 tabular-nums">
                  <span>
                    {new Date(item.timestamp).toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </span>
                  <div className="flex items-center gap-2">
                    <span>{item.cleanText.length} chars</span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteItem(item.id);
                      }}
                      className="opacity-0 group-hover:opacity-100 hover:text-zinc-900 dark:hover:text-zinc-100 transition-opacity cursor-pointer"
                      title="Delete entry"
                      aria-label="Delete entry"
                    >
                      <Trash2 className="w-3.5 h-3.5 stroke-[1.5]" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <p className="text-xs text-zinc-700 dark:text-zinc-300 line-clamp-2 leading-relaxed">
                  {item.snippet || 'Empty paste'}
                </p>

                <div className="mt-2 flex items-center justify-between text-[11px] text-zinc-500 group-hover:text-zinc-900 dark:group-hover:text-zinc-100 transition-colors">
                  <span>Restore</span>
                  <ArrowRight className="w-3.5 h-3.5 stroke-[1.5]" aria-hidden="true" />
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
