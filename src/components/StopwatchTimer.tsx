import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Timer, Plus, Minus, Volume2, VolumeX, Eye, Flame } from 'lucide-react';

interface StopwatchTimerProps {
  onAddWorkoutMinutes?: (minutes: number) => void;
}

export default function StopwatchTimer({ onAddWorkoutMinutes }: StopwatchTimerProps) {
  const [activeTab, setActiveTab] = useState<'stopwatch' | 'rest'>('rest');
  
  // Stopwatch state
  const [swTime, setSwTime] = useState(0); // in milliseconds
  const [swIsRunning, setSwIsRunning] = useState(false);
  const swRef = useRef<NodeJS.Timeout | null>(null);

  // Rest Timer state
  const [restDuration, setRestDuration] = useState(60); // total starting rest duration in seconds
  const [restTimeLeft, setRestTimeLeft] = useState(60); // countdown state
  const [restIsRunning, setRestIsRunning] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const restRef = useRef<NodeJS.Timeout | null>(null);

  // Set counter state
  const [setsCompleted, setSetsCompleted] = useState(0);
  const [targetSets, setTargetSets] = useState(4);

  // Audio helper (Standard web audio synth to avoid loading audio files)
  const playBeep = (frequency: number, duration: number) => {
    if (!soundEnabled) return;
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioCtx.destination);

      oscillator.type = 'sine';
      oscillator.frequency.value = frequency;
      gainNode.gain.setValueAtTime(0.3, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.00001, audioCtx.currentTime + duration);

      oscillator.start();
      oscillator.stop(audioCtx.currentTime + duration);
    } catch (e) {
      console.warn("Audio Context not allowed or failed to build:", e);
    }
  };

  // --- STOPWATCH LOGIC ---
  useEffect(() => {
    if (swIsRunning) {
      const startTime = Date.now() - swTime;
      swRef.current = setInterval(() => {
        setSwTime(Date.now() - startTime);
      }, 10);
    } else {
      if (swRef.current) clearInterval(swRef.current);
    }
    return () => {
      if (swRef.current) clearInterval(swRef.current);
    };
  }, [swIsRunning]);

  const handleSwStartPause = () => setSwIsRunning(!swIsRunning);
  const handleSwReset = () => {
    setSwIsRunning(false);
    setSwTime(0);
  };

  const formatSwTime = (ms: number) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    const centiseconds = Math.floor((ms % 1000) / 10);
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}.${String(centiseconds).padStart(2, '0')}`;
  };

  // --- REST TIMER LOGIC ---
  useEffect(() => {
    if (restIsRunning && restTimeLeft > 0) {
      restRef.current = setInterval(() => {
        setRestTimeLeft((prev) => {
          if (prev <= 1) {
            // Beep at completion
            playBeep(880, 0.4);
            playBeep(1100, 0.6);
            setRestIsRunning(false);
            return 0;
          }
          if (prev <= 4) {
            // Pre-beeping for countdown
            playBeep(440, 0.1);
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (restRef.current) clearInterval(restRef.current);
    }
    return () => {
      if (restRef.current) clearInterval(restRef.current);
    };
  }, [restIsRunning, restTimeLeft]);

  const handleRestStartPause = () => {
    if (restTimeLeft === 0) {
      setRestTimeLeft(restDuration);
    }
    setRestIsRunning(!restIsRunning);
  };

  const handleRestReset = () => {
    setRestIsRunning(false);
    setRestTimeLeft(restDuration);
  };

  const selectPredefinedRest = (secs: number) => {
    setRestIsRunning(false);
    setRestDuration(secs);
    setRestTimeLeft(secs);
    playBeep(587.33, 0.1);
  };

  const adjustRest = (amount: number) => {
    const newDuration = Math.max(10, restDuration + amount);
    setRestDuration(newDuration);
    if (!restIsRunning) {
      setRestTimeLeft(newDuration);
    }
  };

  // Percentage for progress ring
  const restPercent = restDuration > 0 ? (restTimeLeft / restDuration) * 100 : 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-6" id="timer-tool-container">
      {/* Timer Display Area */}
      <div className="md:col-span-7 bg-neutral-900 border border-neutral-800 rounded-3xl p-6 flex flex-col justify-between items-center backdrop-blur-md relative overflow-hidden" id="timer-display-box">
        {/* Glow Ambient */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-lime-400/5 rounded-full blur-[80px] pointer-events-none" />

        {/* Top Controls/Tabs */}
        <div className="flex w-full justify-between items-center mb-6 z-10">
          <div className="flex bg-black/45 p-1 rounded-xl border border-neutral-800">
            <button
              onClick={() => setActiveTab('rest')}
              className={`flex items-center gap-1.5 px-4 py-2 text-xs font-black uppercase italic rounded-lg transition-all cursor-pointer ${
                activeTab === 'rest'
                  ? 'bg-lime-400 font-black text-black shadow-md'
                  : 'text-neutral-500 hover:text-neutral-200'
              }`}
            >
              <Timer size={14} /> Descanso
            </button>
            <button
              onClick={() => setActiveTab('stopwatch')}
              className={`flex items-center gap-1.5 px-4 py-2 text-xs font-black uppercase italic rounded-lg transition-all cursor-pointer ${
                activeTab === 'stopwatch'
                  ? 'bg-lime-400 font-black text-black shadow-md'
                  : 'text-neutral-500 hover:text-neutral-200'
              }`}
            >
              <Play size={14} /> Cronômetro
            </button>
          </div>

          <button
            onClick={() => setSoundEnabled(!soundEnabled)}
            className={`p-2 rounded-xl text-xs transition-all border ${
              soundEnabled
                ? 'bg-lime-400/15 border-lime-400/30 text-lime-400'
                : 'bg-neutral-800 border-neutral-700 text-neutral-500'
            }`}
            title={soundEnabled ? "Som Ativado" : "Mudo"}
          >
            {soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
          </button>
        </div>

        {/* Timer Main Content */}
        {activeTab === 'rest' ? (
          <div className="flex flex-col items-center justify-center my-4 w-full z-10" id="rest-view">
            {/* Visual Circular Progress */}
            <div className="relative w-64 h-64 flex items-center justify-center">
              {/* Background Circle */}
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="44"
                  className="stroke-neutral-800"
                  strokeWidth="6"
                  fill="transparent"
                />
                {/* Loader Arc with nice gradient glow */}
                <circle
                  cx="50"
                  cy="50"
                  r="44"
                  className="stroke-lime-400 transition-all duration-1000 ease-linear"
                  strokeLinecap="round"
                  strokeWidth="6"
                  fill="transparent"
                  strokeDasharray={`${2 * Math.PI * 44}`}
                  strokeDashoffset={`${((100 - restPercent) / 100) * (2 * Math.PI * 44)}`}
                />
              </svg>

              {/* Centered Numbers */}
              <div className="absolute text-center">
                <span className="text-5xl font-mono font-black text-white block tracking-tighter drop-shadow-[0_0_15px_rgba(163,230,53,0.3)]">
                  {Math.floor(restTimeLeft / 60)}:{String(restTimeLeft % 60).padStart(2, '0')}
                </span>
                <span className="text-[10px] font-mono font-extrabold text-lime-400 uppercase tracking-widest mt-1 inline-block">
                  {restIsRunning ? 'DESCANSO ATIVO' : restTimeLeft === 0 ? 'FIM DO DESCANSO' : 'EM ESPERA'}
                </span>
              </div>
            </div>

            {/* Rest Modifier Buttons */}
            <div className="flex gap-4 mt-6">
              <button
                onClick={() => adjustRest(-10)}
                className="p-2.5 bg-neutral-850 hover:bg-neutral-800 border border-neutral-700 text-neutral-300 hover:text-white rounded-xl transition-all font-semibold"
              >
                <Minus size={16} />
              </button>
              <span className="text-xs font-mono font-bold text-lime-400 self-center">
                Meta: {restDuration}s
              </span>
              <button
                onClick={() => adjustRest(10)}
                className="p-2.5 bg-neutral-850 hover:bg-neutral-800 border border-neutral-700 text-neutral-300 hover:text-white rounded-xl transition-all font-semibold"
              >
                <Plus size={16} />
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center my-6 w-full z-10" id="stopwatch-view">
            {/* Glowing Big Timer */}
            <div className="py-12 px-6 bg-neutral-850 border border-neutral-800 rounded-3xl w-full text-center max-w-sm mb-4 relative overflow-hidden">
              <span className="text-5xl font-mono font-black text-white drop-shadow-[0_0_12px_rgba(163,230,53,0.35)] block tracking-tight">
                {formatSwTime(swTime)}
              </span>
              <div className="flex justify-center items-center gap-1.5 mt-2">
                <span className="w-1.5 h-1.5 rounded-full bg-lime-400 animate-pulse" />
                <span className="text-[10px] font-mono text-lime-400 uppercase tracking-wider font-bold">Cronometrando Treino</span>
              </div>
            </div>
          </div>
        )}

        {/* Global Control Buttons */}
        <div className="flex gap-3 w-full z-10 mt-2">
          {activeTab === 'rest' ? (
            <>
              <button
                onClick={handleRestReset}
                id="rest-reset-btn"
                className="flex-1 select-none flex items-center justify-center gap-1.5 px-4 py-3 bg-neutral-800 hover:bg-neutral-750 border border-neutral-700 text-neutral-300 hover:text-white rounded-xl text-xs font-extrabold uppercase italic transition-all cursor-pointer"
              >
                <RotateCcw size={14} /> Reiniciar
              </button>
              <button
                onClick={handleRestStartPause}
                id="rest-play-btn"
                className={`flex-1 select-none flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl text-xs font-black uppercase italic transition-all cursor-pointer ${
                  restIsRunning
                    ? 'bg-neutral-200 hover:bg-white text-black shadow-md'
                    : 'bg-lime-400 hover:bg-lime-300 text-black shadow-[0_0_12px_rgba(163,230,53,0.3)]'
                }`}
              >
                {restIsRunning ? <Pause size={14} /> : <Play size={14} />}
                {restIsRunning ? 'Pausar' : 'Iniciar'}
              </button>
            </>
          ) : (
            <>
              <button
                onClick={handleSwReset}
                id="sw-reset-btn"
                className="flex-1 select-none flex items-center justify-center gap-1.5 px-4 py-3 bg-neutral-800 hover:bg-neutral-750 border border-neutral-700 text-neutral-300 hover:text-white rounded-xl text-xs font-extrabold uppercase italic transition-all cursor-pointer"
              >
                <RotateCcw size={14} /> Reiniciar
              </button>
              <button
                onClick={handleSwStartPause}
                id="sw-play-btn"
                className={`flex-1 select-none flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl text-xs font-black uppercase italic transition-all cursor-pointer ${
                  swIsRunning
                    ? 'bg-neutral-200 hover:bg-white text-black shadow-md'
                    : 'bg-lime-400 hover:bg-lime-300 text-black shadow-[0_0_12px_rgba(163,230,53,0.3)]'
                }`}
              >
                {swIsRunning ? <Pause size={14} /> : <Play size={14} />}
                {swIsRunning ? 'Pausar' : 'Iniciar'}
              </button>
            </>
          )}
        </div>
      </div>

      {/* Side tools / Bodybuiling Presets Area */}
      <div className="md:col-span-5 flex flex-col gap-6" id="presets-panel">
        {/* Presets Grid */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-3xl p-6 backdrop-blur-md">
          <h3 className="text-sm font-black text-white flex items-center gap-1.5 mb-4 uppercase italic tracking-wider">
            <Timer size={16} className="text-lime-400" /> Presets de Descanso (Hipertrofia)
          </h3>

          <div className="grid grid-cols-2 gap-2.5">
            {[
              { label: '30s - Cardio / Rápido', val: 30 },
              { label: '45s - Isoladores', val: 45 },
              { label: '60s - Força Média', val: 60 },
              { label: '90s - Carga Elevada', val: 90 },
              { label: '120s - Multiarticulares', val: 120 },
              { label: '180s - Força Máxima', val: 180 },
            ].map((p) => (
              <button
                key={p.val}
                onClick={() => selectPredefinedRest(p.val)}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                  restDuration === p.val
                    ? 'bg-lime-400/10 border-lime-400 text-lime-400 shadow-[0_0_8px_rgba(163,230,53,0.15)] font-bold'
                    : 'bg-neutral-800 border-neutral-700 hover:border-neutral-500 text-neutral-400 hover:text-white'
                }`}
              >
                <div className="text-xs font-mono font-bold">{p.val} segundos</div>
                <div className="text-[10px] text-neutral-500 mt-0.5">{p.label.split('-')[1]}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Set Counter Companion */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-3xl p-6 backdrop-blur-md flex-1 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-black text-white flex items-center gap-1.5 mb-1.5 uppercase italic tracking-wider">
              <Flame size={16} className="text-lime-400" /> Contador de Séries
            </h3>
            <p className="text-xs text-neutral-400 leading-normal">
              Acompanhe as séries do exercício atual. Quando chegar ao objetivo, passe para o próximo exercício!
            </p>

            <div className="flex justify-center items-center my-6 gap-6" id="series-counter-box">
              <button 
                onClick={() => setSetsCompleted(Math.max(0, setsCompleted - 1))}
                className="w-10 h-10 flex items-center justify-center bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 text-white rounded-xl transition-all"
              >
                <Minus size={16} />
              </button>

              <div className="text-center">
                <div className="text-3xl font-mono font-black text-white leading-none">
                  {setsCompleted} <span className="text-neutral-600 text-xl">/</span> {targetSets}
                </div>
                <span className="text-[10px] text-lime-400 font-sans font-black uppercase tracking-wider italic mt-1 inline-block">
                  Séries Concluídas
                </span>
              </div>

              <button 
                onClick={() => {
                  const val = setsCompleted + 1;
                  setSetsCompleted(val);
                  playBeep(440, 0.08);
                  if (val === targetSets) {
                    // Trigger sound complete
                    setTimeout(() => {
                      playBeep(523.25, 0.15);
                      playBeep(659.25, 0.15);
                      playBeep(783.99, 0.3);
                    }, 120);
                  }
                }}
                className="w-10 h-10 flex items-center justify-center bg-lime-400 hover:bg-lime-300 text-black rounded-xl transition-all shadow-[0_0_8px_rgba(163,230,53,0.25)]"
              >
                <Plus size={16} />
              </button>
            </div>
          </div>

          <div className="pt-4 border-t border-neutral-800 flex items-center justify-between">
            <span className="text-xs text-neutral-400 font-sans font-bold uppercase italic tracking-wide">Meta de séries:</span>
            <div className="flex items-center gap-1">
              {[3, 4, 5, 6].map(num => (
                <button
                  key={num}
                  onClick={() => setTargetSets(num)}
                  className={`w-7 h-7 flex items-center justify-center text-xs font-mono font-bold rounded-lg border transition-all cursor-pointer ${
                    targetSets === num
                      ? 'bg-lime-400 border-lime-300 text-black'
                      : 'bg-neutral-800 border-neutral-700 text-neutral-400 hover:border-neutral-500'
                  }`}
                >
                  {num}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
