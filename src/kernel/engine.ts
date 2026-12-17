/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  AbstractSyntaxTree,
  AudioDspMetrics,
  CauchyStressTensor,
  CompressionMetrics,
  ExecutionState,
  GematriaAnalysis,
  QuantumOrbitalMetrics,
  Token,
} from '../types/haweter';
import { CICADA_OPCODES } from './opcodes';

/**
 * 3. ANALIZADOR LÉXICO (LEXER DETERMINISTA)
 * Réplica exacta del algoritmo Go 'LexHaweterOmega'
 */
export function LexHaweterOmega(input: string): Token[] {
  const cleanInput = input.trim();
  if (!cleanInput) {
    return [];
  }

  // Divide por espacios respetando el formato del kernel
  const parts = cleanInput.split(/\s+/);
  const tokenList: Token[] = [];

  parts.forEach((part, index) => {
    if (!part) return;

    // La dimensión Ω_O siempre debe ocupar la primera posición (índice 0)
    if (index === 0) {
      const opInfo = CICADA_OPCODES[part];
      if (opInfo) {
        tokenList.push({
          type: 'Ω_O',
          value: part,
          meta: opInfo.name,
          raw: part,
          index,
        });
        return;
      }
    }

    // Clasificación analítica por prefijos dimensionales
    if (part.startsWith('Ω_A:')) {
      tokenList.push({
        type: 'Ω_A',
        value: part.slice(4),
        raw: part,
        index,
      });
    } else if (part.startsWith('Ω_P:')) {
      tokenList.push({
        type: 'Ω_P',
        value: part.slice(4),
        raw: part,
        index,
      });
    } else if (part.startsWith('Ω_S:')) {
      tokenList.push({
        type: 'Ω_S',
        value: part.slice(4),
        raw: part,
        index,
      });
    } else if (part.startsWith('Ω_T:')) {
      tokenList.push({
        type: 'Ω_T',
        value: part.slice(4),
        raw: part,
        index,
      });
    } else {
      tokenList.push({
        type: 'INVALID_GLYPH',
        value: part,
        raw: part,
        index,
      });
    }
  });

  return tokenList;
}

/**
 * Calcula el análisis de Gematria Primus Cicada 3301
 */
function analyzeGematria(rune: string): GematriaAnalysis {
  const opInfo = CICADA_OPCODES[rune];
  const prime = opInfo ? opInfo.gematriaPrime : 1;

  // Primality check
  let isPrime = prime > 1;
  for (let i = 2; i * i <= prime; i++) {
    if (prime % i === 0) {
      isPrime = false;
      break;
    }
  }

  // Simple prime factorization
  const factors: number[] = [];
  let temp = prime;
  for (let d = 2; d <= temp; d++) {
    while (temp % d === 0) {
      factors.push(d);
      temp /= d;
    }
  }

  const hexHash = '0x' + (prime * 0x3301).toString(16).toUpperCase().padStart(8, '0');

  return {
    rune,
    primeValue: prime,
    hexHash,
    isPrime,
    factorization: factors.length ? factors : [prime],
  };
}

/**
 * Simula el tensor de tensión de Cauchy para OP_DEFORM_CAUCHY
 */
function computeCauchyTensor(paramValue: string): CauchyStressTensor {
  // Genera valores de esfuerzos a partir del parámetro de control
  const hashSeed = paramValue.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
  const sigmaXX = 120 + (hashSeed % 80);
  const sigmaYY = 85 + ((hashSeed * 3) % 60);
  const sigmaZZ = 42 + ((hashSeed * 7) % 30);
  const tauXY = 35 + ((hashSeed * 2) % 25);
  const tauYZ = 18 + ((hashSeed * 5) % 15);
  const tauZX = 22 + ((hashSeed * 11) % 20);

  // von Mises yield criterion formula: sqrt( 0.5 * ( (sXX - sYY)^2 + (sYY - sZZ)^2 + (sZZ - sXX)^2 + 6*(tXY^2 + tYZ^2 + tZX^2) ) )
  const sDiff1 = Math.pow(sigmaXX - sigmaYY, 2);
  const sDiff2 = Math.pow(sigmaYY - sigmaZZ, 2);
  const sDiff3 = Math.pow(sigmaZZ - sigmaXX, 2);
  const shearSum = 6 * (Math.pow(tauXY, 2) + Math.pow(tauYZ, 2) + Math.pow(tauZX, 2));
  const vonMises = Math.round(Math.sqrt(0.5 * (sDiff1 + sDiff2 + sDiff3 + shearSum)) * 100) / 100;

  return {
    sigmaXX,
    sigmaYY,
    sigmaZZ,
    tauXY,
    tauYZ,
    tauZX,
    vonMises,
  };
}

/**
 * Simula la compresión de densidad electrónica para OP_COMPRESS
 */
function computeCompressionMetrics(assetVal: string, paramVal: string): CompressionMetrics {
  // Extraer números si existen (ej. DATALAYER_20GB -> 20, ELECTRONIC_DENSITY_2GB -> 2)
  const assetNumMatch = assetVal.match(/(\d+)/);
  const paramNumMatch = paramVal.match(/(\d+)/);

  const origGB = assetNumMatch ? parseFloat(assetNumMatch[1]) : 20;
  const compGB = paramNumMatch ? parseFloat(paramNumMatch[1]) : 2;

  const validOrig = origGB > 0 ? origGB : 20;
  const validComp = compGB > 0 ? compGB : 2;
  const ratio = Math.round((validOrig / validComp) * 10) / 10;
  const saved = Math.round(((validOrig - validComp) / validOrig) * 1000) / 10;

  return {
    originalBytes: `${validOrig} GB`,
    compressedBytes: `${validComp} GB`,
    ratio,
    savedPercentage: Math.max(0, saved),
    electronicDensityRate: `${(validOrig / validComp * 1.84).toFixed(2)} e⁻/Å³`,
  };
}

/**
 * Simula la configuración DSP para OP_VIBRATE_MICRO
 */
function computeAudioMetrics(paramVal: string, gematriaPrime: number): AudioDspMetrics {
  const numMatch = paramVal.match(/(\d+)/);
  const baseFreq = numMatch ? parseFloat(numMatch[1]) : 432;
  const detune = ((gematriaPrime * 17) % 50) - 25; // -25 to +25 cents

  return {
    baseFrequency: baseFreq >= 20 && baseFreq <= 20000 ? baseFreq : 432,
    microtonalDetuneCents: detune,
    waveform: 'sine',
    harmonicPrime: gematriaPrime,
  };
}

/**
 * Simula las funciones de onda orbitales para OP_ATOM_ORBITAL_*
 */
function computeOrbitalMetrics(opcode: string): QuantumOrbitalMetrics {
  switch (opcode) {
    case 'ᚫ': // s
      return { orbitalType: 's', n: 1, l: 0, magneticM: 0, radialNodes: 0 };
    case 'ᚬ': // p
      return { orbitalType: 'p', n: 2, l: 1, magneticM: 0, radialNodes: 0 };
    case 'ᚭ': // d
      return { orbitalType: 'd', n: 3, l: 2, magneticM: 0, radialNodes: 0 };
    case 'ᚮ': // f
      return { orbitalType: 'f', n: 4, l: 3, magneticM: 0, radialNodes: 0 };
    default:
      return { orbitalType: 's', n: 1, l: 0, magneticM: 0, radialNodes: 0 };
  }
}

/**
 * 4. ANALIZADOR SINTÁCTICO (PARSER) Y EVALUADOR DE MATRIZ DE RESTRICCIONES
 * Réplica estricta y ejecutor de Ring 0 del kernel Haweter Omega en Go.
 */
export function ParseAndExecute(tokens: Token[], sourceCode: string): ExecutionState {
  const lines: string[] = [];

  const ast: AbstractSyntaxTree = {
    instruction: tokens,
    isValid: false,
  };

  // Validación dimensional estricta (5 componentes fijos)
  if (tokens.length !== 5) {
    const errorMsg = '❌ ERROR SINTÁCTICO: La estructura cuántica colapsó. No cumple con la regla de 5 dimensiones.';
    lines.push(errorMsg);
    ast.error = errorMsg;
    ast.errorType = 'SYNTAX_COLLAPSE';

    return {
      ast,
      tokens,
      timestamp: new Date().toISOString(),
      instructionText: sourceCode,
      kernelOutputLines: lines,
      ring0Registers: {
        r0_omega_op: 'HALT_0X00',
        r1_asset_ptr: '0x00000000',
        r2_metric_reg: '0x00000000',
        r3_sig_hash: 'UNVERIFIED',
        r4_time_lock: 'LOCKED',
        cycleCounter: 0,
        entropyChecksum: '0x00000000',
      },
    };
  }

  // Validación estricta del orden secuencial: [Ω_O -> Ω_A -> Ω_P -> Ω_S -> Ω_T]
  if (
    tokens[0].type !== 'Ω_O' ||
    tokens[1].type !== 'Ω_A' ||
    tokens[2].type !== 'Ω_P' ||
    tokens[3].type !== 'Ω_S' ||
    tokens[4].type !== 'Ω_T'
  ) {
    const errorMsg = '❌ ERROR DE GRAMÁTICA: Violación de orden ortogonal en el pipeline de tokens.';
    lines.push(errorMsg);
    ast.error = errorMsg;
    ast.errorType = 'ORTHOGONAL_VIOLATION';

    return {
      ast,
      tokens,
      timestamp: new Date().toISOString(),
      instructionText: sourceCode,
      kernelOutputLines: lines,
      ring0Registers: {
        r0_omega_op: 'HALT_0XFF',
        r1_asset_ptr: '0x00000000',
        r2_metric_reg: '0x00000000',
        r3_sig_hash: 'INVALID_ORDER',
        r4_time_lock: 'LOCKED',
        cycleCounter: 0,
        entropyChecksum: '0xDEADBEEF',
      },
    };
  }

  // PARSE EXITOSO
  ast.isValid = true;
  lines.push('✅ PARSE COMPLETO: Instrucción verificada y validada exitosamente.');

  const currentOp = tokens[0].meta || 'OP_UNKNOWN';
  lines.push(` [KERNEL OMEGA-1] Ejecutando: ${currentOp}`);
  lines.push(` [ASSET TARGET]   Operando sobre capa: ${tokens[1].value}`);
  lines.push(` [PARAM TUNING]   Métrica de control: ${tokens[2].value}`);
  lines.push(` [SOVEREIGNITY]   Firma criptográfica: ${tokens[3].value}`);
  lines.push(` [TIME LOCK]      Restricción temporal: ${tokens[4].value}`);

  // Simulación de registros de hardware en Ring 0
  const runeChar = tokens[0].value;
  const opInfo = CICADA_OPCODES[runeChar];
  const gematria = analyzeGematria(runeChar);

  let cauchy: CauchyStressTensor | undefined;
  let compression: CompressionMetrics | undefined;
  let audio: AudioDspMetrics | undefined;
  let orbital: QuantumOrbitalMetrics | undefined;

  if (runeChar === 'ᚦ') {
    cauchy = computeCauchyTensor(tokens[2].value);
  } else if (runeChar === 'ᚢ') {
    compression = computeCompressionMetrics(tokens[1].value, tokens[2].value);
  } else if (runeChar === 'ᚨ') {
    audio = computeAudioMetrics(tokens[2].value, gematria.primeValue);
  } else if (['ᚫ', 'ᚬ', 'ᚭ', 'ᚮ'].includes(runeChar)) {
    orbital = computeOrbitalMetrics(runeChar);
  }

  // Genera hash simulado para Ring 0
  const hashVal = (sourceCode.split('').reduce((acc, c, idx) => acc + c.charCodeAt(0) * (idx + 1), 0) * 3301)
    .toString(16)
    .toUpperCase();

  return {
    ast,
    tokens,
    timestamp: new Date().toISOString(),
    instructionText: sourceCode,
    kernelOutputLines: lines,
    cauchy,
    compression,
    audio,
    gematria,
    orbital,
    ring0Registers: {
      r0_omega_op: `0x${(opInfo ? opInfo.index : 0).toString(16).padStart(2, '0').toUpperCase()} (${currentOp})`,
      r1_asset_ptr: `0x${Math.abs(tokens[1].value.length * 0x1000 + 0xA000).toString(16).toUpperCase()}`,
      r2_metric_reg: `0x${tokens[2].value.length.toString(16).padStart(4, '0').toUpperCase()}`,
      r3_sig_hash: tokens[3].value.startsWith('0X') || tokens[3].value.includes('KEY') ? tokens[3].value : `SIG_${tokens[3].value}`,
      r4_time_lock: tokens[4].value,
      cycleCounter: Math.floor(100000 + Math.random() * 900000),
      entropyChecksum: `0x${hashVal.slice(0, 8)}`,
    },
  };
}

/**
 * Helper para formatear la salida canónica idéntica a Go
 */
export function formatGoConsoleOutput(sourceCode: string, tokens: Token[], ast: AbstractSyntaxTree): string {
  let output = '=================================================================\n';
  output += '   KERNEL NATIVO DE EJECUCIÓN: LENGUAJE HAWETER OMEGA (GO)   \n';
  output += '=================================================================\n\n';
  output += `Código de Entrada de Hardware: \n${sourceCode}\n\n`;

  output += '[Fase 1] Inicializando Analizador Léxico...\n';
  output += `Tokens Generados por el Lexer:\n${JSON.stringify(tokens, null, 2)}\n\n`;

  output += '[Fase 2] Inicializando Parser y Verificación de Restricciones...\n';
  if (ast.error) {
    output += `${ast.error}\n\n`;
  } else {
    output += '✅ PARSE COMPLETO: Instrucción verificada y validada exitosamente.\n';
    if (tokens.length >= 5) {
      output += ` [KERNEL OMEGA-1] Ejecutando: ${tokens[0].meta}\n`;
      output += ` [ASSET TARGET]   Operando sobre capa: ${tokens[1].value}\n`;
      output += ` [PARAM TUNING]   Métrica de control: ${tokens[2].value}\n`;
      output += ` [SOVEREIGNITY]   Firma criptográfica: ${tokens[3].value}\n`;
      output += ` [TIME LOCK]      Restricción temporal: ${tokens[4].value}\n`;
    }
  }

  output += `\nÁrbol de Sintaxis Abstracta (AST) Resultante:\n${JSON.stringify(ast, null, 2)}\n`;
  output += '=================================================================';

  return output;
}

/**
 * Ejecutor de Scripts Multi-Línea y Programas Batch en Ring 0
 */
export function ParseAndExecuteBatch(multiLineInput: string): import('../types/haweter').BatchExecutionResult {
  const rawLines = multiLineInput.split('\n');
  const executedLines: import('../types/haweter').BatchInstructionLine[] = [];
  let validCount = 0;
  let invalidCount = 0;

  rawLines.forEach((raw, idx) => {
    const trimmed = raw.trim();
    if (!trimmed || trimmed.startsWith('//') || trimmed.startsWith('#')) {
      return; // Ignora líneas vacías o comentarios
    }

    const tokens = LexHaweterOmega(trimmed);
    const exec = ParseAndExecute(tokens, trimmed);

    if (exec.ast.isValid) {
      validCount++;
    } else {
      invalidCount++;
    }

    executedLines.push({
      lineNumber: idx + 1,
      rawText: trimmed,
      tokens,
      execution: exec,
    });
  });

  return {
    lines: executedLines,
    totalLines: executedLines.length,
    validLines: validCount,
    invalidLines: invalidCount,
    allValid: executedLines.length > 0 && invalidCount === 0,
  };
}
