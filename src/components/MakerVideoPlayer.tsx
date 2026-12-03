import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, FastForward } from 'lucide-react';
import { BehindTheScenesReel } from '../data/catalog';

interface MakerVideoPlayerProps {
  reel: BehindTheScenesReel;
  accentIndex?: number;
}

const REEL_STYLES = [
  { shadow: 'shadow-sm hover:shadow-xl hover:shadow-rose-950/10', strip: 'bg-gradient-to-r from-rose-500 to-amber-500', bar: 'bg-rose-500' },
  { shadow: 'shadow-sm hover:shadow-xl hover:shadow-indigo-950/10', strip: 'bg-gradient-to-r from-indigo-600 to-sky-500', bar: 'bg-amber-400' },
  { shadow: 'shadow-sm hover:shadow-xl hover:shadow-emerald-950/10', strip: 'bg-gradient-to-r from-emerald-500 to-teal-500', bar: 'bg-emerald-400' },
];

export const MakerVideoPlayer: React.FC<MakerVideoPlayerProps> = ({
  reel,
  accentIndex = 0,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState<1 | 2>(1);
  const [progress, setProgress] = useState(0);
  const progressRef = useRef(0);

  const style = REEL_STYLES[accentIndex % REEL_STYLES.length];

  useEffect(() => {
    let animId = 0;
    let lastTime = performance.now();

    const drawFrame = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (isPlaying) {
        progressRef.current += (dt * speed) / reel.totalSeconds;
        if (progressRef.current >= 1) {
          progressRef.current = 0;
        }
        setProgress(progressRef.current);
      }

      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const w = canvas.width;
          const h = canvas.height;
          const p = progressRef.current;

          ctx.fillStyle = '#0F172A';
          ctx.fillRect(0, 0, w, h);

          ctx.fillStyle = '#1E293B';
          ctx.beginPath();
          ctx.moveTo(48, h - 38);
          ctx.lineTo(w - 48, h - 38);
          ctx.lineTo(w - 86, h - 78);
          ctx.lineTo(86, h - 78);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = '#334155';
          ctx.lineWidth = 2;
          ctx.stroke();

          ctx.strokeStyle = '#334155';
          ctx.lineWidth = 1;
          for (let i = 1; i < 6; i++) {
            const xTop = 86 + ((w - 172) * i) / 6;
            const xBot = 48 + ((w - 96) * i) / 6;
            ctx.beginPath();
            ctx.moveTo(xTop, h - 78);
            ctx.lineTo(xBot, h - 38);
            ctx.stroke();
          }

          if (reel.variant === 'marble-printer') {
            const maxH = 175;
            const builtH = p * maxH;

            const redLayers = Math.floor(Math.min(p * 1.4, 1) * 18);
            for (let l = 0; l < redLayers; l++) {
              const ly = h - 56 - l * 5;
              ctx.fillStyle = l % 2 === 0 ? '#EF4444' : '#DC2626';
              ctx.beginPath();
              ctx.ellipse(156, ly, 62 - l * 0.6, 16, 0, 0, Math.PI * 2);
              ctx.fill();
            }

            const towerLayers = Math.floor(p * 30);
            for (let l = 0; l < towerLayers; l++) {
              const ly = h - 56 - l * 5.2;
              ctx.fillStyle = l % 3 === 0 ? '#E2E8F0' : '#FFFFFF';
              ctx.fillRect(320, ly, 48, 4.5);
            }

            if (p > 0.15) {
              ctx.fillStyle = '#FACC15';
              ctx.beginPath();
              ctx.arc(308, h - 72, 22, 0, Math.PI * 2);
              ctx.fill();
              ctx.strokeStyle = '#0F172A';
              ctx.lineWidth = 2;
              ctx.stroke();
            }

            const nozzleY = Math.max(60, h - 62 - builtH);
            const nozzleX = 160 + Math.sin(p * 55) * 110 + (p > 0.5 ? 55 : 0);

            ctx.fillStyle = '#475569';
            ctx.fillRect(30, nozzleY - 26, w - 60, 8);

            ctx.fillStyle = '#2563EB';
            ctx.beginPath();
            ctx.roundRect(nozzleX - 18, nozzleY - 32, 36, 24, 4);
            ctx.fill();

            ctx.fillStyle = '#F59E0B';
            ctx.beginPath();
            ctx.moveTo(nozzleX - 6, nozzleY - 8);
            ctx.lineTo(nozzleX + 6, nozzleY - 8);
            ctx.lineTo(nozzleX, nozzleY);
            ctx.closePath();
            ctx.fill();
          } else if (reel.variant === 'plane-cad') {
            const centerX = w / 2;
            const centerY = h / 2 - 10;

            ctx.save();
            ctx.translate(centerX, centerY);

            ctx.strokeStyle = '#1D4ED8';
            ctx.lineWidth = 1.5;
            ctx.setLineDash([4, 4]);
            ctx.beginPath();
            ctx.arc(0, 0, 96, 0, Math.PI * 2);
            ctx.stroke();
            ctx.setLineDash([]);

            const drawAlpha = Math.min(p * 2, 1);
            const solidAlpha = Math.max(0, (p - 0.35) * 1.6);

            ctx.beginPath();
            ctx.moveTo(-110, 10);
            ctx.lineTo(25, -16);
            ctx.lineTo(120, 4);
            ctx.lineTo(25, 22);
            ctx.closePath();

            if (solidAlpha > 0) {
              ctx.fillStyle = `rgba(37, 99, 235, ${Math.min(solidAlpha, 0.92)})`;
              ctx.fill();
            }
            ctx.strokeStyle = `rgba(96, 165, 250, ${drawAlpha})`;
            ctx.lineWidth = 2.5;
            ctx.stroke();

            ctx.beginPath();
            ctx.moveTo(-15, 2);
            ctx.lineTo(-55, -72);
            ctx.lineTo(-10, -72);
            ctx.lineTo(42, 0);
            ctx.lineTo(-10, 72);
            ctx.lineTo(-55, 72);
            ctx.closePath();
            if (solidAlpha > 0) {
              ctx.fillStyle = `rgba(250, 204, 21, ${Math.min(solidAlpha, 0.95)})`;
              ctx.fill();
            }
            ctx.strokeStyle = '#93C5FD';
            ctx.stroke();

            if (p > 0.55) {
              ctx.strokeStyle = '#10B981';
              ctx.lineWidth = 2;
              for (let s = -2; s <= 2; s++) {
                const offset = ((p * 420 + s * 40) % 240) - 120;
                ctx.beginPath();
                ctx.moveTo(offset - 35, s * 28);
                ctx.lineTo(offset + 25, s * 28);
                ctx.stroke();
              }
            }

            ctx.restore();
          } else {
            const layers = Math.floor(p * 34);
            const cx = w / 2;
            const baseY = h - 58;

            ctx.fillStyle = '#CBD5E1';
            ctx.fillRect(cx - 42, baseY - 12, 84, 12);

            for (let l = 0; l < layers; l++) {
              const t = l / 34;
              const y = baseY - 16 - t * 165;
              const spread = t < 0.35 ? 24 + t * 40 : 40 + (t - 0.35) * 195;

              ctx.strokeStyle = l === layers - 1 ? '#38BDF8' : '#E2E8F0';
              ctx.lineWidth = l === layers - 1 ? 3 : 2;

              ctx.beginPath();
              ctx.moveTo(cx - spread * 0.2, y + 6);
              ctx.lineTo(cx - spread, y - t * 18);
              ctx.moveTo(cx + spread * 0.2, y + 6);
              ctx.lineTo(cx + spread, y - t * 18);
              ctx.stroke();

              if (t > 0.2 && t < 0.72) {
                ctx.beginPath();
                ctx.moveTo(cx - 16, y);
                ctx.lineTo(cx, y - 10);
                ctx.lineTo(cx + 16, y);
                ctx.stroke();
              }
            }
          }

          const currentLayer = Math.max(1, Math.round(p * reel.layerCount));
          ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
          ctx.beginPath();
          ctx.roundRect(14, 14, 168, 28, 6);
          ctx.fill();
          ctx.fillStyle = '#F8FAFC';
          ctx.font = '600 11px "JetBrains Mono", monospace';
          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.fillText(`Layer ${currentLayer} / ${reel.layerCount}`, 24, 28);
        }
      }

      animId = requestAnimationFrame(drawFrame);
    };

    animId = requestAnimationFrame(drawFrame);
    return () => cancelAnimationFrame(animId);
  }, [isPlaying, speed, reel]);

  const currentSec = Math.round(progress * reel.totalSeconds);
  const formattedTime = `0:${currentSec.toString().padStart(2, '0')} / ${reel.durationLabel}`;

  const handleScrub = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    progressRef.current = ratio;
    setProgress(ratio);
  };

  return (
    <article
      className={`rounded-2xl border border-slate-200/90 ${style.shadow} bg-white overflow-hidden flex flex-col transition-shadow duration-300`}
    >
      <div className={`h-1 w-full ${style.strip}`} />
      <div className="relative bg-slate-900">
        <canvas
          ref={canvasRef}
          width={480}
          height={290}
          onClick={() => setIsPlaying((p) => !p)}
          className="w-full h-auto block cursor-pointer"
        />

        {/* Mobile-Friendly Video Controls */}
        <div className="bg-slate-900/95 px-3 sm:px-4 py-2.5 flex items-center gap-2.5 sm:gap-3 text-white">
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            aria-label={isPlaying ? 'Pause video' : 'Play video'}
            className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg bg-slate-800 hover:bg-blue-600 transition-colors cursor-pointer"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => {
              progressRef.current = 0;
              setProgress(0);
              setIsPlaying(true);
            }}
            aria-label="Restart video"
            className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <div
            onClick={handleScrub}
            role="slider"
            aria-label="Video progress"
            aria-valuenow={Math.round(progress * 100)}
            aria-valuemin={0}
            aria-valuemax={100}
            tabIndex={0}
            className="flex-1 h-3 bg-slate-700 rounded-full overflow-hidden cursor-pointer"
          >
            <div
              className={`h-full ${style.bar} transition-[width] duration-75`}
              style={{ width: `${progress * 100}%` }}
            />
          </div>

          <span className="font-mono text-[11px] sm:text-xs text-slate-300 tabular-nums whitespace-nowrap">
            {formattedTime}
          </span>

          <button
            type="button"
            onClick={() => setSpeed((s) => (s === 1 ? 2 : 1))}
            className="inline-flex items-center gap-1 px-2.5 py-2 min-h-[40px] rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-mono font-semibold cursor-pointer"
          >
            <FastForward className="w-3 h-3" />
            {speed}x
          </button>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-slate-500 mb-1">
            {reel.subtitle} · {reel.nozzleTemp} · {reel.filamentUsed}
          </p>
          <h3 className="text-lg font-extrabold text-slate-900 mb-1.5">{reel.title}</h3>
          <p className="text-sm text-slate-600 leading-relaxed">{reel.caption}</p>
        </div>
      </div>
    </article>
  );
};
