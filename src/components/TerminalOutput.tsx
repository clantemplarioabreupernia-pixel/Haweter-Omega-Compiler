/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { formatGoConsoleOutput } from '../kernel/engine';
import { ExecutionState } from '../types/haweter';
import { Terminal, Copy, Check, Download } from 'lucide-react';

interface TerminalOutputProps {
  execution: ExecutionState;
}

export const TerminalOutput: React.FC<TerminalOutputProps> = ({ execution }) => {
  const [copied, setCopied] = useState(false);

  const formattedOutput = formatGoConsoleOutput(
    execution.instructionText,
    execution.tokens,
    execution.ast
  );

  const handleCopy = () => {
    navigator.clipboard.writeText(formattedOutput);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadGo = () => {
    const goSource = `package main

import (
\t"encoding/json"
\t"fmt"
\t"strings"
)

type OpCodeInfo struct {
\tIndex uint8
\tName  string
}

var CicadaOpCodes = map[string]OpCodeInfo{
\t"ᚠ": {0, "OP_ZERO_STATE"},
\t"ᚢ": {1, "OP_COMPRESS"},
\t"ᚦ": {2, "OP_DEFORM_CAUCHY"},
\t"ᚨ": {3, "OP_VIBRATE_MICRO"},
\t"ᚲ": {4, "OP_COLLAPSE_STATE"},
\t"ᚷ": {5, "OP_VERIFY_SMT"},
\t"ᚹ": {6, "OP_TRANSCODE"},
\t"ᚺ": {7, "OP_LOCK_UNSAT"},
\t"ᚾ": {8, "OP_GEN_SMART_CONTRACT"},
\t"ᛁ": {9, "OP_ASSET_SOVEREIGNITY"},
\t"ᛂ": {10, "OP_REVERSE_CRYPTO"},
\t"ᛇ": {11, "OP_GEMATRIA_PRIME"},
\t"ᛈ": {12, "OP_STEGANO_ENCODE"},
\t"ᛉ": {13, "OP_LATTICE_POST_QUANTUM"},
\t"ᛋ": {14, "OP_STRIDED_BUFFER_SYNC"},
\t"ᛏ": {15, "OP_HELIX_CUBE_ACTIVATE"},
\t"ᛒ": {16, "OP_ORBITAL_DENSITY"},
\t"ᛗ": {17, "OP_DECENTRALIZED_OWN"},
\t"ᛟ": {18, "OP_METAVERSE_REALITY"},
\t"ᛞ": {19, "OP_GREEN_CODE_COOL"},
\t"ᚪ": {20, "OP_SPROUT_PHASE"},
\t"ᚫ": {21, "OP_ATOM_ORBITAL_S"},
\t"ᚬ": {22, "OP_ATOM_ORBITAL_P"},
\t"ᚭ": {23, "OP_ATOM_ORBITAL_D"},
\t"ᚮ": {24, "OP_ATOM_ORBITAL_F"},
\t"ᚯ": {25, "OP_INFERENCE_CORE"},
\t"ᚰ": {26, "OP_AUTOMATED_DEV"},
\t"ᚱ": {27, "OP_RETRANSMIT_LEASE"},
\t"ᛚ": {28, "OP_AETHER_KERNEL"},
}

type TokenType string

const (
\tTokenOpcode    TokenType = "Ω_O"
\tTokenAsset     TokenType = "Ω_A"
\tTokenProperty  TokenType = "Ω_P"
\tTokenSovereign TokenType = "Ω_S"
\tTokenTime      TokenType = "Ω_T"
\tTokenInvalid   TokenType = "INVALID_GLYPH"
)

type Token struct {
\tType  TokenType \`json:"type"\`
\tValue string    \`json:"value"\`
\tMeta  string    \`json:"meta,omitempty"\`
}

type AbstractSyntaxTree struct {
\tInstruction []Token \`json:"instruction"\`
\tIsValid     bool    \`json:"is_valid"\`
}

func LexHaweterOmega(input string) []Token {
\tcleanInput := strings.TrimSpace(input)
\tparts := strings.Split(cleanInput, " ")
\tvar tokenList []Token

\tfor index, part := range parts {
\t\tif part == "" {
\t\t\tcontinue
\t\t}
\t\tif index == 0 {
\t\t\tif opInfo, exists := CicadaOpCodes[part]; exists {
\t\t\t\ttokenList = append(tokenList, Token{
\t\t\t\t\tType:  TokenOpcode,
\t\t\t\t\tValue: part,
\t\t\t\t\tMeta:  opInfo.Name,
\t\t\t\t})
\t\t\t\tcontinue
\t\t\t}
\t\t}
\t\tswitch {
\t\tcase strings.HasPrefix(part, "Ω_A:"):
\t\t\ttokenList = append(tokenList, Token{Type: TokenAsset, Value: strings.TrimPrefix(part, "Ω_A:")})
\t\tcase strings.HasPrefix(part, "Ω_P:"):
\t\t\ttokenList = append(tokenList, Token{Type: TokenProperty, Value: strings.TrimPrefix(part, "Ω_P:")})
\t\tcase strings.HasPrefix(part, "Ω_S:"):
\t\t\ttokenList = append(tokenList, Token{Type: TokenSovereign, Value: strings.TrimPrefix(part, "Ω_S:")})
\t\tcase strings.HasPrefix(part, "Ω_T:"):
\t\t\ttokenList = append(tokenList, Token{Type: TokenTime, Value: strings.TrimPrefix(part, "Ω_T:")})
\t\tdefault:
\t\t\ttokenList = append(tokenList, Token{Type: TokenInvalid, Value: part})
\t\t}
\t}
\treturn tokenList
}

func ParseAndExecute(tokens []Token) *AbstractSyntaxTree {
\tast := &AbstractSyntaxTree{
\t\tInstruction: tokens,
\t\tIsValid:     false,
\t}
\tif len(tokens) != 5 {
\t\tfmt.Println("❌ ERROR SINTÁCTICO: La estructura cuántica colapsó. No cumple con la regla de 5 dimensiones.")
\t\treturn ast
\t}
\tif tokens[0].Type != TokenOpcode ||
\t\ttokens[1].Type != TokenAsset ||
\t\ttokens[2].Type != TokenProperty ||
\t\ttokens[3].Type != TokenSovereign ||
\t\ttokens[4].Type != TokenTime {
\t\tfmt.Println("❌ ERROR DE GRAMÁTICA: Violación de orden ortogonal en el pipeline de tokens.")
\t\treturn ast
\t}
\tast.IsValid = true
\tfmt.Println("✅ PARSE COMPLETO: Instrucción verificada y validada exitosamente.")
\tfmt.Printf(" [KERNEL OMEGA-1] Ejecutando: %s\\n", tokens[0].Meta)
\tfmt.Printf(" [ASSET TARGET]   Operando sobre capa: %s\\n", tokens[1].Value)
\tfmt.Printf(" [PARAM TUNING]   Métrica de control: %s\\n", tokens[2].Value)
\tfmt.Printf(" [SOVEREIGNITY]   Firma criptográfica: %s\\n", tokens[3].Value)
\tfmt.Printf(" [TIME LOCK]      Restricción temporal: %s\\n", tokens[4].Value)
\treturn ast
}

func main() {
\tfmt.Println("=================================================================")
\tfmt.Println("   KERNEL NATIVO DE EJECUCIÓN: LENGUAJE HAWETER OMEGA (GO)   ")
\tfmt.Println("=================================================================")

\tsourceCode := "${execution.instructionText.replace(/"/g, '\\"')}"

\tfmt.Printf("\\nCódigo de Entrada de Hardware: \\n%s\\n\\n", sourceCode)

\tfmt.Println("[Fase 1] Inicializando Analizador Léxico...")
\ttokens := LexHaweterOmega(sourceCode)
\ttokenJSON, _ := json.MarshalIndent(tokens, "", "  ")
\tfmt.Printf("Tokens Generados por el Lexer:\\n%s\\n\\n", string(tokenJSON))

\tfmt.Println("[Fase 2] Inicializando Parser y Verificación de Restricciones...")
\tast := ParseAndExecute(tokens)
\tastJSON, _ := json.MarshalIndent(ast, "", "  ")
\tfmt.Printf("\\nÁrbol de Sintaxis Abstracta (AST) Resultante:\\n%s\\n", string(astJSON))
\tfmt.Println("=================================================================")
}
`;
    const blob = new Blob([goSource], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'haweter_omega_kernel.go';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-lg p-4 flex flex-col gap-3">
      {/* Top bar */}
      <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-2.5">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-emerald-400" />
          <h2 className="text-sm font-semibold text-slate-200">
            Salida de Consola Nativa del Kernel Go
          </h2>
          <span className="text-xs text-slate-500 font-mono">
            [stdout · Ring 0]
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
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
                <span>Copiar Stdout</span>
              </>
            )}
          </button>

          <button
            onClick={handleDownloadGo}
            className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono text-amber-300 hover:text-amber-200 bg-amber-500/10 border border-amber-500/30 rounded transition-colors"
            title="Descargar archivo main.go con el código de prueba"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Descargar main.go</span>
          </button>
        </div>
      </div>

      {/* Terminal window body */}
      <div className="bg-slate-950 rounded border border-slate-800/90 p-4 font-mono text-xs overflow-x-auto leading-relaxed select-text">
        <pre className="text-slate-300 whitespace-pre">
          {formattedOutput}
        </pre>
      </div>
    </div>
  );
};
