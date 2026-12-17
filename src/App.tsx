/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { RunePalette } from './components/RunePalette';
import { Editor } from './components/Editor';
import { HardwareVisualizer } from './components/HardwareVisualizer';
import { TerminalOutput } from './components/TerminalOutput';
import { AstInspector } from './components/AstInspector';
import { RuneLexiconView } from './components/RuneLexiconView';
import { ArchitectureGuideView } from './components/ArchitectureGuideView';
import { TestSuiteView } from './components/TestSuiteView';
import { InstructionBuilderModal } from './components/InstructionBuilderModal';
import { CreationStudioView } from './components/CreationStudioView';
import { PRESET_PROGRAMS, PresetProgram } from './kernel/presets';
import { LexHaweterOmega, ParseAndExecute, ParseAndExecuteBatch } from './kernel/engine';
import { playQuantumExecSound, playRuneClickSound, playMicrotonalTone } from './audio/synth';
import { ExecutionState, OpCodeInfo, BatchExecutionResult } from './types/haweter';
import { Play, Layers, CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'ide' | 'creator' | 'lexicon' | 'ast' | 'architecture' | 'testsuite'>('ide');
  const [code, setCode] = useState<string>(
    'ᚢ Ω_A:DATALAYER_20GB Ω_P:ELECTRONIC_DENSITY_2GB Ω_S:KEY_JABREU_0X9A12 Ω_T:BLOCK_108442'
  );
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [selectedRune, setSelectedRune] = useState<string>('ᚢ');
  const [isBuilderOpen, setIsBuilderOpen] = useState<boolean>(false);
  const [selectedBatchLine, setSelectedBatchLine] = useState<number>(0);

  // Compute batch state for multi-line scripts
  const batchResult: BatchExecutionResult = ParseAndExecuteBatch(code);
  const isMultiLine = batchResult.lines.length > 1;

  // Active single-line execution state for the current view
  const currentInstructionText = isMultiLine && batchResult.lines[selectedBatchLine]
    ? batchResult.lines[selectedBatchLine].rawText
    : code.trim().split('\n')[0] || code;

  const currentTokens = LexHaweterOmega(currentInstructionText);

  const [execution, setExecution] = useState<ExecutionState>(() => {
    const tokens = LexHaweterOmega(currentInstructionText);
    return ParseAndExecute(tokens, currentInstructionText);
  });

  // Execute kernel
  const handleExecute = useCallback(() => {
    const tokens = LexHaweterOmega(currentInstructionText);
    const result = ParseAndExecute(tokens, currentInstructionText);
    setExecution(result);

    if (tokens[0]?.type === 'Ω_O') {
      setSelectedRune(tokens[0].value);
    }

    if (soundEnabled) {
      playQuantumExecSound(result.ast.isValid);
      // Si la instrucción es modulación microtonal acústica (ᚨ), reproducir el tono
      if (result.ast.isValid && tokens[0]?.value === 'ᚨ' && result.audio) {
        setTimeout(() => {
          playMicrotonalTone(result.audio!.baseFrequency, result.audio!.microtonalDetuneCents, 1600);
        }, 120);
      }
    }
  }, [currentInstructionText, soundEnabled]);

  // Handle rune clicked in palette
  const handleSelectRune = (rune: string, opInfo: OpCodeInfo) => {
    if (soundEnabled) playRuneClickSound();
    setSelectedRune(rune);

    // If code already starts with a rune or token, replace index 0; else prepend
    const parts = code.trim().split(/\s+/);
    if (parts.length > 0 && parts[0] !== '') {
      parts[0] = rune;
      const newCode = parts.join(' ');
      setCode(newCode);
      const tokens = LexHaweterOmega(newCode);
      setExecution(ParseAndExecute(tokens, newCode));
    } else {
      const newCode = `${rune} ${opInfo.sampleDimensionA} ${opInfo.sampleDimensionP} Ω_S:KEY_JABREU_0X9A12 Ω_T:BLOCK_108442`;
      setCode(newCode);
      const tokens = LexHaweterOmega(newCode);
      setExecution(ParseAndExecute(tokens, newCode));
    }
  };

  // Load preset
  const handleSelectPreset = (preset: PresetProgram) => {
    if (soundEnabled) playRuneClickSound();
    setCode(preset.code);
    setSelectedBatchLine(0);
    const firstLine = preset.code.trim().split('\n')[0];
    const tokens = LexHaweterOmega(firstLine);
    const result = ParseAndExecute(tokens, firstLine);
    setExecution(result);
    if (tokens[0]?.type === 'Ω_O') {
      setSelectedRune(tokens[0].value);
    }
    if (soundEnabled) {
      playQuantumExecSound(result.ast.isValid);
    }
  };

  // Load from lexicon to editor
  const handleLoadRuneToEditor = (rune: string, sampleA: string, sampleP: string) => {
    const newCode = `${rune} ${sampleA} ${sampleP} Ω_S:KEY_JABREU_0X9A12 Ω_T:BLOCK_108442`;
    setCode(newCode);
    setSelectedRune(rune);
    setSelectedBatchLine(0);
    const tokens = LexHaweterOmega(newCode);
    setExecution(ParseAndExecute(tokens, newCode));
    setActiveTab('ide');
    if (soundEnabled) {
      playQuantumExecSound(true);
    }
  };

  // Handle injection from 5D builder
  const handleInjectFromBuilder = (newInstruction: string) => {
    if (isMultiLine) {
      setCode((prev) => `${prev.trim()}\n${newInstruction}`);
    } else {
      setCode(newInstruction);
    }
    const tokens = LexHaweterOmega(newInstruction);
    setExecution(ParseAndExecute(tokens, newInstruction));
    if (tokens[0]?.type === 'Ω_O') {
      setSelectedRune(tokens[0].value);
    }
    if (soundEnabled) {
      playQuantumExecSound(true);
    }
  };

  // Auto-run when code or active line changes
  useEffect(() => {
    const timer = setTimeout(() => {
      const targetText = isMultiLine && batchResult.lines[selectedBatchLine]
        ? batchResult.lines[selectedBatchLine].rawText
        : code.trim().split('\n')[0] || code;

      const tokens = LexHaweterOmega(targetText);
      setExecution(ParseAndExecute(tokens, targetText));
      if (tokens[0]?.type === 'Ω_O') {
        setSelectedRune(tokens[0].value);
      }
    }, 150);
    return () => clearTimeout(timer);
  }, [code, selectedBatchLine, isMultiLine]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      {/* Top Bar */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onExecute={handleExecute}
        soundEnabled={soundEnabled}
        setSoundEnabled={setSoundEnabled}
        isValid={execution.ast.isValid}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8">
        {/* VIEW 1: KERNEL IDE (WORKSPACE) */}
        {activeTab === 'ide' && (
          <div className="space-y-6">
            {/* Top info kicker banner */}
            <div className="flex items-center justify-between gap-4 text-xs font-mono text-slate-400 border-b border-slate-800/80 pb-3 flex-wrap">
              <div className="flex items-center gap-2">
                <span className="text-amber-400">● KERNEL OMEGA-1 ACTIVO</span>
                <span className="text-slate-600">/</span>
                <span>Arquitectura 29 Runas Cicada 3301</span>
                <span className="text-slate-600">/</span>
                <span>Validación Determinista Ring 0</span>
              </div>
              <div className="flex items-center gap-3">
                <span>Orden: <span className="text-slate-200">[Ω_O → Ω_A → Ω_P → Ω_S → Ω_T]</span></span>
                <span className="text-slate-600">·</span>
                <span className="tabular-nums text-amber-400">Tokens: {currentTokens.length}/5</span>
              </div>
            </div>

            {/* Cicada 29 Runes Keyboard / Palette */}
            <RunePalette
              selectedRune={selectedRune}
              onSelectRune={handleSelectRune}
            />

            {/* Batch execution toolbar if multi-line script */}
            {isMultiLine && (
              <div className="bg-slate-900 border border-slate-800 rounded-lg p-3 flex items-center justify-between gap-4 flex-wrap text-xs font-mono">
                <div className="flex items-center gap-2">
                  <Layers className="w-4 h-4 text-amber-400" />
                  <span className="font-bold text-slate-200">
                    Programa Batch ({batchResult.lines.length} Instrucciones)
                  </span>
                  <span className="text-slate-500">·</span>
                  <span className="text-emerald-400">{batchResult.validLines} Válidas</span>
                  {batchResult.invalidLines > 0 && (
                    <span className="text-rose-400">· {batchResult.invalidLines} Inválidas</span>
                  )}
                </div>

                {/* Line selector buttons */}
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-slate-400 text-[11px] mr-1">Línea activa:</span>
                  {batchResult.lines.map((line, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedBatchLine(idx)}
                      className={`px-2.5 py-1 rounded text-xs transition-colors flex items-center gap-1 ${
                        selectedBatchLine === idx
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold'
                          : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800'
                      }`}
                    >
                      <span>L#{line.lineNumber}</span>
                      <span className="text-[10px] opacity-75">({line.tokens[0]?.value || '?'})</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Main Split Grid: Editor (Left) & Visualizer (Right) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left Column: Code Editor & AST preview */}
              <div className="lg:col-span-6 space-y-6">
                <Editor
                  code={code}
                  setCode={setCode}
                  tokens={currentTokens}
                  isValid={execution.ast.isValid}
                  error={execution.ast.error}
                  onExecute={handleExecute}
                  onSelectPreset={handleSelectPreset}
                  onOpenBuilder={() => setIsBuilderOpen(true)}
                  batchLinesCount={batchResult.lines.length}
                />

                <AstInspector execution={execution} />
              </div>

              {/* Right Column: Hardware Ring 0 Visualizer & Go Console Stdout */}
              <div className="lg:col-span-6 space-y-6">
                <HardwareVisualizer
                  execution={execution}
                  soundEnabled={soundEnabled}
                />

                <TerminalOutput execution={execution} />
              </div>
            </div>
          </div>
        )}

        {/* VIEW 2: ESTUDIO CREADOR (PANTALLA DE CREACIÓN) */}
        {activeTab === 'creator' && (
          <CreationStudioView
            onTransferToIde={(codeToTransfer) => {
              setCode(codeToTransfer);
              setSelectedBatchLine(0);
              setActiveTab('ide');
              if (soundEnabled) playQuantumExecSound(true);
            }}
            soundEnabled={soundEnabled}
          />
        )}

        {/* VIEW 3: 29-RUNIC LEXICON */}
        {activeTab === 'lexicon' && (
          <RuneLexiconView onLoadRuneToEditor={handleLoadRuneToEditor} />
        )}

        {/* VIEW 3: AST & GO SOURCE CODE */}
        {activeTab === 'ast' && (
          <div className="space-y-6">
            <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-mono text-cyan-400">ANALIZADOR SINTÁCTICO</span>
                <span className="text-slate-600">·</span>
                <span className="text-xs text-slate-400">Go Runtime Mirror</span>
              </div>
              <h1 className="text-2xl font-bold text-slate-100">
                Estructura de Árbol Sintáctico (AST) y Código Go Nativo
              </h1>
              <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                Inspección profunda de las fases de tokenización léxica y parsing. Cada componente genera la serialización JSON del Go struct `AbstractSyntaxTree` garantizando interoperabilidad binaria.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <AstInspector execution={execution} />
              <TerminalOutput execution={execution} />
            </div>
          </div>
        )}

        {/* VIEW 4: 5D ARCHITECTURE & HARDWARE GUIDE */}
        {activeTab === 'architecture' && <ArchitectureGuideView />}

        {/* VIEW 5: TEST SUITE & SMT FORMAL VERIFIER */}
        {activeTab === 'testsuite' && <TestSuiteView />}
      </main>

      {/* 5D Instruction Builder Modal */}
      <InstructionBuilderModal
        isOpen={isBuilderOpen}
        onClose={() => setIsBuilderOpen(false)}
        onInject={handleInjectFromBuilder}
      />

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-slate-950 py-4 px-6 text-xs text-slate-500 font-mono flex flex-col sm:flex-row items-center justify-between gap-2 mt-auto">
        <div className="flex items-center gap-2">
          <span>Haweter Omega Kernel</span>
          <span>·</span>
          <span>Go Native Implementation Spec</span>
          <span>·</span>
          <span>29 Runas Cicada 3301</span>
        </div>
        <div className="text-slate-400">
          Ring 0 Dispatcher · Gematria Primus Cryptographic Engine
        </div>
      </footer>
    </div>
  );
}
