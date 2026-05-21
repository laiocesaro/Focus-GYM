import React, { useState, useEffect } from 'react';
import { Dumbbell, Calendar, Timer, Image, Users, Droplet, Trophy, Flame, Target, Sparkles, LogIn, Plus, Zap, Award } from 'lucide-react';
import { WorkoutLog, ProgressPhoto, TeamMember, Achievement } from './types';
import CalendarView from './components/CalendarView';
import StopwatchTimer from './components/StopwatchTimer';
import TeamLeaderboard from './components/TeamLeaderboard';
import ProgressVault from './components/ProgressVault';
import WorkoutPlanner from './components/WorkoutPlanner';
import WaterTracker from './components/WaterTracker';

// Initial Mock Team Data - Gaming "FortDice" Style
const INITIAL_TEAM: TeamMember[] = [
  { id: '1', name: 'Lai Cesaro', avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80', points: 1250, streakDays: 7, lastActive: 'Hoje', isCurrentUser: true },
  { id: '2', name: 'Xyper_Knight', avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80', points: 1450, streakDays: 12, lastActive: 'Hoje', isCurrentUser: false },
  { id: '3', name: 'Nova_Pulse', avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80', points: 1350, streakDays: 9, lastActive: 'Ontem', isCurrentUser: false },
  { id: '4', name: 'Ghost_Snipe', avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80', points: 1120, streakDays: 5, lastActive: 'Há 2 dias', isCurrentUser: false },
  { id: '5', name: 'CyberViper', avatarUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80', points: 950, streakDays: 3, lastActive: 'Há 3 dias', isCurrentUser: false },
  { id: '6', name: 'Noon_Shadow', avatarUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=200&q=80', points: 850, streakDays: 0, lastActive: 'Semana passada', isCurrentUser: false },
];

// Initial Achievements list (Trophy Room)
const INITIAL_ACHIEVEMENTS: Achievement[] = [
  { id: 'ac1', title: 'Fundação de Ferro', description: 'Logou o primeiro treino no calendário.', unlocked: true, icon: 'Dumbbell', points: 50 },
  { id: 'ac2', title: 'Monstro Inabalável', description: 'Complete uma sequência de 5 dias seguidos de treino.', unlocked: true, unlockedAt: '2026-05-18', icon: 'Flame', points: 150 },
  { id: 'ac3', title: 'Paparazzi de Pump', description: 'Adicione uma foto de progresso na galeria oficial.', unlocked: false, icon: 'Image', points: 80 },
  { id: 'ac4', title: 'Líder do Panteão', description: 'Atinja o Top 3 do pódio no ranking do time.', unlocked: true, unlockedAt: '2026-05-20', icon: 'Trophy', points: 200 },
  { id: 'ac5', title: 'Super Hidratado', description: 'Logou o consumo de água completo batendo a meta do atleta.', unlocked: false, icon: 'Droplet', points: 100 },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'workout' | 'calendar' | 'timer' | 'progress' | 'team' | 'water'>('dashboard');

  // Master State (Initialized from LocalStorage if exists)
  const [logs, setLogs] = useState<WorkoutLog[]>(() => {
    const stored = localStorage.getItem('ironsync_logs');
    if (stored) return JSON.parse(stored);
    
    // Default initial historical dummy logs so calendar doesn't open entirely vacant
    const today = new Date().toISOString().split('T')[0];
    const yest = new Date(Date.now() - 86400000).toISOString().split('T')[0];
    const twoDaysAgo = new Date(Date.now() - 172800000).toISOString().split('T')[0];
    const threeDaysAgo = new Date(Date.now() - 259200000).toISOString().split('T')[0];

    return [
      { date: today, muscleGroups: ['Peito', 'Ombros'], notes: 'Supino reto forte, progredi de carga!', weightKg: 82.5, durationMinutes: 60, completed: true },
      { date: yest, muscleGroups: ['Pernas', 'Abdômen'], notes: 'Agachamento com 110kg descendo completo super bem', weightKg: 82.6, durationMinutes: 55, completed: true },
      { date: twoDaysAgo, muscleGroups: ['Costas', 'Braços'], notes: 'Costas super estimulada + pump de bíceps gigante', weightKg: 82.3, durationMinutes: 65, completed: true },
      { date: threeDaysAgo, muscleGroups: ['Cardio'], notes: '25 min de esteira leve + abdominais', weightKg: 82.4, durationMinutes: 30, completed: true },
    ];
  });

  const [photos, setPhotos] = useState<ProgressPhoto[]>(() => {
    const stored = localStorage.getItem('ironsync_photos');
    return stored ? JSON.parse(stored) : [];
  });

  const [team, setTeam] = useState<TeamMember[]>(() => {
    const stored = localStorage.getItem('ironsync_team');
    return stored ? JSON.parse(stored) : INITIAL_TEAM;
  });

  const [achievements, setAchievements] = useState<Achievement[]>(() => {
    const stored = localStorage.getItem('ironsync_achievements');
    return stored ? JSON.parse(stored) : INITIAL_ACHIEVEMENTS;
  });

  // Calculate stats based on logs
  const [gymDaysCount, setGymDaysCount] = useState(0);
  const [streakCount, setStreakCount] = useState(7); // default starting streak

  useEffect(() => {
    // Sync to local storage
    localStorage.setItem('ironsync_logs', JSON.stringify(logs));
    localStorage.setItem('ironsync_photos', JSON.stringify(photos));
    localStorage.setItem('ironsync_team', JSON.stringify(team));
    localStorage.setItem('ironsync_achievements', JSON.stringify(achievements));

    // Calculate workouts this month
    const currentMonthStr = `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}`;
    const monthlyLogs = logs.filter(l => l.date.substring(0, 7) === currentMonthStr && l.completed);
    setGymDaysCount(monthlyLogs.length);

    // Calculate user streak on the fly
    const sortedDates = [...logs]
      .filter(l => l.completed)
      .map(l => l.date)
      .sort((a, b) => new Date(b).getTime() - new Date(a).getTime());

    if (sortedDates.length === 0) {
      setStreakCount(0);
      return;
    }

    let streak = 0;
    let expectedDate = new Date(); // Start with today
    // Check if the user trained today or yesterday
    const todayStr = expectedDate.toISOString().split('T')[0];
    const yesterdayStr = new Date(Date.now() - 86400000).toISOString().split('T')[0];

    const hasTrainedRecently = sortedDates.includes(todayStr) || sortedDates.includes(yesterdayStr);

    if (hasTrainedRecently) {
      // Loop consecutively and count days
      let checkDateStr = sortedDates[0] || '';
      let dateToCheck = new Date(checkDateStr);

      for (let i = 0; i < sortedDates.length; i++) {
        const d = sortedDates[i];
        if (i === 0) {
          streak = 1;
        } else {
          const prevDate = new Date(sortedDates[i - 1]);
          const currDate = new Date(d);
          const diffTime = Math.abs(prevDate.getTime() - currDate.getTime());
          const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

          if (diffDays === 1) {
            streak++;
          } else if (diffDays > 1) {
            break; // sequence broken
          }
        }
      }
      setStreakCount(streak);
    } else {
      setStreakCount(0);
    }

  }, [logs, photos, team, achievements]);

  // Adjust rankings and stats dynamically when a workout completes from the planner
  const handleSaveWorkoutLog = (newLog: WorkoutLog) => {
    // Add log or overwrite existing log for date
    const cleaned = logs.filter(l => l.date !== newLog.date);
    const updatedLogs = [newLog, ...cleaned];
    setLogs(updatedLogs);

    // Give current user points for the team leader board!
    const updatedTeam = team.map(member => {
      if (member.isCurrentUser) {
        const bonus = streakCount > 3 ? 15 : 0; // streak bonus points!
        return {
          ...member,
          points: member.points + 10 + bonus,
          streakDays: streakCount + 1,
          lastActive: 'Hoje'
        };
      }
      return member;
    });
    setTeam(updatedTeam);

    // Unlock achievements check
    const updatedAchievements = achievements.map(ach => {
      if (ach.id === 'ac1' && !ach.unlocked) {
        return { ...ach, unlocked: true, unlockedAt: new Date().toISOString().split('T')[0] };
      }
      return ach;
    });
    setAchievements(updatedAchievements);
  };

  const handleDeleteWorkoutLog = (date: string) => {
    setLogs(logs.filter(l => l.date !== date));
  };

  // Add customized buddy member
  const handleAddTeamMember = (name: string, points = 10, streak = 3) => {
    // Simple random avatar choice
    const sampleAvatars = [
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80'
    ];
    const rIdx = Math.floor(Math.random() * sampleAvatars.length);

    const newBuddy: TeamMember = {
      id: `buddy-${Date.now()}`,
      name,
      avatarUrl: sampleAvatars[rIdx],
      points,
      streakDays: streak,
      lastActive: 'Ontem',
      isCurrentUser: false
    };

    setTeam([...team, newBuddy]);
  };

  const handleRemoveTeamMember = (id: string) => {
    setTeam(team.filter(m => m.id !== id));
  };

  const handleCheerTeamMember = (id: string) => {
    // Add points to cheer participant
    setTeam(team.map(m => {
      if (m.id === id) {
        return { ...m, points: m.points + 5 }; // +5 points from support cheer!
      }
      return m;
    }));
  };

  // Progress photo handlers
  const handleAddNewPhoto = (p: ProgressPhoto) => {
    setPhotos([p, ...photos]);

    // Unlock photo uploader achievement (ac3)
    const updatedAchievements = achievements.map(ach => {
      if (ach.id === 'ac3' && !ach.unlocked) {
        return { ...ach, unlocked: true, unlockedAt: new Date().toISOString().split('T')[0] };
      }
      return ach;
    });
    setAchievements(updatedAchievements);
  };

  const handleDeletePhoto = (id: string) => {
    setPhotos(photos.filter(p => p.id !== id));
  };

  // Planner delegate
  const handleFinishRoutineLog = (avgDuration: number, muscleGroups: string[], notes: string) => {
    const today = new Date().toISOString().split('T')[0];
    handleSaveWorkoutLog({
      date: today,
      muscleGroups,
      notes,
      durationMinutes: avgDuration,
      completed: true
    });
  };

  // Total user points on display
  const currentUserObj = team.find(m => m.isCurrentUser) || { points: 1250, streakDays: 7 };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white flex flex-col font-sans selection:bg-lime-400 selection:text-black" id="main-application-frame">
      {/* Background radial effects */}
      <div className="fixed top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-lime-950/5 via-[#0a0a0a] to-[#0a0a0a] pointer-events-none -z-10" />

      {/* Main Top Header Navigation Navbar */}
      <header className="sticky top-0 bg-[#0a0a0a]/90 backdrop-blur-md border-b border-neutral-800 z-40 transition-all p-3" id="navbar">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          
          {/* Logo Brand Title with Gaming Halo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-lime-400 flex items-center justify-center shadow-[0_0_15px_rgba(163,230,53,0.3)]">
              <Dumbbell className="text-black transform rotate-[-45deg]" size={20} />
            </div>
            <div>
              <h1 className="text-lg font-black tracking-tighter text-white flex items-center gap-1.5 leading-none uppercase italic">
                IRONSYNC <span className="text-[10px] bg-black text-lime-400 px-1.5 py-0.5 rounded border border-neutral-800 font-mono font-bold tracking-widest uppercase">PRO</span>
              </h1>
              <p className="text-[10px] text-lime-400 font-sans font-bold tracking-widest uppercase italic mt-0.5">SQUAD COMPANION</p>
            </div>
          </div>

          {/* Quick Metrics display inside bar */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono">
            <div className="flex items-center gap-1.5 bg-neutral-900 border border-neutral-800 px-3 py-1.5 rounded-full">
              <Flame size={14} className="text-lime-400 animate-bounce" />
              <span>STREAK: <strong className="text-lime-400 font-black">{streakCount} Dias</strong></span>
            </div>
            
            <div className="flex items-center gap-1.5 bg-neutral-900 border border-neutral-800 px-3 py-1.5 rounded-full">
              <Calendar size={14} className="text-lime-400" />
              <span>TREINOS/MÊS: <strong className="text-lime-400 font-black">{gymDaysCount} Dias</strong></span>
            </div>

            <div className="flex items-center gap-1.5 bg-neutral-900 border border-neutral-800 px-3 py-1.5 rounded-full">
              <Zap size={14} className="text-lime-400" />
              <span>SQUAD XP: <strong className="text-lime-400 font-black">{currentUserObj.points} XP</strong></span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Core Application Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6" id="dashboard-core">
        
        {/* Navigation Tabs bar */}
        <nav className="flex items-center gap-1 bg-neutral-900 border border-neutral-800 p-1.5 rounded-2xl mb-8 overflow-x-auto scroller-hidden z-20">
          {[
            { id: 'dashboard', label: 'Dashboard', icon: Trophy },
            { id: 'workout', label: 'Rotina / Treinar', icon: Dumbbell },
            { id: 'calendar', label: 'Calendário Gym', icon: Calendar },
            { id: 'progress', label: 'Galeria Evolução', icon: Image },
            { id: 'timer', label: 'Cronômetro / Rest', icon: Timer },
            { id: 'team', label: 'Squad / Ranking', icon: Users },
            { id: 'water', label: 'Água Atleta', icon: Droplet },
          ].map((tab) => {
            const Icon = tab.icon;
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                id={`tab-btn-${tab.id}`}
                className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer whitespace-nowrap uppercase italic tracking-tighter ${
                  isSelected
                    ? 'bg-lime-400 text-black shadow-[0_0_15px_rgba(163,230,53,0.3)]'
                    : 'text-neutral-400 hover:text-white hover:bg-neutral-800/50'
                }`}
              >
                <Icon size={14} /> {tab.label}
              </button>
            );
          })}
        </nav>

        {/* Dynamic view content panel */}
        <div id="dynamic-view">
          
          {/* VIEW: DASHBOARD */}
          {activeTab === 'dashboard' && (
            <div className="space-y-8 animate-fade-in" id="dashboard-tab">
              {/* Welcome card & Level Banner */}
              <div className="bg-neutral-900 border border-neutral-800 rounded-3xl p-6 relative overflow-hidden backdrop-blur-md">
                {/* Visual grid deco backdrop */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(163,230,53,0.03)_1px,_transparent_1.5px),_linear-gradient(90deg,_rgba(163,230,53,0.03)_1px,_transparent_1.5px)] bg-[size:20px_20px] pointer-events-none" />
                <div className="absolute top-1/2 right-10 -translate-y-1/2 w-48 h-48 bg-lime-400/5 rounded-full blur-[60px] pointer-events-none" />

                <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div>
                    <span className="text-[10px] font-mono font-bold text-lime-400 bg-lime-400/10 border border-lime-400/20 px-2.5 py-1 rounded-full uppercase italic tracking-wider">
                      Level 5 - Elite Bodybuilder
                    </span>
                    <h2 className="text-3xl font-black text-white tracking-tighter uppercase italic mt-3">
                      Olá, Guerreiro! 👋
                    </h2>
                    <p className="text-sm text-neutral-400 mt-1 max-w-xl leading-relaxed">
                      Seu corpo de amanhã é construído no esforço de hoje. Mantenha os seus logs em dia, hidrate-se e continue motivando seus parceiros de equipe!
                    </p>
                  </div>

                  <div className="flex gap-4 shrink-0 font-mono">
                    <button
                      onClick={() => setActiveTab('workout')}
                      className="px-5 py-3 rounded-2xl bg-lime-400 hover:bg-lime-300 text-black font-extrabold text-xs shadow-[0_0_15px_rgba(163,230,53,0.3)] transition-all cursor-pointer flex items-center gap-1.5 uppercase italic tracking-wider"
                    >
                      <Dumbbell size={14} /> Treinar Agora
                    </button>
                    <button
                      onClick={() => setActiveTab('progress')}
                      className="px-5 py-3 rounded-2xl bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 text-neutral-300 hover:text-white font-bold text-xs transition-all cursor-pointer uppercase italic"
                    >
                      Registrar Foto
                    </button>
                  </div>
                </div>
              </div>

              {/* Central stats grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Gym frequency card */}
                <div className="bg-neutral-900 border border-neutral-800 rounded-3xl p-6 flex items-center gap-4">
                  <div className="p-3.5 bg-lime-400/10 rounded-xl text-lime-400">
                    <Calendar size={20} />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-semibold text-neutral-500 block uppercase">Frequência mensal</span>
                    <div className="text-xl font-black text-white font-mono mt-0.5">
                      {gymDaysCount} / 20 <span className="text-xs text-lime-400 font-bold italic uppercase">treinos</span>
                    </div>
                  </div>
                </div>

                {/* Gym Streak days */}
                <div className="bg-neutral-900 border border-neutral-800 rounded-3xl p-6 flex items-center gap-4">
                  <div className="p-3.5 bg-lime-400/10 rounded-xl text-lime-400">
                    <Flame size={20} className="animate-pulse" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-semibold text-neutral-500 block uppercase">Sequência Atual</span>
                    <div className="text-xl font-black text-white font-mono mt-0.5">
                      {streakCount} Dias <span className="text-xs text-lime-400 font-bold italic uppercase">consecutivos</span>
                    </div>
                  </div>
                </div>

                {/* Team XP points ranking card */}
                <div className="bg-neutral-900 border border-neutral-800 rounded-3xl p-6 flex items-center gap-4">
                  <div className="p-3.5 bg-lime-400/10 rounded-xl text-lime-400">
                    <Zap size={20} />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-semibold text-neutral-500 block uppercase">Pontuação no Time</span>
                    <div className="text-xl font-black text-white font-mono mt-0.5">
                      {currentUserObj.points} XP <span className="text-xs text-lime-400 font-bold italic uppercase">pontos</span>
                    </div>
                  </div>
                </div>

              </div>

              {/* Achievements Trophies Room (Mocking reference design's Trophy Gallery) */}
              <div className="bg-neutral-900 border border-neutral-800 rounded-3xl p-6" id="trophy-room">
                <div className="flex justify-between items-center mb-5">
                  <h3 className="text-sm font-black text-white flex items-center gap-1.5 uppercase tracking-wider italic">
                    <Trophy size={16} className="text-lime-400" /> Vitrine de Conquistas (Trophy Room)
                  </h3>
                  <span className="text-xs text-neutral-500 font-mono">
                    Liberadas: {achievements.filter(a => a.unlocked).length} / {achievements.length}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {achievements.map((ach) => {
                    const isUnlocked = ach.unlocked;
                    return (
                      <div
                        key={ach.id}
                        className={`p-4 rounded-2xl border transition-all flex gap-3 ${
                          isUnlocked
                            ? 'bg-neutral-800/50 border-neutral-700/50 hover:border-lime-400/30'
                            : 'bg-neutral-950 border-neutral-900 opacity-40'
                        }`}
                      >
                        <div className={`p-2.5 rounded-xl shrink-0 self-start ${
                          isUnlocked ? 'bg-lime-400 text-black' : 'bg-neutral-800 text-neutral-500'
                        }`}>
                          <Award size={18} />
                        </div>
                        
                        <div className="min-w-0">
                          <h4 className={`text-xs font-black truncate uppercase tracking-tight ${isUnlocked ? 'text-white' : 'text-neutral-500'}`}>
                            {ach.title}
                          </h4>
                          <p className="text-[10px] text-neutral-400 leading-normal mt-0.5">
                            {ach.description}
                          </p>
                          {isUnlocked && (
                            <span className="bg-lime-400/15 text-lime-400 font-black text-[9px] uppercase px-1.5 py-0.5 rounded mt-1.5 inline-block">
                              +{ach.points} XP Concedido
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* VIEW: WORKOUT PLANNER CLASSHOUSE */}
          {activeTab === 'workout' && (
            <div className="animate-fade-in" id="planner-tab">
              <WorkoutPlanner onLogWorkoutMinutes={handleFinishRoutineLog} />
            </div>
          )}

          {/* VIEW: WORKOUT CALENDAR */}
          {activeTab === 'calendar' && (
            <div className="animate-fade-in" id="calendar-tab">
              <CalendarView
                logs={logs}
                onSaveLog={handleSaveWorkoutLog}
                onDeleteLog={handleDeleteWorkoutLog}
              />
            </div>
          )}

          {/* VIEW: ATHLETE PROGRESS PHOTO VAULT */}
          {activeTab === 'progress' && (
            <div className="animate-fade-in" id="progress-tab">
              <ProgressVault
                photos={photos}
                onAddPhoto={handleAddNewPhoto}
                onDeletePhoto={handleDeletePhoto}
              />
            </div>
          )}

          {/* VIEW: REST & WORKOUT TIMER */}
          {activeTab === 'timer' && (
            <div className="animate-fade-in" id="timer-tab">
              <StopwatchTimer />
            </div>
          )}

          {/* VIEW: SQUAD LEADERBOARD */}
          {activeTab === 'team' && (
            <div className="animate-fade-in" id="team-tab">
              <TeamLeaderboard
                members={team}
                onAddMember={handleAddTeamMember}
                onRemoveMember={handleRemoveTeamMember}
                onCheerMember={handleCheerTeamMember}
              />
            </div>
          )}

          {/* VIEW: ATHLETE MOIST AND WATER METRICS */}
          {activeTab === 'water' && (
            <div className="animate-fade-in" id="water-tab">
              <WaterTracker />
            </div>
          )}

        </div>
      </main>

      {/* Main Footer credit notes */}
      <footer className="mt-12 py-6 border-t border-neutral-800 bg-[#0a0a0a] text-center text-xs text-neutral-600 font-sans flex items-center justify-center gap-1 uppercase font-semibold tracking-wider">
         <span>Build with Iron & Consistency • © 2026 IronSync Live</span>
      </footer>
    </div>
  );
}
