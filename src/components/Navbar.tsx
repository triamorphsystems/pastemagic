import React, { useState } from 'react';
import { Sun, Moon, History, HelpCircle, Menu, X } from 'lucide-react';
import { RoutePath, PAGE_LIST } from '../data/pages';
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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const go = (e: React.MouseEvent<HTMLAnchorElement>, path: RoutePath) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(path);
  };

  return (
    <header className="border-b border-[#1F1B16]/8 dark:border-[#EFE9DE]/8 bg-[#F7F4EE]/95 dark:bg-[#161513]/95 backdrop-blur-md sticky top-0 z-30 transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2">
        <a
          href="/"
          onClick={(e) => go(e, '/')}
          className="flex items-center gap-2.5 shrink-0"
        >
          <BrandLogo className="w-8 h-8" />
          <span className="font-medium text-[16px] tracking-tight text-[#1F1B16] dark:text-[#EFE9DE]">
            PasteMagic
          </span>
        </a>

        <nav aria-label="Main navigation" className="flex items-center gap-1 sm:gap-2">
          <div className="hidden md:flex items-center gap-1 mr-2 text-[14px]">
            <a
              href="/"
              onClick={(e) => go(e, '/')}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                currentPath === '/'
                  ? 'text-[#1F1B16] dark:text-[#EFE9DE] font-medium bg-[#EFE9DF] dark:bg-[#262421]'
                  : 'text-[#5E554A] hover:text-[#1F1B16] dark:text-[#AAA398] dark:hover:text-[#EFE9DE]'
              }`}
            >
              Cleaner
            </a>
            <a
              href="/google-docs-cleaner"
              onClick={(e) => go(e, '/google-docs-cleaner')}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                currentPath === '/google-docs-cleaner'
                  ? 'text-[#1F1B16] dark:text-[#EFE9DE] font-medium bg-[#EFE9DF] dark:bg-[#262421]'
                  : 'text-[#5E554A] hover:text-[#1F1B16] dark:text-[#AAA398] dark:hover:text-[#EFE9DE]'
              }`}
            >
              Google Docs
            </a>
            <a
              href="/word-formatting-cleaner"
              onClick={(e) => go(e, '/word-formatting-cleaner')}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                currentPath === '/word-formatting-cleaner'
                  ? 'text-[#1F1B16] dark:text-[#EFE9DE] font-medium bg-[#EFE9DF] dark:bg-[#262421]'
                  : 'text-[#5E554A] hover:text-[#1F1B16] dark:text-[#AAA398] dark:hover:text-[#EFE9DE]'
              }`}
            >
              Word
            </a>
            <a
              href="/faq"
              onClick={(e) => go(e, '/faq')}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                currentPath === '/faq'
                  ? 'text-[#1F1B16] dark:text-[#EFE9DE] font-medium bg-[#EFE9DF] dark:bg-[#262421]'
                  : 'text-[#5E554A] hover:text-[#1F1B16] dark:text-[#AAA398] dark:hover:text-[#EFE9DE]'
              }`}
            >
              Help
            </a>
            <a
              href="/about"
              onClick={(e) => go(e, '/about')}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                currentPath === '/about'
                  ? 'text-[#1F1B16] dark:text-[#EFE9DE] font-medium bg-[#EFE9DF] dark:bg-[#262421]'
                  : 'text-[#5E554A] hover:text-[#1F1B16] dark:text-[#AAA398] dark:hover:text-[#EFE9DE]'
              }`}
            >
              About
            </a>
          </div>

          <button
            type="button"
            onClick={() => setDarkMode(!darkMode)}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            title={darkMode ? 'Light mode' : 'Dark mode'}
            className="flex items-center gap-2 px-2.5 py-2 rounded-lg text-[#7B7266] hover:text-[#1F1B16] dark:text-[#8A847A] dark:hover:text-[#EFE9DE] hover:bg-[#EFE9DF]/70 dark:hover:bg-[#262421] transition-colors cursor-pointer text-[13px]"
          >
            {darkMode ? (
              <Sun className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">{darkMode ? 'Light' : 'Dark'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenShortcuts}
            title="Keyboard shortcuts"
            aria-label="Open keyboard shortcuts"
            className="p-2 rounded-lg text-[#7B7266] hover:text-[#1F1B16] dark:text-[#8A847A] dark:hover:text-[#EFE9DE] hover:bg-[#EFE9DF]/70 dark:hover:bg-[#262421] transition-colors cursor-pointer"
          >
            <HelpCircle className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onOpenHistory}
            title="Recent pastes"
            aria-label={`Open recent pastes (${historyCount} saved)`}
            className="p-2 rounded-lg text-[#7B7266] hover:text-[#1F1B16] dark:text-[#8A847A] dark:hover:text-[#EFE9DE] hover:bg-[#EFE9DF]/70 dark:hover:bg-[#262421] transition-colors cursor-pointer relative"
          >
            <History className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
            {historyCount > 0 && (
              <span
                className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-[#B84A27] dark:bg-[#E07A57]"
                aria-hidden="true"
              />
            )}
          </button>

          {/* Compact mobile navigation toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle pages menu"
            className="md:hidden p-2 rounded-lg text-[#7B7266] hover:text-[#1F1B16] dark:text-[#8A847A] dark:hover:text-[#EFE9DE] hover:bg-[#EFE9DF]/70 dark:hover:bg-[#262421] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
            )}
          </button>
        </nav>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#1F1B16]/8 dark:border-[#EFE9DE]/8 bg-[#FDFBF7] dark:bg-[#1C1A18] px-4 py-3 space-y-1">
          {PAGE_LIST.map((item) => {
            const active = item.path === currentPath;
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => go(e, item.path)}
                className={`block px-3 py-2 rounded-lg text-sm transition-colors ${
                  active
                    ? 'bg-[#EFE9DF] dark:bg-[#262421] text-[#1F1B16] dark:text-[#EFE9DE] font-medium'
                    : 'text-[#5E554A] dark:text-[#AAA398]'
                }`}
              >
                {item.navLabel}
              </a>
            );
          })}
        </div>
      )}
    </header>
  );
};
