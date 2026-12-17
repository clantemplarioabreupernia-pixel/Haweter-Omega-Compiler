/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ExecutionState } from '../types/haweter';
import { playMicrotonalTone } from '../audio/synth';
import { Cpu, Activity, Play, Zap, ShieldCheck, Waves, Layers } from 'lucide-react';
import { CauchyCanvas, OscilloscopeCanvas, OrbitalCanvas, CompressionCanvas } from './QuantumVisualCanvases';

interface HardwareVisualizerProps {
  execution: ExecutionState;
  soundEnabled: boolean;
}

export const HardwareVisualizer: React.FC<HardwareVisualizerProps> = ({
  execution,
  soundEnabled,
}) => {
  const { ast, ring0Registers, cauchy, compression, audio, gematria, orbital, tokens } = execution;
  const opToken = tokens[0];
  const runeChar = opToken?.value || 'ᚠ';

  const handlePlayAudio = () => {
    if (audio) {
      playMicrotonalTone(audio.baseFrequency, audio.microtonalDetuneCents, 2200);
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-lg p-4 flex flex-col gap-4">
      {/* Header */}
      <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <Cpu className="w-4 h-4 text-amber-400" />
          <h2 className="text-sm font-semibold text-slate-200">
            Hardware Ring 0 & Simulador Cuántico
          </h2>
        </div>
        <div className="text-xs font-mono text-slate-400 flex items-center gap-2">
          <span>Ciclo:</span>
          <span className="text-amber-400 tabular-nums font-bold">
            #{ring0Registers.cycleCounter}
          </span>
          <span className="text-slate-600">·</span>
          <span>Checksum:</span>
          <span className="text-cyan-400 font-mono text-[11px]">
            {ring0Registers.entropyChecksum}
          </span>
        </div>
      </div>

      {/* Ring 0 Registers Grid */}
      <div>
        <div className="text-[11px] font-mono text-slate-400 mb-1.5 flex items-center justify-between">
          <span>BANCO DE REGISTROS DE HARDWARE (RING 0)</span>
          <span className="text-[10px] text-slate-500">Arquitectura Ortogonal 5D</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 font-mono text-xs">
          <div className="bg-slate-950 p-2 rounded border border-slate-800">
            <span className="text-[10px] text-slate-500 block">R0_OMEGA_OP</span>
            <span className="text-amber-300 font-bold truncate block mt-0.5" title={ring0Registers.r0_omega_op}>
              {ring0Registers.r0_omega_op}
            </span>
          </div>

          <div className="bg-slate-950 p-2 rounded border border-slate-800">
            <span className="text-[10px] text-slate-500 block">R1_ASSET_PTR</span>
            <span className="text-cyan-300 font-bold truncate block mt-0.5" title={ring0Registers.r1_asset_ptr}>
              {ring0Registers.r1_asset_ptr}
            </span>
          </div>

          <div className="bg-slate-950 p-2 rounded border border-slate-800">
            <span className="text-[10px] text-slate-500 block">R2_METRIC_REG</span>
            <span className="text-emerald-300 font-bold truncate block mt-0.5" title={ring0Registers.r2_metric_reg}>
              {ring0Registers.r2_metric_reg}
            </span>
          </div>

          <div className="bg-slate-950 p-2 rounded border border-slate-800">
            <span className="text-[10px] text-slate-500 block">R3_SIG_HASH</span>
            <span className="text-purple-300 font-bold truncate block mt-0.5" title={ring0Registers.r3_sig_hash}>
              {ring0Registers.r3_sig_hash}
            </span>
          </div>

          <div className="bg-slate-950 p-2 rounded border border-slate-800">
            <span className="text-[10px] text-slate-500 block">R4_TIME_LOCK</span>
            <span className="text-sky-300 font-bold truncate block mt-0.5" title={ring0Registers.r4_time_lock}>
              {ring0Registers.r4_time_lock}
            </span>
          </div>
        </div>
      </div>

      {/* Dynamic Opcode Domain Visualizer */}
      {!ast.isValid ? (
        <div className="bg-slate-950/60 border border-dashed border-rose-900/60 rounded-lg p-6 text-center text-xs text-rose-400 flex flex-col items-center justify-center gap-2">
          <Activity className="w-6 h-6 text-rose-400" />
          <div className="font-semibold">Simulador en Suspensión Cuántica</div>
          <p className="text-slate-400 max-w-md">
            El procesador Ring 0 no puede inicializar la inyección de hardware debido a la falla sintáctica dimensional.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {/* OP_COMPRESS Visualization */}
          {runeChar === 'ᚢ' && compression && (
            <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-amber-400" />
                  <span className="text-xs font-semibold text-slate-200">
                    Compresión de Densidad Electrónica (OP_COMPRESS)
                  </span>
                </div>
                <span className="text-xs font-mono text-emerald-400">
                  Ratio: {compression.ratio}:1 · Reducción: {compression.savedPercentage}%
                </span>
              </div>

              {/* Compression visual meter */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-400">Entrada Original: {compression.originalBytes}</span>
                  <span className="text-amber-400 font-semibold">Salida Comprimida: {compression.compressedBytes}</span>
                </div>
                <div className="w-full bg-slate-900 h-4 rounded-full overflow-hidden p-0.5 border border-slate-800 flex">
                  <div
                    className="bg-amber-500 h-full rounded-full transition-all duration-500"
                    style={{ width: `${100 - compression.savedPercentage}%` }}
                    title={`Espacio Ocupado: ${100 - compression.savedPercentage}%`}
                  />
                  <div
                    className="bg-emerald-500/20 h-full rounded-full transition-all duration-500"
                    style={{ width: `${compression.savedPercentage}%` }}
                    title={`Densidad Ahorrada: ${compression.savedPercentage}%`}
                  />
                </div>
              </div>

              {/* Real-time particle compression simulation */}
              <CompressionCanvas compression={compression} />

              <div className="grid grid-cols-3 gap-2 pt-1 text-center font-mono text-xs">
                <div className="bg-slate-900/80 p-2 rounded border border-slate-800/80">
                  <span className="text-[10px] text-slate-400 block font-sans">Tasa de Densidad</span>
                  <span className="text-cyan-300 font-bold">{compression.electronicDensityRate}</span>
                </div>
                <div className="bg-slate-900/80 p-2 rounded border border-slate-800/80">
                  <span className="text-[10px] text-slate-400 block font-sans">Paridad Cuántica</span>
                  <span className="text-emerald-400 font-bold">100% Preservada</span>
                </div>
                <div className="bg-slate-900/80 p-2 rounded border border-slate-800/80">
                  <span className="text-[10px] text-slate-400 block font-sans">Algoritmo</span>
                  <span className="text-amber-300 font-bold">Cicada-Lattice D8</span>
                </div>
              </div>
            </div>
          )}

          {/* OP_DEFORM_CAUCHY Visualization */}
          {runeChar === 'ᚦ' && cauchy && (
            <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Layers className="w-4 h-4 text-cyan-400" />
                  <span className="text-xs font-semibold text-slate-200">
                    Tensor de Esfuerzos de Cauchy 3x3 (OP_DEFORM_CAUCHY)
                  </span>
                </div>
                <span className="text-xs font-mono text-amber-400">
                  Esfuerzo von Mises: {cauchy.vonMises} MPa
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
                {/* 3x3 Matrix Grid */}
                <div className="p-3 bg-slate-900/50 rounded border border-slate-800 font-mono text-center">
                  <span className="text-[10px] text-slate-500 block mb-2 font-sans">
                    Matriz Simétrica σ = [σ_ij]
                  </span>
                  <div className="inline-grid grid-cols-3 gap-2 text-xs text-slate-300 bg-slate-950 p-2 rounded border border-slate-800">
                    <div className="p-1 bg-slate-900 rounded text-cyan-400 font-bold">{cauchy.sigmaXX}</div>
                    <div className="p-1 bg-slate-900 rounded text-slate-400">{cauchy.tauXY}</div>
                    <div className="p-1 bg-slate-900 rounded text-slate-400">{cauchy.tauZX}</div>

                    <div className="p-1 bg-slate-900 rounded text-slate-400">{cauchy.tauXY}</div>
                    <div className="p-1 bg-slate-900 rounded text-cyan-400 font-bold">{cauchy.sigmaYY}</div>
                    <div className="p-1 bg-slate-900 rounded text-slate-400">{cauchy.tauYZ}</div>

                    <div className="p-1 bg-slate-900 rounded text-slate-400">{cauchy.tauZX}</div>
                    <div className="p-1 bg-slate-900 rounded text-slate-400">{cauchy.tauYZ}</div>
                    <div className="p-1 bg-slate-900 rounded text-cyan-400 font-bold">{cauchy.sigmaZZ}</div>
                  </div>
                </div>

                {/* Animated deformation grid canvas */}
                <CauchyCanvas cauchy={cauchy} />
              </div>
            </div>
          )}

          {/* OP_VIBRATE_MICRO Visualization */}
          {runeChar === 'ᚨ' && audio && (
            <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Waves className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs font-semibold text-slate-200">
                    Modulación Microtonal Audio DSP (OP_VIBRATE_MICRO)
                  </span>
                </div>
                <button
                  onClick={handlePlayAudio}
                  className="flex items-center gap-1.5 px-3 py-1 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 rounded text-xs font-semibold transition-colors"
                >
                  <Play className="w-3 h-3 fill-current" />
                  <span>Sintetizar Tono Acústico</span>
                </button>
              </div>

              {/* Audio Metrics and Oscilloscope */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
                <div className="grid grid-cols-2 gap-2 font-mono text-xs">
                  <div className="bg-slate-900/80 p-2 rounded border border-slate-800 text-center">
                    <span className="text-[10px] text-slate-500 block font-sans">Frecuencia Base</span>
                    <span className="text-emerald-300 font-bold text-sm">{audio.baseFrequency} Hz</span>
                  </div>
                  <div className="bg-slate-900/80 p-2 rounded border border-slate-800 text-center">
                    <span className="text-[10px] text-slate-500 block font-sans">Detuning Cents</span>
                    <span className="text-amber-300 font-bold text-sm">{audio.microtonalDetuneCents > 0 ? `+${audio.microtonalDetuneCents}` : audio.microtonalDetuneCents} ¢</span>
                  </div>
                  <div className="bg-slate-900/80 p-2 rounded border border-slate-800 text-center">
                    <span className="text-[10px] text-slate-500 block font-sans">Primo Armónico</span>
                    <span className="text-cyan-300 font-bold text-sm">p = {audio.harmonicPrime}</span>
                  </div>
                  <div className="bg-slate-900/80 p-2 rounded border border-slate-800 text-center">
                    <span className="text-[10px] text-slate-500 block font-sans">Oscilador DSP</span>
                    <span className="text-purple-300 font-bold text-sm">Pure Sine</span>
                  </div>
                </div>

                <OscilloscopeCanvas audio={audio} />
              </div>
            </div>
          )}

          {/* OP_GEMATRIA_PRIME Visualization */}
          {runeChar === 'ᛇ' && gematria && (
            <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-purple-400" />
                  <span className="text-xs font-semibold text-slate-200">
                    Gematria Primus Cicada 3301 (OP_GEMATRIA_PRIME)
                  </span>
                </div>
                <span className="text-xs font-mono text-purple-300">
                  Primo Formal Liber Primus: {gematria.primeValue}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 font-mono text-xs text-center">
                <div className="bg-slate-900/80 p-2 rounded border border-slate-800">
                  <span className="text-[10px] text-slate-500 block font-sans">Hash Criptográfico</span>
                  <span className="text-purple-300 font-bold">{gematria.hexHash}</span>
                </div>
                <div className="bg-slate-900/80 p-2 rounded border border-slate-800">
                  <span className="text-[10px] text-slate-500 block font-sans">Primalidad</span>
                  <span className="text-emerald-400 font-bold">Número Primo Formal</span>
                </div>
                <div className="bg-slate-900/80 p-2 rounded border border-slate-800">
                  <span className="text-[10px] text-slate-500 block font-sans">Factorización</span>
                  <span className="text-cyan-300 font-bold">[{gematria.factorization.join(', ')}]</span>
                </div>
              </div>
            </div>
          )}

          {/* OP_ATOM_ORBITAL_* Visualization */}
          {['ᚫ', 'ᚬ', 'ᚭ', 'ᚮ'].includes(runeChar) && orbital && (
            <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-amber-400" />
                  <span className="text-xs font-semibold text-slate-200">
                    Orbital Atómico Cuántico (Tipo {orbital.orbitalType.toUpperCase()})
                  </span>
                </div>
                <span className="text-xs font-mono text-amber-300">
                  l = {orbital.l} · n = {orbital.n}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
                <div className="grid grid-cols-2 gap-2 font-mono text-xs text-center">
                  <div className="bg-slate-900/80 p-2 rounded border border-slate-800">
                    <span className="text-[10px] text-slate-500 block font-sans">Geometría</span>
                    <span className="text-amber-300 font-bold capitalize">
                      {orbital.orbitalType === 's' ? 'Esférica' : orbital.orbitalType === 'p' ? 'Lobular' : orbital.orbitalType === 'd' ? 'Cuadrupolo' : 'Octupolar'}
                    </span>
                  </div>
                  <div className="bg-slate-900/80 p-2 rounded border border-slate-800">
                    <span className="text-[10px] text-slate-500 block font-sans">Momento Angular</span>
                    <span className="text-cyan-300 font-bold">L = {orbital.l} ħ</span>
                  </div>
                  <div className="bg-slate-900/80 p-2 rounded border border-slate-800">
                    <span className="text-[10px] text-slate-500 block font-sans">Planos Nodales</span>
                    <span className="text-emerald-300 font-bold">{orbital.l} Planos</span>
                  </div>
                  <div className="bg-slate-900/80 p-2 rounded border border-slate-800">
                    <span className="text-[10px] text-slate-500 block font-sans">Degeneración</span>
                    <span className="text-purple-300 font-bold">{2 * orbital.l + 1} Estados</span>
                  </div>
                </div>

                <OrbitalCanvas orbital={orbital} />
              </div>
            </div>
          )}

          {/* Post-Quantum / Generic fallback visualization */}
          {!['ᚢ', 'ᚦ', 'ᚨ', 'ᛇ', 'ᚫ', 'ᚬ', 'ᚭ', 'ᚮ'].includes(runeChar) && (
            <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 flex items-center justify-between text-xs font-mono">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-xl font-bold text-amber-400">
                  {runeChar}
                </div>
                <div>
                  <span className="text-slate-200 font-semibold block">{opToken?.meta}</span>
                  <span className="text-slate-500 text-[11px]">
                    Instrucción verificada en el Hipervisor de Ring 0
                  </span>
                </div>
              </div>
              <div className="text-right">
                <span className="text-emerald-400 font-bold block">ESTADO CUÁNTICO NOMINAL</span>
                <span className="text-[10px] text-slate-500">Pipeline de 5 Dimensiones Bloqueado</span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
