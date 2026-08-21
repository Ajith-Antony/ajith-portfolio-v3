import React from 'react';
import { BookOpen, Cpu, Moon, Sun, FileText, Terminal, Layers3 } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface HeaderProps {
  viewMode: 'dossier' | 'workbench';
  setViewMode: (mode: 'dossier' | 'workbench') => void;
  onOpenResume: () => void;
  onOpenCommandPalette: () => void;
}

export default function EditorialHeader({ viewMode, setViewMode, onOpenResume, onOpenCommandPalette }: HeaderProps) {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-40 bg-[var(--semantic-surface)] border-b-2 border-[var(--semantic-border-bold)] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand Monogram */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[var(--semantic-primary)] text-white font-mono font-black text-sm flex items-center justify-center border-2 border-black shadow-[3px_3px_0px_#000]">
            APA
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-sans font-extrabold text-sm text-[var(--semantic-fg)] tracking-tight">
                AJITH ANTONY
              </span>
              <span className="px-2 py-0.5 text-[9px] font-mono font-bold bg-[var(--semantic-primary-bg)] text-[var(--semantic-primary)] border border-[var(--semantic-primary)]">
                SWISS EDITORIAL
              </span>
            </div>
            <p className="font-mono text-[10px] text-[var(--semantic-fg-subtle)]">
              SENIOR FRONTEND ENGINEER • DUBAI, UAE
            </p>
          </div>
        </div>

        {/* View Mode Switcher Tabs */}
        <div className="flex items-center bg-[var(--semantic-bg-alt)] p-1 border-2 border-[var(--semantic-border-bold)] font-mono text-xs font-bold">
          <button
            onClick={() => setViewMode('dossier')}
            className={`px-3.5 py-1.5 transition-all flex items-center gap-2 ${
              viewMode === 'dossier'
                ? 'bg-[var(--semantic-primary)] text-white shadow-sm'
                : 'text-[var(--semantic-fg-muted)] hover:text-[var(--semantic-fg)]'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">1. Magazine Dossier</span>
            <span className="sm:hidden">Dossier</span>
          </button>

          <button
            onClick={() => setViewMode('workbench')}
            className={`px-3.5 py-1.5 transition-all flex items-center gap-2 ${
              viewMode === 'workbench'
                ? 'bg-[var(--semantic-primary)] text-white shadow-sm'
                : 'text-[var(--semantic-fg-muted)] hover:text-[var(--semantic-fg)]'
            }`}
          >
            <Cpu className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">2. Interactive Workbench</span>
            <span className="sm:hidden">Workbench</span>
          </button>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2.5">
          {/* Theme Switcher */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-md bg-[var(--semantic-surface)] border-2 border-[var(--semantic-border-bold)] text-[var(--semantic-fg)] hover:bg-[var(--semantic-primary-bg)] transition-all"
            title={`Switch to ${theme === 'dark' ? 'Warm Cream Paper Mode' : 'Dark OLED Mode'}`}
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-amber-500" />
            ) : (
              <Moon className="w-4 h-4 text-indigo-600" />
            )}
          </button>

          {/* Command Palette */}
          <button
            onClick={onOpenCommandPalette}
            className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[var(--semantic-surface)] border-2 border-[var(--semantic-border-bold)] text-[var(--semantic-fg)] text-xs font-mono font-bold"
          >
            <Terminal className="w-3.5 h-3.5 text-[var(--semantic-primary)]" />
            <span>Cmd+K</span>
          </button>

          {/* Resume PDF */}
          <button
            onClick={onOpenResume}
            className="ds-btn-primary text-xs flex items-center gap-1.5 border-2 border-black shadow-[3px_3px_0px_#000]"
          >
            <FileText className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Resume</span>
          </button>
        </div>

      </div>
    </header>
  );
}
