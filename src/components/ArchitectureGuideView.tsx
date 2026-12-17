/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Cpu, ShieldCheck, CheckCircle2, AlertOctagon, Terminal } from 'lucide-react';

export const ArchitectureGuideView: React.FC = () => {
  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Intro */}
      <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xs font-mono text-amber-400">ESPECIFICACIÓN FORMAL</span>
          <span className="text-slate-600">·</span>
          <span className="text-xs text-slate-400">Kernel Omega Ring 0</span>
        </div>
        <h1 className="text-2xl font-bold text-slate-100">
          Arquitectura Ortogonal de 5 Dimensiones de Haweter Omega
        </h1>
        <p className="text-sm text-slate-300 mt-2 leading-relaxed">
          El lenguaje Haweter Omega modela cada instrucción como un vector de estado cuántico ortogonal. A diferencia de las arquitecturas de von Neumann tradicionales que separan datos y código linealmente, Haweter Omega impone una relación de 5 dimensiones acopladas donde cada operación rúnica requiere obligatoriamente su activo, métrica, soberanía y bloqueo temporal.
        </p>
      </div>

      {/* The 5 Dimensions Breakdown */}
      <div className="space-y-3">
        <h2 className="text-lg font-bold text-slate-100">
          Las 5 Dimensiones Canónicas
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
          <div className="bg-slate-900 border border-amber-500/30 rounded-lg p-4 flex flex-col justify-between">
            <div>
              <span className="text-xs font-mono text-amber-400 block font-bold">DIMENSIÓN 1</span>
              <h3 className="font-mono text-lg font-bold text-amber-300 mt-1">Ω_O</h3>
              <p className="text-xs text-slate-300 mt-2">
                <strong>Operación Rúnica:</strong> Una de las 29 runas de Cicada 3301. Debe ocupar estrictamente la posición inicial [índice 0].
              </p>
            </div>
            <div className="mt-4 pt-2 border-t border-slate-800 font-mono text-[11px] text-amber-400">
              Ej: ᚢ, ᚦ, ᚨ, ᛉ, ᛇ
            </div>
          </div>

          <div className="bg-slate-900 border border-cyan-500/30 rounded-lg p-4 flex flex-col justify-between">
            <div>
              <span className="text-xs font-mono text-cyan-400 block font-bold">DIMENSIÓN 2</span>
              <h3 className="font-mono text-lg font-bold text-cyan-300 mt-1">Ω_A</h3>
              <p className="text-xs text-slate-300 mt-2">
                <strong>Activo Administrado:</strong> Identificador de la capa de datos, memoria o recurso físico/cuántico objetivo.
              </p>
            </div>
            <div className="mt-4 pt-2 border-t border-slate-800 font-mono text-[11px] text-cyan-400">
              Prefijo: Ω_A:
            </div>
          </div>

          <div className="bg-slate-900 border border-emerald-500/30 rounded-lg p-4 flex flex-col justify-between">
            <div>
              <span className="text-xs font-mono text-emerald-400 block font-bold">DIMENSIÓN 3</span>
              <h3 className="font-mono text-lg font-bold text-emerald-300 mt-1">Ω_P</h3>
              <p className="text-xs text-slate-300 mt-2">
                <strong>Propiedad & Control:</strong> Parámetro cuantitativo de control, tensión, modulación acústica o densidad.
              </p>
            </div>
            <div className="mt-4 pt-2 border-t border-slate-800 font-mono text-[11px] text-emerald-400">
              Prefijo: Ω_P:
            </div>
          </div>

          <div className="bg-slate-900 border border-purple-500/30 rounded-lg p-4 flex flex-col justify-between">
            <div>
              <span className="text-xs font-mono text-purple-400 block font-bold">DIMENSIÓN 4</span>
              <h3 className="font-mono text-lg font-bold text-purple-300 mt-1">Ω_S</h3>
              <p className="text-xs text-slate-300 mt-2">
                <strong>Soberanía Criptográfica:</strong> Firma Ed25519 o hash de soberanía que garantiza el derecho del creador sobre el activo.
              </p>
            </div>
            <div className="mt-4 pt-2 border-t border-slate-800 font-mono text-[11px] text-purple-400">
              Prefijo: Ω_S:
            </div>
          </div>

          <div className="bg-slate-900 border border-sky-500/30 rounded-lg p-4 flex flex-col justify-between">
            <div>
              <span className="text-xs font-mono text-sky-400 block font-bold">DIMENSIÓN 5</span>
              <h3 className="font-mono text-lg font-bold text-sky-300 mt-1">Ω_T</h3>
              <p className="text-xs text-slate-300 mt-2">
                <strong>Restricción Temporal:</strong> Candado temporal cuántico, ancla de bloque o época inmutable de ejecución.
              </p>
            </div>
            <div className="mt-4 pt-2 border-t border-slate-800 font-mono text-[11px] text-sky-400">
              Prefijo: Ω_T:
            </div>
          </div>
        </div>
      </div>

      {/* Strict Grammar Constraints */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-lg p-5 space-y-3">
          <div className="flex items-center gap-2 text-rose-400">
            <AlertOctagon className="w-5 h-5 shrink-0" />
            <h3 className="font-bold text-slate-100 text-sm">
              Restricción 1: Regla Fija de 5 Dimensiones
            </h3>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            Si la instrucción contiene menos o más de 5 tokens en el pipeline, el kernel aborta con:
          </p>
          <div className="bg-slate-950 p-3 rounded border border-rose-950 font-mono text-xs text-rose-300">
            ❌ ERROR SINTÁCTICO: La estructura cuántica colapsó. No cumple con la regla de 5 dimensiones.
          </div>
          <p className="text-xs text-slate-400">
            No se permiten parámetros opcionales ni instrucciones truncadas. Cada instrucción debe colapsar exactamente un pentágono ortogonal completo.
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-lg p-5 space-y-3">
          <div className="flex items-center gap-2 text-amber-400">
            <ShieldCheck className="w-5 h-5 shrink-0" />
            <h3 className="font-bold text-slate-100 text-sm">
              Restricción 2: Secuencia Ortogonal Inmutable
            </h3>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            El flujo de ejecución en Ring 0 exige el orden determinista:
            <code className="text-amber-400 font-mono block mt-1">[Ω_O → Ω_A → Ω_P → Ω_S → Ω_T]</code>
          </p>
          <div className="bg-slate-950 p-3 rounded border border-amber-950 font-mono text-xs text-amber-300">
            ❌ ERROR DE GRAMÁTICA: Violación de orden ortogonal en el pipeline de tokens.
          </div>
          <p className="text-xs text-slate-400">
            Cualquier alteración en el orden de las dimensiones rompe la coherencia cuántica y detiene el despachador de hardware.
          </p>
        </div>
      </div>

      {/* Ring 0 Execution Pipeline & Go Implementation */}
      <div className="bg-slate-900 border border-slate-800 rounded-lg p-5 space-y-3">
        <div className="flex items-center gap-2 text-emerald-400">
          <Terminal className="w-5 h-5" />
          <h3 className="font-bold text-slate-100 text-sm">
            Ciclo de Vida de Ejecución en Ring 0 (Go Kernel)
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div className="bg-slate-950 p-3 rounded border border-slate-800 space-y-1">
            <span className="font-mono text-cyan-400 block font-bold">Fase 1: Lexer Determinista</span>
            <p className="text-slate-400 leading-relaxed">
              `LexHaweterOmega` divide la cadena por espacios, valida la runa en índice 0 contra el diccionario de 29 runas de Cicada y analiza los prefijos dimensionales `Ω_A:`, `Ω_P:`, `Ω_S:`, `Ω_T:`.
            </p>
          </div>

          <div className="bg-slate-950 p-3 rounded border border-slate-800 space-y-1">
            <span className="font-mono text-amber-400 block font-bold">Fase 2: Parser y Verificación</span>
            <p className="text-slate-400 leading-relaxed">
              `ParseAndExecute` evalúa la matriz de restricciones dimensionales y construye el AST (`AbstractSyntaxTree`). Si pasa las 2 restricciones, marca `IsValid: true`.
            </p>
          </div>

          <div className="bg-slate-950 p-3 rounded border border-slate-800 space-y-1">
            <span className="font-mono text-emerald-400 block font-bold">Fase 3: Ring 0 Dispatcher</span>
            <p className="text-slate-400 leading-relaxed">
              El micro-kernel Ring 0 asigna los registros de hardware `R0_OMEGA_OP`, `R1_ASSET_PTR`, `R2_METRIC_REG`, `R3_SIG_HASH`, `R4_TIME_LOCK` y despacha el motor correspondiente.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
