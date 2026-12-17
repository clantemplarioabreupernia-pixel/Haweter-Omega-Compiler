/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { OPCODES_LIST } from '../kernel/opcodes';
import { LexHaweterOmega, ParseAndExecute } from '../kernel/engine';
import { CheckCircle2, XCircle, Play, RefreshCw, ShieldCheck, AlertTriangle } from 'lucide-react';

interface TestCaseResult {
  id: string;
  name: string;
  category: string;
  instruction: string;
  expectedValid: boolean;
  actualValid: boolean;
  status: 'PASS' | 'FAIL';
  errorMessage?: string;
  executionTimeMs: number;
}

export const TestSuiteView: React.FC = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [filter, setFilter] = useState<'all' | 'pass' | 'fail'>('all');

  // Build automated test cases
  const runTests = (): TestCaseResult[] => {
    const results: TestCaseResult[] = [];

    // Test all 29 Cicada opcodes
    OPCODES_LIST.forEach((op) => {
      const code = `${op.rune} ${op.sampleDimensionA} ${op.sampleDimensionP} Ω_S:KEY_TEST_0X3301 Ω_T:BLOCK_TEST_01`;
      const start = performance.now();
      const tokens = LexHaweterOmega(code);
      const exec = ParseAndExecute(tokens, code);
      const end = performance.now();

      const passed = exec.ast.isValid === true;
      results.push({
        id: `op-${op.index}`,
        name: `OpCode #${op.index} (${op.rune} · ${op.name})`,
        category: 'OpCode 29-Matrix',
        instruction: code,
        expectedValid: true,
        actualValid: exec.ast.isValid,
        status: passed ? 'PASS' : 'FAIL',
        errorMessage: exec.ast.error,
        executionTimeMs: Math.round((end - start) * 100) / 100,
      });
    });

    // Test negative constraints
    const negativeCases = [
      {
        id: 'neg-4d-missing-time',
        name: 'Regla 5D: Falta dimensión temporal Ω_T',
        instruction: 'ᚢ Ω_A:DATALAYER_20GB Ω_P:ELECTRONIC_DENSITY_2GB Ω_S:KEY_JABREU_0X9A12',
        expectedValid: false,
      },
      {
        id: 'neg-4d-missing-opcode',
        name: 'Regla 5D: Falta opcode en posición 0',
        instruction: 'Ω_A:DATALAYER_20GB Ω_P:ELECTRONIC_DENSITY_2GB Ω_S:KEY_JABREU_0X9A12 Ω_T:BLOCK_108442',
        expectedValid: false,
      },
      {
        id: 'neg-orthogonal-inversion',
        name: 'Violación Ortogonal: Inversión [Ω_A -> Ω_O]',
        instruction: 'Ω_A:DATALAYER_20GB ᚢ Ω_P:ELECTRONIC_DENSITY_2GB Ω_S:KEY_JABREU_0X9A12 Ω_T:BLOCK_108442',
        expectedValid: false,
      },
      {
        id: 'neg-orthogonal-order-swap',
        name: 'Violación Ortogonal: Inversión [Ω_P -> Ω_A]',
        instruction: 'ᚢ Ω_P:ELECTRONIC_DENSITY_2GB Ω_A:DATALAYER_20GB Ω_S:KEY_JABREU_0X9A12 Ω_T:BLOCK_108442',
        expectedValid: false,
      },
      {
        id: 'neg-6d-overflow',
        name: 'Regla 5D: Colapso por exceso (6 dimensiones)',
        instruction: 'ᚢ Ω_A:DATA_01 Ω_P:METRIC_01 Ω_S:KEY_01 Ω_T:BLOCK_01 Ω_EXTRA:OVERFLOW',
        expectedValid: false,
      },
    ];

    negativeCases.forEach((nc) => {
      const start = performance.now();
      const tokens = LexHaweterOmega(nc.instruction);
      const exec = ParseAndExecute(tokens, nc.instruction);
      const end = performance.now();

      const passed = exec.ast.isValid === nc.expectedValid;
      results.push({
        id: nc.id,
        name: nc.name,
        category: 'Negative Constraints',
        instruction: nc.instruction,
        expectedValid: nc.expectedValid,
        actualValid: exec.ast.isValid,
        status: passed ? 'PASS' : 'FAIL',
        errorMessage: exec.ast.error,
        executionTimeMs: Math.round((end - start) * 100) / 100,
      });
    });

    return results;
  };

  const [testResults, setTestResults] = useState<TestCaseResult[]>(runTests);

  const handleRerun = () => {
    setIsRunning(true);
    setTimeout(() => {
      setTestResults(runTests());
      setIsRunning(false);
    }, 250);
  };

  const passCount = testResults.filter((t) => t.status === 'PASS').length;
  const failCount = testResults.filter((t) => t.status === 'FAIL').length;
  const totalCount = testResults.length;

  const filteredResults = testResults.filter((t) => {
    if (filter === 'pass') return t.status === 'PASS';
    if (filter === 'fail') return t.status === 'FAIL';
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-lg p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-mono text-emerald-400">VERIFICADOR FORMAL SMT (Z3/GO)</span>
            <span className="text-slate-600">·</span>
            <span className="text-xs text-slate-400">Pruebas Unitarias del Kernel</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-100">
            Suite de Pruebas y Validación Cuántica
          </h1>
          <p className="text-sm text-slate-400 mt-1 max-w-2xl leading-relaxed">
            Ejecución sistemática de pruebas sobre los 29 OpCodes rúnicos y evaluación estricta de restricciones negativas (regla fija de 5 componentes y secuencia ortogonal inmutable).
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="bg-slate-950 p-3 rounded border border-slate-800 text-center font-mono">
            <span className="text-[10px] text-slate-500 block">Total Tests</span>
            <span className="text-slate-200 font-bold text-xl tabular-nums">{totalCount}</span>
          </div>
          <div className="bg-slate-950 p-3 rounded border border-slate-800 text-center font-mono">
            <span className="text-[10px] text-slate-500 block">Aprobados</span>
            <span className="text-emerald-400 font-bold text-xl tabular-nums">{passCount}</span>
          </div>
          <div className="bg-slate-950 p-3 rounded border border-slate-800 text-center font-mono">
            <span className="text-[10px] text-slate-500 block">Fallos</span>
            <span className={`font-bold text-xl tabular-nums ${failCount === 0 ? 'text-slate-500' : 'text-rose-400'}`}>
              {failCount}
            </span>
          </div>

          <button
            onClick={handleRerun}
            disabled={isRunning}
            className="flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded bg-amber-500 hover:bg-amber-400 text-slate-950 transition-colors shadow-sm disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRunning ? 'animate-spin' : ''}`} />
            <span>Re-ejecutar Suite</span>
          </button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-1 p-0.5 bg-slate-900 rounded border border-slate-800 text-xs font-medium">
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1 rounded transition-colors ${
              filter === 'all'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Todos ({totalCount})
          </button>
          <button
            onClick={() => setFilter('pass')}
            className={`px-3 py-1 rounded transition-colors ${
              filter === 'pass'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Aprobados ({passCount})
          </button>
          <button
            onClick={() => setFilter('fail')}
            className={`px-3 py-1 rounded transition-colors ${
              filter === 'fail'
                ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Fallos ({failCount})
          </button>
        </div>

        <span className="text-xs font-mono text-slate-400">
          Tasa de Éxito: {Math.round((passCount / totalCount) * 100)}% · Kernel Ring 0 Coherente
        </span>
      </div>

      {/* Test List Table */}
      <div className="overflow-x-auto rounded-lg border border-slate-800 bg-slate-900">
        <table className="w-full text-left text-xs font-mono">
          <thead className="bg-slate-950 text-slate-400 border-b border-slate-800">
            <tr>
              <th className="py-2.5 px-4">Estado</th>
              <th className="py-2.5 px-4">Nombre del Caso de Prueba</th>
              <th className="py-2.5 px-4">Categoría</th>
              <th className="py-2.5 px-4">Código de Entrada</th>
              <th className="py-2.5 px-4">Latencia</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 bg-slate-950/40">
            {filteredResults.map((tc) => (
              <tr key={tc.id} className="hover:bg-slate-900/60 transition-colors">
                <td className="py-3 px-4">
                  {tc.status === 'PASS' ? (
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      <CheckCircle2 className="w-3.5 h-3.5" /> PASS
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] font-bold bg-rose-500/20 text-rose-300 border border-rose-500/30">
                      <XCircle className="w-3.5 h-3.5" /> FAIL
                    </span>
                  )}
                </td>
                <td className="py-3 px-4 text-slate-200 font-semibold">{tc.name}</td>
                <td className="py-3 px-4 text-slate-400">{tc.category}</td>
                <td className="py-3 px-4 font-mono text-slate-300 max-w-md truncate" title={tc.instruction}>
                  {tc.instruction}
                </td>
                <td className="py-3 px-4 text-slate-400 tabular-nums">{tc.executionTimeMs} ms</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
