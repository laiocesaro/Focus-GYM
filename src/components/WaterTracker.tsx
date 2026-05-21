import React, { useState } from 'react';
import { Droplet, Plus, Trash2, Shield, Flame, RotateCcw } from 'lucide-react';

export default function WaterTracker() {
  const [waterLimit, setWaterLimit] = useState(3500); // 3.5 liters standard for intense working out
  const [waterDrunk, setWaterDrunk] = useState(1500); // initial simulator drunk
  const [logs, setLogs] = useState<{ id: string; amount: number; time: string }[]>([
    { id: 'w1', amount: 500, time: '08:15' },
    { id: 'w2', amount: 500, time: '12:30' },
    { id: 'w3', amount: 500, time: '15:45' },
  ]);

  const handleAddWater = (amount: number) => {
    const timeNow = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    const newLog = {
      id: `water-${Date.now()}`,
      amount,
      time: timeNow
    };

    setWaterDrunk(prev => Math.min(6000, prev + amount));
    setLogs([newLog, ...logs]);
  };

  const handleResetWater = () => {
    if (confirm('Deseja zerar a água bebida hoje?')) {
      setWaterDrunk(0);
      setLogs([]);
    }
  };

  const handleRemoveLog = (id: string, amount: number) => {
    setLogs(logs.filter(l => l.id !== id));
    setWaterDrunk(prev => Math.max(0, prev - amount));
  };

  const percent = Math.min(100, Math.round((waterDrunk / waterLimit) * 100));

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-6" id="water-tracker-container">
      {/* Visual Cup hydration level */}
      <div className="md:col-span-7 bg-neutral-900 border border-neutral-800 rounded-3xl p-6 flex flex-col justify-between items-center backdrop-blur-md relative overflow-hidden" id="liquid-cup-panel">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-lime-400/5 rounded-full blur-[80px] pointer-events-none" />

        <div className="w-full flex justify-between items-start mb-4 z-10">
          <div>
            <span className="text-[10px] font-mono font-bold text-lime-400 uppercase tracking-widest bg-lime-400/10 border border-lime-400/20 px-2.5 py-1 rounded-full">
              HYDRATION ENGINE
            </span>
            <h2 className="text-lg font-black text-white uppercase italic tracking-tight mt-2.5">Hidratação do Atleta</h2>
          </div>
          <button
            onClick={handleResetWater}
            className="p-2 cursor-pointer bg-neutral-800 text-neutral-400 hover:text-red-400 hover:bg-neutral-750/90 rounded-xl transition-all border border-neutral-700"
            title="Resetar Água"
          >
            <RotateCcw size={15} />
          </button>
        </div>

        {/* Dynamic Beaker container */}
        <div className="my-6 relative w-48 aspect-[3/4] bg-black/40 border-2 border-neutral-800 rounded-b-3xl rounded-t-lg flex items-end overflow-hidden shadow-sm">
          {/* Water level fill */}
          <div
            className="w-full bg-gradient-to-t from-lime-600 to-lime-350 transition-all duration-700 relative shadow-[0_0_20px_rgba(163,230,53,0.3)]"
            style={{ height: `${percent}%` }}
          >
            {/* Water wave effect inside beaker */}
            <div className="absolute -top-1 left-0 w-full h-1 bg-lime-200 opacity-65 animate-pulse" />
          </div>

          {/* Liquid content indicator text overlay */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center z-10 bg-black/10 select-none">
            <span className="text-3xl font-mono font-black text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
              {(waterDrunk / 1000).toFixed(2)}L
            </span>
            <span className="text-[10px] font-mono font-bold text-lime-400 tracking-wider mt-1 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
              META: {(waterLimit / 1000).toFixed(1)}L ({percent}%)
            </span>
          </div>
        </div>

        {/* Presets adders */}
        <div className="grid grid-cols-3 gap-2.5 w-full z-10 mt-2">
          {[
            { amount: 250, label: 'Copo', key: 'copo' },
            { amount: 500, label: 'Garrafa', key: 'garrafe' },
            { amount: 1000, label: 'Shaker', key: 'shaker' }
          ].map((item) => (
            <button
              key={item.key}
              onClick={() => handleAddWater(item.amount)}
              className="py-3 px-1 hover:-translate-y-0.5 cursor-pointer bg-neutral-850 hover:bg-neutral-800 border border-neutral-800 hover:border-neutral-700 text-white rounded-xl transition-all self-center text-center"
            >
              <Droplet size={14} className="text-lime-400 mx-auto mb-1.5 animate-bounce" />
              <div className="text-xs font-mono font-bold">+{item.amount} ml</div>
              <div className="text-[9px] text-lime-400 uppercase font-mono font-extrabold mt-0.5">{item.label}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Settings list logs */}
      <div className="md:col-span-5 flex flex-col gap-5" id="water-info-panel">
        <div className="bg-neutral-900 border border-neutral-800 rounded-3xl p-6 backdrop-blur-md">
          <h3 className="text-xs font-extrabold text-white flex items-center gap-1.5 mb-2.5 uppercase font-sans tracking-wider italic">
            ⚙️ Ajustar Limite
          </h3>
          <div className="flex gap-2">
            <input
              type="number"
              step="100"
              value={waterLimit}
              onChange={(e) => setWaterLimit(Math.max(1000, Number(e.target.value)))}
              className="flex-1 bg-neutral-850 border border-neutral-800 focus:border-lime-400 focus:outline-none p-2.5 rounded-xl text-white text-xs font-mono text-center font-bold"
              placeholder="3500 ml"
            />
            <span className="text-xs text-neutral-400 font-sans font-extrabold uppercase italic self-center">ml diários</span>
          </div>
        </div>

        {/* Drink log list */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-3xl p-6 backdrop-blur-md flex-1 flex flex-col justify-between">
          <div>
            <h4 className="text-xs font-black text-white uppercase tracking-widest font-sans italic mb-3">
              Histórico de Hidratação
            </h4>

            <div className="space-y-2 max-h-[180px] overflow-y-auto pr-1">
              {logs.length === 0 ? (
                <div className="text-center p-6 text-xs text-neutral-500">
                  Nenhum registro de água hoje. Comece a beber!
                </div>
              ) : (
                logs.map((log) => (
                  <div
                    key={log.id}
                    className="flex justify-between items-center p-2.5 bg-neutral-950 border border-neutral-900 rounded-xl"
                  >
                    <div className="flex items-center gap-2">
                      <Droplet size={14} className="text-lime-400" />
                      <span className="text-xs font-bold text-white font-mono">+{log.amount}ml</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-neutral-500 font-mono">{log.time}</span>
                      <button
                        onClick={() => handleRemoveLog(log.id, log.amount)}
                        className="text-neutral-500 hover:text-red-400 p-1 rounded-md transition-all cursor-pointer"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="pt-4 border-t border-neutral-800 flex items-center gap-2 text-[10px] text-neutral-400 font-sans">
            <Shield size={14} className="text-lime-400 shrink-0" />
            <span>A ingestão hídrica é chave para evitar lesões e melhorar o rendimento dos treinos.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
