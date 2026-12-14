import React, { useEffect, useState } from 'react';
import { Minus, Pause, Play, Plus, RotateCcw } from 'lucide-react';
import { ProductId } from '../../types/studio';

interface SimulatorProps {
  productId: ProductId;
  onIntensityChange?: (val: number) => void;
}

export const handleSpotlightMove = (e: React.PointerEvent<HTMLElement>) => {
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) return;
  const x = ((e.clientX - rect.left) / rect.width) * 100;
  const y = ((e.clientY - rect.top) / rect.height) * 100;
  const tiltX = ((x - 50) / 50) * 2.8;
  const tiltY = -((y - 50) / 50) * 2.8;
  el.style.setProperty('--pointer-x', `${x}%`);
  el.style.setProperty('--pointer-y', `${y}%`);
  el.style.setProperty('--tilt-x', `${tiltX.toFixed(2)}deg`);
  el.style.setProperty('--tilt-y', `${tiltY.toFixed(2)}deg`);
};

export const handleSpotlightLeave = (e: React.PointerEvent<HTMLElement>) => {
  const el = e.currentTarget;
  el.style.setProperty('--tilt-x', '0deg');
  el.style.setProperty('--tilt-y', '0deg');
};

export const AmpInteractiveConsole: React.FC<{ onIntensityChange?: (v: number) => void }> = ({
  onIntensityChange,
}) => {
  const [sets, setSets] = useState([
    { id: '01', weight: 82.5, reps: 8, prev: '80 × 8', done: true },
    { id: '02', weight: 85, reps: 8, prev: '82.5 × 8', done: true },
    { id: '03', weight: 87.5, reps: 6, prev: '85 × 6', done: false },
  ]);

  const doneCount = sets.filter((s) => s.done).length;
  const totalVolume = sets.reduce((acc, s) => acc + (s.done ? s.weight * s.reps : 0), 0);

  useEffect(() => {
    onIntensityChange?.(0.28 + (doneCount / sets.length) * 0.72);
  }, [doneCount, sets.length, onIntensityChange]);

  const adjustWeight = (idx: number, delta: number) => {
    setSets((prev) =>
      prev.map((s, i) => (i === idx ? { ...s, weight: Math.max(20, s.weight + delta) } : s))
    );
  };

  const toggleSet = (idx: number) => {
    setSets((prev) => prev.map((s, i) => (i === idx ? { ...s, done: !s.done } : s)));
  };

  return (
    <div
      onPointerMove={handleSpotlightMove}
      onPointerLeave={handleSpotlightLeave}
      className="card-spotlight border border-[#C8FF00]/25 rounded-[4px] bg-gradient-to-br from-[#161A10] via-[#11130D] to-[#0C0D0A] p-6 sm:p-7"
    >
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-4 mb-5">
        <span className="font-mono text-[9px] tracking-[0.16em] uppercase text-[#888888]">
          AMP / SESSION MODEL
        </span>
        <span className="font-mono text-[9px] tracking-[0.16em] uppercase text-[#C8FF00]">
          TRAINING FLOW · {doneCount}/{sets.length} LOGGED
        </span>
      </div>

      <div className="flex items-end justify-between gap-4 mb-5">
        <div>
          <span className="block font-mono text-[9px] tracking-[0.14em] uppercase text-[#777777]">
            CURRENT SESSION
          </span>
          <h3 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.045em] text-[#EDEDED] mt-1">
            Upper body
          </h3>
        </div>
        <div className="text-right">
          <span className="block font-mono text-[9px] tracking-[0.14em] uppercase text-[#777777]">
            VOLUME LOGGED
          </span>
          <strong className="font-display text-2xl font-medium tracking-[-0.04em] text-[#C8FF00] tabular-nums">
            {totalVolume.toLocaleString()} <span className="text-xs text-[#888888] font-mono">kg</span>
          </strong>
        </div>
      </div>

      <div className="border border-white/[0.08] rounded-[2px] bg-[#0B0C09] p-4 sm:p-5">
        <div className="flex items-center justify-between mb-1">
          <span className="font-mono text-[9px] tracking-[0.14em] uppercase text-[#777777]">
            01 / CHEST
          </span>
          <span className="font-mono text-[9px] tracking-[0.12em] uppercase text-[#C8FF00]/75">
            PREVIOUS INLINE
          </span>
        </div>
        <div className="font-display text-lg font-medium tracking-[-0.03em] text-[#EDEDED] mb-4">
          Incline press
        </div>

        <div className="grid grid-cols-[44px_1.15fr_0.8fr_76px] gap-2 pb-2 border-b border-[#222222] font-mono text-[8px] tracking-[0.14em] uppercase text-[#6E6E6E]">
          <span>SET</span>
          <span>WEIGHT</span>
          <span>PREV</span>
          <span className="text-right">STATE</span>
        </div>

        <div className="divide-y divide-[#1D1D1D]">
          {sets.map((setItem, idx) => (
            <div
              key={setItem.id}
              className="grid grid-cols-[44px_1.15fr_0.8fr_76px] gap-2 items-center py-3"
            >
              <b className="font-mono text-[11px] font-normal text-[#888888]">{setItem.id}</b>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  aria-label={`Decrease weight for set ${setItem.id}`}
                  onClick={() => adjustWeight(idx, -2.5)}
                  className="w-6 h-6 grid place-items-center border border-[#2C2C2C] text-[#AAAAAA] hover:border-[#C8FF00]/60 hover:text-[#C8FF00] transition-colors cursor-pointer"
                >
                  <Minus className="w-3 h-3" />
                </button>
                <span className="font-display text-sm font-medium text-[#EDEDED] tabular-nums min-w-[54px] text-center">
                  {setItem.weight} <small className="font-mono text-[9px] text-[#777777]">kg</small>
                </span>
                <button
                  type="button"
                  aria-label={`Increase weight for set ${setItem.id}`}
                  onClick={() => adjustWeight(idx, 2.5)}
                  className="w-6 h-6 grid place-items-center border border-[#2C2C2C] text-[#AAAAAA] hover:border-[#C8FF00]/60 hover:text-[#C8FF00] transition-colors cursor-pointer"
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>
              <span className="font-mono text-[10px] text-[#777777] tabular-nums">{setItem.prev}</span>
              <div className="text-right">
                <button
                  type="button"
                  onClick={() => toggleSet(idx)}
                  className={`px-2.5 py-1 font-mono text-[9px] tracking-[0.14em] uppercase border transition-colors cursor-pointer ${
                    setItem.done
                      ? 'border-[#C8FF00]/60 bg-[#C8FF00]/12 text-[#C8FF00]'
                      : 'border-[#333333] text-[#AAAAAA] hover:border-white/40 hover:text-white'
                  }`}
                >
                  {setItem.done ? 'DONE' : 'READY'}
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between pt-3 mt-1 border-t border-[#202020]">
          <span className="font-mono text-[9px] text-[#777777]">
            Tap weight or READY state to test live telemetry.
          </span>
          <span className="font-mono text-[9px] tracking-[0.14em] uppercase text-[#C8FF00]">
            0ms LATENCY
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between mt-5">
        <span className="font-mono text-[9px] tracking-[0.16em] uppercase text-[#777777]">
          LESS ADMIN / MORE TRAINING
        </span>
        <div className="flex items-center gap-1.5" aria-hidden="true">
          {[0, 1, 2, 3, 4].map((bar) => (
            <span
              key={bar}
              className={`h-[3px] w-5 transition-colors ${
                bar < doneCount + 2 ? 'bg-[#C8FF00]' : 'bg-[#2A2A2A]'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export const ZenithInteractiveStage: React.FC<{ onIntensityChange?: (v: number) => void }> = ({
  onIntensityChange,
}) => {
  const [durationMin, setDurationMin] = useState<15 | 25 | 45>(25);
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [guardrail, setGuardrail] = useState<'quiet' | 'gentle' | 'strict'>('quiet');

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [running]);

  useEffect(() => {
    const progress = 1 - secondsLeft / (durationMin * 60);
    onIntensityChange?.(running ? 0.65 + progress * 0.35 : 0.35);
  }, [running, secondsLeft, durationMin, onIntensityChange]);

  const selectDuration = (mins: 15 | 25 | 45) => {
    setRunning(false);
    setDurationMin(mins);
    setSecondsLeft(mins * 60);
  };

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  return (
    <div
      onPointerMove={handleSpotlightMove}
      onPointerLeave={handleSpotlightLeave}
      className="card-spotlight border border-[#A89BFF]/25 rounded-[4px] bg-gradient-to-br from-[#14131D] via-[#0F0E15] to-[#0A0A0D] p-6 sm:p-7"
    >
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-4 mb-6">
        <span className="font-mono text-[9px] tracking-[0.16em] uppercase text-[#888888]">
          ZENITH / FOCUS WINDOW
        </span>
        <span className="font-mono text-[9px] tracking-[0.16em] uppercase text-[#A89BFF]">
          {running ? 'ACTIVE SESSION' : 'READY TO BEGIN'}
        </span>
      </div>

      <div className="py-5 px-4 border border-white/[0.07] bg-[#0B0B10] text-center space-y-4">
        <span className="block font-mono text-[9px] tracking-[0.18em] uppercase text-[#777777]">
          ONE THING AT A TIME
        </span>
        <div className="font-display text-[clamp(52px,8vw,78px)] leading-none tracking-[-0.06em] text-[#EDEDED] tabular-nums">
          {mins}
          <span className="text-[#A89BFF]">:{secs}</span>
        </div>
        <div className="flex items-center justify-center gap-2 pt-2">
          {([15, 25, 45] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => selectDuration(m)}
              className={`px-3 py-1 font-mono text-[10px] border transition-colors cursor-pointer ${
                durationMin === m
                  ? 'border-[#A89BFF] text-[#EDEDED] bg-[#A89BFF]/12'
                  : 'border-[#2A2A32] text-[#888888] hover:text-[#EDEDED]'
              }`}
            >
              {m}M
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 grid grid-cols-3 gap-2">
        {(['quiet', 'gentle', 'strict'] as const).map((mode) => (
          <button
            key={mode}
            type="button"
            onClick={() => setGuardrail(mode)}
            className={`py-2 px-2 text-center font-mono text-[9px] tracking-[0.12em] uppercase border transition-colors cursor-pointer ${
              guardrail === mode
                ? 'border-[#A89BFF]/70 text-[#A89BFF] bg-[#A89BFF]/10'
                : 'border-[#262626] text-[#888888] hover:text-[#EDEDED]'
            }`}
          >
            {mode}
          </button>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setRunning((r) => !r)}
          className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 border border-[#A89BFF]/55 bg-[#A89BFF]/12 text-[#EDEDED] font-mono text-[10px] tracking-[0.14em] uppercase hover:bg-[#A89BFF]/20 transition-colors cursor-pointer"
        >
          {running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          <span>{running ? 'Pause Window' : 'Begin Session'}</span>
        </button>
        <button
          type="button"
          aria-label="Reset focus timer"
          onClick={() => selectDuration(durationMin)}
          className="w-10 h-10 grid place-items-center border border-[#2C2C34] text-[#999999] hover:text-[#EDEDED] hover:border-white/40 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};

export const VitalisInteractiveAtlas: React.FC<{ onIntensityChange?: (v: number) => void }> = ({
  onIntensityChange,
}) => {
  const [rhythm, setRhythm] = useState({
    morning: 58,
    midday: 78,
    evening: 64,
  });

  const avg = Math.round((rhythm.morning + rhythm.midday + rhythm.evening) / 3);

  useEffect(() => {
    onIntensityChange?.(0.25 + (avg / 100) * 0.75);
  }, [avg, onIntensityChange]);

  const updateKey = (key: keyof typeof rhythm, val: number) => {
    setRhythm((prev) => ({ ...prev, [key]: val }));
  };

  return (
    <div
      onPointerMove={handleSpotlightMove}
      onPointerLeave={handleSpotlightLeave}
      className="card-spotlight border border-[#DFA16F]/28 rounded-[4px] bg-gradient-to-br from-[#191512] via-[#13100E] to-[#0B0A09] p-6 sm:p-7"
    >
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-4 mb-6">
        <span className="font-mono text-[9px] tracking-[0.16em] uppercase text-[#8C7C70]">
          VITALIS / DAILY RHYTHM
        </span>
        <span className="font-mono text-[9px] tracking-[0.16em] uppercase text-[#DFA16F]">
          BALANCE INDEX {avg}%
        </span>
      </div>

      <div className="space-y-5">
        {([
          { key: 'morning', label: 'Morning nourishment' },
          { key: 'midday', label: 'Midday energy & protein' },
          { key: 'evening', label: 'Evening recovery' },
        ] as const).map((item) => {
          const val = rhythm[item.key];
          return (
            <div key={item.key} className="space-y-2">
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-[#DED6CF]">{item.label}</span>
                <span className="font-mono text-[10px] text-[#DFA16F] tabular-nums">{val}%</span>
              </div>
              <input
                type="range"
                min={15}
                max={100}
                value={val}
                aria-label={item.label}
                onChange={(e) => updateKey(item.key, Number(e.target.value))}
                className="w-full accent-[#DFA16F] cursor-pointer"
              />
            </div>
          );
        })}
      </div>

      <div className="mt-6 pt-4 border-t border-[#2E2722] flex items-center justify-between font-mono text-[9px] tracking-[0.16em] uppercase text-[#8C7C70]">
        <span>CAPTURE LIGHTLY</span>
        <span>NOTICE PATTERNS</span>
        <span className="text-[#DFA16F]">ADJUST</span>
      </div>
    </div>
  );
};

export const ProductSimulator: React.FC<SimulatorProps> = ({ productId, onIntensityChange }) => {
  if (productId === 'amp') {
    return <AmpInteractiveConsole onIntensityChange={onIntensityChange} />;
  }
  if (productId === 'zenith') {
    return <ZenithInteractiveStage onIntensityChange={onIntensityChange} />;
  }
  return <VitalisInteractiveAtlas onIntensityChange={onIntensityChange} />;
};
