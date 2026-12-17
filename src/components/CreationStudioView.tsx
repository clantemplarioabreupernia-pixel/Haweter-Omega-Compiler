/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { OPCODES_LIST } from '../kernel/opcodes';
import { LexHaweterOmega, ParseAndExecute } from '../kernel/engine';
import { playQuantumExecSound, playMicrotonalTone, playRuneClickSound } from '../audio/synth';
import { ExecutionState, OpCodeInfo } from '../types/haweter';
import {
  Sparkles,
  Plus,
  Play,
  Save,
  Trash2,
  Copy,
  Check,
  Cpu,
  Layers,
  Shield,
  Clock,
  ArrowRight,
  BookmarkCheck,
  FolderOpen,
  Send,
  Zap,
} from 'lucide-react';

interface SavedCreation {
  id: string;
  title: string;
  description: string;
  instructions: string[];
  createdAt: string;
}

interface CreationStudioViewProps {
  onTransferToIde: (code: string) => void;
  soundEnabled: boolean;
}

export const CreationStudioView: React.FC<CreationStudioViewProps> = ({
  onTransferToIde,
  soundEnabled,
}) => {
  // Current single instruction under construction
  const [selectedRune, setSelectedRune] = useState<string>('ᚢ');
  const [assetName, setAssetName] = useState<string>('DATALAYER_20GB');
  const [propertyParam, setPropertyParam] = useState<string>('ELECTRONIC_DENSITY_2GB');
  const [sovereignKey, setSovereignKey] = useState<string>('KEY_JABREU_0X9A12');
  const [timeLock, setTimeLock] = useState<string>('BLOCK_108442');

  // Multi-instruction program pipeline
  const [pipeline, setPipeline] = useState<string[]>([
    'ᚢ Ω_A:DATALAYER_20GB Ω_P:ELECTRONIC_DENSITY_2GB Ω_S:KEY_JABREU_0X9A12 Ω_T:BLOCK_108442',
  ]);

  // Saved creations library
  const [savedCreations, setSavedCreations] = useState<SavedCreation[]>(() => {
    try {
      const stored = localStorage.getItem('haweter_saved_creations');
      if (stored) return JSON.parse(stored);
    } catch {
      // ignore
    }
    return [
      {
        id: 'creation-genesis',
        title: 'Contrato Génesis de Continuo',
        description: 'Compresión de densidad con inyección de esfuerzos Cauchy y anclaje temporal.',
        instructions: [
          'ᚢ Ω_A:DATALAYER_20GB Ω_P:ELECTRONIC_DENSITY_2GB Ω_S:KEY_JABREU_0X9A12 Ω_T:BLOCK_108442',
          'ᚦ Ω_A:CAUCHY_CONTINUUM_GRID Ω_P:SHEAR_STRESS_TENSOR_M3 Ω_S:KEY_JABREU_0X9A12 Ω_T:BLOCK_108443',
        ],
        createdAt: '2026-11-05',
      },
    ];
  });

  const [creationTitle, setCreationTitle] = useState('');
  const [creationDesc, setCreationDesc] = useState('');
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [previewExec, setPreviewExec] = useState<ExecutionState | null>(null);

  const currentOp: OpCodeInfo =
    OPCODES_LIST.find((o) => o.rune === selectedRune) || OPCODES_LIST[1];

  // Current built 5D instruction string
  const currentInstruction = `${selectedRune} Ω_A:${assetName.trim()} Ω_P:${propertyParam.trim()} Ω_S:${sovereignKey.trim()} Ω_T:${timeLock.trim()}`;

  // Re-evaluate live preview of current instruction
  useEffect(() => {
    const tokens = LexHaweterOmega(currentInstruction);
    const exec = ParseAndExecute(tokens, currentInstruction);
    setPreviewExec(exec);
  }, [currentInstruction]);

  // Quick asset presets
  const assetPresets = [
    { label: 'Capa Datos 20GB', val: 'DATALAYER_20GB' },
    { label: 'Malla Cauchy', val: 'CAUCHY_CONTINUUM_GRID' },
    { label: 'Búfer Audio DSP', val: 'AUDIO_DSP_BUFFER' },
    { label: 'Retículo Post-Q', val: 'LATTICE_BASIS_MATRIX' },
    { label: 'Estado Ledger', val: 'LEDGER_STATE_ROOT' },
    { label: 'Flujo Qubits', val: 'QUBIT_STREAM_BYTE' },
  ];

  // Quick generator helpers
  const handleRandomKey = () => {
    const hex = Math.floor(Math.random() * 0xffffff)
      .toString(16)
      .toUpperCase()
      .padStart(6, '0');
    setSovereignKey(`KEY_JABREU_0X${hex}`);
  };

  const handleRandomBlock = () => {
    const blockNum = Math.floor(100000 + Math.random() * 900000);
    setTimeLock(`BLOCK_${blockNum}`);
  };

  // Add current instruction to pipeline
  const handleAddToPipeline = () => {
    if (soundEnabled) playQuantumExecSound(true);
    setPipeline((prev) => [...prev, currentInstruction]);
  };

  // Remove instruction from pipeline
  const handleRemoveFromPipeline = (index: number) => {
    setPipeline((prev) => prev.filter((_, i) => i !== index));
  };

  // Test single instruction in Ring 0
  const handleTestInstruction = () => {
    const tokens = LexHaweterOmega(currentInstruction);
    const exec = ParseAndExecute(tokens, currentInstruction);
    setPreviewExec(exec);
    if (soundEnabled) {
      playQuantumExecSound(exec.ast.isValid);
      if (exec.ast.isValid && selectedRune === 'ᚨ' && exec.audio) {
        playMicrotonalTone(exec.audio.baseFrequency, exec.audio.microtonalDetuneCents, 1600);
      }
    }
  };

  // Save current pipeline to library
  const handleSaveCreation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!creationTitle.trim() || pipeline.length === 0) return;

    const newCreation: SavedCreation = {
      id: `creation-${Date.now()}`,
      title: creationTitle.trim(),
      description: creationDesc.trim() || 'Programa cuántico personalizado en Haweter Omega.',
      instructions: [...pipeline],
      createdAt: new Date().toLocaleDateString(),
    };

    const updated = [newCreation, ...savedCreations];
    setSavedCreations(updated);
    try {
      localStorage.setItem('haweter_saved_creations', JSON.stringify(updated));
    } catch {
      // ignore
    }
    setCreationTitle('');
    setCreationDesc('');
  };

  // Load saved creation to pipeline
  const handleLoadSaved = (saved: SavedCreation) => {
    setPipeline([...saved.instructions]);
    if (soundEnabled) playQuantumExecSound(true);
  };

  // Delete saved creation
  const handleDeleteSaved = (id: string) => {
    const updated = savedCreations.filter((c) => c.id !== id);
    setSavedCreations(updated);
    try {
      localStorage.setItem('haweter_saved_creations', JSON.stringify(updated));
    } catch {
      // ignore
    }
  };

  // Transfer all pipeline to IDE
  const handleTransferAllToIde = () => {
    const fullCode = pipeline.join('\n');
    onTransferToIde(fullCode);
  };

  const handleCopySingle = (text: string, idx: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(idx);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-lg p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-mono text-amber-400">ESTUDIO CREADOR VISUAL</span>
            <span className="text-slate-600">·</span>
            <span className="text-xs text-slate-400">Constructor de Programas Cuánticos</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-100">
            Pantalla de Creación Haweter Omega
          </h1>
          <p className="text-sm text-slate-400 mt-1 max-w-2xl leading-relaxed">
            Diseña, ensambla, prueba y organiza programas completos de 5 dimensiones con validación matemática en tiempo real antes de inyectarlos en Ring 0.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleTransferAllToIde}
            className="flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded bg-amber-500 hover:bg-amber-400 text-slate-950 transition-colors shadow-sm shadow-amber-500/20"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Transferir Todo al IDE ({pipeline.length})</span>
          </button>
        </div>
      </div>

      {/* Main Split: Creator Studio (Left) & Pipeline / Saved Library (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Visual 5D Assembly Studio */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-lg p-5 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <h2 className="text-sm font-semibold text-slate-200">
                  Ensamblador de Dimensión 5D
                </h2>
              </div>
              <span className="text-xs font-mono text-slate-500">
                [Regla de 5 Componentes Fijos]
              </span>
            </div>

            {/* Step 1: OpCode selection */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <label className="text-amber-400 font-bold font-mono flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5" /> 1. Operación Rúnica (Ω_O)
                </label>
                <span className="text-slate-400 font-mono">
                  {currentOp.name} (#{currentOp.index}) · Primo: {currentOp.gematriaPrime}
                </span>
              </div>

              {/* Runic selector buttons scroll */}
              <div className="grid grid-cols-6 sm:grid-cols-10 gap-1.5 p-2 bg-slate-950 rounded border border-slate-800/80 max-h-36 overflow-y-auto">
                {OPCODES_LIST.map((op) => (
                  <button
                    key={op.rune}
                    type="button"
                    onClick={() => {
                      if (soundEnabled) playRuneClickSound();
                      setSelectedRune(op.rune);
                      setAssetName(op.sampleDimensionA.replace('Ω_A:', ''));
                      setPropertyParam(op.sampleDimensionP.replace('Ω_P:', ''));
                    }}
                    title={`${op.rune} · ${op.name} (${op.category})`}
                    className={`flex flex-col items-center justify-center p-1.5 rounded transition-all ${
                      selectedRune === op.rune
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-400 font-bold'
                        : 'bg-slate-900/60 text-slate-400 hover:text-slate-200 hover:bg-slate-800 border border-slate-800'
                    }`}
                  >
                    <span className="text-lg font-mono">{op.rune}</span>
                    <span className="text-[8px] font-mono opacity-60">#{op.index}</span>
                  </button>
                ))}
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
                {currentOp.description}
              </p>
            </div>

            {/* Step 2: Asset Dimension */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <label className="text-cyan-400 font-bold font-mono flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5" /> 2. Activo Administrado (Ω_A)
                </label>
                <span className="text-slate-500 font-mono text-[11px]">Recurso o capa diana</span>
              </div>

              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1.5 bg-slate-950 border border-slate-800 rounded font-mono font-bold text-cyan-400 text-xs">
                  Ω_A:
                </span>
                <input
                  type="text"
                  value={assetName}
                  onChange={(e) => setAssetName(e.target.value)}
                  className="flex-1 bg-slate-950 border border-slate-800 rounded p-1.5 text-xs text-slate-200 font-mono focus:outline-none focus:border-cyan-400"
                  placeholder="DATALAYER_20GB, MEMORY_BUFFER_M1..."
                />
              </div>

              {/* Quick Preset Badges */}
              <div className="flex items-center gap-1.5 flex-wrap pt-0.5">
                <span className="text-[10px] text-slate-500 font-mono">Sugeridos:</span>
                {assetPresets.map((ap) => (
                  <button
                    key={ap.val}
                    type="button"
                    onClick={() => setAssetName(ap.val)}
                    className="px-2 py-0.5 text-[10px] font-mono bg-slate-950 hover:bg-slate-800 border border-slate-800/80 rounded text-slate-400 hover:text-cyan-300 transition-colors"
                  >
                    {ap.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Property Parameter Dimension */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <label className="text-emerald-400 font-bold font-mono flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5" /> 3. Propiedad & Métrica de Control (Ω_P)
                </label>
                <span className="text-slate-500 font-mono text-[11px]">Tensión / Tasa / Densidad</span>
              </div>

              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1.5 bg-slate-950 border border-slate-800 rounded font-mono font-bold text-emerald-400 text-xs">
                  Ω_P:
                </span>
                <input
                  type="text"
                  value={propertyParam}
                  onChange={(e) => setPropertyParam(e.target.value)}
                  className="flex-1 bg-slate-950 border border-slate-800 rounded p-1.5 text-xs text-slate-200 font-mono focus:outline-none focus:border-emerald-400"
                  placeholder="ELECTRONIC_DENSITY_2GB, SHEAR_STRESS_TENSOR_M3..."
                />
              </div>

              {/* Contextual control widgets according to Opcode */}
              {selectedRune === 'ᚢ' && (
                <div className="bg-slate-950 p-2.5 rounded border border-slate-800/80 flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-400 text-[11px]">Compresión de Densidad:</span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setPropertyParam('ELECTRONIC_DENSITY_2GB')}
                      className="px-2 py-0.5 bg-slate-900 hover:bg-slate-800 rounded text-amber-300 border border-slate-800 text-[11px]"
                    >
                      2GB (10:1 Ratio)
                    </button>
                    <button
                      type="button"
                      onClick={() => setPropertyParam('ELECTRONIC_DENSITY_4GB')}
                      className="px-2 py-0.5 bg-slate-900 hover:bg-slate-800 rounded text-amber-300 border border-slate-800 text-[11px]"
                    >
                      4GB (5:1 Ratio)
                    </button>
                  </div>
                </div>
              )}

              {selectedRune === 'ᚨ' && (
                <div className="bg-slate-950 p-2.5 rounded border border-slate-800/80 flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-400 text-[11px]">Frecuencia Acústica:</span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setPropertyParam('MICROTONAL_432HZ_SUB12')}
                      className="px-2 py-0.5 bg-slate-900 hover:bg-slate-800 rounded text-emerald-300 border border-slate-800 text-[11px]"
                    >
                      432 Hz
                    </button>
                    <button
                      type="button"
                      onClick={() => setPropertyParam('MICROTONAL_528HZ_SOLFEGGIO')}
                      className="px-2 py-0.5 bg-slate-900 hover:bg-slate-800 rounded text-emerald-300 border border-slate-800 text-[11px]"
                    >
                      528 Hz
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Step 4: Sovereignty Key */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <label className="text-purple-400 font-bold font-mono flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5" /> 4. Soberanía Criptográfica (Ω_S)
                </label>
                <button
                  type="button"
                  onClick={handleRandomKey}
                  className="text-[11px] font-mono text-purple-400 hover:text-purple-300 underline"
                >
                  Generar Hash Ed25519
                </button>
              </div>

              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1.5 bg-slate-950 border border-slate-800 rounded font-mono font-bold text-purple-400 text-xs">
                  Ω_S:
                </span>
                <input
                  type="text"
                  value={sovereignKey}
                  onChange={(e) => setSovereignKey(e.target.value)}
                  className="flex-1 bg-slate-950 border border-slate-800 rounded p-1.5 text-xs text-slate-200 font-mono focus:outline-none focus:border-purple-400"
                  placeholder="KEY_JABREU_0X9A12..."
                />
              </div>
            </div>

            {/* Step 5: Time Lock */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <label className="text-sky-400 font-bold font-mono flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" /> 5. Restricción Temporal (Ω_T)
                </label>
                <button
                  type="button"
                  onClick={handleRandomBlock}
                  className="text-[11px] font-mono text-sky-400 hover:text-sky-300 underline"
                >
                  Generar Altura de Bloque
                </button>
              </div>

              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1.5 bg-slate-950 border border-slate-800 rounded font-mono font-bold text-sky-400 text-xs">
                  Ω_T:
                </span>
                <input
                  type="text"
                  value={timeLock}
                  onChange={(e) => setTimeLock(e.target.value)}
                  className="flex-1 bg-slate-950 border border-slate-800 rounded p-1.5 text-xs text-slate-200 font-mono focus:outline-none focus:border-sky-400"
                  placeholder="BLOCK_108442, EPOCH_2026..."
                />
              </div>
            </div>

            {/* Instruction preview banner */}
            <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono text-slate-500 uppercase tracking-wider text-[10px]">
                  Instrucción Cuántica Resultante
                </span>
                <span
                  className={`font-mono text-xs font-bold ${
                    previewExec?.ast.isValid ? 'text-emerald-400' : 'text-rose-400'
                  }`}
                >
                  {previewExec?.ast.isValid ? '● 5D Válida' : '● Inválida'}
                </span>
              </div>

              <div className="font-mono text-sm text-amber-300 break-all select-all leading-relaxed p-2 bg-slate-900 rounded border border-slate-800">
                {currentInstruction}
              </div>

              <div className="flex items-center justify-between gap-2 pt-2 flex-wrap">
                <button
                  type="button"
                  onClick={handleTestInstruction}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors"
                >
                  <Play className="w-3.5 h-3.5 text-amber-400" />
                  <span>Probar en Ring 0</span>
                </button>

                <button
                  type="button"
                  onClick={handleAddToPipeline}
                  className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded bg-amber-500 hover:bg-amber-400 text-slate-950 transition-colors shadow-sm shadow-amber-500/20"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>+ Añadir al Programa</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Pipeline Under Construction & Saved Creations */}
        <div className="lg:col-span-5 space-y-6">
          {/* Current Pipeline Panel */}
          <div className="bg-slate-900 border border-slate-800 rounded-lg p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-cyan-400" />
                <h2 className="text-sm font-semibold text-slate-200">
                  Programa en Construcción ({pipeline.length})
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setPipeline([])}
                className="text-[11px] text-slate-500 hover:text-rose-400 transition-colors"
              >
                Limpiar lista
              </button>
            </div>

            {/* Instructions list */}
            {pipeline.length === 0 ? (
              <div className="p-6 text-center text-xs text-slate-500 border border-dashed border-slate-800 rounded-lg">
                No hay instrucciones en el programa. Diseña una a la izquierda y pulsa "+ Añadir al Programa".
              </div>
            ) : (
              <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
                {pipeline.map((inst, idx) => (
                  <div
                    key={idx}
                    className="bg-slate-950 p-2.5 rounded border border-slate-800 flex items-start justify-between gap-3 text-xs font-mono group"
                  >
                    <div className="space-y-1 flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-amber-400 font-bold">#{idx + 1}</span>
                        <span className="text-[10px] text-slate-500 font-sans">
                          {inst.split(' ')[0]} {inst.split(' ')[1]}
                        </span>
                      </div>
                      <div className="text-slate-300 truncate text-[11px]" title={inst}>
                        {inst}
                      </div>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleCopySingle(inst, idx)}
                        className="p-1 text-slate-400 hover:text-slate-200 rounded"
                        title="Copiar instrucción"
                      >
                        {copiedIndex === idx ? (
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleRemoveFromPipeline(idx)}
                        className="p-1 text-slate-400 hover:text-rose-400 rounded"
                        title="Eliminar de la lista"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Save Pipeline Form */}
            <form onSubmit={handleSaveCreation} className="space-y-3 pt-2 border-t border-slate-800">
              <span className="text-xs font-semibold text-slate-300 block">
                Guardar este Programa en la Biblioteca
              </span>
              <input
                type="text"
                value={creationTitle}
                onChange={(e) => setCreationTitle(e.target.value)}
                placeholder="Título del programa (ej: Protocolo de Confinamiento Cuántico)"
                className="w-full bg-slate-950 border border-slate-800 rounded p-2 text-xs text-slate-200 focus:outline-none focus:border-amber-400"
              />
              <textarea
                value={creationDesc}
                onChange={(e) => setCreationDesc(e.target.value)}
                placeholder="Descripción breve opcional..."
                rows={2}
                className="w-full bg-slate-950 border border-slate-800 rounded p-2 text-xs text-slate-200 focus:outline-none focus:border-amber-400 resize-none"
              />
              <button
                type="submit"
                disabled={!creationTitle.trim() || pipeline.length === 0}
                className="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-semibold rounded bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors disabled:opacity-40"
              >
                <Save className="w-3.5 h-3.5 text-amber-400" />
                <span>Guardar en Mis Creaciones</span>
              </button>
            </form>
          </div>

          {/* Saved Creations Library */}
          <div className="bg-slate-900 border border-slate-800 rounded-lg p-5 space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
              <div className="flex items-center gap-2">
                <BookmarkCheck className="w-4 h-4 text-emerald-400" />
                <h3 className="text-sm font-semibold text-slate-200">
                  Mis Creaciones Guardadas ({savedCreations.length})
                </h3>
              </div>
            </div>

            <div className="space-y-2.5 max-h-60 overflow-y-auto">
              {savedCreations.map((creation) => (
                <div
                  key={creation.id}
                  className="bg-slate-950 p-3 rounded border border-slate-800 space-y-1.5 hover:border-slate-700 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-xs text-slate-200 truncate">
                      {creation.title}
                    </span>
                    <span className="text-[10px] font-mono text-slate-500">
                      {creation.instructions.length} inst.
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-snug line-clamp-2">
                    {creation.description}
                  </p>
                  <div className="flex items-center justify-between pt-1 text-[11px]">
                    <span className="text-slate-500 text-[10px] font-mono">{creation.createdAt}</span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleDeleteSaved(creation.id)}
                        className="text-slate-500 hover:text-rose-400 transition-colors"
                        title="Eliminar"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleLoadSaved(creation)}
                        className="text-amber-400 hover:text-amber-300 font-semibold flex items-center gap-1"
                      >
                        <span>Cargar</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
