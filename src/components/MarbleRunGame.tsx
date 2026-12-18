import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Volume2, VolumeX, RotateCcw, Play, Pause, Sparkles } from 'lucide-react';
import { soundFX } from '../utils/sound';

interface Marble {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  stage: 'elevator' | 'topBridge' | 'upperCurve' | 'midSlide' | 'saucer' | 'spiralReturn';
  progress: number;
  saucerAngle: number;
  saucerRadius: number;
  scored: boolean;
}

interface FloatingPop {
  id: number;
  x: number;
  y: number;
  text: string;
  color: string;
  life: number;
}

interface MarbleRunGameProps {
  onRequestCustomGame: () => void;
}

type GameState = 'TITLE_MENU' | 'PLAYING' | 'PAUSED' | 'ROUND_SUMMARY';

const MARBLE_COLORS = ['#38BDF8', '#84CC16', '#FACC15', '#FB7185', '#A78BFA'];

export const MarbleRunGame: React.FC<MarbleRunGameProps> = ({ onRequestCustomGame }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [marblesDropped, setMarblesDropped] = useState(0);
  const [combo, setCombo] = useState(1);
  const [gearSpeed, setGearSpeed] = useState(1);
  const [muted, setMuted] = useState(false);
  const [timeLeft, setTimeLeft] = useState<number | null>(null);
  const [mode, setMode] = useState<'arcade' | 'freeplay'>('arcade');

  const marblesRef = useRef<Marble[]>([]);
  const popsRef = useRef<FloatingPop[]>([]);
  const gearAngleRef = useRef(0);
  const gearBoostTimerRef = useRef(0);
  const bumperFlashRef = useRef<[number, number]>([0, 0]);
  const nextIdRef = useRef(1);
  const scoreRef = useRef(0);
  const comboRef = useRef(1);

  const addPop = useCallback((x: number, y: number, text: string, color: string) => {
    popsRef.current.push({
      id: nextIdRef.current++,
      x,
      y,
      text,
      color,
      life: 1,
    });
  }, []);

  const spawnMarble = useCallback((startStage: 'elevator' | 'topBridge' = 'topBridge') => {
    if (marblesRef.current.length >= 12) {
      marblesRef.current.shift();
    }
    const color = MARBLE_COLORS[Math.floor(Math.random() * MARBLE_COLORS.length)];
    const marble: Marble = {
      id: nextIdRef.current++,
      x: startStage === 'elevator' ? 560 : 475,
      y: startStage === 'elevator' ? 355 : 68,
      vx: 0,
      vy: 0,
      color,
      stage: startStage,
      progress: 0,
      saucerAngle: 0,
      saucerRadius: 58,
      scored: false,
    };
    marblesRef.current.push(marble);
    setMarblesDropped((prev) => prev + 1);
    soundFX.playMarbleDrop();
  }, []);

  const crankGear = useCallback(() => {
    gearBoostTimerRef.current = 1.4;
    setGearSpeed(2.6);
    soundFX.playGearClick();
    addPop(560, 290, 'TURBO LIFT!', '#F59E0B');
  }, [addPop]);

  const startGame = useCallback(
    (selectedMode: 'arcade' | 'freeplay') => {
      marblesRef.current = [];
      popsRef.current = [];
      scoreRef.current = 0;
      comboRef.current = 1;
      setScore(0);
      setCombo(1);
      setMarblesDropped(0);
      setMode(selectedMode);
      setTimeLeft(selectedMode === 'arcade' ? 45 : null);
      setGameState('PLAYING');
      spawnMarble('topBridge');
      setTimeout(() => spawnMarble('elevator'), 350);
    },
    [spawnMarble]
  );

  const triggerBumper = useCallback(
    (index: 0 | 1) => {
      bumperFlashRef.current[index] = 1;
      soundFX.playBumperBoing();
      const bx = index === 0 ? 190 : 300;
      const by = index === 0 ? 142 : 185;
      let boosted = false;
      marblesRef.current.forEach((m) => {
        const dx = m.x - bx;
        const dy = m.y - by;
        if (Math.hypot(dx, dy) < 62) {
          boosted = true;
          comboRef.current = Math.min(comboRef.current + 1, 5);
          const pts = 15 * comboRef.current;
          scoreRef.current += pts;
          setScore(scoreRef.current);
          setCombo(comboRef.current);
          addPop(m.x, m.y - 16, `+${pts} BOOST!`, '#2563EB');
          soundFX.playScoreChime(comboRef.current);
        }
      });
      if (!boosted) {
        addPop(bx, by - 14, 'BOING!', '#2563EB');
      }
    },
    [addPop]
  );

  useEffect(() => {
    if (gameState !== 'PLAYING' || mode !== 'arcade') return;
    const interval = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev === null) return null;
        if (prev <= 1) {
          setGameState('ROUND_SUMMARY');
          setHighScore((h) => Math.max(h, scoreRef.current));
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [gameState, mode]);

  useEffect(() => {
    let animId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const canvas = canvasRef.current;
      if (!canvas) {
        animId = requestAnimationFrame(step);
        return;
      }
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        animId = requestAnimationFrame(step);
        return;
      }

      if (gameState === 'PLAYING') {
        if (gearBoostTimerRef.current > 0) {
          gearBoostTimerRef.current = Math.max(0, gearBoostTimerRef.current - dt);
          if (gearBoostTimerRef.current === 0) setGearSpeed(1);
        }
        const liftMult = gearBoostTimerRef.current > 0 ? 2.6 : 1;
        gearAngleRef.current += dt * 2.2 * liftMult;

        bumperFlashRef.current[0] = Math.max(0, bumperFlashRef.current[0] - dt * 3.5);
        bumperFlashRef.current[1] = Math.max(0, bumperFlashRef.current[1] - dt * 3.5);

        marblesRef.current.forEach((m) => {
          if (m.stage === 'elevator') {
            m.progress += dt * 0.38 * liftMult;
            m.x = 560 + Math.sin(m.progress * 18) * 1.5;
            m.y = 352 - m.progress * 284;
            if (m.progress >= 1) {
              m.stage = 'topBridge';
              m.progress = 0;
              m.x = 528;
              m.y = 66;
              soundFX.playGearClick();
            }
          } else if (m.stage === 'topBridge') {
            m.progress += dt * 0.72;
            m.x = 528 - m.progress * 245;
            m.y = 66 + m.progress * 26;
            if (m.progress >= 1) {
              m.stage = 'upperCurve';
              m.progress = 0;
            }
          } else if (m.stage === 'upperCurve') {
            m.progress += dt * 0.65;
            const t = m.progress;
            m.x = 283 - Math.sin(t * Math.PI) * 165 + t * 90;
            m.y = 92 + t * 88;
            if (m.progress >= 1) {
              m.stage = 'midSlide';
              m.progress = 0;
            }
          } else if (m.stage === 'midSlide') {
            m.progress += dt * 0.75;
            const t = m.progress;
            m.x = 373 - t * 208;
            m.y = 180 + t * 52;
            if (m.progress >= 1) {
              m.stage = 'saucer';
              m.progress = 0;
              m.saucerAngle = 0;
              m.saucerRadius = 56;
              m.scored = false;
            }
          } else if (m.stage === 'saucer') {
            m.saucerAngle += dt * 5.2;
            m.saucerRadius -= dt * 20;
            m.x = 148 + Math.cos(m.saucerAngle) * Math.max(m.saucerRadius, 4);
            m.y = 266 + Math.sin(m.saucerAngle) * Math.max(m.saucerRadius * 0.56, 3);
            if (!m.scored && m.saucerRadius < 24) {
              m.scored = true;
              const pts = 25 * comboRef.current;
              scoreRef.current += pts;
              setScore(scoreRef.current);
              addPop(148, 232, `+${pts}`, '#10B981');
              soundFX.playScoreChime(comboRef.current);
            }
            if (m.saucerRadius <= 4) {
              m.stage = 'spiralReturn';
              m.progress = 0;
            }
          } else if (m.stage === 'spiralReturn') {
            m.progress += dt * 0.62;
            const t = m.progress;
            m.x = 148 + t * 405;
            m.y = 276 + Math.sin(t * Math.PI) * 58 + t * 74;
            if (m.progress >= 1) {
              m.stage = 'elevator';
              m.progress = 0;
              comboRef.current = Math.min(comboRef.current + 1, 5);
              setCombo(comboRef.current);
            }
          }
        });

        popsRef.current = popsRef.current
          .map((p) => ({ ...p, y: p.y - dt * 36, life: p.life - dt * 1.1 }))
          .filter((p) => p.life > 0);
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Cheerful sky-tinted playmat surface
      const bgGrad = ctx.createLinearGradient(0, 0, 680, 420);
      bgGrad.addColorStop(0, '#EFF6FF');
      bgGrad.addColorStop(1, '#FEF3C7');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, 680, 420);

      // Playful grid dots
      ctx.fillStyle = '#93C5FD';
      for (let gx = 20; gx < 680; gx += 28) {
        for (let gy = 20; gy < 400; gy += 28) {
          ctx.fillRect(gx, gy, 2, 2);
        }
      }

      // Base platform (Red + Blue base like Reyansh's photo)
      ctx.fillStyle = '#EF4444';
      ctx.beginPath();
      ctx.roundRect(70, 354, 430, 34, 12);
      ctx.fill();
      ctx.strokeStyle = '#0F172A';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // Blue motor base housing on right
      ctx.fillStyle = '#2563EB';
      ctx.beginPath();
      ctx.roundRect(495, 326, 118, 62, 10);
      ctx.fill();
      ctx.stroke();

      // Yellow Support Pillar
      ctx.fillStyle = '#FACC15';
      ctx.fillRect(255, 122, 22, 232);
      ctx.strokeRect(255, 122, 22, 232);

      // White Vertical Elevator Tower on right
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.roundRect(532, 48, 56, 282, 8);
      ctx.fill();
      ctx.stroke();

      // Animated Elevator Chain Teeth inside tower
      const toothOffset = (gearAngleRef.current * 14) % 24;
      ctx.fillStyle = '#E2E8F0';
      for (let ty = 62 + toothOffset; ty < 320; ty += 24) {
        ctx.fillRect(542, ty, 36, 7);
        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 1;
        ctx.strokeRect(542, ty, 36, 7);
      }

      // Top White Bridge Track
      ctx.strokeStyle = '#0F172A';
      ctx.lineWidth = 2.5;
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.moveTo(548, 50);
      ctx.lineTo(274, 78);
      ctx.lineTo(276, 102);
      ctx.lineTo(548, 74);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Red Return Track
      ctx.strokeStyle = '#0F172A';
      ctx.lineWidth = 22;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(148, 282);
      ctx.quadraticCurveTo(320, 392, 550, 350);
      ctx.stroke();
      ctx.strokeStyle = '#DC2626';
      ctx.lineWidth = 16;
      ctx.stroke();

      // Red Saucer Catch Basin
      ctx.fillStyle = '#EF4444';
      ctx.strokeStyle = '#0F172A';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.ellipse(148, 268, 76, 42, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = '#FCA5A5';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(148, 266, 56, 30, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.ellipse(148, 268, 13, 8, 0, 0, Math.PI * 2);
      ctx.fill();

      // Red Upper S-Curve & Mid-Slide
      ctx.lineCap = 'round';
      ctx.strokeStyle = '#0F172A';
      ctx.lineWidth = 24;
      ctx.beginPath();
      ctx.moveTo(282, 92);
      ctx.bezierCurveTo(95, 118, 105, 152, 373, 180);
      ctx.lineTo(168, 234);
      ctx.stroke();

      ctx.strokeStyle = '#EF4444';
      ctx.lineWidth = 18;
      ctx.beginPath();
      ctx.moveTo(282, 92);
      ctx.bezierCurveTo(95, 118, 105, 152, 373, 180);
      ctx.lineTo(168, 234);
      ctx.stroke();

      // Blue Cylindrical Connector Pegs
      const pegs = [
        [282, 86],
        [548, 56],
        [218, 224],
        [365, 344],
        [534, 344],
      ];
      pegs.forEach(([px, py]) => {
        ctx.fillStyle = '#3B82F6';
        ctx.strokeStyle = '#0F172A';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(px - 9, py - 10, 18, 20, 4);
        ctx.fill();
        ctx.stroke();
      });

      // Interactive Bumper Pegs
      const bumpers: Array<{ x: number; y: number; flash: number; label: string }> = [
        { x: 190, y: 142, flash: bumperFlashRef.current[0], label: 'TAP' },
        { x: 300, y: 185, flash: bumperFlashRef.current[1], label: 'TAP' },
      ];
      bumpers.forEach((b) => {
        const radius = 16 + b.flash * 5;
        ctx.fillStyle = b.flash > 0.1 ? '#FACC15' : '#2563EB';
        ctx.strokeStyle = '#0F172A';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(b.x, b.y, radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = b.flash > 0.1 ? '#0F172A' : '#FFFFFF';
        ctx.font = '700 9px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(b.label, b.x, b.y);
      });

      // Yellow Drive Gear Wheel
      ctx.save();
      ctx.translate(490, 326);
      ctx.rotate(gearAngleRef.current);
      ctx.fillStyle = '#FACC15';
      ctx.strokeStyle = '#0F172A';
      ctx.lineWidth = 2.5;
      const teeth = 12;
      ctx.beginPath();
      for (let i = 0; i < teeth; i++) {
        const a1 = (i / teeth) * Math.PI * 2;
        const a2 = ((i + 0.45) / teeth) * Math.PI * 2;
        const a3 = ((i + 0.55) / teeth) * Math.PI * 2;
        const a4 = ((i + 0.95) / teeth) * Math.PI * 2;
        if (i === 0) ctx.moveTo(Math.cos(a1) * 34, Math.sin(a1) * 34);
        ctx.lineTo(Math.cos(a2) * 34, Math.sin(a2) * 34);
        ctx.lineTo(Math.cos(a3) * 26, Math.sin(a3) * 26);
        ctx.lineTo(Math.cos(a4) * 26, Math.sin(a4) * 26);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#2563EB';
      ctx.beginPath();
      ctx.arc(0, 0, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // Marbles
      marblesRef.current.forEach((m) => {
        ctx.fillStyle = m.color;
        ctx.strokeStyle = '#0F172A';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(m.x, m.y, 9.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(m.x - 3, m.y - 3, 2.5, 0, Math.PI * 2);
        ctx.fill();
      });

      // Score Pops
      popsRef.current.forEach((p) => {
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;
        ctx.font = '800 13px "Bricolage Grotesque", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(p.text, p.x, p.y);
        ctx.globalAlpha = 1;
      });

      animId = requestAnimationFrame(step);
    };

    animId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animId);
  }, [gameState, addPop]);

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (gameState !== 'PLAYING') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * canvas.width;
    const y = ((e.clientY - rect.top) / rect.height) * canvas.height;

    if (Math.hypot(x - 490, y - 326) < 46 || (x > 520 && y > 45)) {
      crankGear();
    } else if (Math.hypot(x - 190, y - 142) < 34) {
      triggerBumper(0);
    } else if (Math.hypot(x - 300, y - 185) < 34) {
      triggerBumper(1);
    } else {
      spawnMarble('topBridge');
    }
  };

  const toggleMute = () => {
    soundFX.muted = !muted;
    setMuted(!muted);
  };

  return (
    <section className="rounded-3xl border border-slate-200/90 bg-white shadow-xl shadow-slate-900/10 overflow-hidden">
      {/* Sleek Midnight Arcade HUD Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-4 border-b border-slate-800 bg-gradient-to-r from-[#0B1120] via-indigo-950 to-[#0B1120] text-white">
        <div className="flex items-center gap-3">
          <h3 className="text-base sm:text-lg font-extrabold tracking-tight">
            Tap &amp; Play: Chain-Lift Marble Run
          </h3>
          <span className="text-xs text-indigo-200/80 hidden sm:inline">
            Inspired by Reyansh&apos;s real 3D print
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 text-xs sm:text-sm font-semibold tabular-nums">
          <div className="bg-white/10 border border-white/10 px-3 py-1 rounded-full">
            <span className="text-indigo-200 mr-1.5">Score</span>
            <span className="text-amber-300 font-bold">{score}</span>
          </div>
          <div className="bg-white/10 border border-white/10 px-3 py-1 rounded-full">
            <span className="text-indigo-200 mr-1.5">Combo</span>
            <span className="text-emerald-300 font-bold">{combo}x</span>
          </div>
          {timeLeft !== null && (
            <div className="bg-white/10 border border-white/10 px-3 py-1 rounded-full">
              <span className="text-indigo-200 mr-1.5">Time</span>
              <span className={timeLeft <= 10 ? 'text-rose-300 font-bold' : 'text-white font-bold'}>{timeLeft}s</span>
            </div>
          )}
          <div className="hidden xs:block bg-white/10 border border-white/10 px-3 py-1 rounded-full">
            <span className="text-indigo-200 mr-1.5">Best</span>
            <span className="font-bold">{highScore}</span>
          </div>
          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? 'Unmute game sounds' : 'Mute game sounds'}
            className="min-w-[38px] min-h-[38px] flex items-center justify-center rounded-full bg-amber-400 text-slate-950 hover:bg-amber-300 transition-colors cursor-pointer shadow-sm"
          >
            {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Interactive Game Arena */}
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div
          className={`lg:col-span-8 relative bg-[#F4F7FC] border-b lg:border-b-0 lg:border-r border-slate-200 flex items-center justify-center ${
            gameState !== 'PLAYING' ? 'min-h-[295px] sm:min-h-0' : ''
          }`}
        >
          <canvas
            ref={canvasRef}
            width={680}
            height={420}
            onClick={handleCanvasClick}
            className="w-full h-auto block cursor-pointer touch-manipulation"
          />

          {/* Title Menu Overlay */}
          {gameState === 'TITLE_MENU' && (
            <div className="absolute inset-0 bg-slate-950/65 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
              <div className="max-w-md w-full bg-white rounded-3xl p-5 sm:p-7 text-center border border-slate-200 shadow-2xl">
                <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600 mb-1">Interactive Toy Preview</p>
                <h4 className="text-lg sm:text-2xl font-extrabold text-slate-900 mb-2">
                  Test Drive Reyansh&apos;s Marble Run
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 mb-5 leading-relaxed">
                  Drop colorful marbles onto the red S-track, tap the blue bumper pegs for bonus
                  combos, and crank the yellow gear wheel to turbo-lift marbles back to the top!
                </p>
                <div className="flex flex-col sm:flex-row gap-2.5 sm:gap-3 justify-center">
                  <button
                    type="button"
                    onClick={() => startGame('arcade')}
                    className="px-5 py-2.5 sm:py-3 min-h-[44px] rounded-xl bg-gradient-to-r from-rose-600 to-amber-500 text-white shadow-md shadow-rose-600/20 text-xs sm:text-sm font-semibold hover:brightness-105 transition-all cursor-pointer whitespace-nowrap"
                  >
                    Start 45s Arcade Run
                  </button>
                  <button
                    type="button"
                    onClick={() => startGame('freeplay')}
                    className="px-5 py-2.5 sm:py-3 min-h-[44px] rounded-xl border border-slate-300 bg-slate-50 text-slate-800 text-xs sm:text-sm font-semibold hover:bg-slate-100 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Free Play Mode
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Paused Overlay */}
          {gameState === 'PAUSED' && (
            <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
              <div className="bg-white rounded-3xl p-6 text-center max-w-xs w-full border border-slate-200 shadow-2xl">
                <h4 className="text-xl font-extrabold text-slate-900 mb-4">Game Paused</h4>
                <div className="flex gap-3 justify-center">
                  <button
                    type="button"
                    onClick={() => setGameState('PLAYING')}
                    className="px-4 py-2.5 min-h-[44px] rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 cursor-pointer shadow-sm"
                  >
                    Resume
                  </button>
                  <button
                    type="button"
                    onClick={() => startGame(mode)}
                    className="px-4 py-2.5 min-h-[44px] rounded-xl border border-slate-300 bg-slate-50 text-slate-800 text-sm font-semibold hover:bg-slate-100 cursor-pointer"
                  >
                    Restart
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Round Summary Overlay */}
          {gameState === 'ROUND_SUMMARY' && (
            <div className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
              <div className="bg-white rounded-3xl p-6 text-center max-w-sm w-full border border-slate-200 shadow-2xl">
                <p className="text-xs font-semibold uppercase tracking-wider text-emerald-600 mb-1">Time&apos;s Up!</p>
                <h4 className="text-2xl font-extrabold text-slate-900 mb-1 tabular-nums">
                  Final Score: {score}
                </h4>
                <p className="text-sm text-slate-600 mb-5 tabular-nums">
                  You launched {marblesDropped} marbles through the gear loop.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <button
                    type="button"
                    onClick={() => startGame('arcade')}
                    className="px-5 py-3 min-h-[44px] rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 cursor-pointer whitespace-nowrap shadow-sm"
                  >
                    Play Again
                  </button>
                  <button
                    type="button"
                    onClick={onRequestCustomGame}
                    className="px-5 py-3 min-h-[44px] rounded-xl bg-gradient-to-r from-rose-600 to-amber-500 text-white text-sm font-semibold hover:brightness-105 cursor-pointer whitespace-nowrap shadow-sm"
                  >
                    Order Real 3D Print
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Side Tactile Controls & Custom Game CTA */}
        <div className="lg:col-span-4 p-4 sm:p-5 flex flex-col justify-between gap-4 sm:gap-5 bg-gradient-to-b from-indigo-50/70 via-slate-50/80 to-amber-50/50">
          <div className="space-y-3 sm:space-y-4">
            <div>
              <h4 className="text-base font-extrabold text-slate-900 mb-0.5">Tap Controls</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Click right on the track or use these tactile studio buttons to launch marbles and
                boost the gears.
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-1 gap-2 sm:gap-2.5">
              <button
                type="button"
                disabled={gameState !== 'PLAYING'}
                onClick={() => spawnMarble('topBridge')}
                className="w-full py-2.5 sm:py-3 px-3 sm:px-4 min-h-[44px] rounded-xl bg-gradient-to-r from-rose-600 to-red-500 text-white font-semibold text-xs sm:text-sm shadow-sm hover:brightness-105 active:scale-[0.99] disabled:opacity-45 transition-all cursor-pointer"
              >
                Drop New Marble
              </button>

              <button
                type="button"
                disabled={gameState !== 'PLAYING'}
                onClick={crankGear}
                className="w-full py-2.5 sm:py-3 px-3 sm:px-4 min-h-[44px] rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 font-bold text-xs sm:text-sm shadow-sm hover:brightness-105 active:scale-[0.99] disabled:opacity-45 transition-all cursor-pointer"
              >
                Crank Gear ({gearSpeed > 1 ? 'Turbo!' : '1x'})
              </button>

              <div className="col-span-2 lg:col-span-1 grid grid-cols-2 gap-2 sm:gap-2.5">
                <button
                  type="button"
                  disabled={gameState !== 'PLAYING'}
                  onClick={() => triggerBumper(0)}
                  className="py-2.5 px-3 min-h-[42px] rounded-xl bg-indigo-600 text-white font-semibold text-xs shadow-sm hover:bg-indigo-700 active:scale-[0.98] disabled:opacity-45 transition-all cursor-pointer"
                >
                  Tap Top Bumper
                </button>
                <button
                  type="button"
                  disabled={gameState !== 'PLAYING'}
                  onClick={() => triggerBumper(1)}
                  className="py-2.5 px-3 min-h-[42px] rounded-xl bg-emerald-600 text-white font-semibold text-xs shadow-sm hover:bg-emerald-700 active:scale-[0.98] disabled:opacity-45 transition-all cursor-pointer"
                >
                  Tap Mid Bumper
                </button>
              </div>
            </div>

            {gameState !== 'TITLE_MENU' && (
              <div className="flex items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() =>
                    setGameState((s) => (s === 'PLAYING' ? 'PAUSED' : 'PLAYING'))
                  }
                  className="flex-1 min-h-[42px] inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer shadow-xs"
                >
                  {gameState === 'PLAYING' ? (
                    <>
                      <Pause className="w-3.5 h-3.5" /> Pause
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5" /> Resume
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => startGame(mode)}
                  className="flex-1 min-h-[42px] inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer shadow-xs"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Reset
                </button>
              </div>
            )}
          </div>

          {/* Custom Game Callout */}
          <div className="rounded-2xl bg-[#0B1120] text-white p-4 space-y-2.5 border border-slate-800 shadow-md">
            <div className="flex items-center gap-2 text-amber-400 text-xs font-semibold">
              <Sparkles className="w-4 h-4 shrink-0" />
              <span>Custom 3D Printed Edition</span>
            </div>
            <p className="text-sm font-bold leading-snug">
              Want your own real 3D-printed marble game in your favorite colors?
            </p>
            <button
              type="button"
              onClick={onRequestCustomGame}
              className="w-full py-2.5 px-4 min-h-[42px] rounded-xl bg-amber-400 text-slate-950 font-bold text-xs hover:bg-amber-300 transition-colors cursor-pointer"
            >
              Get Your Custom Game — Click Here
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
