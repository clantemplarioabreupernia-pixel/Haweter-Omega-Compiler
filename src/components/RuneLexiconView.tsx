/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { OPCODES_LIST } from '../kernel/opcodes';
import { OpCodeInfo } from '../types/haweter';
import { Search, Copy, Check, ArrowRight, Shield, Zap } from 'lucide-react';

interface RuneLexiconViewProps {
  onLoadRuneToEditor: (rune: string, sampleA: string, sampleP: string) => void;
}

export const RuneLexiconView: React.FC<RuneLexiconViewProps> = ({ onLoadRuneToEditor }) => {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [copiedRune, setCopiedRune] = useState<string | null>(null);

  const categories = [
    { id: 'all', label: 'Todas las Categorías' },
    { id: 'Compression & Physics', label: 'Compresión & Física' },
    { id: 'Audio & DSP', label: 'Audio & DSP' },
    { id: 'Quantum & Orbitals', label: 'Cuántica & Orbitales' },
    { id: 'Cryptography & Lattice', label: 'Criptografía & Lattice' },
    { id: 'Kernel & Contracts', label: 'Kernel & Contratos' },
  ];

  const filtered = OPCODES_LIST.filter((op) => {
    const matchesSearch =
      op.name.toLowerCase().includes(search.toLowerCase()) ||
      op.rune.includes(search) ||
      op.description.toLowerCase().includes(search.toLowerCase()) ||
      op.index.toString() === search;
    const matchesCategory =
      selectedCategory === 'all' || op.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleCopy = (text: string, rune: string) => {
    navigator.clipboard.writeText(text);
    setCopiedRune(rune);
    setTimeout(() => setCopiedRune(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Hero header */}
      <div className="bg-slate-900 border border-slate-800 rounded-lg p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-mono text-amber-400">DICCIONARIO FORMAL</span>
            <span className="text-slate-600">·</span>
            <span className="text-xs text-slate-400">Cicada 3301 Liber Primus</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-100">
            Los 29 OpCodes de Haweter Omega
          </h1>
          <p className="text-sm text-slate-400 mt-1 max-w-2xl leading-relaxed">
            Cada glifo rúnico mapea a un índice formal (0-28), un primo de Gematria Primus de Cicada 3301, y una instrucción de hardware en Ring 0.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="bg-slate-950 p-3 rounded border border-slate-800 text-center font-mono">
            <span className="text-[10px] text-slate-500 block">Total OpCodes</span>
            <span className="text-amber-400 font-bold text-xl tabular-nums">29</span>
          </div>
          <div className="bg-slate-950 p-3 rounded border border-slate-800 text-center font-mono">
            <span className="text-[10px] text-slate-500 block">Rango de Primos</span>
            <span className="text-cyan-400 font-bold text-xl tabular-nums">2 - 109</span>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar por nombre, runa, índice o descripción..."
            className="w-full bg-slate-900 border border-slate-800 rounded pl-9 pr-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-amber-400"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto p-1 bg-slate-900 rounded border border-slate-800">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap ${
                selectedCategory === cat.id
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of 29 Opcodes */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((op) => {
          const sampleFullInstruction = `${op.rune} ${op.sampleDimensionA} ${op.sampleDimensionP} Ω_S:KEY_JABREU_0X9A12 Ω_T:BLOCK_108442`;
          return (
            <div
              key={op.rune}
              className="bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-lg p-4 flex flex-col justify-between transition-all group"
            >
              <div className="space-y-3">
                {/* Opcode Header */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-3xl font-mono text-amber-400 group-hover:scale-105 transition-transform">
                      {op.rune}
                    </div>
                    <div>
                      <h3 className="font-mono font-bold text-slate-100 text-sm">
                        {op.name}
                      </h3>
                      <div className="flex items-center gap-2 text-[11px] font-mono text-slate-400 mt-0.5">
                        <span className="tabular-nums">Índice: #{op.index}</span>
                        <span>·</span>
                        <span className="text-amber-400 tabular-nums">Primo: {op.gematriaPrime}</span>
                      </div>
                    </div>
                  </div>

                  <span className="text-[10px] font-mono text-slate-400 bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                    {op.category}
                  </span>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed min-h-[36px]">
                  {op.description}
                </p>

                {/* Sample dimensional attributes */}
                <div className="bg-slate-950 p-2.5 rounded border border-slate-800/80 font-mono text-[11px] space-y-1">
                  <div className="text-cyan-400/90 truncate">
                    <span className="text-slate-500">Activo:</span> {op.sampleDimensionA}
                  </div>
                  <div className="text-emerald-400/90 truncate">
                    <span className="text-slate-500">Métrica:</span> {op.sampleDimensionP}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between gap-2 pt-3 mt-3 border-t border-slate-800 text-xs">
                <button
                  onClick={() => handleCopy(sampleFullInstruction, op.rune)}
                  className="flex items-center gap-1 text-slate-400 hover:text-slate-200 transition-colors"
                >
                  {copiedRune === op.rune ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copiar 5D</span>
                    </>
                  )}
                </button>

                <button
                  onClick={() =>
                    onLoadRuneToEditor(op.rune, op.sampleDimensionA, op.sampleDimensionP)
                  }
                  className="flex items-center gap-1 text-amber-400 hover:text-amber-300 font-semibold transition-colors"
                >
                  <span>Cargar al IDE</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
