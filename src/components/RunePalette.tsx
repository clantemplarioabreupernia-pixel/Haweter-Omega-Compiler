/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { OPCODES_LIST } from '../kernel/opcodes';
import { OpCodeInfo } from '../types/haweter';

interface RunePaletteProps {
  onSelectRune: (rune: string, opInfo: OpCodeInfo) => void;
  selectedRune: string;
}

export const RunePalette: React.FC<RunePaletteProps> = ({ onSelectRune, selectedRune }) => {
  const [filter, setFilter] = useState<string>('all');
  const [hoveredRune, setHoveredRune] = useState<OpCodeInfo | null>(null);

  const categories = [
    { id: 'all', label: 'Todas (29)' },
    { id: 'Compression & Physics', label: 'Física y Cauchy' },
    { id: 'Audio & DSP', label: 'Audio DSP' },
    { id: 'Quantum & Orbitals', label: 'Orbitales Cuánticos' },
    { id: 'Cryptography & Lattice', label: 'Criptografía & Lattice' },
    { id: 'Kernel & Contracts', label: 'Kernel & Contratos' },
  ];

  const filtered = filter === 'all'
    ? OPCODES_LIST
    : OPCODES_LIST.filter(op => op.category === filter);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-lg p-4 flex flex-col gap-3">
      {/* Category selector */}
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="text-xs font-semibold text-slate-300 flex items-center gap-2">
          <span>Matriz Rúnica Cicada 3301</span>
          <span className="text-[11px] font-mono text-amber-400">[{filtered.length}/29]</span>
        </div>

        {/* Clean interactive filter tabs */}
        <div className="flex items-center gap-1 overflow-x-auto p-0.5 bg-slate-950/80 rounded border border-slate-800/80">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap ${
                filter === cat.id
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* 29 Runes Grid */}
      <div className="grid grid-cols-7 sm:grid-cols-10 md:grid-cols-15 gap-1.5">
        {filtered.map(op => {
          const isSelected = selectedRune === op.rune;
          return (
            <button
              key={op.rune}
              onClick={() => onSelectRune(op.rune, op)}
              onMouseEnter={() => setHoveredRune(op)}
              onMouseLeave={() => setHoveredRune(null)}
              title={`${op.rune} · ${op.name} (Idx: ${op.index}, Prime: ${op.gematriaPrime})`}
              className={`group relative flex flex-col items-center justify-center p-2 rounded border transition-all ${
                isSelected
                  ? 'bg-amber-500/20 border-amber-400 text-amber-300 shadow-sm shadow-amber-500/10'
                  : 'bg-slate-950/60 border-slate-800/80 hover:border-amber-500/50 hover:bg-slate-800/50 text-slate-200'
              }`}
            >
              <span className="text-xl font-mono leading-none group-hover:scale-110 transition-transform">
                {op.rune}
              </span>
              <span className="text-[9px] font-mono text-slate-500 mt-1 tabular-nums">
                #{op.index}
              </span>
            </button>
          );
        })}
      </div>

      {/* Hover or selected opcode preview banner */}
      {(hoveredRune || OPCODES_LIST.find(o => o.rune === selectedRune)) && (
        <div className="bg-slate-950/80 border border-slate-800 rounded p-2.5 flex items-start justify-between gap-4 text-xs">
          {(() => {
            const active = hoveredRune || OPCODES_LIST.find(o => o.rune === selectedRune)!;
            return (
              <>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-2xl font-mono text-amber-400">
                    {active.rune}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-slate-100">{active.name}</span>
                      <span className="text-slate-500">·</span>
                      <span className="font-mono text-slate-400">Índice {active.index}</span>
                      <span className="text-slate-500">·</span>
                      <span className="font-mono text-amber-400">Primo {active.gematriaPrime}</span>
                    </div>
                    <p className="text-slate-400 text-[11px] mt-0.5 leading-relaxed">{active.description}</p>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <span className="text-[10px] font-mono text-slate-400 block">{active.category}</span>
                  <span className="text-[10px] text-amber-400/80">Clic para inyectar en cursor</span>
                </div>
              </>
            );
          })()}
        </div>
      )}
    </div>
  );
};
