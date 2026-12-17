/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ExecutionState } from '../types/haweter';
import { FileCode, Braces, Copy, Check, CheckCircle2, XCircle } from 'lucide-react';

interface AstInspectorProps {
  execution: ExecutionState;
}

export const AstInspector: React.FC<AstInspectorProps> = ({ execution }) => {
  const [viewMode, setViewMode] = useState<'tokens' | 'astJson'>('tokens');
  const [copied, setCopied] = useState(false);

  const { ast, tokens } = execution;

  const handleCopyJson = () => {
    navigator.clipboard.writeText(JSON.stringify(ast, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-lg p-4 flex flex-col gap-4">
      {/* Header */}
      <div className="flex items-center justify-between gap-4 border-b border-slate-800 pb-3 flex-wrap">
        <div className="flex items-center gap-2">
          <FileCode className="w-4 h-4 text-cyan-400" />
          <h2 className="text-sm font-semibold text-slate-200">
            Inspector de Tokens Léxicos y AST
          </h2>
        </div>

        <div className="flex items-center gap-2">
          {/* Segmented control */}
          <div className="flex items-center p-0.5 bg-slate-950 rounded border border-slate-800 text-xs font-medium">
            <button
              onClick={() => setViewMode('tokens')}
              className={`px-3 py-1 rounded transition-colors ${
                viewMode === 'tokens'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Pipeline de Tokens ({tokens.length})
            </button>
            <button
              onClick={() => setViewMode('astJson')}
              className={`px-3 py-1 rounded transition-colors ${
                viewMode === 'astJson'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Árbol AST (JSON)
            </button>
          </div>

          <button
            onClick={handleCopyJson}
            className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono text-slate-300 hover:text-slate-100 bg-slate-950 border border-slate-800 rounded transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span>Copiado</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copiar AST</span>
              </>
            )}
          </button>
        </div>
      </div>

      {viewMode === 'tokens' ? (
        <div className="space-y-3">
          <div className="text-xs text-slate-400">
            Fase 1: Clasificación analítica por prefijos dimensionales deterministas.
          </div>

          <div className="overflow-x-auto rounded border border-slate-800">
            <table className="w-full text-left text-xs font-mono">
              <thead className="bg-slate-950 text-slate-400 border-b border-slate-800">
                <tr>
                  <th className="py-2 px-3">Índice</th>
                  <th className="py-2 px-3">Tipo de Token</th>
                  <th className="py-2 px-3">Valor Extraído</th>
                  <th className="py-2 px-3">Metadatos / OpCode</th>
                  <th className="py-2 px-3">Estado Ortogonal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 bg-slate-950/40">
                {tokens.map((token, idx) => {
                  const expectedTypes = ['Ω_O', 'Ω_A', 'Ω_P', 'Ω_S', 'Ω_T'];
                  const isExpected = token.type === expectedTypes[idx];
                  return (
                    <tr key={idx} className="hover:bg-slate-900/60 transition-colors">
                      <td className="py-2.5 px-3 text-slate-500 tabular-nums">#{idx}</td>
                      <td className="py-2.5 px-3">
                        <span
                          className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                            token.type === 'Ω_O'
                              ? 'bg-amber-500/20 text-amber-300'
                              : token.type === 'Ω_A'
                              ? 'bg-cyan-500/20 text-cyan-300'
                              : token.type === 'Ω_P'
                              ? 'bg-emerald-500/20 text-emerald-300'
                              : token.type === 'Ω_S'
                              ? 'bg-purple-500/20 text-purple-300'
                              : token.type === 'Ω_T'
                              ? 'bg-sky-500/20 text-sky-300'
                              : 'bg-rose-500/20 text-rose-300'
                          }`}
                        >
                          {token.type}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 text-slate-200 font-bold">{token.value}</td>
                      <td className="py-2.5 px-3 text-slate-400">{token.meta || '—'}</td>
                      <td className="py-2.5 px-3">
                        {isExpected ? (
                          <span className="flex items-center gap-1 text-emerald-400 text-[11px]">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Posición {idx + 1}/5 Correcta</span>
                          </span>
                        ) : (
                          <span className="flex items-center gap-1 text-rose-400 text-[11px]">
                            <XCircle className="w-3.5 h-3.5" />
                            <span>Desvío Ortogonal</span>
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Fase 2: Estructura Go `AbstractSyntaxTree` serializada en JSON:</span>
            <span
              className={`font-mono text-xs ${
                ast.isValid ? 'text-emerald-400' : 'text-rose-400'
              }`}
            >
              is_valid: {ast.isValid ? 'true' : 'false'}
            </span>
          </div>

          <div className="bg-slate-950 p-3.5 rounded border border-slate-800 font-mono text-xs overflow-x-auto">
            <pre className="text-cyan-300">
              {JSON.stringify(ast, null, 2)}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
};
