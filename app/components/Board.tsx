'use client';

import { motion } from 'framer-motion';
import { Cell } from './Cell';
import { Player } from '@/app/hooks/useGameState';

interface BoardProps {
  board: (Player | null)[];
  winningLine: number[] | null;
  status: 'playing' | 'won' | 'draw';
  onCellClick: (index: number) => void;
}

export function Board({ board, winningLine, status, onCellClick }: BoardProps) {
  const isWinningCell = (index: number) => {
    return winningLine?.includes(index) ?? false;
  };

  return (
    <div className="relative">
      {/* Board container with glass effect */}
      <motion.div
        className="relative p-4 sm:p-6 md:p-8 rounded-3xl bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        {/* Grid */}
        <div className="grid grid-cols-3 gap-3 sm:gap-4 md:gap-4 relative">
          {board.map((cell, index) => (
            <Cell
              key={index}
              value={cell}
              index={index}
              onClick={() => onCellClick(index)}
              isWinningCell={isWinningCell(index)}
              isDisabled={status !== 'playing'}
            />
          ))}
        </div>

        {/* Winning line animation */}
        {status === 'won' && winningLine && (
          <WinningLine winningLine={winningLine} />
        )}
      </motion.div>

      {/* Ambient glow behind board */}
      <div className="absolute -inset-4 bg-gradient-to-r from-violet-500/20 via-cyan-500/10 to-pink-500/20 rounded-[2rem] blur-3xl -z-10 opacity-60" />
    </div>
  );
}

function WinningLine({ winningLine }: { winningLine: number[] }) {
  const [a, , c] = winningLine;
  
  // Calculate positions based on grid cell positions
  const getCellCenterPercent = (index: number) => {
    const row = Math.floor(index / 3);
    const col = index % 3;
    // Each cell is 1/3 of the grid (33.33%), center is at half of that (16.67%)
    // Plus padding adjustments
    return {
      x: col * 33.33 + 16.67,
      y: row * 33.33 + 16.67,
    };
  };

  const start = getCellCenterPercent(a);
  const end = getCellCenterPercent(c);

  // Calculate angle
  const dx = end.x - start.x;
  const dy = end.y - start.y;
  const angle = Math.atan2(dy, dx) * (180 / Math.PI);
  
  // Calculate length as percentage of container
  const lengthPercent = Math.sqrt(dx * dx + dy * dy);
  
  // Adjust for gap spacing (approximate)
  const adjustedLength = lengthPercent * 0.9;

  return (
    <motion.div
      className="absolute h-1.5 sm:h-2 rounded-full bg-gradient-to-r from-violet-500 via-cyan-400 to-pink-500 shadow-[0_0_20px_rgba(139,92,246,0.8),0_0_40px_rgba(6,182,212,0.6),0_0_60px_rgba(236,72,153,0.4)] z-10"
      style={{
        left: `${start.x}%`,
        top: `${start.y}%`,
        width: 0,
        transformOrigin: 'left center',
        transform: `translate(-50%, -50%) rotate(${angle}deg)`,
      }}
      initial={{ width: 0, opacity: 0 }}
      animate={{ width: `${adjustedLength}%`, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.2, ease: 'easeOut' }}
    />
  );
}
