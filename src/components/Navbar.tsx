import React from 'react';
import { Sun, Moon, History, HelpCircle } from 'lucide-react';
import { RoutePath } from '../data/pages';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  onOpenHistory: () => void;
  onOpenShortcuts: () => void;
  historyCount: number;
  currentPath: RoutePath;
  onNavigate: (path: RoutePath) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  darkMode,
  setDarkMode,
  onOpenHistory,
  onOpenShortcuts,
  historyCount,
  currentPath,
  onNavigate,
}) => {
  const go = (e: React.MouseEvent<HTMLAnchorElement>, path: RoutePath) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <header className="border-b border-stone-200/80 dark:border-neutral-800/80 bg-[#F7F6F3]/90 dark:bg-[#121213]/90 backdrop-blur-md sticky top-0 z-30 transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Unified Brand Mark */}
        <a
          href="/"
          onClick={(e) => go(e, '/')}
          className="flex items-center gap-3 shrink-0 group"
        >
          <BrandLogo className="w-8 h-8" />
          <span className="font-semibold text-[15px] tracking-tight text-zinc-900 dark:text-zinc-100">
            PasteMagic
          </span>
        </a>

        {/* Quiet Navigation & Controls */}
        <nav aria-label="Main navigation" className="flex items-center gap-1 sm:gap-2">
          <div className="hidden md:flex items-center gap-1 mr-2 text-[13px]">
            <a
              href="/"
              onClick={(e) => go(e, '/')}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                currentPath === '/'
                  ? 'bg-white dark:bg-neutral-800 text-zinc-900 dark:text-zinc-100 font-medium shadow-2xs'
                  : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
              }`}
            >
              Cleaner
            </a>
            <a
              href="/faq"
              onClick={(e) => go(e, '/faq')}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                currentPath === '/faq'
                  ? 'bg-white dark:bg-neutral-800 text-zinc-900 dark:text-zinc-100 font-medium shadow-2xs'
                  : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
              }`}
            >
              Help
            </a>
            <a
              href="/about"
              onClick={(e) => go(e, '/about')}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                currentPath === '/about'
                  ? 'bg-white dark:bg-neutral-800 text-zinc-900 dark:text-zinc-100 font-medium shadow-2xs'
                  : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
              }`}
            >
              About
            </a>
          </div>

          {/* Single clean theme switcher */}
          <button
            type="button"
            onClick={() => setDarkMode(!darkMode)}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            title={darkMode ? 'Light mode' : 'Dark mode'}
            className="flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 hover:bg-stone-200/60 dark:hover:bg-neutral-800 transition-colors cursor-pointer text-[13px]"
          >
            {darkMode ? (
              <Sun className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">{darkMode ? 'Light' : 'Dark'}</span>
          </button>

          {/* Keyboard shortcuts */}
          <button
            type="button"
            onClick={onOpenShortcuts}
            title="Shortcuts"
            aria-label="Open keyboard shortcuts"
            className="p-2 rounded-lg text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 hover:bg-stone-200/60 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
          >
            <HelpCircle className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
          </button>

          {/* Recent clips */}
          <button
            type="button"
            onClick={onOpenHistory}
            title="Recent pastes"
            aria-label={`Open recent pastes (${historyCount} saved)`}
            className="p-2 rounded-lg text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 hover:bg-stone-200/60 dark:hover:bg-neutral-800 transition-colors cursor-pointer relative"
          >
            <History className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
            {historyCount > 0 && (
              <span
                className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-indigo-700 dark:bg-indigo-400"
                aria-hidden="true"
              />
            )}
          </button>
        </nav>
      </div>
    </header>
  );
};
