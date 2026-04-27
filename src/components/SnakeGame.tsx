import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, RefreshCcw, Pause, Play } from 'lucide-react';
import { GRID_SIZE, CANVAS_SIZE, INITIAL_SPEED } from '../constants';

const SnakeGame: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState([{ x: 10, y: 10 }]);
  const [food, setFood] = useState({ x: 15, y: 15 });
  const [direction, setDirection] = useState<'UP' | 'DOWN' | 'LEFT' | 'RIGHT'>('RIGHT');
  const [score, setScore] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);

  const moveSnake = useCallback(() => {
    if (isGameOver || isPaused) return;

    setSnake((prevSnake) => {
      const head = { ...prevSnake[0] };

      switch (direction) {
        case 'UP': head.y -= 1; break;
        case 'DOWN': head.y += 1; break;
        case 'LEFT': head.x -= 1; break;
        case 'RIGHT': head.x += 1; break;
      }

      // Wall collision
      if (
        head.x < 0 ||
        head.x >= GRID_SIZE ||
        head.y < 0 ||
        head.y >= GRID_SIZE ||
        prevSnake.some((segment) => segment.x === head.x && segment.y === head.y)
      ) {
        setIsGameOver(true);
        return prevSnake;
      }

      const newSnake = [head, ...prevSnake];

      // Food collision
      if (head.x === food.x && head.y === food.y) {
        setScore((s) => s + 10);
        setFood({
          x: Math.floor(Math.random() * GRID_SIZE),
          y: Math.floor(Math.random() * GRID_SIZE),
        });
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, isGameOver, isPaused]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction !== 'DOWN') setDirection('UP'); break;
        case 'ArrowDown': if (direction !== 'UP') setDirection('DOWN'); break;
        case 'ArrowLeft': if (direction !== 'RIGHT') setDirection('LEFT'); break;
        case 'ArrowRight': if (direction !== 'LEFT') setDirection('RIGHT'); break;
        case ' ': setIsPaused((p) => !p); break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    const interval = setInterval(moveSnake, INITIAL_SPEED);
    return () => clearInterval(interval);
  }, [moveSnake]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

    // Draw snake
    snake.forEach((segment, i) => {
      ctx.fillStyle = i === 0 ? '#06b6d4' : '#0891b2';
      ctx.shadowBlur = i === 0 ? 15 : 5;
      ctx.shadowColor = '#06b6d4';
      ctx.fillRect(
        segment.x * (CANVAS_SIZE / GRID_SIZE),
        segment.y * (CANVAS_SIZE / GRID_SIZE),
        (CANVAS_SIZE / GRID_SIZE) - 1,
        (CANVAS_SIZE / GRID_SIZE) - 1
      );
    });

    // Draw food
    ctx.fillStyle = '#f43f5e';
    ctx.shadowBlur = 20;
    ctx.shadowColor = '#f43f5e';
    ctx.beginPath();
    const cellSize = CANVAS_SIZE / GRID_SIZE;
    ctx.arc(
      food.x * cellSize + cellSize / 2,
      food.y * cellSize + cellSize / 2,
      cellSize / 3,
      0,
      Math.PI * 2
    );
    ctx.fill();
    // Inner food glow
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(
      food.x * cellSize + cellSize / 2,
      food.y * cellSize + cellSize / 2,
      cellSize / 10,
      0,
      Math.PI * 2
    );
    ctx.fill();
  }, [snake, food]);

  const resetGame = () => {
    setSnake([{ x: 10, y: 10 }]);
    setFood({ x: 15, y: 15 });
    setDirection('RIGHT');
    setScore(0);
    setIsGameOver(false);
    setIsPaused(false);
  };

  return (
    <div className="relative flex flex-col items-center gap-6 p-8 bg-black/40 backdrop-blur-xl border border-brand-cyan/30 rounded-2xl shadow-[0_0_50px_rgba(6,182,212,0.1)]">
      <div className="flex w-full justify-between items-center mb-2 px-2">
        <div className="flex flex-col">
           <span className="text-[10px] text-white/30 uppercase tracking-widest font-mono">Module Alpha</span>
           <div className="flex items-center gap-2 text-brand-cyan font-mono text-3xl font-black">
             <Trophy size={28} className="animate-pulse" />
             <span className="tracking-tighter italic">{score.toLocaleString()}</span>
           </div>
        </div>
        <button
          onClick={() => setIsPaused((p) => !p)}
          className="text-brand-cyan hover:text-white transition-colors p-3 rounded-xl bg-brand-cyan/10 border border-brand-cyan/20 hover:border-brand-cyan/50"
        >
          {isPaused ? <Play size={24} fill="currentColor" /> : <Pause size={24} fill="currentColor" />}
        </button>
      </div>

      <div className="relative border-4 border-white/5 rounded-lg overflow-hidden glass-grid shadow-2xl">
        <canvas
          ref={canvasRef}
          width={CANVAS_SIZE}
          height={CANVAS_SIZE}
          className="block bg-[#050505]"
        />
        
        <AnimatePresence>
          {isGameOver && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-black/90 backdrop-blur-sm"
            >
              <h2 className="text-4xl font-black text-brand-rose mb-2 italic tracking-tighter">DATA CORRUPTION</h2>
              <p className="text-brand-cyan/50 font-mono mb-8 uppercase tracking-[0.2em]">Final Node Count: {score}</p>
              <button
                onClick={resetGame}
                className="flex items-center gap-2 bg-brand-cyan text-black px-8 py-4 rounded-sm font-black italic tracking-tighter hover:bg-white transition-all hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(6,182,212,0.4)]"
              >
                <RefreshCcw size={20} />
                REBOOT CORE
              </button>
            </motion.div>
          )}
          
          {isPaused && !isGameOver && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 backdrop-blur-[2px]"
            >
              <button
                onClick={() => setIsPaused(false)}
                className="group relative p-10 rounded-full bg-brand-cyan/10 border border-brand-cyan/30 hover:border-brand-cyan transition-all"
              >
                <Play size={64} className="text-brand-cyan group-hover:scale-110 transition-transform" fill="currentColor" />
                <div className="absolute inset-0 rounded-full animate-ping bg-brand-cyan/20" />
              </button>
              <p className="mt-6 text-brand-cyan font-mono text-xs tracking-[0.5em] animate-pulse">TERMINAL STANDBY</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      
      <div className="text-brand-cyan/30 text-[9px] uppercase tracking-[0.4em] font-mono flex items-center gap-4">
        <span>[ARROW_KEYS] NAV</span>
        <span className="w-1 h-1 bg-white/10 rounded-full"></span>
        <span>[SPACE] BUFFER</span>
      </div>
    </div>
  );
};

export default SnakeGame;
