import React from 'react';
import {
  Sun,
  Moon,
  History,
  Keyboard,
  Sparkles,
} from 'lucide-react';
import { RoutePath } from '../data/pages';

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  onOpenHistory: () => void;
  onOpenShortcuts: () => void;
  historyCount: number;
  title: string;
  subtitle: string;
  currentPath: RoutePath;
  onNavigate: (path: RoutePath) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  darkMode,
  setDarkMode,
  onOpenHistory,
  onOpenShortcuts,
  historyCount,
  title,
  subtitle,
  currentPath,
  onNavigate,
}) => {
  const go = (e: React.MouseEvent<HTMLAnchorElement>, path: RoutePath) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <header className="border-b border-slate-200/80 dark:border-neutral-800/80 bg-white/90 dark:bg-[#111318]/90 backdrop-blur-md sticky top-0 z-30 transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-15 flex items-center justify-between gap-4">
        {/* Brand */}
        <a
          href="/"
          onClick={(e) => go(e, '/')}
          className="flex items-center gap-2.5 min-w-0 group"
        >
          <div
            className="w-8 h-8 rounded-lg bg-indigo-600 dark:bg-indigo-500 text-white flex items-center justify-center shadow-xs shrink-0"
            aria-hidden="true"
          >
            <Sparkles className="w-4 h-4 stroke-[2]" />
          </div>
          <div className="flex flex-col min-w-0">
            <h1 className="font-semibold text-sm tracking-tight text-slate-900 dark:text-neutral-100 leading-tight truncate group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
              {title}
            </h1>
            <p className="text-[11px] text-slate-500 dark:text-neutral-400 truncate">
              {subtitle}
            </p>
          </div>
        </a>

        {/* Right Actions */}
        <nav aria-label="Application controls" className="flex items-center gap-2 shrink-0">
          <div className="hidden md:flex items-center gap-1 mr-1 text-xs">
            <a
              href="/faq"
              onClick={(e) => go(e, '/faq')}
              className={`px-2 py-1 rounded-md transition-colors ${
                currentPath === '/faq'
                  ? 'text-indigo-600 dark:text-indigo-400 font-medium bg-indigo-50/70 dark:bg-indigo-950/40'
                  : 'text-slate-500 hover:text-slate-900 dark:text-neutral-400 dark:hover:text-neutral-100'
              }`}
            >
              FAQ
            </a>
            <a
              href="/about"
              onClick={(e) => go(e, '/about')}
              className={`px-2 py-1 rounded-md transition-colors ${
                currentPath === '/about'
                  ? 'text-indigo-600 dark:text-indigo-400 font-medium bg-indigo-50/70 dark:bg-indigo-950/40'
                  : 'text-slate-500 hover:text-slate-900 dark:text-neutral-400 dark:hover:text-neutral-100'
              }`}
            >
              About
            </a>
          </div>

          {/* Light / Dark Mode Segmented Toggle */}
          <div
            role="group"
            aria-label="Color theme"
            className="flex items-center p-0.5 rounded-lg bg-slate-100 dark:bg-neutral-800 border border-slate-200/80 dark:border-neutral-700/80 text-xs"
          >
            <button
              type="button"
              onClick={() => setDarkMode(false)}
              aria-label="Switch to light theme"
              aria-pressed={!darkMode}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                !darkMode
                  ? 'bg-white text-slate-900 font-medium shadow-2xs'
                  : 'text-slate-500 hover:text-slate-900 dark:text-neutral-400 dark:hover:text-neutral-200'
              }`}
              title="Light theme"
            >
              <Sun className="w-3.5 h-3.5 text-amber-500 stroke-[2]" aria-hidden="true" />
              <span className="text-xs">Light</span>
            </button>
            <button
              type="button"
              onClick={() => setDarkMode(true)}
              aria-label="Switch to dark theme"
              aria-pressed={darkMode}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                darkMode
                  ? 'bg-neutral-900 text-white font-medium shadow-2xs'
                  : 'text-slate-500 hover:text-slate-900 dark:text-neutral-400 dark:hover:text-neutral-200'
              }`}
              title="Dark theme"
            >
              <Moon className="w-3.5 h-3.5 text-indigo-300 stroke-[2]" aria-hidden="true" />
              <span className="text-xs">Dark</span>
            </button>
          </div>

          <div className="h-4 w-px bg-slate-200 dark:bg-neutral-800 mx-0.5" aria-hidden="true" />

          {/* Shortcuts */}
          <button
            type="button"
            onClick={onOpenShortcuts}
            title="Keyboard shortcuts"
            aria-label="Open keyboard shortcuts"
            className="p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:text-neutral-400 dark:hover:text-neutral-100 hover:bg-slate-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
          >
            <Keyboard className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
          </button>

          {/* History */}
          <button
            type="button"
            onClick={onOpenHistory}
            title="Recent clips"
            aria-label={`Open recent clips history (${historyCount} saved)`}
            className="p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:text-neutral-400 dark:hover:text-neutral-100 hover:bg-slate-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer relative"
          >
            <History className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
            {historyCount > 0 && (
              <span
                className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-indigo-600 dark:bg-indigo-400"
                aria-hidden="true"
              />
            )}
          </button>
        </nav>
      </div>
    </header>
  );
};
