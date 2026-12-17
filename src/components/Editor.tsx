/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef } from 'react';
import { PRESET_PROGRAMS, PresetProgram } from '../kernel/presets';
import { Token } from '../types/haweter';
import { CheckCircle2, AlertTriangle, Code2, Sparkles, Copy, Check } from 'lucide-react';

interface EditorProps {
  code: string;
  setCode: (code: string) => void;
  tokens: Token[];
  isValid: boolean;
  error?: string;
  onExecute: () => void;
  onSelectPreset: (preset: PresetProgram) => void;
  onOpenBuilder: () => void;
  batchLinesCount?: number;
}

export const Editor: React.FC<EditorProps> = ({
  code,
  setCode,
  tokens,
  isValid,
  error,
  onExecute,
  onSelectPreset,
  onOpenBuilder,
  batchLinesCount = 1,
}) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [copied, setCopied] = React.useState(false);

  const insertSnippet = (prefix: string) => {
    if (!textareaRef.current) return;
    const start = textareaRef.current.selectionStart;
    const end = textareaRef.current.selectionEnd;
    const before = code.substring(0, start);
    const after = code.substring(end);
    const separator = before.length > 0 && !before.endsWith(' ') ? ' ' : '';
    const newText = before + separator + prefix + after;
    setCode(newText);
    setTimeout(() => {
      if (textareaRef.current) {
        const nextPos = start + separator.length + prefix.length;
        textareaRef.current.focus();
        textareaRef.current.setSelectionRange(nextPos, nextPos);
      }
    }, 10);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Dimensional verification indicators
  const hasDimO = tokens[0]?.type === 'Ω_O';
  const hasDimA = tokens[1]?.type === 'Ω_A';
  const hasDimP = tokens[2]?.type === 'Ω_P';
  const hasDimS = tokens[3]?.type === 'Ω_S';
  const hasDimT = tokens[4]?.type === 'Ω_T';
  const countMatches = tokens.length === 5;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-lg p-4 flex flex-col gap-3">
      {/* Top action bar */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-2">
          <Code2 className="w-4 h-4 text-amber-400" />
          <h2 className="text-sm font-semibold text-slate-200">
            Código Fuente de Hardware
          </h2>
          <span className="text-xs text-slate-500 font-mono">
            [5 Dimensiones Cuánticas]
          </span>
        </div>

        {/* Preset quick selector & builder trigger */}
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={onOpenBuilder}
            className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold text-amber-300 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 rounded transition-colors"
            title="Abrir asistente para armar una instrucción 5D paso a paso"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Constructor 5D</span>
          </button>

          <label className="text-xs text-slate-400">Plantilla:</label>
          <select
            onChange={(e) => {
              const selected = PRESET_PROGRAMS.find((p) => p.id === e.target.value);
              if (selected) onSelectPreset(selected);
            }}
            value={PRESET_PROGRAMS.find((p) => p.code === code)?.id || ''}
            className="text-xs bg-slate-950 border border-slate-800 text-slate-200 rounded px-2.5 py-1 focus:outline-none focus:border-amber-400 max-w-[160px] truncate"
          >
            <option value="" disabled>Seleccionar instrucción...</option>
            {PRESET_PROGRAMS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.title}
              </option>
            ))}
          </select>

          <button
            onClick={handleCopy}
            className="p-1.5 text-xs text-slate-400 hover:text-slate-200 bg-slate-950 border border-slate-800 rounded transition-colors"
            title="Copiar código fuente"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Editor text area */}
      <div className="relative">
        <textarea
          ref={textareaRef}
          value={code}
          onChange={(e) => setCode(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
              e.preventDefault();
              onExecute();
            }
          }}
          rows={3}
          spellCheck={false}
          className="w-full bg-slate-950 border border-slate-800 rounded-md p-3.5 font-mono text-sm sm:text-base text-amber-300 placeholder-slate-600 focus:outline-none focus:border-amber-400/80 focus:ring-1 focus:ring-amber-400/30 transition-all leading-relaxed"
          placeholder="Escriba la instrucción de 5 dimensiones: ᚢ Ω_A:DATALAYER_20GB Ω_P:ELECTRONIC_DENSITY_2GB Ω_S:KEY_JABREU_0X9A12 Ω_T:BLOCK_108442"
        />

        <div className="absolute right-3 bottom-3 text-[11px] font-mono text-slate-500 pointer-events-none">
          Ctrl+Enter para ejecutar
        </div>
      </div>

      {/* Dimension Helper quick-inject bar */}
      <div className="flex items-center justify-between gap-2 flex-wrap pt-1 border-t border-slate-800/80">
        <div className="flex items-center gap-1.5 flex-wrap text-xs">
          <span className="text-slate-400 font-mono text-[11px] mr-1">Inyectar:</span>
          <button
            type="button"
            onClick={() => insertSnippet('Ω_A:')}
            className="px-2 py-0.5 bg-slate-950 hover:bg-slate-800 border border-slate-800 rounded font-mono text-slate-300 hover:text-amber-300 transition-colors"
          >
            + Ω_A: (Activo)
          </button>
          <button
            type="button"
            onClick={() => insertSnippet('Ω_P:')}
            className="px-2 py-0.5 bg-slate-950 hover:bg-slate-800 border border-slate-800 rounded font-mono text-slate-300 hover:text-amber-300 transition-colors"
          >
            + Ω_P: (Propiedad)
          </button>
          <button
            type="button"
            onClick={() => insertSnippet('Ω_S:')}
            className="px-2 py-0.5 bg-slate-950 hover:bg-slate-800 border border-slate-800 rounded font-mono text-slate-300 hover:text-amber-300 transition-colors"
          >
            + Ω_S: (Soberanía)
          </button>
          <button
            type="button"
            onClick={() => insertSnippet('Ω_T:')}
            className="px-2 py-0.5 bg-slate-950 hover:bg-slate-800 border border-slate-800 rounded font-mono text-slate-300 hover:text-amber-300 transition-colors"
          >
            + Ω_T: (Tiempo)
          </button>
        </div>

        {/* 5D status validation */}
        <div className="flex items-center gap-2">
          {isValid ? (
            <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-medium">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Estructura 5D Válida</span>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 text-xs text-rose-400 font-medium">
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>Violación Dimensional</span>
            </div>
          )}
        </div>
      </div>

      {/* Dimensional Pipeline Verification Step-Grid */}
      <div className="grid grid-cols-5 gap-2 pt-1 text-center font-mono text-xs">
        <div
          className={`p-2 rounded border transition-colors ${
            hasDimO
              ? 'bg-amber-500/10 border-amber-500/40 text-amber-300'
              : 'bg-slate-950/60 border-slate-800/80 text-slate-500'
          }`}
        >
          <div className="text-[10px] text-slate-400 font-sans">01. Operación</div>
          <div className="font-bold text-sm mt-0.5">{tokens[0]?.value || 'Ω_O'}</div>
          <div className="text-[9px] text-slate-500 truncate mt-0.5">{tokens[0]?.meta || 'Runa'}</div>
        </div>

        <div
          className={`p-2 rounded border transition-colors ${
            hasDimA
              ? 'bg-cyan-500/10 border-cyan-500/40 text-cyan-300'
              : 'bg-slate-950/60 border-slate-800/80 text-slate-500'
          }`}
        >
          <div className="text-[10px] text-slate-400 font-sans">02. Activo</div>
          <div className="font-bold text-sm mt-0.5">Ω_A</div>
          <div className="text-[9px] text-slate-500 truncate mt-0.5">{tokens[1]?.value || 'Capa'}</div>
        </div>

        <div
          className={`p-2 rounded border transition-colors ${
            hasDimP
              ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-300'
              : 'bg-slate-950/60 border-slate-800/80 text-slate-500'
          }`}
        >
          <div className="text-[10px] text-slate-400 font-sans">03. Propiedad</div>
          <div className="font-bold text-sm mt-0.5">Ω_P</div>
          <div className="text-[9px] text-slate-500 truncate mt-0.5">{tokens[2]?.value || 'Métrica'}</div>
        </div>

        <div
          className={`p-2 rounded border transition-colors ${
            hasDimS
              ? 'bg-purple-500/10 border-purple-500/40 text-purple-300'
              : 'bg-slate-950/60 border-slate-800/80 text-slate-500'
          }`}
        >
          <div className="text-[10px] text-slate-400 font-sans">04. Soberanía</div>
          <div className="font-bold text-sm mt-0.5">Ω_S</div>
          <div className="text-[9px] text-slate-500 truncate mt-0.5">{tokens[3]?.value || 'Firma'}</div>
        </div>

        <div
          className={`p-2 rounded border transition-colors ${
            hasDimT
              ? 'bg-sky-500/10 border-sky-500/40 text-sky-300'
              : 'bg-slate-950/60 border-slate-800/80 text-slate-500'
          }`}
        >
          <div className="text-[10px] text-slate-400 font-sans">05. Tiempo</div>
          <div className="font-bold text-sm mt-0.5">Ω_T</div>
          <div className="text-[9px] text-slate-500 truncate mt-0.5">{tokens[4]?.value || 'Bloque'}</div>
        </div>
      </div>

      {/* Error alert banner if invalid */}
      {error && (
        <div className="bg-rose-950/40 border border-rose-800/60 rounded p-2.5 text-xs text-rose-300 flex items-start gap-2">
          <AlertTriangle className="w-4 h-4 shrink-0 text-rose-400 mt-0.5" />
          <div className="flex-1 font-mono">{error}</div>
        </div>
      )}
    </div>
  );
};
