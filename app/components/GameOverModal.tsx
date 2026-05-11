'use client';

import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Player, GameMode } from '@/app/hooks/useGameState';
import { Trophy, RefreshCw, X, Sparkles } from 'lucide-react';
import { generateConfetti } from '@/app/lib/utils';

interface GameOverModalProps {
  isOpen: boolean;
  winner: Player | null;
  isDraw: boolean;
  gameMode: GameMode;
  onPlayAgain: () => void;
  onClose: () => void;
}

export function GameOverModal({
  isOpen,
  winner,
  isDraw,
  gameMode,
  onPlayAgain,
  onClose,
}: GameOverModalProps) {
  const confetti = generateConfetti(100);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  const getTitle = () => {
    if (isDraw) return 'Game Draw!';
    if (gameMode === 'ai') {
      return winner === 'O' ? 'AI Wins!' : 'You Win!';
    }
    return `Player ${winner} Wins!`;
  };

  const getMessage = () => {
    if (isDraw) return 'Great minds think alike!';
    if (gameMode === 'ai') {
      return winner === 'O' 
        ? 'Better luck next time!' 
        : 'Congratulations! You defeated the AI.';
    }
    return `Player ${winner} dominated the board!`;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            className="fixed inset-0 flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="
                relative w-full max-w-md
                bg-slate-900/95 backdrop-blur-2xl
                border border-white/10
                rounded-3xl
                p-8
                shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)]
                overflow-hidden
              "
              initial={{ scale: 0.8, y: 50, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.8, y: 50, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Confetti Animation */}
              {!isDraw && winner && (
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  {confetti.map((particle) => (
                    <motion.div
                      key={particle.id}
                      className="absolute w-2 h-2 rounded-sm"
                      style={{
                        left: `${particle.x}%`,
                        top: '-10px',
                        backgroundColor: particle.color,
                        transform: `rotate(${particle.rotation}deg) scale(${particle.scale})`,
                      }}
                      animate={{
                        top: '110%',
                        rotate: particle.rotation + 720,
                        x: [0, (Math.random() - 0.5) * 200, (Math.random() - 0.5) * 100],
                      }}
                      transition={{
                        duration: 2 + Math.random() * 2,
                        ease: 'easeOut',
                        delay: Math.random() * 0.5,
                      }}
                    />
                  ))}
                </div>
              )}

              {/* Close button */}
              <button
                onClick={onClose}
                className="
                  absolute top-4 right-4 p-2 rounded-xl
                  text-slate-400 hover:text-white
                  bg-white/5 hover:bg-white/10
                  border border-white/5 hover:border-white/20
                  transition-all duration-300
                "
              >
                <X className="w-5 h-5" />
              </button>

              {/* Content */}
              <div className="relative z-10 flex flex-col items-center text-center">
                {/* Icon */}
                <motion.div
                  className={`
                    w-20 h-20 rounded-2xl flex items-center justify-center mb-6
                    ${isDraw 
                      ? 'bg-slate-500/20' 
                      : winner === 'X'
                        ? 'bg-gradient-to-br from-violet-500/30 to-cyan-500/30'
                        : 'bg-gradient-to-br from-pink-500/30 to-amber-500/30'
                    }
                  `}
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: 'spring', damping: 15, delay: 0.1 }}
                >
                  {isDraw ? (
                    <div className="flex gap-2">
                      <WinnerIcon player="X" size="small" />
                      <WinnerIcon player="O" size="small" />
                    </div>
                  ) : winner ? (
                    <div className="relative">
                      <WinnerIcon player={winner} />
                      <motion.div
                        className="absolute inset-0"
                        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      >
                        <Sparkles className={`
                          w-10 h-10
                          ${winner === 'X' ? 'text-violet-400' : 'text-pink-400'}
                        `} />
                      </motion.div>
                    </div>
                  ) : null}
                </motion.div>

                {/* Title */}
                <motion.h2
                  className={`
                    text-3xl font-bold mb-2
                    ${isDraw 
                      ? 'text-slate-300' 
                      : winner === 'X'
                        ? 'bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent'
                        : 'bg-gradient-to-r from-pink-400 to-amber-400 bg-clip-text text-transparent'
                    }
                  `}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  {getTitle()}
                </motion.h2>

                {/* Message */}
                <motion.p
                  className="text-slate-400 mb-8"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  {getMessage()}
                </motion.p>

                {/* Buttons */}
                <motion.div
                  className="flex gap-3 w-full"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <button
                    onClick={onPlayAgain}
                    className="
                      flex-1 flex items-center justify-center gap-2
                      px-6 py-4 rounded-xl
                      bg-gradient-to-r from-violet-500 to-cyan-500
                      text-white font-semibold
                      hover:from-violet-600 hover:to-cyan-600
                      shadow-[0_0_20px_rgba(139,92,246,0.4)]
                      hover:shadow-[0_0_30px_rgba(139,92,246,0.6)]
                      transition-all duration-300
                      transform hover:scale-[1.02]
                    "
                  >
                    <RefreshCw className="w-5 h-5" />
                    Play Again
                  </button>
                </motion.div>
              </div>

              {/* Background decorations */}
              <div className="absolute top-0 left-1/4 w-32 h-32 bg-violet-500/10 rounded-full blur-3xl" />
              <div className="absolute bottom-0 right-1/4 w-32 h-32 bg-cyan-500/10 rounded-full blur-3xl" />
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function WinnerIcon({ player, size = 'normal' }: { player: Player; size?: 'normal' | 'small' }) {
  const isX = player === 'X';
  const dim = size === 'small' ? 24 : 40;
  
  if (isX) {
    return (
      <svg viewBox={`0 0 ${dim} ${dim}`} width={dim} height={dim}>
        <defs>
          <linearGradient id={`modalX${dim}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>
        </defs>
        <line
          x1={dim * 0.25} y1={dim * 0.25} x2={dim * 0.75} y2={dim * 0.75}
          stroke={`url(#modalX${dim})`}
          strokeWidth={dim * 0.15}
          strokeLinecap="round"
        />
        <line
          x1={dim * 0.75} y1={dim * 0.25} x2={dim * 0.25} y2={dim * 0.75}
          stroke={`url(#modalX${dim})`}
          strokeWidth={dim * 0.15}
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg viewBox={`0 0 ${dim} ${dim}`} width={dim} height={dim}>
      <defs>
        <linearGradient id={`modalO${dim}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ec4899" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
      </defs>
      <circle
        cx={dim * 0.5} cy={dim * 0.5} r={dim * 0.35}
        stroke={`url(#modalO${dim})`}
        strokeWidth={dim * 0.15}
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}
