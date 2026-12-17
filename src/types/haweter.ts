/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type TokenType =
  | 'Ω_O' // Operación (Runa Cicada)
  | 'Ω_A' // Activo Administrado
  | 'Ω_P' // Propiedad / Parámetro de control
  | 'Ω_S' // Soberanía / Firma Criptográfica
  | 'Ω_T' // Restricción Temporal / Bloque
  | 'INVALID_GLYPH';

export interface OpCodeInfo {
  index: number;
  rune: string;
  name: string;
  category: 'Compression & Physics' | 'Audio & DSP' | 'Quantum & Orbitals' | 'Cryptography & Lattice' | 'Kernel & Contracts';
  description: string;
  gematriaPrime: number;
  sampleDimensionA: string;
  sampleDimensionP: string;
}

export interface Token {
  type: TokenType;
  value: string;
  meta?: string;
  raw?: string;
  index?: number;
}

export interface AbstractSyntaxTree {
  instruction: Token[];
  isValid: boolean;
  error?: string;
  errorType?: 'SYNTAX_COLLAPSE' | 'ORTHOGONAL_VIOLATION' | 'EMPTY_INPUT';
}

export interface CauchyStressTensor {
  sigmaXX: number;
  sigmaYY: number;
  sigmaZZ: number;
  tauXY: number;
  tauYZ: number;
  tauZX: number;
  vonMises: number;
}

export interface CompressionMetrics {
  originalBytes: string;
  compressedBytes: string;
  ratio: number;
  savedPercentage: number;
  electronicDensityRate: string;
}

export interface AudioDspMetrics {
  baseFrequency: number;
  microtonalDetuneCents: number;
  waveform: 'sine' | 'sawtooth' | 'triangle' | 'square';
  harmonicPrime: number;
}

export interface GematriaAnalysis {
  rune: string;
  primeValue: number;
  hexHash: string;
  isPrime: boolean;
  factorization: number[];
}

export interface QuantumOrbitalMetrics {
  orbitalType: 's' | 'p' | 'd' | 'f';
  n: number;
  l: number;
  magneticM: number;
  radialNodes: number;
}

export interface ExecutionState {
  ast: AbstractSyntaxTree;
  tokens: Token[];
  timestamp: string;
  instructionText: string;
  kernelOutputLines: string[];
  cauchy?: CauchyStressTensor;
  compression?: CompressionMetrics;
  audio?: AudioDspMetrics;
  gematria?: GematriaAnalysis;
  orbital?: QuantumOrbitalMetrics;
  ring0Registers: {
    r0_omega_op: string;
    r1_asset_ptr: string;
    r2_metric_reg: string;
    r3_sig_hash: string;
    r4_time_lock: string;
    cycleCounter: number;
    entropyChecksum: string;
  };
}

export interface BatchInstructionLine {
  lineNumber: number;
  rawText: string;
  tokens: Token[];
  execution: ExecutionState;
}

export interface BatchExecutionResult {
  lines: BatchInstructionLine[];
  totalLines: number;
  validLines: number;
  invalidLines: number;
  allValid: boolean;
}
