/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from 'react';
import { CauchyStressTensor, AudioDspMetrics, QuantumOrbitalMetrics, CompressionMetrics } from '../types/haweter';

interface CauchyCanvasProps {
  cauchy: CauchyStressTensor;
}

export const CauchyCanvas: React.FC<CauchyCanvasProps> = ({ cauchy }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let t = 0;

    const render = () => {
      t += 0.03;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // Background grid
      ctx.strokeStyle = 'rgba(30, 41, 59, 0.4)';
      ctx.lineWidth = 1;
      const step = 20;
      for (let x = 0; x < w; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Center
      const cx = w / 2;
      const cy = h / 2;

      // Cauchy shear strain parameter
      const shearFactor = Math.sin(t) * (cauchy.tauXY / 120);
      const stretchX = 1 + (cauchy.sigmaXX / 400) * Math.sin(t * 0.8);
      const stretchY = 1 + (cauchy.sigmaYY / 400) * Math.cos(t * 0.8);

      const gridSize = 5;
      const cellSize = 16;
      const halfGrid = (gridSize - 1) / 2;

      // Draw deformed continuum grid
      ctx.lineWidth = 1.5;

      // Horizontal lines
      for (let r = 0; r < gridSize; r++) {
        ctx.beginPath();
        for (let c = 0; c < gridSize; c++) {
          const origX = (c - halfGrid) * cellSize;
          const origY = (r - halfGrid) * cellSize;
          const defX = cx + (origX * stretchX + origY * shearFactor);
          const defY = cy + (origY * stretchY);

          if (c === 0) ctx.moveTo(defX, defY);
          else ctx.lineTo(defX, defY);
        }
        ctx.strokeStyle = `rgba(34, 211, 238, ${0.4 + (r / gridSize) * 0.5})`;
        ctx.stroke();
      }

      // Vertical lines
      for (let c = 0; c < gridSize; c++) {
        ctx.beginPath();
        for (let r = 0; r < gridSize; r++) {
          const origX = (c - halfGrid) * cellSize;
          const origY = (r - halfGrid) * cellSize;
          const defX = cx + (origX * stretchX + origY * shearFactor);
          const defY = cy + (origY * stretchY);

          if (r === 0) ctx.moveTo(defX, defY);
          else ctx.lineTo(defX, defY);
        }
        ctx.strokeStyle = `rgba(245, 158, 11, ${0.4 + (c / gridSize) * 0.5})`;
        ctx.stroke();
      }

      // Draw tensor vector arrows
      const arrowLen = 35 + (cauchy.vonMises / 15);
      ctx.strokeStyle = '#f59e0b';
      ctx.fillStyle = '#f59e0b';
      ctx.lineWidth = 2;

      // Sigma XX arrow (horizontal tension)
      ctx.beginPath();
      ctx.moveTo(cx - arrowLen, cy);
      ctx.lineTo(cx + arrowLen, cy);
      ctx.stroke();

      // Sigma YY arrow (vertical tension)
      ctx.strokeStyle = '#22d3ee';
      ctx.fillStyle = '#22d3ee';
      ctx.beginPath();
      ctx.moveTo(cx, cy - arrowLen * 0.8);
      ctx.lineTo(cx, cy + arrowLen * 0.8);
      ctx.stroke();

      animId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, [cauchy]);

  return (
    <div className="relative rounded overflow-hidden border border-slate-800 bg-slate-950/80">
      <canvas ref={canvasRef} width={280} height={140} className="w-full h-28 block" />
      <div className="absolute bottom-1 right-2 text-[9px] font-mono text-slate-500">
        Deformación Continua Tensor 3x3
      </div>
    </div>
  );
};

interface OscilloscopeCanvasProps {
  audio: AudioDspMetrics;
}

export const OscilloscopeCanvas: React.FC<OscilloscopeCanvasProps> = ({ audio }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let phase = 0;

    const render = () => {
      phase += 0.05;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // Center line
      const cy = h / 2;
      ctx.strokeStyle = 'rgba(51, 65, 85, 0.4)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, cy);
      ctx.lineTo(w, cy);
      ctx.stroke();

      // Waveform: combination of fundamental and harmonic prime
      ctx.beginPath();
      ctx.strokeStyle = '#10b981';
      ctx.lineWidth = 2;

      const cycles = 4;
      const fundamental = (Math.PI * 2 * cycles) / w;
      const harmonicMul = (audio.harmonicPrime % 5) + 1;

      for (let x = 0; x < w; x++) {
        const theta = x * fundamental + phase;
        // microtonal wave synthesis
        const y1 = Math.sin(theta);
        const y2 = 0.3 * Math.sin(theta * harmonicMul + (audio.microtonalDetuneCents / 10));
        const amp = 30;
        const y = cy + (y1 + y2) * amp;

        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Phosphor trace glow
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(16, 185, 129, 0.2)';
      ctx.lineWidth = 6;
      for (let x = 0; x < w; x++) {
        const theta = x * fundamental + phase;
        const y1 = Math.sin(theta);
        const y2 = 0.3 * Math.sin(theta * harmonicMul);
        const y = cy + (y1 + y2) * 30;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      animId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, [audio]);

  return (
    <div className="relative rounded overflow-hidden border border-slate-800 bg-slate-950/80">
      <canvas ref={canvasRef} width={280} height={140} className="w-full h-28 block" />
      <div className="absolute bottom-1 right-2 text-[9px] font-mono text-emerald-400">
        Osciloscopio DSP {audio.baseFrequency} Hz ({audio.microtonalDetuneCents}¢)
      </div>
    </div>
  );
};

interface OrbitalCanvasProps {
  orbital: QuantumOrbitalMetrics;
}

export const OrbitalCanvas: React.FC<OrbitalCanvasProps> = ({ orbital }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let angle = 0;

    const render = () => {
      angle += 0.015;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const cx = w / 2;
      const cy = h / 2;

      ctx.save();
      ctx.translate(cx, cy);

      // Render quantum probability density
      const lobes = orbital.l === 0 ? 1 : orbital.l === 1 ? 2 : orbital.l === 2 ? 4 : 8;
      const radius = 38;

      if (orbital.orbitalType === 's') {
        // Spherical cloud
        const grad = ctx.createRadialGradient(0, 0, 2, 0, 0, radius);
        grad.addColorStop(0, 'rgba(245, 158, 11, 0.9)');
        grad.addColorStop(0.5, 'rgba(245, 158, 11, 0.4)');
        grad.addColorStop(1, 'rgba(245, 158, 11, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(0, 0, radius, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Lobes (p, d, f)
        ctx.rotate(angle);
        for (let i = 0; i < lobes; i++) {
          const lobeAngle = (i * 2 * Math.PI) / lobes;
          ctx.save();
          ctx.rotate(lobeAngle);

          const grad = ctx.createRadialGradient(radius * 0.5, 0, 2, radius * 0.5, 0, radius * 0.5);
          const color = i % 2 === 0 ? 'rgba(245, 158, 11,' : 'rgba(34, 211, 238,';
          grad.addColorStop(0, `${color} 0.85)`);
          grad.addColorStop(0.6, `${color} 0.35)`);
          grad.addColorStop(1, `${color} 0)`);

          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.ellipse(radius * 0.5, 0, radius * 0.5, radius * 0.28, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      // Nucleus
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(0, 0, 3, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();

      animId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, [orbital]);

  return (
    <div className="relative rounded overflow-hidden border border-slate-800 bg-slate-950/80">
      <canvas ref={canvasRef} width={280} height={140} className="w-full h-28 block" />
      <div className="absolute bottom-1 right-2 text-[9px] font-mono text-amber-400">
        Densidad Cuántica |Ψ|² (Orbital {orbital.orbitalType.toUpperCase()})
      </div>
    </div>
  );
};

interface CompressionCanvasProps {
  compression: CompressionMetrics;
}

export const CompressionCanvas: React.FC<CompressionCanvasProps> = ({ compression }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let t = 0;

    // Discrete particles
    const particleCount = 48;
    const particles = Array.from({ length: particleCount }, () => ({
      origX: 20 + Math.random() * 80,
      origY: 15 + Math.random() * 100,
      targetX: 180 + Math.random() * 45,
      targetY: 45 + Math.random() * 45,
    }));

    const render = () => {
      t += 0.02;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // Left: 20GB uncompressed container
      ctx.strokeStyle = 'rgba(239, 68, 68, 0.4)';
      ctx.strokeRect(15, 12, 90, 110);
      ctx.fillStyle = 'rgba(239, 68, 68, 0.8)';
      ctx.font = '10px monospace';
      ctx.fillText(`ENTRADA: ${compression.originalBytes}`, 18, 25);

      // Right: 2GB compressed high-density container
      ctx.strokeStyle = 'rgba(16, 185, 129, 0.6)';
      ctx.strokeRect(175, 38, 55, 60);
      ctx.fillStyle = 'rgba(16, 185, 129, 0.9)';
      ctx.fillText(`SALIDA: ${compression.compressedBytes}`, 160, 30);

      // Compression progress factor oscillating
      const factor = (Math.sin(t) + 1) / 2;

      // Draw particles
      particles.forEach((p, idx) => {
        const currX = p.origX + (p.targetX - p.origX) * factor;
        const currY = p.origY + (p.targetY - p.origY) * factor;

        ctx.fillStyle = factor > 0.7 ? '#10b981' : factor > 0.3 ? '#f59e0b' : '#ef4444';
        ctx.beginPath();
        ctx.arc(currX, currY, 2, 0, Math.PI * 2);
        ctx.fill();

        // Connect nearby particles when compressed
        if (factor > 0.8 && idx % 3 === 0) {
          const nextP = particles[(idx + 1) % particleCount];
          const nx = nextP.origX + (nextP.targetX - nextP.origX) * factor;
          const ny = nextP.origY + (nextP.targetY - nextP.origY) * factor;
          ctx.strokeStyle = 'rgba(16, 185, 129, 0.25)';
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(currX, currY);
          ctx.lineTo(nx, ny);
          ctx.stroke();
        }
      });

      // Arrow
      ctx.strokeStyle = 'rgba(245, 158, 11, 0.6)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(115, 68);
      ctx.lineTo(155, 68);
      ctx.lineTo(148, 64);
      ctx.moveTo(155, 68);
      ctx.lineTo(148, 72);
      ctx.stroke();

      animId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, [compression]);

  return (
    <div className="relative rounded overflow-hidden border border-slate-800 bg-slate-950/80">
      <canvas ref={canvasRef} width={280} height={140} className="w-full h-28 block" />
      <div className="absolute bottom-1 right-2 text-[9px] font-mono text-emerald-400">
        Empaquetamiento Electrónico {compression.ratio}:1 (-{compression.savedPercentage}%)
      </div>
    </div>
  );
};
