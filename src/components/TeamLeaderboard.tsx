import React, { useState } from 'react';
import { Award, Zap, Heart, UserPlus, Trash2, Send, Flame, Trophy, Info } from 'lucide-react';
import { TeamMember } from '../types';

interface TeamLeaderboardProps {
  members: TeamMember[];
  onAddMember: (name: string, initialPoints?: number, initialStreak?: number) => void;
  onRemoveMember: (id: string) => void;
  onCheerMember: (id: string) => void;
}

const AVATARS = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
  'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
  'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=200&q=80'
];

export default function TeamLeaderboard({ members, onAddMember, onRemoveMember, onCheerMember }: TeamLeaderboardProps) {
  const [showAddModal, setShowAddModal] = useState(false);
  const [newBuddyName, setNewBuddyName] = useState('');
  const [initialPoints, setInitialPoints] = useState<number>(10);
  const [initialStreak, setInitialStreak] = useState<number>(3);
  const [cheeredMemberId, setCheeredMemberId] = useState<string | null>(null);

  // Sorting members descending by points
  const sortedMembers = [...members].sort((a, b) => b.points - a.points);

  const handleCreateBuddy = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBuddyName.trim()) return;
    onAddMember(newBuddyName, initialPoints, initialStreak);
    setNewBuddyName('');
    setInitialPoints(10);
    setInitialStreak(3);
    setShowAddModal(false);
  };

  const handleCheer = (id: string) => {
    onCheerMember(id);
    setCheeredMemberId(id);
    setTimeout(() => {
      setCheeredMemberId(null);
    }, 1500);
  };

  // Podium Positions (Top 3)
  const firstPlace = sortedMembers[0];
  const secondPlace = sortedMembers[1];
  const thirdPlace = sortedMembers[2];
  
  // Ranks 4th onwards
  const remainingRanks = sortedMembers.slice(3);

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6" id="team-leaderboard-container">
      {/* Visual Podium representation - Fortnite Style */}
      <div className="xl:col-span-4 bg-neutral-900 border border-neutral-800 rounded-3xl p-6 backdrop-blur-md flex flex-col justify-between relative overflow-hidden" id="podium-panel">
        <div className="absolute -top-12 -left-12 w-40 h-40 bg-lime-400/5 rounded-full blur-[60px]" />
        <div className="absolute -bottom-12 -right-12 w-40 h-40 bg-lime-400/5 rounded-full blur-[60px]" />

        <div>
          <div className="flex justify-between items-start mb-6 z-10">
            <div>
              <span className="text-[10px] font-mono font-bold text-lime-400 uppercase tracking-widest bg-lime-400/10 border border-lime-400/20 px-2.5 py-0.5 rounded-full">
                SQUAD ARENA
              </span>
              <h2 className="text-xl font-black text-white tracking-tighter uppercase italic mt-1.5 flex items-center gap-1.5">
                <Trophy size={20} className="text-lime-400" /> Pódio do Time
              </h2>
            </div>
            <button
              onClick={() => setShowAddModal(true)}
              id="open-add-buddy-btn"
              className="p-2 cursor-pointer bg-neutral-800 hover:bg-neutral-750 text-neutral-350 hover:text-white rounded-xl border border-neutral-700 transition-all text-xs font-bold flex items-center gap-1 uppercase"
            >
              <UserPlus size={16} /> <span className="hidden sm:inline">Adicionar</span>
            </button>
          </div>

          <p className="text-xs text-neutral-400 leading-normal mb-8">
            Cada treino concluído soma <strong className="text-lime-400">10 pontos</strong> do ranking. Manter sequência de dias concede pontos bônus!
          </p>
        </div>

        {/* Podium Layout */}
        <div className="flex justify-center items-end h-64 gap-3 bg-neutral-950 border border-neutral-850 rounded-2xl p-4 pt-12 relative" id="podium-arena">
          
          {/* 2nd Place */}
          {secondPlace && (
            <div className="flex flex-col items-center flex-1 z-10" id="podium-2nd">
              <div className="relative group">
                <div className="absolute -inset-1 rounded-full bg-neutral-700 opacity-60 blur-sm" />
                <img
                  src={secondPlace.avatarUrl}
                  alt={secondPlace.name}
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-full relative border-2 border-neutral-600 object-cover"
                />
                <span className="absolute -top-2.5 -right-1 bg-neutral-700 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-md leading-none shadow-md">
                  2º
                </span>
              </div>
              <span className="text-[11px] font-bold text-neutral-200 mt-2 text-center truncate max-w-[80px]">
                {secondPlace.name.split(' ')[0]}
              </span>
              <span className="text-[10px] font-mono font-bold text-neutral-400">
                {secondPlace.points} XP
              </span>
              <div className="w-full bg-neutral-850 border-t border-neutral-750 rounded-t-xl h-20 flex items-center justify-center mt-2">
                <span className="text-neutral-500 font-black text-2xl tracking-tighter opacity-70">II</span>
              </div>
            </div>
          )}

          {/* 1st Place */}
          {firstPlace && (
            <div className="flex flex-col items-center flex-1 z-20" id="podium-1st">
              <div className="relative -top-3 group">
                <div className="absolute -inset-1.5 rounded-full bg-gradient-to-tr from-lime-400 load to-yellow-300 opacity-100 blur-md animate-pulse" />
                <img
                  src={firstPlace.avatarUrl}
                  alt={firstPlace.name}
                  referrerPolicy="no-referrer"
                  className="w-16 h-16 rounded-full relative border-2 border-lime-400 object-cover shadow-[0_0_15px_rgba(163,230,53,0.3)]"
                />
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-lime-400 text-black text-[10px] uppercase font-black px-1.5 py-0.5 rounded-full leading-none shadow-lg tracking-wider border border-lime-350 flex items-center gap-0.5">
                  👑 1º
                </span>
              </div>
              <span className="text-xs font-black text-white mt-0 text-center truncate max-w-[90px] uppercase italic">
                {firstPlace.name.split(' ')[0]}
              </span>
              <span className="text-[11px] font-mono font-black text-lime-400 flex items-center gap-0.5 mt-1">
                <Zap size={10} /> {firstPlace.points} XP
              </span>
              <div className="w-full bg-neutral-800 border-t border-lime-400/30 rounded-t-2xl h-28 flex items-center justify-center mt-2">
                <span className="text-lime-400 font-extrabold text-3xl tracking-tighter opacity-90 drop-shadow-[0_0_8px_rgba(163,230,53,0.4)]">I</span>
              </div>
            </div>
          )}

          {/* 3rd Place */}
          {thirdPlace && (
            <div className="flex flex-col items-center flex-1 z-10" id="podium-3rd">
              <div className="relative group">
                <div className="absolute -inset-1 rounded-full bg-neutral-800 opacity-60 blur-sm" />
                <img
                  src={thirdPlace.avatarUrl}
                  alt={thirdPlace.name}
                  referrerPolicy="no-referrer"
                  className="w-11 h-11 rounded-full relative border-2 border-neutral-700 object-cover"
                />
                <span className="absolute -top-2.5 -right-1 bg-neutral-800 text-neutral-300 text-[9px] font-bold px-1.5 py-0.5 rounded-md leading-none shadow-md">
                  3º
                </span>
              </div>
              <span className="text-[11px] font-bold text-neutral-200 mt-2 text-center truncate max-w-[80px]">
                {thirdPlace.name.split(' ')[0]}
              </span>
              <span className="text-[10px] font-mono font-bold text-neutral-400">
                {thirdPlace.points} XP
              </span>
              <div className="w-full bg-neutral-900 border-t border-neutral-850 rounded-t-xl h-14 flex items-center justify-center mt-2">
                <span className="text-neutral-500 font-black text-2xl tracking-tighter opacity-70">III</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Complete Rankings list & cheered states */}
      <div className="xl:col-span-8 bg-neutral-900 border border-neutral-800 rounded-3xl p-6 backdrop-blur-md flex flex-col justify-between" id="ranks-panel">
        <div>
          <div className="flex justify-between items-center mb-5">
            <h3 className="text-sm font-black text-white flex items-center gap-1.5 uppercase tracking-wider italic">
              <Award size={16} className="text-lime-400" /> Competidores do Squad
            </h3>
            <span className="text-xs text-neutral-500 font-mono">
              Total: {members.length} integrantes
            </span>
          </div>

          <div className="space-y-2 mt-4 max-h-[440px] overflow-y-auto pr-1 select-none" id="ranking-list">
            {sortedMembers.map((member, index) => {
              const isFirst = index === 0;
              const isSecond = index === 1;
              const isThird = index === 2;
              const isPodium = isFirst || isSecond || isThird;
              const isCheered = cheeredMemberId === member.id;

              return (
                <div
                  key={member.id}
                  id={`ranking-row-${index}`}
                  className={`flex items-center justify-between p-3.5 rounded-2xl border transition-all ${
                    member.isCurrentUser
                      ? 'bg-lime-400/10 border-lime-400/40 shadow-[0_0_12px_rgba(163,230,53,0.15)]'
                      : 'bg-neutral-950 border-neutral-900 hover:border-neutral-700 hover:bg-neutral-900/60'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {/* Position Placement Badge */}
                    <div className="w-7 h-7 shrink-0 rounded-lg bg-neutral-850 border border-neutral-800 flex items-center justify-center">
                      <span className={`font-mono text-xs font-black ${
                        isFirst ? 'text-lime-400 font-black' : isSecond ? 'text-slate-300' : isThird ? 'text-amber-600' : 'text-neutral-500'
                      }`}>
                        {index + 1}º
                      </span>
                    </div>

                    {/* Member picture and level halo */}
                    <div className="relative shrink-0">
                      <img
                        src={member.avatarUrl}
                        alt={member.name}
                        referrerPolicy="no-referrer"
                        className="w-10 h-10 rounded-full border border-neutral-800 object-cover"
                      />
                      {member.streakDays > 0 && (
                        <div className="absolute -bottom-1 -right-1 bg-gradient-to-r from-lime-400 to-emerald-600 rounded-full p-0.5 text-black flex items-center justify-center font-bold font-mono text-[8px] leading-3 min-w-[14px] h-[14px]" title={`Sequência de treinos: ${member.streakDays} dias`}>
                          🔥{member.streakDays}
                        </div>
                      )}
                    </div>

                    {/* Name + Status indicators */}
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="font-bold text-white text-sm truncate max-w-[120px] sm:max-w-none">
                          {member.name}
                        </span>
                        {member.isCurrentUser && (
                          <span className="text-[9px] font-sans font-black bg-lime-400 text-black px-1.5 py-0.2 rounded uppercase italic tracking-wider">
                            Você
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-[10px] text-neutral-500 mt-1">
                        <span className="flex items-center gap-0.5 font-mono text-lime-400 font-medium">
                          último treino: {member.lastActive}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Points and Cheer actions */}
                  <div className="flex items-center gap-3 shrink-0">
                    <div className="text-right pr-2">
                      <span className="font-mono text-sm font-black text-white block">
                        {member.points}
                      </span>
                      <span className="text-[9px] font-mono font-extrabold text-lime-400 uppercase tracking-wider block">XP</span>
                    </div>

                    <div className="flex items-center gap-2">
                      {/* Cheer CTA */}
                      {!member.isCurrentUser && (
                        <button
                          onClick={() => handleCheer(member.id)}
                          className={`p-2 transition-all cursor-pointer rounded-xl border ${
                            isCheered
                              ? 'bg-lime-400 border-lime-350 text-black scale-110 shadow-[0_0_10px_rgba(163,230,53,0.3)] animate-pulse'
                              : 'bg-neutral-850 border-neutral-800 text-neutral-500 hover:text-lime-400 hover:border-lime-400/30'
                          }`}
                          title="Dar um High Five!"
                        >
                          <Send size={13} className={isCheered ? 'rotate-[-45deg] transition-all' : ''} />
                        </button>
                      )}

                      {/* Admin delete custom member */}
                      {!member.isCurrentUser && !isPodium && (
                        <button
                          onClick={() => onRemoveMember(member.id)}
                          className="p-2 cursor-pointer bg-neutral-850 text-neutral-600 hover:text-red-400 border border-neutral-800 hover:border-red-400/20 rounded-xl transition-all"
                          title="Remover Parceiro"
                        >
                          <Trash2 size={13} />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Tip Badge */}
        <div className="mt-6 pt-4 border-t border-neutral-800 flex items-center gap-2 text-[11px] text-neutral-400 font-sans bg-neutral-950 p-4 rounded-3xl border border-neutral-800/80">
          <Info size={14} className="text-lime-400 shrink-0" />
          <span>Foco no espírito de equipe! Comemore os treinos de seus amigos usando o botão de apoio (High Five).</span>
        </div>

        {/* Create/Add Member Modal Dialog */}
        {showAddModal && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
            <div className="bg-neutral-900 border border-neutral-800 rounded-3xl p-6 max-w-sm w-full shadow-lg">
              <h4 className="text-lg font-black text-white flex items-center gap-2 mb-2 uppercase italic tracking-wider">
                <UserPlus size={20} className="text-lime-400" /> Novo Gym Buddy
              </h4>
              <p className="text-xs text-neutral-400 leading-normal mb-4">
                Adicione um parceiro de academia para simular e disputar o ranking de consistência com você!
              </p>

              <form onSubmit={handleCreateBuddy} className="space-y-4">
                <div>
                  <label className="text-[10px] font-sans font-bold uppercase text-neutral-400 block mb-1">Nome Completo / Apelido</label>
                  <input
                    type="text"
                    required
                    value={newBuddyName}
                    onChange={(e) => setNewBuddyName(e.target.value)}
                    placeholder="Ex: Carlos Silva (Monstro)"
                    className="w-full bg-neutral-850 border border-neutral-800 hover:border-neutral-700 focus:border-lime-400 focus:outline-none p-3 rounded-xl text-white text-xs transition-all"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3 font-mono">
                  <div>
                    <label className="text-[10px] font-sans font-bold uppercase text-neutral-405 block mb-1">XP Inicial (Ponto)</label>
                    <input
                      type="number"
                      value={initialPoints}
                      onChange={(e) => setInitialPoints(Number(e.target.value))}
                      className="w-full bg-neutral-855 border border-neutral-800 hover:border-neutral-700 focus:border-lime-400 focus:outline-none p-2 rounded-xl text-white text-xs text-center font-bold"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-sans font-bold uppercase text-neutral-405 block mb-1">Sequência Atual</label>
                    <input
                      type="number"
                      value={initialStreak}
                      onChange={(e) => setInitialStreak(Number(e.target.value))}
                      className="w-full bg-neutral-855 border border-neutral-800 hover:border-neutral-700 focus:border-lime-400 focus:outline-none p-2 rounded-xl text-white text-xs text-center font-bold"
                    />
                  </div>
                </div>

                <div className="flex gap-2 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="flex-1 px-4 py-2 bg-neutral-800 hover:bg-neutral-750 border border-neutral-700 text-neutral-300 rounded-xl text-xs font-bold transition-all cursor-pointer"
                  >
                    Voltar
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2 bg-lime-400 hover:bg-lime-300 text-black rounded-xl text-xs font-black uppercase italic transition-all cursor-pointer shadow-md"
                  >
                    Adicionar
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
