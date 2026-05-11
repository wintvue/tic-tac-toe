'use client';

import { useState, useCallback, useEffect } from 'react';

export type Player = 'X' | 'O';
export type GameMode = 'pvp' | 'ai';
export type Difficulty = 'easy' | 'medium' | 'hard';
export type GameStatus = 'playing' | 'won' | 'draw';

export interface GameState {
  board: (Player | null)[];
  currentPlayer: Player;
  winner: Player | null;
  winningLine: number[] | null;
  status: GameStatus;
  moveHistory: { board: (Player | null)[]; currentPlayer: Player }[];
  currentMoveIndex: number;
  scores: {
    X: number;
    O: number;
    draws: number;
  };
}

const initialBoard: (Player | null)[] = Array(9).fill(null);

const WINNING_COMBINATIONS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
  [0, 4, 8], [2, 4, 6],            // Diagonals
];

export function useGameState(gameMode: GameMode = 'pvp', difficulty: Difficulty = 'medium') {
  const [state, setState] = useState<GameState>({
    board: initialBoard,
    currentPlayer: 'X',
    winner: null,
    winningLine: null,
    status: 'playing',
    moveHistory: [{ board: initialBoard, currentPlayer: 'X' }],
    currentMoveIndex: 0,
    scores: { X: 0, O: 0, draws: 0 },
  });

  const checkWinner = useCallback((board: (Player | null)[]): { winner: Player | null; line: number[] | null } => {
    for (const combination of WINNING_COMBINATIONS) {
      const [a, b, c] = combination;
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return { winner: board[a], line: combination };
      }
    }
    return { winner: null, line: null };
  }, []);

  const isBoardFull = useCallback((board: (Player | null)[]): boolean => {
    return board.every(cell => cell !== null);
  }, []);

  const makeMove = useCallback((index: number) => {
    setState(prevState => {
      if (prevState.board[index] || prevState.status !== 'playing') {
        return prevState;
      }

      const newBoard = [...prevState.board];
      newBoard[index] = prevState.currentPlayer;

      const { winner, line } = checkWinner(newBoard);
      const boardFull = isBoardFull(newBoard);
      
      let newStatus: GameStatus = 'playing';
      if (winner) {
        newStatus = 'won';
      } else if (boardFull) {
        newStatus = 'draw';
      }

      const newScores = { ...prevState.scores };
      if (winner) {
        newScores[winner]++;
      } else if (boardFull) {
        newScores.draws++;
      }

      const newMoveIndex = prevState.currentMoveIndex + 1;
      const newHistory = prevState.moveHistory.slice(0, newMoveIndex);
      newHistory.push({
        board: newBoard,
        currentPlayer: prevState.currentPlayer === 'X' ? 'O' : 'X',
      });

      return {
        ...prevState,
        board: newBoard,
        currentPlayer: prevState.currentPlayer === 'X' ? 'O' : 'X',
        winner,
        winningLine: line,
        status: newStatus,
        moveHistory: newHistory,
        currentMoveIndex: newMoveIndex,
        scores: newScores,
      };
    });
  }, [checkWinner, isBoardFull]);

  const undo = useCallback(() => {
    setState(prevState => {
      if (prevState.currentMoveIndex <= 0) return prevState;

      const newIndex = prevState.currentMoveIndex - 1;
      const historyState = prevState.moveHistory[newIndex];

      return {
        ...prevState,
        board: historyState.board,
        currentPlayer: historyState.currentPlayer,
        winner: null,
        winningLine: null,
        status: 'playing',
        currentMoveIndex: newIndex,
      };
    });
  }, []);

  const redo = useCallback(() => {
    setState(prevState => {
      if (prevState.currentMoveIndex >= prevState.moveHistory.length - 1) return prevState;

      const newIndex = prevState.currentMoveIndex + 1;
      const historyState = prevState.moveHistory[newIndex];
      const previousState = prevState.moveHistory[newIndex - 1];

      // Check if the move we're redoing resulted in a win
      const { winner, line } = checkWinner(historyState.board);
      const boardFull = isBoardFull(historyState.board);
      
      let newStatus: GameStatus = 'playing';
      if (winner) {
        newStatus = 'won';
      } else if (boardFull) {
        newStatus = 'draw';
      }

      return {
        ...prevState,
        board: historyState.board,
        currentPlayer: historyState.currentPlayer,
        winner,
        winningLine: line,
        status: newStatus,
        currentMoveIndex: newIndex,
      };
    });
  }, [checkWinner, isBoardFull]);

  const resetGame = useCallback(() => {
    setState(prevState => ({
      board: initialBoard,
      currentPlayer: 'X',
      winner: null,
      winningLine: null,
      status: 'playing',
      moveHistory: [{ board: initialBoard, currentPlayer: 'X' }],
      currentMoveIndex: 0,
      scores: prevState.scores, // Keep scores
    }));
  }, []);

  const resetScores = useCallback(() => {
    setState(prevState => ({
      ...prevState,
      scores: { X: 0, O: 0, draws: 0 },
    }));
  }, []);

  const getAvailableMoves = useCallback((board: (Player | null)[] = state.board): number[] => {
    return board.reduce<number[]>((moves, cell, index) => {
      if (cell === null) moves.push(index);
      return moves;
    }, []);
  }, [state.board]);

  return {
    ...state,
    makeMove,
    undo,
    redo,
    resetGame,
    resetScores,
    getAvailableMoves,
    canUndo: state.currentMoveIndex > 0,
    canRedo: state.currentMoveIndex < state.moveHistory.length - 1,
  };
}
