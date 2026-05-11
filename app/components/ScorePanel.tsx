'use client';

import { motion } from 'framer-motion';
import { Player } from '@/app/hooks/useGameState';
import { Trophy, RotateCcw, Minus } from 'lucide-react';

interface ScorePanelProps {
  scores: {
    X: number;
    O: number;
    draws: number;
  };
  onResetScores: () => void;
}

export function ScorePanel({ scores, onResetScores }: ScorePanelProps) {
  const totalGames = scores.X + scores.O + scores.draws;

  return (
    <motion.div
      className="w-full max-w-sm mx-auto"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
    >
      <div className="
        relative overflow-hidden rounded-3xl
        bg-white/5 backdrop-blur-xl
        border border-white/10
        p-6
        shadow-[0_8px_32px_rgba(0,0,0,0.4)]
      ">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-amber-400" />
            <h3 className="text-lg font-bold text-white">Scoreboard</h3>
          </div>
          <button
            onClick={onResetScores}
            className="
              p-2 rounded-xl
              text-slate-400 hover:text-white
              bg-white/5 hover:bg-white/10
              border border-white/5 hover:border-white/20
              transition-all duration-300
              group
            "
            title="Reset Scores"
          >
            <RotateCcw className="w-4 h-4 group-hover:rotate-180 transition-transform duration-500" />
          </button>
        </div>

        {/* Score Cards */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          <ScoreCard 
            player="X" 
            score={scores.X} 
            color="from-violet-500 to-cyan-500"
            delay={0.1}
          />
          <ScoreCard 
            player="Draw" 
            score={scores.draws} 
            color="from-slate-500 to-slate-400"
            icon={<Minus className="w-4 h-4" />}
            delay={0.2}
          />
          <ScoreCard 
            player="O" 
            score={scores.O} 
            color="from-pink-500 to-amber-500"
            delay={0.3}
          />
        </div>

        {/* Total Games */}
        <div className="text-center pt-4 border-t border-white/10">
          <span className="text-slate-400 text-sm">
            Total Games: <span className="text-white font-semibold">{totalGames}</span>
          </span>
        </div>

        {/* Background decoration */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-violet-500/10 to-cyan-500/10 rounded-full blur-3xl -z-10" />
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-pink-500/10 to-amber-500/10 rounded-full blur-3xl -z-10" />
      </div>
    </motion.div>
  );
}

interface ScoreCardProps {
  player: Player | 'Draw';
  score: number;
  color: string;
  icon?: React.ReactNode;
  delay: number;
}

function ScoreCard({ player, score, color, icon, delay }: ScoreCardProps) {
  const isX = player === 'X';
  const isO = player === 'O';
  const isDraw = player === 'Draw';

  return (
    <motion.div
      className={`
        relative flex flex-col items-center gap-2
        p-4 rounded-2xl
        bg-white/5 backdrop-blur-sm
        border border-white/10
        overflow-hidden
      `}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay }}
    >
      {/* Player Icon */}
      <div className={`
        w-8 h-8 rounded-lg flex items-center justify-center
        ${isDraw ? 'bg-slate-500/20' : 'bg-gradient-to-br ' + color + '20'}
      `}>
        {icon ? (
          <div className="text-slate-400">{icon}</div>
        ) : (
          <PlayerIcon player={player as Player} />
        )}
      </div>

      {/* Score */}
      <motion.span
        key={score}
        className="text-2xl font-bold text-white"
        initial={{ scale: 1.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        {score}
      </motion.span>

      {/* Label */}
      <span className={`
        text-xs font-medium uppercase tracking-wider
        ${isX ? 'text-violet-400' : isO ? 'text-pink-400' : 'text-slate-400'}
      `}>
        {isDraw ? 'Draws' : `Player ${player}`}
      </span>

      {/* Glow effect for non-zero scores */}
      {score > 0 && (
        <motion.div
          className={`absolute inset-0 bg-gradient-to-br ${color} opacity-5`}
          animate={{ opacity: [0.05, 0.1, 0.05] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      )}
    </motion.div>
  );
}

function PlayerIcon({ player }: { player: Player }) {
  const isX = player === 'X';
  
  if (isX) {
    return (
      <svg viewBox="0 0 24 24" className="w-4 h-4">
        <defs>
          <linearGradient id="scoreX" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>
        </defs>
        <line x1="6" y1="6" x2="18" y2="18" stroke="url(#scoreX)" strokeWidth="3" strokeLinecap="round" />
        <line x1="18" y1="6" x2="6" y2="18" stroke="url(#scoreX)" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4">
      <defs>
        <linearGradient id="scoreO" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ec4899" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
      </defs>
      <circle cx="12" cy="12" r="7" stroke="url(#scoreO)" strokeWidth="3" strokeLinecap="round" fill="none" />
    </svg>
  );
}
