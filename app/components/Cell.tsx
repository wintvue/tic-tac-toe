'use client';

import { motion } from 'framer-motion';
import { Player } from '@/app/hooks/useGameState';

interface CellProps {
  value: Player | null;
  index: number;
  onClick: () => void;
  isWinningCell: boolean;
  isDisabled: boolean;
}

export function Cell({ value, index, onClick, isWinningCell, isDisabled }: CellProps) {
  return (
    <motion.button
      onClick={onClick}
      disabled={isDisabled || value !== null}
      className={`
        relative w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32
        rounded-2xl
        bg-white/5 backdrop-blur-lg
        border border-white/10
        flex items-center justify-center
        transition-all duration-300
        hover:bg-white/10
        hover:shadow-[0_0_30px_rgba(139,92,246,0.3)]
        disabled:cursor-not-allowed
        disabled:hover:bg-white/5
        disabled:hover:shadow-none
        ${isWinningCell ? 'bg-gradient-to-br from-violet-500/20 to-cyan-500/20 border-violet-400/50 shadow-[0_0_40px_rgba(139,92,246,0.5)]' : ''}
      `}
      whileHover={!isDisabled && !value ? { scale: 1.05 } : {}}
      whileTap={!isDisabled && !value ? { scale: 0.95 } : {}}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ 
        duration: 0.3, 
        delay: index * 0.05,
        type: 'spring',
        stiffness: 200,
        damping: 15
      }}
    >
      {value && (
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ 
            type: 'spring',
            stiffness: 260,
            damping: 20,
            duration: 0.5
          }}
          className="w-full h-full flex items-center justify-center"
        >
          {value === 'X' ? (
            <svg
              viewBox="0 0 100 100"
              className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 drop-shadow-[0_0_15px_rgba(139,92,246,0.8)]"
            >
              <defs>
                <linearGradient id="xGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#8b5cf6" />
                  <stop offset="100%" stopColor="#06b6d4" />
                </linearGradient>
              </defs>
              <motion.line
                x1="20"
                y1="20"
                x2="80"
                y2="80"
                stroke="url(#xGradient)"
                strokeWidth="12"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
              />
              <motion.line
                x1="80"
                y1="20"
                x2="20"
                y2="80"
                stroke="url(#xGradient)"
                strokeWidth="12"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.3, ease: 'easeOut', delay: 0.15 }}
              />
            </svg>
          ) : (
            <svg
              viewBox="0 0 100 100"
              className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 drop-shadow-[0_0_15px_rgba(236,72,153,0.8)]"
            >
              <defs>
                <linearGradient id="oGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#ec4899" />
                  <stop offset="100%" stopColor="#f59e0b" />
                </linearGradient>
              </defs>
              <motion.circle
                cx="50"
                cy="50"
                r="35"
                stroke="url(#oGradient)"
                strokeWidth="12"
                strokeLinecap="round"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
              />
            </svg>
          )}
        </motion.div>
      )}
      
      {/* Hover glow effect for empty cells */}
      {!value && !isDisabled && (
        <motion.div
          className="absolute inset-0 rounded-2xl bg-gradient-to-br from-violet-500/0 to-cyan-500/0"
          whileHover={{ 
            background: 'linear-gradient(135deg, rgba(139,92,246,0.1) 0%, rgba(6,182,212,0.1) 100%)'
          }}
          transition={{ duration: 0.3 }}
        />
      )}
    </motion.button>
  );
}
