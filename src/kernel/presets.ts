/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface PresetProgram {
  id: string;
  title: string;
  category: string;
  description: string;
  code: string;
  expectedValid: boolean;
}

export const PRESET_PROGRAMS: PresetProgram[] = [
  {
    id: 'canonical-compress',
    title: 'Compresión Densidad Electrónica (Original Go)',
    category: 'Canonical',
    description: 'Instrucción canónica del Kernel Go que comprime una capa de datos de 20GB a 2GB manteniendo la coherencia de paridad.',
    code: 'ᚢ Ω_A:DATALAYER_20GB Ω_P:ELECTRONIC_DENSITY_2GB Ω_S:KEY_JABREU_0X9A12 Ω_T:BLOCK_108442',
    expectedValid: true,
  },
  {
    id: 'cauchy-deformation',
    title: 'Inyección de Tensión de Cauchy (Tensor 3x3)',
    category: 'Physics & Tensors',
    description: 'Inyecta la matriz de esfuerzos de Cauchy y calcula el esfuerzo equivalente de von Mises en el retículo continuo.',
    code: 'ᚦ Ω_A:CAUCHY_CONTINUUM_GRID Ω_P:SHEAR_STRESS_TENSOR_M3 Ω_S:KEY_JABREU_0X9A12 Ω_T:BLOCK_108443',
    expectedValid: true,
  },
  {
    id: 'microtonal-audio',
    title: 'Modulación Microtonal Audio DSP (432 Hz)',
    category: 'Audio & Acoustics',
    description: 'Activa la modulación acústica de onda sinusoidal microtonal en frecuencia de resonancia armónica con detuning en cents.',
    code: 'ᚨ Ω_A:AUDIO_DSP_BUFFER Ω_P:MICROTONAL_432HZ_SUB12 Ω_S:SIG_JABREU_ACOUSTIC Ω_T:EPOCH_2026',
    expectedValid: true,
  },
  {
    id: 'post-quantum-lattice',
    title: 'Retículo Post-Cuántico (Lattice SVP)',
    category: 'Post-Quantum Crypto',
    description: 'Inicializa la base matricial del retículo criptográfico resistente a algoritmos de Shor con dimensión 512.',
    code: 'ᛉ Ω_A:LATTICE_BASIS_MATRIX Ω_P:DIMENSION_512_MOD_Q Ω_S:KEY_QUANTUM_RESIST Ω_T:BLOCK_109000',
    expectedValid: true,
  },
  {
    id: 'gematria-prime',
    title: 'Análisis de Primos Cicada Liber Primus',
    category: 'Cicada 3301',
    description: 'Calcula la suma de Gematria Primus para la runa rúnica e inspecciona la primalidad del totient criptográfico.',
    code: 'ᛇ Ω_A:LIBER_PRIMUS_PASSAGE Ω_P:SUM_PRIME_TOTIENT_3301 Ω_S:SIG_CICADA_3301 Ω_T:BLOCK_330100',
    expectedValid: true,
  },
  {
    id: 'atomic-orbital-d',
    title: 'Inyección Orbital Atómica d (l=2)',
    category: 'Quantum Chemistry',
    description: 'Genera la función de onda para los 5 armónicos esféricos degenerados del orbital d en el espacio de Hilbert.',
    code: 'ᚭ Ω_A:QUADRUPOLE_VALENCE Ω_P:FIVE_FOLD_DEGENERATE_L2 Ω_S:KEY_PHYSICS_VALENCE Ω_T:BLOCK_109120',
    expectedValid: true,
  },
  {
    id: 'smart-contract-genesis',
    title: 'Génesis de Contrato Inteligente Descentralizado',
    category: 'Ledger & Smart Contracts',
    description: 'Compila el bytecode rúnico inmutable en Ring 0 con costo cero de gas y firma de identidad soberana.',
    code: 'ᚾ Ω_A:LEDGER_STATE_ROOT Ω_P:CONTRACT_BYTECODE_GAS0 Ω_S:KEY_JABREU_0X9A12 Ω_T:GENESIS_BLOCK',
    expectedValid: true,
  },
  {
    id: 'batch-pipeline-cicada',
    title: 'Pipeline Completo de Continuo (Multi-Instrucción)',
    category: 'Batch Script',
    description: 'Programa batch multi-línea que ejecuta en secuencia compresión, tensión Cauchy, audio DSP y anclaje post-cuántico.',
    code: `ᚢ Ω_A:DATALAYER_20GB Ω_P:ELECTRONIC_DENSITY_2GB Ω_S:KEY_JABREU_0X9A12 Ω_T:BLOCK_108442
ᚦ Ω_A:CAUCHY_CONTINUUM_GRID Ω_P:SHEAR_STRESS_TENSOR_M3 Ω_S:KEY_JABREU_0X9A12 Ω_T:BLOCK_108443
ᚨ Ω_A:AUDIO_DSP_BUFFER Ω_P:MICROTONAL_432HZ_SUB12 Ω_S:SIG_JABREU_ACOUSTIC Ω_T:EPOCH_2026
ᛉ Ω_A:LATTICE_BASIS_MATRIX Ω_P:DIMENSION_512_MOD_Q Ω_S:KEY_QUANTUM_RESIST Ω_T:BLOCK_109000`,
    expectedValid: true,
  },
  {
    id: 'batch-orbitals-cascade',
    title: 'Secuencia de Orbitales Cuánticos (s → p → d → f)',
    category: 'Batch Script',
    description: 'Inyección progresiva de los 4 niveles orbitales atómicos fundamentales en Ring 0 con cálculo de momentos angulares.',
    code: `ᚫ Ω_A:BOHR_RADIUS_GRID Ω_P:SPHERICAL_SYMMETRY_L0 Ω_S:SIG_ELECTRON_S Ω_T:BLOCK_110001
ᚬ Ω_A:NODAL_PLANE_SURFACE Ω_P:LOBULAR_AXIS_PX_PY_PZ Ω_S:SIG_ELECTRON_P Ω_T:BLOCK_110002
ᚭ Ω_A:QUADRUPOLE_VALENCE Ω_P:FIVE_FOLD_DEGENERATE_L2 Ω_S:SIG_ELECTRON_D Ω_T:BLOCK_110003
ᚮ Ω_A:LANTHANIDE_CORE_BAND Ω_P:SEVEN_FOLD_OCTUPOLE_L3 Ω_S:SIG_ELECTRON_F Ω_T:BLOCK_110004`,
    expectedValid: true,
  },
  {
    id: 'error-syntax-collapse',
    title: 'Test Error: Colapso Cuántico (Falta Ω_T)',
    category: 'Error Testing',
    description: 'Prueba la regla de 5 dimensiones estrictas. Al faltar la dimensión temporal Ω_T, el kernel dispara SYNTAX_COLLAPSE.',
    code: 'ᚢ Ω_A:DATALAYER_20GB Ω_P:ELECTRONIC_DENSITY_2GB Ω_S:KEY_JABREU_0X9A12',
    expectedValid: false,
  },
  {
    id: 'error-orthogonal-violation',
    title: 'Test Error: Violación de Orden Ortogonal',
    category: 'Error Testing',
    description: 'Prueba la regla de secuencia ortogonal [Ω_O -> Ω_A -> Ω_P -> Ω_S -> Ω_T]. Los tokens están invertidos.',
    code: 'Ω_A:DATALAYER_20GB ᚢ Ω_P:ELECTRONIC_DENSITY_2GB Ω_S:KEY_JABREU_0X9A12 Ω_T:BLOCK_108442',
    expectedValid: false,
  },
];
