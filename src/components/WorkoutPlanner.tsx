import React, { useState } from 'react';
import { Dumbbell, Plus, Trash2, CheckCircle, Flame, CheckSquare, Square, RefreshCcw, Sparkles } from 'lucide-react';
import { ActiveWorkout } from '../types';

interface WorkoutPlannerProps {
  onLogWorkoutMinutes: (minutes: number, muscleGroups: string[], notes: string) => void;
}

const PRESET_WORKOUTS: ActiveWorkout[] = [
  {
    id: 'preset-push',
    name: 'Treino A - Peito, Ombros & Tríceps (Empurrar)',
    exercises: [
      {
        id: 'p1',
        name: 'Supino Reto Barra',
        sets: [
          { reps: 10, weight: 60, completed: false },
          { reps: 10, weight: 70, completed: false },
          { reps: 8, weight: 80, completed: false },
          { reps: 6, weight: 85, completed: false },
        ]
      },
      {
        id: 'p2',
        name: 'Supino Inclinado Halteres',
        sets: [
          { reps: 10, weight: 26, completed: false },
          { reps: 10, weight: 28, completed: false },
          { reps: 10, weight: 30, completed: false },
        ]
      },
      {
        id: 'p3',
        name: 'Desenvolvimento Militar Ombros',
        sets: [
          { reps: 12, weight: 16, completed: false },
          { reps: 10, weight: 18, completed: false },
          { reps: 8, weight: 20, completed: false },
        ]
      },
      {
        id: 'p4',
        name: 'Tríceps Polia / Corda',
        sets: [
          { reps: 15, weight: 25, completed: false },
          { reps: 12, weight: 30, completed: false },
          { reps: 10, weight: 35, completed: false },
        ]
      }
    ]
  },
  {
    id: 'preset-pull',
    name: 'Treino B - Costas, Bíceps & Posterior (Puxar)',
    exercises: [
      {
        id: 'pl1',
        name: 'Puxada Romana no Pulley',
        sets: [
          { reps: 12, weight: 50, completed: false },
          { reps: 10, weight: 60, completed: false },
          { reps: 10, weight: 65, completed: false },
          { reps: 8, weight: 70, completed: false },
        ]
      },
      {
        id: 'pl2',
        name: 'Remada Curvada com Barra',
        sets: [
          { reps: 10, weight: 40, completed: false },
          { reps: 10, weight: 50, completed: false },
          { reps: 8, weight: 55, completed: false },
        ]
      },
      {
        id: 'pl3',
        name: 'Rosca Direta Direta Halteres',
        sets: [
          { reps: 12, weight: 14, completed: false },
          { reps: 10, weight: 16, completed: false },
          { reps: 8, weight: 18, completed: false },
        ]
      },
      {
        id: 'pl4',
        name: 'Encolhimento Halteres Trapezio',
        sets: [
          { reps: 15, weight: 24, completed: false },
          { reps: 15, weight: 26, completed: false },
          { reps: 12, weight: 30, completed: false },
        ]
      }
    ]
  },
  {
    id: 'preset-legs',
    name: 'Treino C - Quadríceps, Isquiotibiais & Panturrilhas',
    exercises: [
      {
        id: 'lg1',
        name: 'Agachamento Livre Barra',
        sets: [
          { reps: 12, weight: 60, completed: false },
          { reps: 10, weight: 80, completed: false },
          { reps: 8, weight: 100, completed: false },
          { reps: 6, weight: 110, completed: false },
        ]
      },
      {
        id: 'lg2',
        name: 'Leg Press 45º',
        sets: [
          { reps: 15, weight: 160, completed: false },
          { reps: 12, weight: 200, completed: false },
          { reps: 10, weight: 240, completed: false },
        ]
      },
      {
        id: 'lg3',
        name: 'Cadeira Extensora',
        sets: [
          { reps: 15, weight: 45, completed: false },
          { reps: 12, weight: 55, completed: false },
          { reps: 10, weight: 65, completed: false },
        ]
      },
      {
        id: 'lg4',
        name: 'Panturrilha em Pé',
        sets: [
          { reps: 20, weight: 50, completed: false },
          { reps: 18, weight: 60, completed: false },
          { reps: 15, weight: 70, completed: false },
        ]
      }
    ]
  }
];

export default function WorkoutPlanner({ onLogWorkoutMinutes }: WorkoutPlannerProps) {
  const [activeWorkout, setActiveWorkout] = useState<ActiveWorkout>(() => {
    // Clone first preset so mutations don't alter the blueprints
    return JSON.parse(JSON.stringify(PRESET_WORKOUTS[0]));
  });

  const [customExerciseName, setCustomExerciseName] = useState('');
  const [logSuccess, setLogSuccess] = useState(false);

  // Load selection
  const handleLoadPreset = (index: number) => {
    setActiveWorkout(JSON.parse(JSON.stringify(PRESET_WORKOUTS[index])));
    setLogSuccess(false);
  };

  // Set checkbox toggle
  const toggleSetComplete = (exId: string, setIdx: number) => {
    const updated = { ...activeWorkout };
    const exercise = updated.exercises.find(e => e.id === exId);
    if (exercise && exercise.sets[setIdx]) {
      exercise.sets[setIdx].completed = !exercise.sets[setIdx].completed;
      setActiveWorkout(updated);
    }
  };

  // Modify set values
  const updateSetValues = (exId: string, setIdx: number, field: 'reps' | 'weight', val: number) => {
    const updated = { ...activeWorkout };
    const exercise = updated.exercises.find(e => e.id === exId);
    if (exercise && exercise.sets[setIdx]) {
      exercise.sets[setIdx][field] = val;
      setActiveWorkout(updated);
    }
  };

  // Add exercise action
  const handleAddCustomExercise = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customExerciseName.trim()) return;

    const newEx = {
      id: `ex-${Date.now()}`,
      name: customExerciseName.trim(),
      sets: [
        { reps: 10, weight: 10, completed: false },
        { reps: 10, weight: 10, completed: false },
        { reps: 10, weight: 10, completed: false },
      ]
    };

    setActiveWorkout({
      ...activeWorkout,
      exercises: [...activeWorkout.exercises, newEx]
    });
    setCustomExerciseName('');
  };

  // Add extra set to workout
  const handleAddSetToExercise = (exId: string) => {
    const updated = { ...activeWorkout };
    const exercise = updated.exercises.find(e => e.id === exId);
    if (exercise) {
      const lastSet = exercise.sets[exercise.sets.length - 1] || { reps: 10, weight: 10, completed: false };
      exercise.sets.push({
        reps: lastSet.reps,
        weight: lastSet.weight,
        completed: false
      });
      setActiveWorkout(updated);
    }
  };

  const handleRemoveExercise = (exId: string) => {
    setActiveWorkout({
      ...activeWorkout,
      exercises: activeWorkout.exercises.filter(e => e.id !== exId)
    });
  };

  // Progress metrics calculation
  const totalSets = activeWorkout.exercises.reduce((acc, ex) => acc + ex.sets.length, 0);
  const completedSets = activeWorkout.exercises.reduce((acc, ex) => acc + ex.sets.filter(s => s.completed).length, 0);
  const completionPercent = totalSets > 0 ? Math.round((completedSets / totalSets) * 100) : 0;

  // Complete work and dispatch log to calendar
  const handleFinishWorkout = () => {
    if (totalSets === 0) return;

    // Deduce muscle group identifiers based on workout name or exercise names
    const muscleGroups: string[] = [];
    const workoutNameLower = activeWorkout.name.toLowerCase();
    
    if (workoutNameLower.includes('peito') || workoutNameLower.includes('empurrar')) {
      muscleGroups.push('Peito', 'Ombros', 'Braços');
    } else if (workoutNameLower.includes('costas') || workoutNameLower.includes('puxar')) {
      muscleGroups.push('Costas', 'Braços');
    } else if (workoutNameLower.includes('perna') || workoutNameLower.includes('coxa')) {
      muscleGroups.push('Pernas');
    } else {
      muscleGroups.push('Geral');
    }

    const avgDuration = Math.round(totalSets * 3.5); // estimate minutes based on sets & rests
    const exerciseSummary = activeWorkout.exercises
      .map(e => `${e.name} (${e.sets.filter(s => s.completed).length}/${e.sets.length} séries)`)
      .slice(0, 3)
      .join(', ');

    onLogWorkoutMinutes(
      avgDuration,
      muscleGroups,
      `Concluiu o treino "${activeWorkout.name}". Exercícios principais: ${exerciseSummary}`
    );

    setLogSuccess(true);
    
    // Smooth scroll page to calendar area or top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="workout-planner-container">
      {/* Set templates and loaded routine loader */}
      <div className="lg:col-span-4 flex flex-col gap-5">
        <div className="bg-neutral-900 border border-neutral-800 rounded-3xl p-6 backdrop-blur-md" id="routines-blueprint-panel">
          <span className="text-[10px] font-mono font-bold text-lime-400 uppercase tracking-widest bg-lime-400/10 border border-lime-400/20 px-2.5 py-1 rounded-full">
            BLUEPRINTS
          </span>
          <h3 className="text-base font-black text-white uppercase italic mt-4 mb-1 flex items-center gap-1.5">
            <Sparkles size={16} className="text-lime-400" /> Presets do Treinador
          </h3>
          <p className="text-xs text-neutral-400 leading-normal mb-4">
            Carregue treinos padrão prontos para otimizar força e volume muscular.
          </p>

          <div className="space-y-2">
            {PRESET_WORKOUTS.map((p, idx) => (
              <button
                key={p.id}
                onClick={() => handleLoadPreset(idx)}
                className={`w-full p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                  activeWorkout.id === p.id
                    ? 'bg-lime-400/10 border-lime-400 shadow-sm text-white'
                    : 'bg-neutral-950 border-neutral-900 hover:border-neutral-750 text-neutral-300 hover:bg-neutral-900/50'
                }`}
              >
                <div className="text-xs font-black truncate uppercase italic tracking-tighter">{p.name}</div>
                <div className="flex gap-4 text-[10px] text-neutral-500 mt-1.5 font-mono font-bold">
                  <span>💪 {p.exercises.length} Exercícios</span>
                  <span>🔥 {p.exercises.reduce((acc, e) => acc + e.sets.length, 0)} Séries</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Quick Add Custom exercise form */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-3xl p-6 backdrop-blur-md">
          <h3 className="text-sm font-black text-white flex items-center gap-1.5 mb-2 uppercase italic tracking-wider">
            <Plus size={16} className="text-lime-400" /> Adicionar Exercício
          </h3>
          <p className="text-xs text-neutral-400 leading-normal mb-3">
            Monte mais atividades ou adicione exercícios específicos à rotina atual.
          </p>

          <form onSubmit={handleAddCustomExercise} className="space-y-3">
            <input
              type="text"
              required
              value={customExerciseName}
              onChange={(e) => setCustomExerciseName(e.target.value)}
              placeholder="Ex: Elevação Lateral Ombros"
              className="w-full bg-neutral-850 border border-neutral-800 hover:border-neutral-700 focus:border-lime-400 focus:outline-none p-3 rounded-xl text-white text-xs transition-all"
            />
            <button
              type="submit"
              className="w-full cursor-pointer py-2 px-4 bg-lime-400 hover:bg-lime-300 text-black rounded-xl text-xs font-black uppercase italic transition-all shadow-md"
            >
              Adicionar Exercício
            </button>
          </form>
        </div>
      </div>

      {/* Routine list detail and checkers */}
      <div className="lg:col-span-8 bg-neutral-900 border border-neutral-800 rounded-3xl p-6 backdrop-blur-md flex flex-col justify-between" id="active-routine-panel">
        <div>
          {/* Top header stats */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-5 border-b border-neutral-800">
            <div>
              <span className="text-[10px] font-mono font-bold text-lime-400 uppercase tracking-widest bg-lime-400/10 border border-lime-400/20 px-2.5 py-1 rounded-full">
                SESSÃO ATIVA
              </span>
              <h2 className="text-lg font-black text-white mt-3 uppercase italic tracking-tighter">{activeWorkout.name}</h2>
            </div>

            {/* Micro circular progress or meter bar */}
            <div className="flex items-center gap-3">
              <div className="text-right font-mono">
                <span className="text-xs text-neutral-500 block uppercase font-bold text-[9px] tracking-wider">CONCLUÍDO</span>
                <span className="text-sm font-black text-white">{completionPercent}%</span>
              </div>
              <div className="w-24 h-2 bg-black/40 rounded-full border border-neutral-800 overflow-hidden relative">
                <div
                  className="bg-lime-400 h-full rounded-full transition-all duration-300"
                  style={{ width: `${completionPercent}%` }}
                />
              </div>
            </div>
          </div>

          {logSuccess && (
            <div className="bg-lime-400/10 border border-lime-400/35 p-4 rounded-3xl mb-6 text-center animate-fade-in" id="workout-log-toast">
              <CheckCircle className="text-lime-400 mx-auto mb-1" size={24} />
              <h4 className="text-sm font-black text-white uppercase italic">Treino salvo com sucesso!</h4>
              <p className="text-xs text-neutral-400 mt-1">
                A presença deste treino foi registrada no seu Calendário e adicionou pontos extras à sua equipe!
              </p>
            </div>
          )}

          {/* Exercises Loop */}
          <div className="space-y-4 max-h-[460px] overflow-y-auto pr-1" id="exercise-checklist">
            {activeWorkout.exercises.length === 0 ? (
              <div className="p-12 text-center text-neutral-500">
                Nenhum exercício na rotina. Cadastre acima!
              </div>
            ) : (
              activeWorkout.exercises.map((ex) => (
                <div key={ex.id} className="p-4 bg-neutral-950 border border-neutral-900 hover:border-neutral-800 rounded-2xl space-y-3">
                  <div className="flex justify-between items-center">
                    <h3 className="text-xs font-bold text-white flex items-center gap-1.5 uppercase tracking-wide italic">
                      <Dumbbell size={14} className="text-lime-400 animate-pulse" /> {ex.name}
                    </h3>
                    <button
                      onClick={() => handleRemoveExercise(ex.id)}
                      className="text-neutral-500 hover:text-red-400 p-1 rounded-lg transition-all"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>

                  {/* Series column headings */}
                  <div className="grid grid-cols-12 gap-2 text-[10px] font-sans uppercase text-neutral-500 font-bold pb-1 text-center">
                    <div className="col-span-2">Série</div>
                    <div className="col-span-4">Carga (kg)</div>
                    <div className="col-span-4">Reps (Objetivo)</div>
                    <div className="col-span-2">Feito</div>
                  </div>

                  {/* Series Checklist rows */}
                  <div className="space-y-1.5" id={`exercise-${ex.id}-sets`}>
                    {ex.sets.map((set, idx) => (
                      <div
                        key={idx}
                        className={`grid grid-cols-12 gap-2 p-1 px-2 items-center rounded-xl border font-mono transition-all ${
                          set.completed
                            ? 'bg-lime-400/10 border-lime-400/25 text-neutral-200'
                            : 'bg-neutral-850 border-neutral-800 text-white'
                        }`}
                      >
                        <div className="col-span-2 text-center text-xs font-bold text-lime-400 italic">
                          #{idx + 1}
                        </div>
                        <div className="col-span-4">
                          <input
                            type="number"
                            value={set.weight}
                            onChange={(e) => updateSetValues(ex.id, idx, 'weight', Number(e.target.value))}
                            className="bg-neutral-900 border border-neutral-800 text-center w-full px-1.5 py-1 text-xs text-white rounded-lg focus:outline-none focus:border-lime-400 font-bold"
                          />
                        </div>
                        <div className="col-span-4">
                          <input
                            type="number"
                            value={set.reps}
                            onChange={(e) => updateSetValues(ex.id, idx, 'reps', Number(e.target.value))}
                            className="bg-neutral-900 border border-neutral-800 text-center w-full px-1.5 py-1 text-xs text-white rounded-lg focus:outline-none focus:border-lime-400 font-bold"
                          />
                        </div>
                        <div className="col-span-2 flex justify-center">
                          <button
                            onClick={() => toggleSetComplete(ex.id, idx)}
                            className="text-neutral-500 hover:text-lime-300 cursor-pointer transition-all p-1"
                          >
                            {set.completed ? (
                              <CheckSquare size={16} className="text-lime-400 fill-lime-400/10" />
                            ) : (
                              <Square size={16} className="text-neutral-600 hover:text-lime-400/50" />
                            )}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={() => handleAddSetToExercise(ex.id)}
                    className="w-full py-1.5 text-[10px] font-black uppercase text-lime-400 bg-neutral-900 border border-dashed border-neutral-800 hover:border-lime-400/35 rounded-xl transition-all"
                  >
                    + Adicionar Nova Série
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Finish current routine action bar */}
        <div className="flex flex-col sm:flex-row gap-3 pt-6 mt-6 border-t border-neutral-800">
          <button
            onClick={() => {
              // Reload back to normal pristine
              setActiveWorkout(JSON.parse(JSON.stringify(PRESET_WORKOUTS[0])));
              setLogSuccess(false);
            }}
            className="flex-1 cursor-pointer flex items-center justify-center gap-1 px-4 py-2.5 bg-neutral-800 hover:bg-neutral-750 border border-neutral-700 text-neutral-300 rounded-xl text-xs font-bold transition-all"
          >
            <RefreshCcw size={14} /> Restaurar Cargas
          </button>
          
          <button
            onClick={handleFinishWorkout}
            disabled={totalSets === 0 || completedSets === 0}
            className="flex-1 cursor-pointer flex items-center justify-center gap-1.5 px-4 py-2.5 bg-lime-400 hover:bg-lime-300 disabled:bg-neutral-850 disabled:opacity-40 disabled:cursor-not-allowed text-black rounded-xl text-xs font-black uppercase italic transition-all shadow-md"
          >
            <CheckCircle size={14} /> Finalizar Treino do Dia
          </button>
        </div>
      </div>
    </div>
  );
}
