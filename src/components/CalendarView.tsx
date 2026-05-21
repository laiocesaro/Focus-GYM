import React, { useState } from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, CheckCircle2, Dumbbell, Award, Plus, Trash2, Edit2 } from 'lucide-react';
import { WorkoutLog } from '../types';

interface CalendarViewProps {
  logs: WorkoutLog[];
  onSaveLog: (log: WorkoutLog) => void;
  onDeleteLog: (date: string) => void;
}

const MUSCLE_GROUPS = [
  { name: 'Peito', color: 'bg-lime-400/10 text-lime-400 border-lime-400/20 font-bold' },
  { name: 'Costas', color: 'bg-neutral-850 text-neutral-300 border-neutral-700 font-bold' },
  { name: 'Pernas', color: 'bg-lime-400/10 text-lime-400 border-lime-400/20 font-bold' },
  { name: 'Ombros', color: 'bg-neutral-850 text-neutral-300 border-neutral-700 font-bold' },
  { name: 'Braços', color: 'bg-lime-400/10 text-lime-400 border-lime-400/20 font-bold' },
  { name: 'Abdômen', color: 'bg-neutral-850 text-neutral-300 border-neutral-700 font-bold' },
  { name: 'Cardio', color: 'bg-lime-400/10 text-lime-400 border-lime-400/20 font-bold' },
];

export default function CalendarView({ logs, onSaveLog, onDeleteLog }: CalendarViewProps) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [isEditing, setIsEditing] = useState(false);

  // Form State
  const [selectedMuscleGroups, setSelectedMuscleGroups] = useState<string[]>([]);
  const [notes, setNotes] = useState('');
  const [weight, setWeight] = useState<number | ''>('');
  const [duration, setDuration] = useState<number | ''>('');

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayIndex = new Date(year, month, 1).getDay();

  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const emptyDays = Array.from({ length: firstDayIndex === 0 ? 6 : firstDayIndex - 1 }); // Start week day in Monday

  const monthNames = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
  ];

  // Find log for date
  const getLogForDate = (dateStr: string) => {
    return logs.find(log => log.date === dateStr);
  };

  const handleDayClick = (day: number) => {
    const formattedMonth = String(month + 1).padStart(2, '0');
    const formattedDay = String(day).padStart(2, '0');
    const dateStr = `${year}-${formattedMonth}-${formattedDay}`;
    setSelectedDate(dateStr);
    
    const existingLog = getLogForDate(dateStr);
    if (existingLog) {
      setSelectedMuscleGroups(existingLog.muscleGroups);
      setNotes(existingLog.notes || '');
      setWeight(existingLog.weightKg || '');
      setDuration(existingLog.durationMinutes || '');
      setIsEditing(true);
    } else {
      setSelectedMuscleGroups([]);
      setNotes('');
      setWeight('');
      setDuration('');
      setIsEditing(true);
    }
  };

  const handleToggleMuscle = (muscle: string) => {
    if (selectedMuscleGroups.includes(muscle)) {
      setSelectedMuscleGroups(selectedMuscleGroups.filter(m => m !== muscle));
    } else {
      setSelectedMuscleGroups([...selectedMuscleGroups, muscle]);
    }
  };

  const handleSave = () => {
    if (selectedMuscleGroups.length === 0) return;
    onSaveLog({
      date: selectedDate,
      muscleGroups: selectedMuscleGroups,
      notes,
      weightKg: weight !== '' ? Number(weight) : undefined,
      durationMinutes: duration !== '' ? Number(duration) : undefined,
      completed: true
    });
    setIsEditing(false);
  };

  const handleDelete = () => {
    onDeleteLog(selectedDate);
    setIsEditing(false);
    setSelectedMuscleGroups([]);
    setNotes('');
    setWeight('');
    setDuration('');
  };

  const selectedLog = getLogForDate(selectedDate);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="calendar-view-container">
      {/* Calendar Area */}
      <div className="lg:col-span-7 bg-[#160d28]/90 border border-violet-500/20 rounded-2xl p-6 backdrop-blur-md" id="calendar-panel">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-violet-500/10 rounded-lg text-violet-400">
              <CalendarIcon size={20} />
            </div>
            <h2 className="text-xl font-bold text-white tracking-tight">
              {monthNames[month]} <span className="font-mono text-xs text-violet-400 font-normal px-2 py-0.5 rounded-full bg-violet-400/10 ml-2">{year}</span>
            </h2>
          </div>
          <div className="flex gap-1.5">
            <button
              onClick={handlePrevMonth}
              className="p-1 px-2.5 rounded-lg bg-violet-950/40 hover:bg-violet-900/40 text-violet-200 border border-violet-500/10 transition-all font-semibold"
              title="Mês Anterior"
              id="prev-month-btn"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={handleNextMonth}
              className="p-1 px-2.5 rounded-lg bg-violet-950/40 hover:bg-violet-900/40 text-violet-200 border border-violet-500/10 transition-all font-semibold"
              title="Próximo Mês"
              id="next-month-btn"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Days of week */}
        <div className="grid grid-cols-7 gap-1 text-center text-xs font-mono font-bold text-neutral-500 mb-3">
          <div>SEG</div>
          <div>TER</div>
          <div>QUA</div>
          <div>QUI</div>
          <div>SEX</div>
          <div>SÁB</div>
          <div>DOM</div>
        </div>

        {/* Month grid */}
        <div className="grid grid-cols-7 gap-1 select-none">
          {emptyDays.map((_, i) => (
            <div key={`empty-${i}`} className="aspect-square opacity-0" />
          ))}
          {days.map(day => {
            const formattedMonth = String(month + 1).padStart(2, '0');
            const formattedDay = String(day).padStart(2, '0');
            const dateStr = `${year}-${formattedMonth}-${formattedDay}`;
            const log = getLogForDate(dateStr);
            const isSelected = selectedDate === dateStr;
            const isToday = new Date().toISOString().split('T')[0] === dateStr;

            return (
              <button
                key={day}
                onClick={() => handleDayClick(day)}
                id={`calendar-day-${day}`}
                className={`aspect-square relative flex flex-col justify-between p-1.5 rounded-xl border text-left transition-all ${
                  isSelected
                    ? 'bg-lime-400 text-black border-lime-300 shadow-[0_0_12px_rgba(163,230,53,0.355)]'
                    : log
                    ? 'bg-lime-400/10 border-lime-400/30 hover:border-lime-400/60 hover:bg-lime-400/20 text-lime-100'
                    : isToday
                    ? 'bg-neutral-800 border-lime-400 hover:bg-[#1a1a1a] hover:border-lime-300 text-white'
                    : 'bg-neutral-950 border-neutral-900 hover:border-neutral-700 hover:bg-neutral-850 text-neutral-400'
                }`}
              >
                <div className="flex justify-between items-center w-full">
                  <span className={`font-mono text-sm font-bold ${isToday ? 'text-lime-400' : ''} ${isSelected ? 'text-black' : ''}`}>
                    {day}
                  </span>
                  {log && (
                    <Award size={12} className={isSelected ? 'text-black' : 'text-lime-400'} />
                  )}
                </div>

                {/* Micro indicators for muscle groups */}
                {log && log.muscleGroups && (
                  <div className="flex flex-wrap gap-0.5 mt-auto max-h-[22px] overflow-hidden">
                    {log.muscleGroups.slice(0, 3).map((m, idx) => (
                      <span
                        key={idx}
                        className={`w-1.5 h-1.5 rounded-full ${isSelected ? 'bg-black' : 'bg-lime-400'}`}
                        title={m}
                      />
                    ))}
                    {log.muscleGroups.length > 3 && (
                      <span className={`text-[8px] leading-3 font-bold font-mono ${isSelected ? 'text-black' : 'text-lime-300'}`}>+</span>
                    )}
                  </div>
                )}
              </button>
            );
          })}
        </div>
        
        <div className="mt-5 pt-4 border-t border-neutral-800 flex flex-wrap gap-x-4 gap-y-2 text-xs font-mono text-neutral-400">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded bg-lime-400 border border-lime-300 inline-block" />
            <span>Selecionado</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded bg-lime-400/10 border border-lime-400/30 inline-block" />
            <span>Dia Treinado</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded bg-neutral-800 border border-lime-400 inline-block" />
            <span>Hoje</span>
          </div>
        </div>
      </div>

      {/* Editor & Log Info Detail Area */}
      <div className="lg:col-span-5 flex flex-col gap-6" id="log-details-panel">
        {!isEditing ? (
          <div className="bg-neutral-900 border border-neutral-800 rounded-3xl p-6 backdrop-blur-md flex-1 flex flex-col">
            <div className="flex justify-between items-start mb-6">
              <div>
                <span className="text-[11px] font-sans text-lime-400 bg-lime-400/10 px-2.5 py-1 rounded-full border border-lime-400/20 font-bold uppercase tracking-wider">
                  Registro de Treino
                </span>
                <h3 className="text-xl font-black text-white uppercase italic mt-2">
                  {selectedDate.split('-').reverse().join('/')}
                </h3>
              </div>

              {selectedLog ? (
                <button
                  onClick={() => {
                    setSelectedMuscleGroups(selectedLog.muscleGroups);
                    setNotes(selectedLog.notes || '');
                    setWeight(selectedLog.weightKg || '');
                    setDuration(selectedLog.durationMinutes || '');
                    setIsEditing(true);
                  }}
                  id="edit-log-btn"
                  className="p-2 bg-neutral-800 border border-neutral-700 text-neutral-300 hover:text-white rounded-xl transition-all cursor-pointer font-bold"
                >
                  <Edit2 size={16} />
                </button>
              ) : (
                <button
                  onClick={() => setIsEditing(true)}
                  id="add-log-btn"
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-lime-400 hover:bg-lime-300 text-black rounded-xl text-xs font-black uppercase italic shadow-[0_0_12px_rgba(163,230,53,0.3)] transition-all cursor-pointer"
                >
                  <Plus size={14} /> Logar Treino
                </button>
              )}
            </div>

            {selectedLog ? (
              <div className="space-y-5 flex-1 flex flex-col justify-between" id="logged-day-detail">
                <div className="space-y-5">
                  <div className="flex items-center gap-2.5 bg-neutral-850 p-4 rounded-xl border border-neutral-800">
                    <CheckCircle2 className="text-lime-400 shrink-0" size={24} />
                    <div>
                      <h4 className="text-sm font-bold text-slate-100">Presença Confirmada!</h4>
                      <p className="text-xs text-neutral-400">Você treinou neste dia. Parabéns pelo foco!</p>
                    </div>
                  </div>

                  <div>
                    <h5 className="text-[11px] font-sans font-bold text-lime-400 mb-2 uppercase">Grupos Musculares</h5>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedLog.muscleGroups.map((muscle) => {
                        const style = MUSCLE_GROUPS.find(g => g.name === muscle)?.color || 'bg-lime-400/10 text-lime-400';
                        return (
                          <span key={muscle} className={`text-xs px-2.5 py-1 rounded-lg border ${style}`}>
                            {muscle}
                          </span>
                        );
                      })}
                    </div>
                  </div>

                  {(selectedLog.weightKg || selectedLog.durationMinutes) && (
                    <div className="grid grid-cols-2 gap-3 font-mono">
                      {selectedLog.weightKg && (
                        <div className="bg-neutral-800 p-3 rounded-xl border border-neutral-750">
                          <span className="text-[10px] text-lime-400 font-bold block mb-0.5">PESO</span>
                          <span className="text-lg font-bold text-white leading-none">{selectedLog.weightKg} kg</span>
                        </div>
                      )}
                      {selectedLog.durationMinutes && (
                        <div className="bg-neutral-800 p-3 rounded-xl border border-neutral-750">
                          <span className="text-[10px] text-lime-400 font-bold block mb-0.5">DURAÇÃO</span>
                          <span className="text-lg font-bold text-white leading-none">{selectedLog.durationMinutes} min</span>
                        </div>
                      )}
                    </div>
                  )}

                  {selectedLog.notes && (
                    <div>
                      <h5 className="text-[11px] font-sans font-bold text-lime-400 mb-1 uppercase">Anotações do Treino</h5>
                      <div className="bg-neutral-850 border border-neutral-800 p-3 rounded-xl text-xs text-neutral-300 italic leading-relaxed">
                        &ldquo;{selectedLog.notes}&rdquo;
                      </div>
                    </div>
                  )}
                </div>

                <div className="pt-4 mt-auto border-t border-neutral-800">
                  <button
                    onClick={handleDelete}
                    id="delete-log-btn"
                    className="w-full flex items-center justify-center gap-1.5 px-4 py-2.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 rounded-xl text-xs font-bold transition-all cursor-pointer"
                  >
                    <Trash2 size={14} /> Excluir Registro
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-8 border border-dashed border-neutral-800 rounded-3xl bg-neutral-950/40">
                <Dumbbell size={36} className="text-neutral-700 mb-3" />
                <h4 className="text-sm font-bold text-neutral-400">Nenhum treino registrado</h4>
                <p className="text-xs text-neutral-500 max-w-[200px] mt-1">
                  Clique para adicionar grupos musculares e acompanhar o seu progresso neste dia!
                </p>
                <button
                  onClick={() => setIsEditing(true)}
                  id="add-log-empty-btn"
                  className="mt-4 px-4 py-2 bg-neutral-800 hover:bg-neutral-750 text-neutral-300 border border-neutral-700 rounded-xl text-xs font-bold transition-all cursor-pointer"
                >
                  Logar Treino Agora
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="bg-neutral-900 border border-neutral-800 rounded-3xl p-6 backdrop-blur-md flex-1 flex flex-col justify-between animate-fade-in" id="edit-log-container">
            <div className="space-y-5">
              <div>
                <span className="text-[11px] font-mono text-lime-400 bg-lime-400/10 px-2.5 py-1 rounded-full border border-lime-400/20 font-black uppercase tracking-wider">
                  {selectedLog ? 'Editar Registro' : 'Novo Registro'}
                </span>
                <h3 className="text-xl font-bold text-white mt-2">
                  {selectedDate.split('-').reverse().join('/')}
                </h3>
              </div>

              {/* Muscle selection */}
              <div>
                <label className="text-xs font-sans font-bold text-lime-400 block mb-2 uppercase">
                  Grupo Muscular Treinado <span className="text-red-500">*</span>
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {MUSCLE_GROUPS.map((muscle) => {
                    const isSelected = selectedMuscleGroups.includes(muscle.name);
                    return (
                      <button
                        key={muscle.name}
                        onClick={() => handleToggleMuscle(muscle.name)}
                        className={`text-xs px-2.5 py-1.5 rounded-lg border transition-all cursor-pointer font-bold ${
                          isSelected
                            ? 'bg-lime-400 border-lime-300 text-black shadow-[0_0_8px_rgba(163,230,53,0.25)]'
                            : 'bg-neutral-850 border-neutral-800 text-neutral-400 hover:border-neutral-700'
                        }`}
                      >
                        {muscle.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Input details */}
              <div className="grid grid-cols-2 gap-3 font-mono">
                <div>
                  <label className="text-[10px] uppercase text-neutral-400 font-bold block mb-1">Duração (min)</label>
                  <input
                    type="number"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value !== '' ? Number(e.target.value) : '')}
                    className="w-full bg-neutral-850 border border-neutral-800 hover:border-neutral-750 focus:border-lime-400 focus:outline-none p-2.5 rounded-xl text-white text-xs text-center transition-all"
                    placeholder="Ex: 45"
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase text-neutral-400 font-bold block mb-1">Peso Corporal (kg)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value !== '' ? Number(e.target.value) : '')}
                    className="w-full bg-neutral-850 border border-neutral-800 hover:border-neutral-750 focus:border-lime-400 focus:outline-none p-2.5 rounded-xl text-white text-xs text-center transition-all"
                    placeholder="Ex: 82.5"
                  />
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="text-xs font-sans font-bold text-neutral-400 block mb-1 uppercase">Anotações / Descrição</label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full h-24 bg-neutral-850 border border-neutral-800 hover:border-neutral-750 focus:border-lime-400 focus:outline-none p-3 rounded-xl text-white text-xs leading-relaxed transition-all resize-none"
                  placeholder="Escreva detalhes como carga dos exercícios, intensidade, ou como se sentiu no treino..."
                />
              </div>
            </div>

            <div className="flex gap-2 pt-4 mt-6 border-t border-neutral-800">
              <button
                onClick={() => setIsEditing(false)}
                className="flex-1 px-4 py-2 bg-neutral-800 hover:bg-neutral-750 border border-neutral-700 text-neutral-300 rounded-xl text-xs font-bold transition-all cursor-pointer"
              >
                Cancelar
              </button>
              <button
                onClick={handleSave}
                disabled={selectedMuscleGroups.length === 0}
                className="flex-1 px-4 py-2 bg-lime-400 disabled:bg-neutral-800 disabled:text-neutral-600 border border-lime-300 text-black rounded-xl text-xs font-black uppercase italic transition-all cursor-pointer shadow-[0_0_12px_rgba(163,230,53,0.3)]"
              >
                Salvar Treino
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
