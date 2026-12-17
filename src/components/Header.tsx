/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Play, Volume2, VolumeX, BookOpen, Cpu, Terminal, FileCode2, CheckSquare } from 'lucide-react';

interface HeaderProps {
  activeTab: 'ide' | 'creator' | 'lexicon' | 'ast' | 'architecture' | 'testsuite';
  setActiveTab: (tab: 'ide' | 'creator' | 'lexicon' | 'ast' | 'architecture' | 'testsuite') => void;
  onExecute: () => void;
  soundEnabled: boolean;
  setSoundEnabled: (enabled: boolean) => void;
  isValid: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  onExecute,
  soundEnabled,
  setSoundEnabled,
  isValid,
}) => {
  return (
    <header className="flex items-center justify-between gap-8 px-6 py-3.5 bg-slate-900/90 border-b border-slate-800 backdrop-blur-md sticky top-0 z-40">
      {/* Zone 1: Single text element wordmark */}
      <div className="flex items-center gap-3 shrink-0">
        <a href="#ide" onClick={() => setActiveTab('ide')} className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 font-mono text-lg font-bold group-hover:border-amber-400/60 transition-colors">
            ᚢ
          </div>
          <div className="flex flex-col">
            <span className="text-base font-bold tracking-tight text-slate-100 whitespace-nowrap">
              Haweter Omega Kernel
            </span>
            <span className="text-[11px] font-mono text-amber-400/80 -mt-1 tracking-wider">
              CICADA 3301 · 29 OPCODES
            </span>
          </div>
        </a>
      </div>

      {/* Zone 2: Navigation links */}
      <nav className="hidden md:flex items-center gap-5 text-sm font-medium text-slate-400">
        <button
          onClick={() => setActiveTab('ide')}
          className={`flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 hover:text-slate-100 ${
            activeTab === 'ide' ? 'text-amber-400 font-semibold' : ''
          }`}
        >
          <Terminal className="w-4 h-4" />
          <span>Kernel IDE</span>
        </button>

        <button
          onClick={() => setActiveTab('creator')}
          className={`flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 hover:text-slate-100 ${
            activeTab === 'creator' ? 'text-amber-400 font-semibold' : ''
          }`}
        >
          <BookOpen className="w-4 h-4 text-amber-400" />
          <span>Estudio Creador</span>
        </button>

        <button
          onClick={() => setActiveTab('lexicon')}
          className={`flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 hover:text-slate-100 ${
            activeTab === 'lexicon' ? 'text-amber-400 font-semibold' : ''
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>Diccionario 29 Runas</span>
        </button>

        <button
          onClick={() => setActiveTab('ast')}
          className={`flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 hover:text-slate-100 ${
            activeTab === 'ast' ? 'text-amber-400 font-semibold' : ''
          }`}
        >
          <FileCode2 className="w-4 h-4" />
          <span>AST & Go Source</span>
        </button>

        <button
          onClick={() => setActiveTab('architecture')}
          className={`flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 hover:text-slate-100 ${
            activeTab === 'architecture' ? 'text-amber-400 font-semibold' : ''
          }`}
        >
          <Cpu className="w-4 h-4" />
          <span>Regla 5D & Hardware</span>
        </button>

        <button
          onClick={() => setActiveTab('testsuite')}
          className={`flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 hover:text-slate-100 ${
            activeTab === 'testsuite' ? 'text-amber-400 font-semibold' : ''
          }`}
        >
          <CheckSquare className="w-4 h-4" />
          <span>Verificador SMT & Tests</span>
        </button>
      </nav>

      {/* Zone 3: 1 primary action + sound toggle */}
      <div className="flex items-center gap-3 shrink-0">
        <button
          onClick={() => setSoundEnabled(!soundEnabled)}
          title={soundEnabled ? 'Silenciar audio DSP' : 'Activar audio DSP y acústica rúnica'}
          className="p-2 text-xs font-mono text-slate-400 hover:text-amber-400 bg-slate-800/80 hover:bg-slate-800 rounded border border-slate-700/60 transition-colors"
        >
          {soundEnabled ? <Volume2 className="w-4 h-4 text-amber-400" /> : <VolumeX className="w-4 h-4 text-slate-500" />}
        </button>

        <button
          onClick={onExecute}
          className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded transition-all whitespace-nowrap shrink-0 shadow-sm ${
            isValid
              ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-amber-500/20'
              : 'bg-amber-600/80 hover:bg-amber-500 text-slate-950'
          }`}
        >
          <Play className="w-3.5 h-3.5 fill-current" />
          <span>Ejecutar Ring 0</span>
        </button>
      </div>
    </header>
  );
};
