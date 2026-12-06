import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { FilterOptions, SanitizerResult } from './types';
import { DEFAULT_FILTER_OPTIONS } from './utils/presets';
import { sanitizeContent } from './utils/sanitizer';
import { SAMPLES } from './utils/samples';
import { copyRichText, copyPlainText, readClipboard } from './utils/clipboard';
import { Navbar } from './components/Navbar';
import { HeroSpecimen } from './components/HeroSpecimen';
import { QuickOptionsBar } from './components/QuickOptionsBar';
import { FilterControls } from './components/FilterControls';
import { InputPane } from './components/InputPane';
import { OutputPane } from './components/OutputPane';
import { StatsModal } from './components/StatsModal';
import { HistoryDrawer, HistoryItem } from './components/HistoryDrawer';
import { ShortcutsModal } from './components/ShortcutsModal';
import { Toast, ToastMessage } from './components/Toast';
import { PageSections } from './components/PageSections';
import {
  PAGES,
  RoutePath,
  normalizePath,
  OWNER_URL,
  OWNER_NAME,
  REPO_URL,
} from './data/pages';

interface AppProps {
  initialPath?: string;
}

function getInitialSampleHtml(path: RoutePath): string {
  const sampleId = PAGES[path].preloadedSampleId;
  if (!sampleId) return '';
  return SAMPLES.find((s) => s.id === sampleId)?.html || '';
}

export const App: React.FC<AppProps> = ({ initialPath }) => {
  const [currentPath, setCurrentPath] = useState<RoutePath>(() => {
    if (initialPath) return normalizePath(initialPath);
    if (typeof window !== 'undefined') return normalizePath(window.location.pathname);
    return '/';
  });

  const activePage = PAGES[currentPath];

  // Theme state: deterministic default for SSR hydration, then sync from localStorage on mount
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const themeInitialized = useRef<boolean>(false);

  useEffect(() => {
    const saved = localStorage.getItem('pastemagic_theme');
    themeInitialized.current = true;
    if (saved === 'dark') {
      setDarkMode(true);
    }
  }, []);

  useEffect(() => {
    if (!themeInitialized.current) return;
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('pastemagic_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('pastemagic_theme', 'light');
    }
  }, [darkMode]);

  const [filterOptions, setFilterOptions] = useState<FilterOptions>(DEFAULT_FILTER_OPTIONS);
  const [showCustomFilters, setShowCustomFilters] = useState<boolean>(false);
  const [rawInput, setRawInput] = useState<string>(() => getInitialSampleHtml(currentPath));

  const deskRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handlePopState = () => {
      const next = normalizePath(window.location.pathname);
      setCurrentPath(next);
      setRawInput(getInitialSampleHtml(next));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    document.title = activePage.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', activePage.description);
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', activePage.canonical);
  }, [activePage]);

  const handleNavigate = useCallback((path: RoutePath) => {
    if (typeof window !== 'undefined' && window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    setCurrentPath(path);
    setRawInput(getInitialSampleHtml(path));
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const [history, setHistory] = useState<HistoryItem[]>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('pastemagic_history');
      if (saved) setHistory(JSON.parse(saved));
    } catch {
      // Ignore invalid local storage state
    }
  }, []);

  const [showStatsModal, setShowStatsModal] = useState<boolean>(false);
  const [showHistoryDrawer, setShowHistoryDrawer] = useState<boolean>(false);
  const [showShortcutsModal, setShowShortcutsModal] = useState<boolean>(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const showToast = useCallback((text: string, type: 'success' | 'error' | 'info' = 'info') => {
    setToast({
      id: String(Date.now()),
      text,
      type,
    });
  }, []);

  const sanitized: SanitizerResult = useMemo(() => {
    return sanitizeContent(rawInput, filterOptions);
  }, [rawInput, filterOptions]);

  useEffect(() => {
    if (!rawInput.trim() || !sanitized.cleanText.trim()) return;

    const timer = setTimeout(() => {
      const plainSnippet = sanitized.cleanText.slice(0, 100);
      const newItem: HistoryItem = {
        id: String(Date.now()),
        timestamp: Date.now(),
        snippet: plainSnippet,
        html: rawInput,
        cleanText: sanitized.cleanText,
      };

      setHistory((prev) => {
        if (prev.length > 0 && prev[0].snippet === plainSnippet) return prev;
        const updated = [newItem, ...prev.slice(0, 9)];
        localStorage.setItem('pastemagic_history', JSON.stringify(updated));
        return updated;
      });
    }, 1500);

    return () => clearTimeout(timer);
  }, [rawInput, sanitized.cleanText]);

  const handleCustomFilterChange = (newOptions: FilterOptions) => {
    setFilterOptions(newOptions);
  };

  const handleResetFilters = () => {
    setFilterOptions(DEFAULT_FILTER_OPTIONS);
    showToast('Options reset to default', 'info');
  };

  const handleLoadSample = (sampleId: string) => {
    const sample = SAMPLES.find((s) => s.id === sampleId);
    if (sample) {
      setRawInput(sample.html);
      showToast('Example loaded', 'info');
      deskRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  const handleHeroPaste = async () => {
    try {
      const clip = await readClipboard();
      if (clip && (clip.html.trim() || clip.text.trim())) {
        const content = clip.html.trim() ? clip.html : clip.text;
        setRawInput(content);
        showToast('Pasted and cleaned', 'info');
        deskRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        return;
      }
      showToast('Your clipboard is empty — press Ctrl+V after copying text', 'info');
    } catch {
      deskRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      showToast('Press Ctrl+V anywhere on this page to paste', 'info');
    }
  };

  const handleClear = () => {
    setRawInput('');
    showToast('Cleared', 'info');
  };

  const handleSelectHistoryItem = (item: HistoryItem) => {
    setRawInput(item.html);
    showToast('Restored from recent pastes', 'info');
  };

  const handleClearHistory = () => {
    setHistory([]);
    localStorage.removeItem('pastemagic_history');
    showToast('Recent pastes cleared', 'info');
  };

  const handleDeleteHistoryItem = (id: string) => {
    const updated = history.filter((h) => h.id !== id);
    setHistory(updated);
    localStorage.setItem('pastemagic_history', JSON.stringify(updated));
  };

  // Global Auto-Paste
  useEffect(() => {
    const handleGlobalPaste = (e: ClipboardEvent) => {
      const activeTag = (document.activeElement?.tagName || '').toLowerCase();
      if (activeTag === 'input' || activeTag === 'textarea') {
        return;
      }

      const html = e.clipboardData?.getData('text/html') || '';
      const text = e.clipboardData?.getData('text/plain') || '';
      const content = html.trim() ? html : text;

      if (content.trim()) {
        e.preventDefault();
        setRawInput(content);
        showToast('Pasted and cleaned', 'info');
      }
    };

    window.addEventListener('paste', handleGlobalPaste);
    return () => window.removeEventListener('paste', handleGlobalPaste);
  }, [showToast]);

  // Global Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = async (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowStatsModal(false);
        setShowHistoryDrawer(false);
        setShowShortcutsModal(false);
        return;
      }

      const isModifier = e.ctrlKey || e.metaKey;

      if (isModifier && e.key.toLowerCase() === 'c') {
        const selection = window.getSelection()?.toString().trim();
        if (!selection && sanitized.cleanHtml.trim()) {
          e.preventDefault();
          const ok = await copyRichText(sanitized.cleanHtml, sanitized.cleanText);
          if (ok) {
            showToast('Cleaned text copied', 'info');
          }
          return;
        }
      }

      if (isModifier && e.key.toLowerCase() === 'v') {
        const activeTag = (document.activeElement?.tagName || '').toLowerCase();
        if (activeTag !== 'input' && activeTag !== 'textarea') {
          try {
            const clip = await readClipboard();
            if (clip && (clip.html.trim() || clip.text.trim())) {
              const content = clip.html.trim() ? clip.html : clip.text;
              if (content !== rawInput) {
                setRawInput(content);
                showToast('Pasted and cleaned', 'info');
              }
            }
          } catch {
            // Handled by global paste
          }
        }
      }

      if (isModifier && e.key === 'Enter') {
        e.preventDefault();
        if (sanitized.cleanHtml.trim()) {
          const ok = await copyRichText(sanitized.cleanHtml, sanitized.cleanText);
          if (ok) {
            showToast('Copied clean formatted text', 'info');
          }
        }
        return;
      }

      if (e.altKey) {
        if (e.key.toLowerCase() === 'm') {
          e.preventDefault();
          if (sanitized.cleanMarkdown.trim()) {
            await copyPlainText(sanitized.cleanMarkdown);
            showToast('Copied Markdown', 'info');
          }
        } else if (e.key.toLowerCase() === 'h') {
          e.preventDefault();
          if (sanitized.cleanHtml.trim()) {
            await copyPlainText(sanitized.cleanHtml);
            showToast('Copied clean HTML', 'info');
          }
        } else if (e.key.toLowerCase() === 't') {
          e.preventDefault();
          if (sanitized.cleanText.trim()) {
            await copyPlainText(sanitized.cleanText);
            showToast('Copied plain text', 'info');
          }
        } else if (e.key.toLowerCase() === 'c') {
          e.preventDefault();
          handleClear();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [sanitized, rawInput, showToast]);

  return (
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-[#F7F4EE] dark:bg-[#161513] text-[#1F1B16] dark:text-[#EFE9DE] transition-colors font-sans antialiased">
      {/* Calm Header */}
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onOpenHistory={() => setShowHistoryDrawer(true)}
        onOpenShortcuts={() => setShowShortcutsModal(true)}
        historyCount={history.length}
        currentPath={currentPath}
        onNavigate={handleNavigate}
      />

      {/* Main Content */}
      <main
        aria-label="PasteMagic workspace"
        className="flex-1 min-w-0 max-w-6xl w-full mx-auto px-4 sm:px-6 pt-8 pb-12 flex flex-col gap-6"
      >
        {/* Asymmetric Split Hero on Home; focused Editorial Title on sub-pages */}
        {currentPath === '/' ? (
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pb-2 min-w-0">
            <div className="lg:col-span-7 space-y-4 min-w-0">
              <h1 className="font-display text-4xl sm:text-[46px] font-normal tracking-[-0.02em] leading-[1.08] text-[#1F1B16] dark:text-[#EFE9DE]">
                {activePage.headline}
              </h1>
              <p className="text-[16px] text-[#5E554A] dark:text-[#AAA398] max-w-xl leading-relaxed">
                {activePage.subtitle}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleHeroPaste}
                  className="px-4 py-2.5 rounded-lg text-[13px] font-medium bg-[#1F1B16] hover:bg-[#332D26] text-[#FDFBF7] dark:bg-[#EFE9DE] dark:text-[#161513] dark:hover:bg-white transition-colors cursor-pointer"
                >
                  Paste from clipboard
                </button>
                <button
                  type="button"
                  onClick={() => handleLoadSample('messy-article')}
                  className="px-4 py-2.5 rounded-lg text-[13px] font-medium text-[#1F1B16] dark:text-[#EFE9DE] bg-[#EFE9DF] hover:bg-[#E5DDD0] dark:bg-[#262421] dark:hover:bg-[#302D29] border border-[#1F1B16]/10 dark:border-[#EFE9DE]/10 transition-colors cursor-pointer"
                >
                  Try an example
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 hidden sm:block">
              <HeroSpecimen />
            </div>
          </section>
        ) : (
          <section className="max-w-3xl space-y-2 pb-1">
            <h1 className="font-display text-3xl sm:text-[40px] font-normal tracking-[-0.02em] leading-[1.1] text-[#1F1B16] dark:text-[#EFE9DE]">
              {activePage.headline}
            </h1>
            <p className="text-[15px] text-[#5E554A] dark:text-[#AAA398] leading-relaxed">
              {activePage.subtitle}
            </p>
          </section>
        )}

        {/* Unified Warm Paper Desk */}
        {activePage.showWorkspace && (
          <div ref={deskRef} className="space-y-3 min-w-0">
            <div className="min-w-0 rounded-2xl bg-[#FDFBF7] dark:bg-[#1C1A18] border border-[#1F1B16]/10 dark:border-[#EFE9DE]/10 shadow-[0_8px_28px_rgba(31,27,22,0.05)] dark:shadow-none overflow-hidden">
              <QuickOptionsBar
                options={filterOptions}
                onChange={handleCustomFilterChange}
                onReset={handleResetFilters}
                showAllRules={showCustomFilters}
                onToggleAllRules={() => setShowCustomFilters((prev) => !prev)}
              />

              {showCustomFilters && (
                <FilterControls
                  options={filterOptions}
                  onChange={handleCustomFilterChange}
                  onReset={handleResetFilters}
                />
              )}

              <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-[#1F1B16]/8 dark:divide-[#EFE9DE]/8 items-stretch min-w-0">
                <section aria-label="Original text" className="h-full min-w-0">
                  <InputPane
                    rawInput={rawInput}
                    onInputChange={setRawInput}
                    onClear={handleClear}
                    onLoadSample={handleLoadSample}
                    onShowToast={showToast}
                  />
                </section>

                <section aria-label="Cleaned text" className="h-full min-w-0">
                  <OutputPane
                    sanitized={sanitized}
                    onShowToast={showToast}
                    onOpenStats={() => setShowStatsModal(true)}
                    defaultTab={activePage.defaultOutputTab || 'preview'}
                  />
                </section>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#7B7266] dark:text-[#8A847A] px-1">
              <span>Private by design — everything cleans directly in your browser.</span>
              <button
                type="button"
                onClick={() => setShowShortcutsModal(true)}
                className="hover:text-[#1F1B16] dark:hover:text-[#EFE9DE] underline underline-offset-2 cursor-pointer"
              >
                Keyboard shortcuts
              </button>
            </div>
          </div>
        )}

        {/* Editorial Guide, Comparison & Links */}
        <PageSections
          page={activePage}
          currentPath={currentPath}
          onNavigate={handleNavigate}
        />
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-[#1F1B16]/8 dark:border-[#EFE9DE]/8 bg-[#F7F4EE] dark:bg-[#161513] py-6 px-4 sm:px-6 text-xs text-[#7B7266] dark:text-[#8A847A]">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <p>
            Built &amp; owned by{' '}
            <a
              href={OWNER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#1F1B16] dark:text-[#EFE9DE] hover:text-[#B84A27] dark:hover:text-[#E07A57] underline underline-offset-2 transition-colors"
            >
              {OWNER_NAME}
            </a>
          </p>
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <a
              href={OWNER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#1F1B16] dark:hover:text-[#EFE9DE] transition-colors"
            >
              triamorphsystems.com
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="/faq"
              onClick={(e) => {
                e.preventDefault();
                handleNavigate('/faq');
              }}
              className="hover:text-[#1F1B16] dark:hover:text-[#EFE9DE] transition-colors"
            >
              Help &amp; FAQ
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="/about"
              onClick={(e) => {
                e.preventDefault();
                handleNavigate('/about');
              }}
              className="hover:text-[#1F1B16] dark:hover:text-[#EFE9DE] transition-colors"
            >
              About
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#1F1B16] dark:hover:text-[#EFE9DE] transition-colors"
            >
              GitHub
            </a>
          </div>
        </div>
      </footer>

      {showStatsModal && (
        <StatsModal
          stats={sanitized.stats}
          onClose={() => setShowStatsModal(false)}
        />
      )}

      {showHistoryDrawer && (
        <HistoryDrawer
          isOpen={showHistoryDrawer}
          onClose={() => setShowHistoryDrawer(false)}
          history={history}
          onSelect={handleSelectHistoryItem}
          onClearAll={handleClearHistory}
          onDeleteItem={handleDeleteHistoryItem}
        />
      )}

      {showShortcutsModal && (
        <ShortcutsModal onClose={() => setShowShortcutsModal(false)} />
      )}

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
};
