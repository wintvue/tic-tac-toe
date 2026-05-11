'use client';

import { useState, useCallback, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Board } from '@/app/components/Board';
import { PlayerIndicator } from '@/app/components/PlayerIndicator';
import { ScorePanel } from '@/app/components/ScorePanel';
import { GameOverModal } from '@/app/components/GameOverModal';
import { MoveHistory } from '@/app/components/MoveHistory';
import { useGameState, GameMode, Difficulty, Player } from '@/app/hooks/useGameState';
import { getAIMove } from '@/app/lib/ai';
import { Sparkles, Gamepad2 } from 'lucide-react';

export default function Home() {
  const [gameMode, setGameMode] = useState<GameMode>('pvp');
  const [difficulty, setDifficulty] = useState<Difficulty>('medium');
  const [isAIThinking, setIsAIThinking] = useState(false);
  
  const {
    board,
    currentPlayer,
    winner,
    winningLine,
    status,
    scores,
    moveHistory,
    currentMoveIndex,
    makeMove,
    undo,
    redo,
    resetGame,
    resetScores,
    canUndo,
    canRedo,
  } = useGameState(gameMode, difficulty);

  const [showModal, setShowModal] = useState(false);

  // Handle AI moves
  useEffect(() => {
    if (
      gameMode === 'ai' && 
      currentPlayer === 'O' && 
      status === 'playing' && 
      !isAIThinking
    ) {
      setIsAIThinking(true);
      
      // Add a small delay for more natural feel
      const delay = difficulty === 'easy' ? 500 : difficulty === 'medium' ? 750 : 1000;
      
      const timer = setTimeout(() => {
        const aiMove = getAIMove(board, 'O', difficulty);
        if (aiMove !== -1) {
          makeMove(aiMove);
        }
        setIsAIThinking(false);
      }, delay);

      return () => clearTimeout(timer);
    }
  }, [gameMode, currentPlayer, status, board, difficulty, isAIThinking, makeMove]);

  // Show modal when game ends
  useEffect(() => {
    if (status === 'won' || status === 'draw') {
      const timer = setTimeout(() => {
        setShowModal(true);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [status]);

  const handleCellClick = useCallback((index: number) => {
    if (status !== 'playing') return;
    if (gameMode === 'ai' && currentPlayer === 'O') return; // Prevent clicking during AI turn
    makeMove(index);
  }, [status, gameMode, currentPlayer, makeMove]);

  const handleJumpToMove = useCallback((index: number) => {
    // Jump to specific move in history
    const diff = index - currentMoveIndex;
    if (diff > 0) {
      for (let i = 0; i < diff; i++) {
        redo();
      }
    } else if (diff < 0) {
      for (let i = 0; i < Math.abs(diff); i++) {
        undo();
      }
    }
  }, [currentMoveIndex, undo, redo]);

  const handlePlayAgain = useCallback(() => {
    resetGame();
    setShowModal(false);
  }, [resetGame]);

  return (
    <main className="min-h-screen bg-slate-950 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        {/* Gradient orbs */}
        <motion.div
          className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-violet-600/20 rounded-full blur-[120px]"
          animate={{
            x: [0, 50, 0],
            y: [0, 30, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-cyan-600/15 rounded-full blur-[140px]"
          animate={{
            x: [0, -40, 0],
            y: [0, -50, 0],
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute top-[40%] right-[20%] w-[300px] h-[300px] bg-pink-600/10 rounded-full blur-[100px]"
          animate={{
            x: [0, 30, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        
        {/* Grid pattern overlay */}
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-4 py-8 lg:py-12">
        {/* Header */}
        <motion.header
          className="text-center mb-8 lg:mb-12"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-center gap-3 mb-2">
            <div className="p-3 rounded-2xl bg-gradient-to-br from-violet-500/20 to-cyan-500/20 border border-white/10">
              <Gamepad2 className="w-8 h-8 text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-400" />
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-violet-400 via-cyan-400 to-pink-400 bg-clip-text text-transparent">
              Tic Tac Toe
            </h1>
            <Sparkles className="w-6 h-6 text-cyan-400 animate-pulse" />
          </div>
          <p className="text-slate-400 text-lg max-w-md mx-auto">
            Challenge a friend or test your skills against our AI
          </p>
        </motion.header>

        {/* Game Mode & Player Indicator */}
        <div className="mb-8">
          <PlayerIndicator
            currentPlayer={currentPlayer}
            gameMode={gameMode}
            difficulty={difficulty}
            onGameModeChange={setGameMode}
            onDifficultyChange={setDifficulty}
            status={status}
          />
        </div>

        {/* AI Thinking Indicator */}
        {isAIThinking && (
          <motion.div
            className="text-center mb-4"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 text-slate-400">
              <motion.div
                className="w-2 h-2 rounded-full bg-pink-400"
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ duration: 0.6, repeat: Infinity }}
              />
              <motion.div
                className="w-2 h-2 rounded-full bg-pink-400"
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
              />
              <motion.div
                className="w-2 h-2 rounded-full bg-pink-400"
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
              />
              <span className="ml-2 text-sm">AI is thinking...</span>
            </span>
          </motion.div>
        )}

        {/* Main Game Area */}
        <div className="flex flex-col lg:flex-row items-start justify-center gap-8 lg:gap-12 max-w-6xl mx-auto">
          {/* Left: Move History */}
          <div className="w-full lg:w-72 order-2 lg:order-1">
            <MoveHistory
              history={moveHistory}
              currentMoveIndex={currentMoveIndex}
              onUndo={undo}
              onRedo={redo}
              onJumpToMove={handleJumpToMove}
              canUndo={canUndo}
              canRedo={canRedo}
              onReset={resetGame}
            />
          </div>

          {/* Center: Game Board */}
          <div className="flex-1 flex justify-center order-1 lg:order-2">
            <Board
              board={board}
              winningLine={winningLine}
              status={status}
              onCellClick={handleCellClick}
            />
          </div>

          {/* Right: Score Panel */}
          <div className="w-full lg:w-72 order-3">
            <ScorePanel
              scores={scores}
              onResetScores={resetScores}
            />
          </div>
        </div>

        {/* Footer */}
        <motion.footer
          className="text-center mt-12 text-slate-500 text-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <p>Built with Next.js, TypeScript & Framer Motion</p>
        </motion.footer>
      </div>

      {/* Game Over Modal */}
      <GameOverModal
        isOpen={showModal}
        winner={winner}
        isDraw={status === 'draw'}
        gameMode={gameMode}
        onPlayAgain={handlePlayAgain}
        onClose={() => setShowModal(false)}
      />
    </main>
  );
}
