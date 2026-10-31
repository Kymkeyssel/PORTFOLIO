import { useEffect, useRef } from 'react';

interface SpectrumVisualizerProps {
  analyser: AnalyserNode | null;
  active: boolean;
}

/**
 * Visualisation du spectre sonore en temps réel (barres verticales),
 * dans le style du "recording" de WhatsApp.
 */
export function SpectrumVisualizer({ analyser, active }: SpectrumVisualizerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (!active || !analyser) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const data = new Uint8Array(analyser.frequencyBinCount);

    const draw = () => {
      rafRef.current = requestAnimationFrame(draw);
      analyser.getByteFrequencyData(data);

      const bars = 28;
      const barWidth = canvas.width / bars;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < bars; i++) {
        const value = data[Math.floor((i / bars) * data.length * 0.8)];
        const h = Math.max(4, (value / 255) * canvas.height);
        const x = i * barWidth + barWidth * 0.2;
        const w = barWidth * 0.6;
        const y = (canvas.height - h) / 2;

        const grad = ctx.createLinearGradient(0, y, 0, y + h);
        grad.addColorStop(0, '#22d3ee');
        grad.addColorStop(1, '#a855f7');
        ctx.fillStyle = grad;

        ctx.beginPath();
        if (typeof ctx.roundRect === 'function') {
          ctx.roundRect(x, y, w, h, w / 2);
        } else {
          ctx.rect(x, y, w, h);
        }
        ctx.fill();
      }
    };

    draw();
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [analyser, active]);

  return (
    <canvas
      ref={canvasRef}
      width={280}
      height={44}
      className="h-11 w-full"
      aria-label="Spectre sonore"
    />
  );
}
