'use client';

import { motion } from 'framer-motion';
import { Player, GameMode, Difficulty } from '@/app/hooks/useGameState';
import { Users, Bot, ChevronDown } from 'lucide-react';

interface PlayerIndicatorProps {
  currentPlayer: Player;
  gameMode: GameMode;
  difficulty: Difficulty;
  onGameModeChange: (mode: GameMode) => void;
  onDifficultyChange: (difficulty: Difficulty) => void;
  status: 'playing' | 'won' | 'draw';
}

export function PlayerIndicator({
  currentPlayer,
  gameMode,
  difficulty,
  onGameModeChange,
  onDifficultyChange,
  status,
}: PlayerIndicatorProps) {
  return (
    <motion.div
      className="w-full max-w-md mx-auto"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Game Mode Selector */}
      <div className="flex justify-center mb-6">
        <div className="inline-flex p-1 rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10">
          <button
            onClick={() => onGameModeChange('pvp')}
            className={`
              flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-sm transition-all duration-300
              ${gameMode === 'pvp' 
                ? 'bg-gradient-to-r from-violet-500 to-cyan-500 text-white shadow-lg' 
                : 'text-slate-400 hover:text-white hover:bg-white/5'
              }
            `}
          >
            <Users className="w-4 h-4" />
            <span>2 Players</span>
          </button>
          <button
            onClick={() => onGameModeChange('ai')}
            className={`
              flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-sm transition-all duration-300
              ${gameMode === 'ai' 
                ? 'bg-gradient-to-r from-violet-500 to-cyan-500 text-white shadow-lg' 
                : 'text-slate-400 hover:text-white hover:bg-white/5'
              }
            `}
          >
            <Bot className="w-4 h-4" />
            <span>vs AI</span>
          </button>
        </div>
      </div>

      {/* Difficulty Selector (only in AI mode) */}
      {gameMode === 'ai' && (
        <motion.div
          className="flex justify-center mb-6"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
        >
          <div className="relative">
            <select
              value={difficulty}
              onChange={(e) => onDifficultyChange(e.target.value as Difficulty)}
              className="
                appearance-none bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl
                px-4 py-2 pr-10 text-sm font-medium text-white
                focus:outline-none focus:ring-2 focus:ring-violet-500/50
                cursor-pointer hover:bg-white/10 transition-colors
              "
            >
              <option value="easy" className="bg-slate-900 text-white">Easy</option>
              <option value="medium" className="bg-slate-900 text-white">Medium</option>
              <option value="hard" className="bg-slate-900 text-white">Hard</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
          </div>
        </motion.div>
      )}

      {/* Player Turn Indicator */}
      <div className="flex items-center justify-center gap-8">
        <PlayerBadge 
          player="X" 
          isActive={currentPlayer === 'X' && status === 'playing'} 
          isWinner={status === 'won'}
        />
        
        <div className="text-slate-500 font-medium text-lg">VS</div>
        
        <PlayerBadge 
          player="O" 
          isActive={currentPlayer === 'O' && status === 'playing'} 
          isWinner={status === 'won'}
        />
      </div>
    </motion.div>
  );
}

interface PlayerBadgeProps {
  player: Player;
  isActive: boolean;
  isWinner: boolean;
}

function PlayerBadge({ player, isActive, isWinner }: PlayerBadgeProps) {
  const isX = player === 'X';
  
  return (
    <motion.div
      className={`
        relative flex flex-col items-center gap-2
        px-6 py-3 rounded-2xl
        transition-all duration-500
        ${isActive 
          ? 'bg-white/10 scale-110' 
          : 'bg-white/5 opacity-60 scale-100'
        }
        ${isActive && isX ? 'shadow-[0_0_30px_rgba(139,92,246,0.4)] border border-violet-500/30' : ''}
        ${isActive && !isX ? 'shadow-[0_0_30px_rgba(236,72,153,0.4)] border border-pink-500/30' : ''}
        ${!isActive ? 'border border-white/5' : ''}
      `}
      animate={isActive ? {
        boxShadow: isX 
          ? ['0 0 20px rgba(139,92,246,0.3)', '0 0 40px rgba(139,92,246,0.5)', '0 0 20px rgba(139,92,246,0.3)']
          : ['0 0 20px rgba(236,72,153,0.3)', '0 0 40px rgba(236,72,153,0.5)', '0 0 20px rgba(236,72,153,0.3)']
      } : {}}
      transition={isActive ? {
        duration: 2,
        repeat: Infinity,
        ease: 'easeInOut'
      } : {}}
    >
      {/* Player Icon */}
      <div className="relative w-12 h-12 flex items-center justify-center">
        {isX ? (
          <svg viewBox="0 0 60 60" className="w-10 h-10">
            <defs>
              <linearGradient id={`badgeX${isActive ? 'Active' : ''}`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={isActive ? '#8b5cf6' : '#6366f1'} />
                <stop offset="100%" stopColor={isActive ? '#06b6d4' : '#3b82f6'} />
              </linearGradient>
            </defs>
            <line
              x1="15" y1="15" x2="45" y2="45"
              stroke={`url(#badgeX${isActive ? 'Active' : ''})`}
              strokeWidth="6"
              strokeLinecap="round"
            />
            <line
              x1="45" y1="15" x2="15" y2="45"
              stroke={`url(#badgeX${isActive ? 'Active' : ''})`}
              strokeWidth="6"
              strokeLinecap="round"
            />
          </svg>
        ) : (
          <svg viewBox="0 0 60 60" className="w-10 h-10">
            <defs>
              <linearGradient id={`badgeO${isActive ? 'Active' : ''}`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={isActive ? '#ec4899' : '#f43f5e'} />
                <stop offset="100%" stopColor={isActive ? '#f59e0b' : '#f97316'} />
              </linearGradient>
            </defs>
            <circle
              cx="30" cy="30" r="18"
              stroke={`url(#badgeO${isActive ? 'Active' : ''})`}
              strokeWidth="6"
              strokeLinecap="round"
              fill="none"
            />
          </svg>
        )}
      </div>

      {/* Player Label */}
      <span className={`
        text-sm font-semibold uppercase tracking-wider
        ${isX ? 'text-violet-400' : 'text-pink-400'}
        ${isActive ? 'opacity-100' : 'opacity-60'}
      `}>
        Player {player}
      </span>

      {/* Active Indicator */}
      {isActive && (
        <motion.div
          className={`
            absolute -bottom-1 w-16 h-1 rounded-full
            ${isX ? 'bg-gradient-to-r from-violet-500 to-cyan-500' : 'bg-gradient-to-r from-pink-500 to-amber-500'}
          `}
          layoutId="activeIndicator"
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        />
      )}
    </motion.div>
  );
}
