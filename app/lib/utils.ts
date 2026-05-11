import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function generateConfetti(count: number = 100): Array<{
  id: number;
  x: number;
  y: number;
  color: string;
  rotation: number;
  scale: number;
}> {
  const colors = [
    '#8b5cf6', // violet-500
    '#06b6d4', // cyan-500
    '#ec4899', // pink-500
    '#10b981', // emerald-500
    '#f59e0b', // amber-500
    '#3b82f6', // blue-500
  ];

  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    color: colors[Math.floor(Math.random() * colors.length)],
    rotation: Math.random() * 360,
    scale: 0.5 + Math.random() * 1,
  }));
}

export function formatMoveNumber(moveIndex: number): string {
  if (moveIndex === 0) return 'Game Start';
  return `Move ${moveIndex}`;
}

export function getWinLineCoords(
  winningLine: number[] | null,
  cellSize: number = 100,
  gap: number = 16
): { x1: number; y1: number; x2: number; y2: number } | null {
  if (!winningLine || winningLine.length !== 3) return null;

  const totalSize = cellSize + gap;
  
  const getCenter = (index: number) => ({
    x: (index % 3) * totalSize + cellSize / 2,
    y: Math.floor(index / 3) * totalSize + cellSize / 2,
  });

  const start = getCenter(winningLine[0]);
  const end = getCenter(winningLine[2]);

  return {
    x1: start.x,
    y1: start.y,
    x2: end.x,
    y2: end.y,
  };
}
