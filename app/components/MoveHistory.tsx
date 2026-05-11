'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Player } from '@/app/hooks/useGameState';
import { History, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';

interface MoveHistoryProps {
  history: { board: (Player | null)[]; currentPlayer: Player }[];
  currentMoveIndex: number;
  onUndo: () => void;
  onRedo: () => void;
  onJumpToMove: (index: number) => void;
  canUndo: boolean;
  canRedo: boolean;
  onReset: () => void;
}

export function MoveHistory({
  history,
  currentMoveIndex,
  onUndo,
  onRedo,
  onJumpToMove,
  canUndo,
  canRedo,
  onReset,
}: MoveHistoryProps) {
  return (
    <motion.div
      className="w-full max-w-sm mx-auto"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
    >
      <div className="
        relative overflow-hidden rounded-3xl
        bg-white/5 backdrop-blur-xl
        border border-white/10
        p-6
        shadow-[0_8px_32px_rgba(0,0,0,0.4)]
      ">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <History className="w-5 h-5 text-cyan-400" />
            <h3 className="text-lg font-bold text-white">Move History</h3>
          </div>
          <button
            onClick={onReset}
            className="
              p-2 rounded-xl
              text-slate-400 hover:text-white
              bg-white/5 hover:bg-white/10
              border border-white/5 hover:border-white/20
              transition-all duration-300
            "
            title="Reset Game"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        {/* Control Buttons */}
        <div className="flex gap-2 mb-4">
          <ControlButton 
            onClick={onUndo} 
            disabled={!canUndo}
            icon={<ChevronLeft className="w-5 h-5" />}
            label="Undo"
          />
          <ControlButton 
            onClick={onRedo} 
            disabled={!canRedo}
            icon={<ChevronRight className="w-5 h-5" />}
            label="Redo"
          />
        </div>

        {/* Current Move Indicator */}
        <div className="text-center mb-4">
          <span className="text-sm text-slate-400">
            Current: <span className="text-white font-medium">
              {currentMoveIndex === 0 ? 'Game Start' : `Move ${currentMoveIndex}`}
            </span>
            <span className="text-slate-500 mx-2">/</span>
            <span className="text-slate-500">{history.length - 1} total</span>
          </span>
        </div>

        {/* Move Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-violet-500/50 via-cyan-500/50 to-transparent" />
          
          {/* Move dots */}
          <div className="space-y-2 max-h-48 overflow-y-auto pr-2 custom-scrollbar">
            <AnimatePresence mode="popLayout">
              {history.map((move, index) => (
                <motion.button
                  key={index}
                  onClick={() => onJumpToMove(index)}
                  className={`
                    relative flex items-center gap-3 w-full p-2 rounded-xl
                    transition-all duration-300
                    ${index === currentMoveIndex 
                      ? 'bg-white/10' 
                      : 'hover:bg-white/5'
                    }
                  `}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ delay: index * 0.05 }}
                  layout
                >
                  {/* Dot on timeline */}
                  <div className={`
                    relative z-10 w-4 h-4 rounded-full border-2 flex-shrink-0
                    ${index === currentMoveIndex
                      ? 'bg-gradient-to-r from-violet-500 to-cyan-500 border-white shadow-[0_0_10px_rgba(139,92,246,0.5)]'
                      : index < currentMoveIndex
                        ? 'bg-violet-500/30 border-violet-400/50'
                        : 'bg-slate-700 border-slate-500'
                    }
                  `}>
                    {index === currentMoveIndex && (
                      <motion.div
                        className="absolute inset-0 rounded-full bg-violet-400"
                        animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      />
                    )}
                  </div>

                  {/* Move info */}
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-slate-400 w-16 text-left">
                      {index === 0 ? 'Start' : `Move ${index}`}
                    </span>
                    {index > 0 && (
                      <>
                        <span className="text-slate-500">-</span>
                        <PlayerBadge player={move.currentPlayer === 'X' ? 'O' : 'X'} />
                      </>
                    )}
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Background decoration */}
        <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/10 rounded-full blur-3xl -z-10" />
        <div className="absolute bottom-0 left-0 w-20 h-20 bg-violet-500/10 rounded-full blur-3xl -z-10" />
      </div>
    </motion.div>
  );
}

interface ControlButtonProps {
  onClick: () => void;
  disabled: boolean;
  icon: React.ReactNode;
  label: string;
}

function ControlButton({ onClick, disabled, icon, label }: ControlButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        flex-1 flex items-center justify-center gap-2
        px-4 py-2 rounded-xl font-medium text-sm
        transition-all duration-300
        ${disabled
          ? 'bg-white/5 text-slate-600 cursor-not-allowed'
          : 'bg-white/10 text-white hover:bg-white/20 hover:shadow-[0_0_15px_rgba(139,92,246,0.3)]'
        }
      `}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}

function PlayerBadge({ player }: { player: Player }) {
  const isX = player === 'X';
  
  return (
    <span className={`
      inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold
      ${isX 
        ? 'bg-gradient-to-br from-violet-500/30 to-cyan-500/30 text-violet-300 border border-violet-500/30' 
        : 'bg-gradient-to-br from-pink-500/30 to-amber-500/30 text-pink-300 border border-pink-500/30'
      }
    `}>
      {player}
    </span>
  );
}
