import { useState, useEffect, useCallback, useRef } from 'react';

type Point = { x: number; y: number };

const GRID_SIZE = 20;
const INITIAL_SNAKE: Point[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION: Point = { x: 0, y: -1 };
const GAME_SPEED = 120;

interface SnakeGameProps {
  score: number;
  setScore: (score: number) => void;
  highScore: number;
  setHighScore: (score: number) => void;
}

export default function SnakeGame({ score, setScore, highScore, setHighScore }: SnakeGameProps) {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [gameOver, setGameOver] = useState<boolean>(false);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [hasStarted, setHasStarted] = useState<boolean>(false);
  
  const directionRef = useRef(INITIAL_DIRECTION);
  const gameAreaRef = useRef<HTMLDivElement>(null);

  const generateFood = useCallback((currentSnake: Point[]): Point => {
    let newFood: Point;
    let isOccupied = true;
    while (isOccupied) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // eslint-disable-next-line no-loop-func
      isOccupied = currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
    }
    return newFood!;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    directionRef.current = INITIAL_DIRECTION;
    setScore(0);
    setGameOver(false);
    setIsPaused(false);
    setHasStarted(true);
    setFood(generateFood(INITIAL_SNAKE));
    gameAreaRef.current?.focus();
  };

  useEffect(() => {
    if (!hasStarted) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      // Prevent default scrolling for arrow keys and space
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(e.key)) {
        e.preventDefault();
      }

      if (e.key === ' ' && !gameOver) {
        setIsPaused(prev => !prev);
        return;
      }

      if (isPaused || gameOver) return;

      const currentDir = directionRef.current;
      
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (currentDir.y !== 1) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (currentDir.y !== -1) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (currentDir.x !== 1) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (currentDir.x !== -1) setDirection({ x: 1, y: 0 });
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPaused, gameOver, hasStarted]);

  useEffect(() => {
    if (gameOver || isPaused || !hasStarted) return;

    const moveSnake = () => {
      setSnake((prevSnake) => {
        const head = prevSnake[0];
        const newHead = {
          x: head.x + direction.x,
          y: head.y + direction.y,
        };

        directionRef.current = direction;

        // Check wall collision
        if (
          newHead.x < 0 ||
          newHead.x >= GRID_SIZE ||
          newHead.y < 0 ||
          newHead.y >= GRID_SIZE
        ) {
          handleGameOver();
          return prevSnake;
        }

        // Check self collision
        if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
          handleGameOver();
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        // Check food collision
        if (newHead.x === food.x && newHead.y === food.y) {
          const newScore = score + 10;
          setScore(newScore);
          if (newScore > highScore) {
            setHighScore(newScore);
          }
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    };

    const gameInterval = setInterval(moveSnake, GAME_SPEED);
    return () => clearInterval(gameInterval);
  }, [direction, food, gameOver, isPaused, hasStarted, score, highScore, setScore, setHighScore, generateFood]);

  const handleGameOver = () => {
    setGameOver(true);
    setHasStarted(false);
  };

  return (
    <div 
      className="relative bg-gray-900/50 backdrop-blur-sm border-2 border-cyan-500/50 rounded-lg p-2 shadow-[0_0_30px_rgba(6,182,212,0.15)] outline-none"
      tabIndex={0}
      ref={gameAreaRef}
    >
      {/* Game Grid */}
      <div 
        className="grid bg-gray-950/80 border border-gray-800 rounded"
        style={{ 
          gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))`,
          width: 'min(80vw, 400px)',
          height: 'min(80vw, 400px)'
        }}
      >
        {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
          const x = i % GRID_SIZE;
          const y = Math.floor(i / GRID_SIZE);
          
          const isSnakeHead = snake[0].x === x && snake[0].y === y;
          const isSnakeBody = snake.some((segment, idx) => idx !== 0 && segment.x === x && segment.y === y);
          const isFood = food.x === x && food.y === y;

          return (
            <div 
              key={i} 
              className={`
                w-full h-full border-[0.5px] border-gray-800/30
                ${isSnakeHead ? 'bg-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.8)] z-10 rounded-sm' : ''}
                ${isSnakeBody ? 'bg-cyan-600/80 shadow-[0_0_5px_rgba(6,182,212,0.5)] rounded-sm' : ''}
                ${isFood ? 'bg-fuchsia-500 shadow-[0_0_12px_rgba(217,70,239,0.9)] rounded-full scale-75' : ''}
              `}
            />
          );
        })}
      </div>

      {/* Overlays */}
      {(!hasStarted || gameOver || isPaused) && (
        <div className="absolute inset-0 bg-gray-950/80 backdrop-blur-sm flex flex-col items-center justify-center rounded-lg z-20">
          {gameOver ? (
            <>
              <h2 className="text-4xl font-bold text-red-500 mb-2 drop-shadow-[0_0_10px_rgba(239,68,68,0.8)]">GAME OVER</h2>
              <p className="text-cyan-300 mb-6 text-lg">Final Score: {score}</p>
              <button 
                onClick={resetGame}
                className="px-6 py-3 bg-transparent border-2 border-cyan-400 text-cyan-400 font-bold rounded hover:bg-cyan-400 hover:text-gray-900 transition-all shadow-[0_0_15px_rgba(6,182,212,0.4)] hover:shadow-[0_0_25px_rgba(6,182,212,0.8)] uppercase tracking-widest"
              >
                Play Again
              </button>
            </>
          ) : !hasStarted ? (
            <>
              <h2 className="text-3xl font-bold text-cyan-400 mb-6 drop-shadow-[0_0_10px_rgba(6,182,212,0.8)] tracking-widest">NEON SNAKE</h2>
              <button 
                onClick={resetGame}
                className="px-6 py-3 bg-transparent border-2 border-fuchsia-500 text-fuchsia-500 font-bold rounded hover:bg-fuchsia-500 hover:text-gray-900 transition-all shadow-[0_0_15px_rgba(217,70,239,0.4)] hover:shadow-[0_0_25px_rgba(217,70,239,0.8)] uppercase tracking-widest"
              >
                Start Game
              </button>
              <p className="text-gray-500 mt-6 text-sm flex gap-4">
                <span><kbd className="bg-gray-800 px-2 py-1 rounded text-gray-300">WASD</kbd> / <kbd className="bg-gray-800 px-2 py-1 rounded text-gray-300">Arrows</kbd> to move</span>
              </p>
            </>
          ) : isPaused ? (
            <>
              <h2 className="text-3xl font-bold text-yellow-400 mb-6 drop-shadow-[0_0_10px_rgba(250,204,21,0.8)] tracking-widest">PAUSED</h2>
              <button 
                onClick={() => setIsPaused(false)}
                className="px-6 py-3 bg-transparent border-2 border-yellow-400 text-yellow-400 font-bold rounded hover:bg-yellow-400 hover:text-gray-900 transition-all shadow-[0_0_15px_rgba(250,204,21,0.4)] hover:shadow-[0_0_25px_rgba(250,204,21,0.8)] uppercase tracking-widest"
              >
                Resume
              </button>
            </>
          ) : null}
        </div>
      )}
    </div>
  );
}
