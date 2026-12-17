/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { OPCODES_LIST } from '../kernel/opcodes';
import { X, Sparkles, Check, ArrowRight, Shield, Layers, Clock, Cpu } from 'lucide-react';

interface InstructionBuilderModalProps {
  isOpen: boolean;
  onClose: () => void;
  onInject: (instruction: string) => void;
}

export const InstructionBuilderModal: React.FC<InstructionBuilderModalProps> = ({
  isOpen,
  onClose,
  onInject,
}) => {
  const [selectedRune, setSelectedRune] = useState('ᚢ');
  const [asset, setAsset] = useState('DATALAYER_20GB');
  const [property, setProperty] = useState('ELECTRONIC_DENSITY_2GB');
  const [sovereign, setSovereign] = useState('KEY_JABREU_0X9A12');
  const [timeLock, setTimeLock] = useState('BLOCK_108442');

  if (!isOpen) return null;

  const currentOp = OPCODES_LIST.find((o) => o.rune === selectedRune) || OPCODES_LIST[1];

  const constructedInstruction = `${selectedRune} Ω_A:${asset.trim()} Ω_P:${property.trim()} Ω_S:${sovereign.trim()} Ω_T:${timeLock.trim()}`;

  const handleApplyPreset = (rune: string, defaultA: string, defaultP: string) => {
    setSelectedRune(rune);
    setAsset(defaultA.replace('Ω_A:', ''));
    setProperty(defaultP.replace('Ω_P:', ''));
  };

  const handleGenerateKey = () => {
    const randomHex = Math.floor(Math.random() * 0xffffff)
      .toString(16)
      .toUpperCase()
      .padStart(6, '0');
    setSovereign(`KEY_JABREU_0X${randomHex}`);
  };

  const handleGenerateBlock = () => {
    const blockNum = Math.floor(100000 + Math.random() * 900000);
    setTimeLock(`BLOCK_${blockNum}`);
  };

  const handleConfirm = () => {
    onInject(constructedInstruction);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="bg-slate-900 border border-slate-800 rounded-xl max-w-2xl w-full p-6 shadow-2xl flex flex-col gap-5 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-100">
                Constructor Cuántico de Instrucciones 5D
              </h2>
              <p className="text-xs text-slate-400">
                Garantiza el orden ortogonal estricto [Ω_O → Ω_A → Ω_P → Ω_S → Ω_T]
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-200 rounded hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Builder Form Fields */}
        <div className="space-y-4 text-xs font-mono">
          {/* Dimension 1: Opcode */}
          <div className="space-y-1.5">
            <label className="text-slate-300 flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-amber-400 font-bold">
                <Cpu className="w-3.5 h-3.5" /> 1. Operación (Ω_O) · Runa Cicada 3301
              </span>
              <span className="text-slate-500 text-[11px]">{currentOp.name} (#{currentOp.index})</span>
            </label>
            <div className="flex items-center gap-2">
              <select
                value={selectedRune}
                onChange={(e) => {
                  const r = e.target.value;
                  const op = OPCODES_LIST.find((o) => o.rune === r);
                  if (op) {
                    handleApplyPreset(op.rune, op.sampleDimensionA, op.sampleDimensionP);
                  }
                }}
                className="flex-1 bg-slate-950 border border-slate-800 rounded p-2 text-slate-200 text-xs focus:outline-none focus:border-amber-400"
              >
                {OPCODES_LIST.map((op) => (
                  <option key={op.rune} value={op.rune}>
                    {op.rune} · {op.name} (#{op.index}) - {op.category}
                  </option>
                ))}
              </select>
            </div>
            <p className="text-[11px] text-slate-400 font-sans mt-0.5">
              {currentOp.description}
            </p>
          </div>

          {/* Dimension 2: Asset */}
          <div className="space-y-1.5">
            <label className="text-slate-300 flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-cyan-400 font-bold">
                <Layers className="w-3.5 h-3.5" /> 2. Activo Administrado (Ω_A)
              </span>
              <span className="text-slate-500 text-[11px]">Capa de hardware/datos</span>
            </label>
            <div className="flex items-center gap-2">
              <span className="bg-slate-950 border border-slate-800 px-2.5 py-2 rounded text-cyan-400 font-bold">
                Ω_A:
              </span>
              <input
                type="text"
                value={asset}
                onChange={(e) => setAsset(e.target.value)}
                className="flex-1 bg-slate-950 border border-slate-800 rounded p-2 text-slate-200 text-xs focus:outline-none focus:border-cyan-400"
                placeholder="DATALAYER_20GB, CAUCHY_CONTINUUM_GRID, etc."
              />
            </div>
          </div>

          {/* Dimension 3: Property */}
          <div className="space-y-1.5">
            <label className="text-slate-300 flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-emerald-400 font-bold">
                <Sparkles className="w-3.5 h-3.5" /> 3. Propiedad & Métrica de Control (Ω_P)
              </span>
              <span className="text-slate-500 text-[11px]">Tensión / Compresión / Frecuencia</span>
            </label>
            <div className="flex items-center gap-2">
              <span className="bg-slate-950 border border-slate-800 px-2.5 py-2 rounded text-emerald-400 font-bold">
                Ω_P:
              </span>
              <input
                type="text"
                value={property}
                onChange={(e) => setProperty(e.target.value)}
                className="flex-1 bg-slate-950 border border-slate-800 rounded p-2 text-slate-200 text-xs focus:outline-none focus:border-emerald-400"
                placeholder="ELECTRONIC_DENSITY_2GB, SHEAR_STRESS_TENSOR_M3, etc."
              />
            </div>
          </div>

          {/* Dimension 4: Sovereign */}
          <div className="space-y-1.5">
            <label className="text-slate-300 flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-purple-400 font-bold">
                <Shield className="w-3.5 h-3.5" /> 4. Soberanía Criptográfica (Ω_S)
              </span>
              <button
                type="button"
                onClick={handleGenerateKey}
                className="text-[11px] text-purple-400 hover:text-purple-300 underline"
              >
                Generar Clave Aleatoria
              </button>
            </label>
            <div className="flex items-center gap-2">
              <span className="bg-slate-950 border border-slate-800 px-2.5 py-2 rounded text-purple-400 font-bold">
                Ω_S:
              </span>
              <input
                type="text"
                value={sovereign}
                onChange={(e) => setSovereign(e.target.value)}
                className="flex-1 bg-slate-950 border border-slate-800 rounded p-2 text-slate-200 text-xs focus:outline-none focus:border-purple-400"
                placeholder="KEY_JABREU_0X9A12, SIG_ED25519, etc."
              />
            </div>
          </div>

          {/* Dimension 5: Time Lock */}
          <div className="space-y-1.5">
            <label className="text-slate-300 flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-sky-400 font-bold">
                <Clock className="w-3.5 h-3.5" /> 5. Restricción Temporal (Ω_T)
              </span>
              <button
                type="button"
                onClick={handleGenerateBlock}
                className="text-[11px] text-sky-400 hover:text-sky-300 underline"
              >
                Generar Bloque Aleatorio
              </button>
            </label>
            <div className="flex items-center gap-2">
              <span className="bg-slate-950 border border-slate-800 px-2.5 py-2 rounded text-sky-400 font-bold">
                Ω_T:
              </span>
              <input
                type="text"
                value={timeLock}
                onChange={(e) => setTimeLock(e.target.value)}
                className="flex-1 bg-slate-950 border border-slate-800 rounded p-2 text-slate-200 text-xs focus:outline-none focus:border-sky-400"
                placeholder="BLOCK_108442, EPOCH_2026, etc."
              />
            </div>
          </div>
        </div>

        {/* Live Preview Box */}
        <div className="bg-slate-950 p-3.5 rounded-lg border border-slate-800 space-y-1.5">
          <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">
            Instrucción 5D Resultante de Hardware:
          </span>
          <div className="font-mono text-sm text-amber-300 break-all select-all leading-relaxed">
            {constructedInstruction}
          </div>
        </div>

        {/* Modal Actions */}
        <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-800">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium text-slate-400 hover:text-slate-200 rounded transition-colors"
          >
            Cancelar
          </button>
          <button
            onClick={handleConfirm}
            className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-950 bg-amber-500 hover:bg-amber-400 rounded transition-colors shadow-sm shadow-amber-500/20"
          >
            <Check className="w-4 h-4" />
            <span>Inyectar al Kernel IDE</span>
          </button>
        </div>
      </div>
    </div>
  );
};
