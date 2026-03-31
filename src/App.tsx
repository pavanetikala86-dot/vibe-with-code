import { useState } from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 font-mono flex flex-col items-center py-12 px-4 overflow-x-hidden relative selection:bg-fuchsia-500/30">
      {/* Background ambient glows */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-cyan-600/10 blur-[120px] pointer-events-none" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-fuchsia-600/10 blur-[120px] pointer-events-none" />

      {/* Header */}
      <header className="mb-10 text-center z-10">
        <h1 className="text-5xl md:text-6xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500 drop-shadow-[0_0_15px_rgba(217,70,239,0.5)] mb-2">
          NEON SYNTH
        </h1>
        <p className="text-cyan-400/80 tracking-widest uppercase text-sm font-semibold">
          Cybernetic Snake Protocol
        </p>
      </header>

      {/* Main Content Area */}
      <main className="flex flex-col xl:flex-row items-center xl:items-start justify-center gap-12 z-10 w-full max-w-6xl">
        
        {/* Left/Top: Game Area */}
        <div className="flex flex-col items-center">
          {/* Score Board */}
          <div className="flex justify-between w-full max-w-[400px] mb-4 px-4 py-3 bg-gray-900/60 border border-gray-800 rounded-lg backdrop-blur-sm">
            <div className="flex flex-col">
              <span className="text-gray-500 text-xs uppercase tracking-wider font-bold mb-1">Score</span>
              <span 
                className="text-5xl md:text-6xl font-digital glitch-text text-cyan-400 drop-shadow-[0_0_8px_rgba(6,182,212,0.6)] leading-none"
                data-text={score.toString().padStart(4, '0')}
              >
                {score.toString().padStart(4, '0')}
              </span>
            </div>
            <div className="flex flex-col items-end">
              <span className="text-gray-500 text-xs uppercase tracking-wider font-bold mb-1">High Score</span>
              <span 
                className="text-5xl md:text-6xl font-digital glitch-text text-fuchsia-400 drop-shadow-[0_0_8px_rgba(217,70,239,0.6)] leading-none"
                data-text={highScore.toString().padStart(4, '0')}
              >
                {highScore.toString().padStart(4, '0')}
              </span>
            </div>
          </div>

          <SnakeGame 
            score={score} 
            setScore={setScore} 
            highScore={highScore} 
            setHighScore={setHighScore} 
          />
        </div>

        {/* Right/Bottom: Music Player */}
        <div className="flex flex-col items-center xl:mt-20">
          <MusicPlayer />
        </div>

      </main>
    </div>
  );
}
