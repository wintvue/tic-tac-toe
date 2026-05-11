import { Player, Difficulty } from '@/app/hooks/useGameState';

export function getAIMove(
  board: (Player | null)[],
  aiPlayer: Player,
  difficulty: Difficulty
): number {
  const availableMoves = board.reduce<number[]>((moves, cell, index) => {
    if (cell === null) moves.push(index);
    return moves;
  }, []);

  if (availableMoves.length === 0) return -1;

  switch (difficulty) {
    case 'easy':
      return getEasyMove(board, availableMoves);
    case 'medium':
      return getMediumMove(board, availableMoves, aiPlayer);
    case 'hard':
      return getHardMove(board, aiPlayer);
    default:
      return getEasyMove(board, availableMoves);
  }
}

function getEasyMove(board: (Player | null)[], availableMoves: number[]): number {
  // Random move
  return availableMoves[Math.floor(Math.random() * availableMoves.length)];
}

function getMediumMove(
  board: (Player | null)[],
  availableMoves: number[],
  aiPlayer: Player
): number {
  const humanPlayer = aiPlayer === 'X' ? 'O' : 'X';

  // 50% chance to make the optimal move, 50% random
  if (Math.random() > 0.5) {
    return getHardMove(board, aiPlayer);
  }

  // Check if AI can win
  for (const move of availableMoves) {
    const testBoard = [...board];
    testBoard[move] = aiPlayer;
    if (checkWin(testBoard, aiPlayer)) {
      return move;
    }
  }

  // Check if human can win and block
  for (const move of availableMoves) {
    const testBoard = [...board];
    testBoard[move] = humanPlayer;
    if (checkWin(testBoard, humanPlayer)) {
      return move;
    }
  }

  // Take center if available
  if (availableMoves.includes(4)) {
    return 4;
  }

  // Take a corner
  const corners = [0, 2, 6, 8].filter(corner => availableMoves.includes(corner));
  if (corners.length > 0) {
    return corners[Math.floor(Math.random() * corners.length)];
  }

  // Random move
  return availableMoves[Math.floor(Math.random() * availableMoves.length)];
}

function getHardMove(board: (Player | null)[], aiPlayer: Player): number {
  const humanPlayer = aiPlayer === 'X' ? 'O' : 'X';
  
  // Use minimax algorithm
  const result = minimax(board, aiPlayer, aiPlayer, humanPlayer, 0);
  return result.move;
}

interface MinimaxResult {
  score: number;
  move: number;
}

function minimax(
  board: (Player | null)[],
  currentPlayer: Player,
  aiPlayer: Player,
  humanPlayer: Player,
  depth: number
): MinimaxResult {
  const availableMoves = board.reduce<number[]>((moves, cell, index) => {
    if (cell === null) moves.push(index);
    return moves;
  }, []);

  // Terminal states
  if (checkWin(board, aiPlayer)) {
    return { score: 10 - depth, move: -1 };
  }
  if (checkWin(board, humanPlayer)) {
    return { score: depth - 10, move: -1 };
  }
  if (availableMoves.length === 0) {
    return { score: 0, move: -1 };
  }

  const moves: { score: number; move: number }[] = [];

  for (const move of availableMoves) {
    const testBoard = [...board];
    testBoard[move] = currentPlayer;

    const result = minimax(
      testBoard,
      currentPlayer === aiPlayer ? humanPlayer : aiPlayer,
      aiPlayer,
      humanPlayer,
      depth + 1
    );

    moves.push({ score: result.score, move });
  }

  if (currentPlayer === aiPlayer) {
    // Maximize
    const bestMove = moves.reduce((best, current) => 
      current.score > best.score ? current : best
    );
    return bestMove;
  } else {
    // Minimize
    const bestMove = moves.reduce((best, current) => 
      current.score < best.score ? current : best
    );
    return bestMove;
  }
}

const WINNING_COMBINATIONS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
  [0, 4, 8], [2, 4, 6],            // Diagonals
];

function checkWin(board: (Player | null)[], player: Player): boolean {
  return WINNING_COMBINATIONS.some(combination => {
    const [a, b, c] = combination;
    return board[a] === player && board[b] === player && board[c] === player;
  });
}
