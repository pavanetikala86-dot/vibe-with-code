import { useState, useEffect, useRef, useCallback } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX, Music } from 'lucide-react';

const TRACKS = [
  {
    id: 1,
    title: "Neon Horizon (AI Gen)",
    artist: "SynthBot Alpha",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
  },
  {
    id: 2,
    title: "Cybernetic Dreams (AI Gen)",
    artist: "Neural Network",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
  },
  {
    id: 3,
    title: "Digital Overdrive (AI Gen)",
    artist: "Deep Learning",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  useEffect(() => {
    if (isPlaying && audioRef.current) {
      audioRef.current.play().catch(() => {
        // Autoplay might be blocked
        setIsPlaying(false);
      });
    } else if (!isPlaying && audioRef.current) {
      audioRef.current.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const playNext = useCallback(() => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  }, []);

  const playPrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const handleEnded = () => {
    playNext();
  };

  return (
    <div className="w-80 bg-gray-900/80 backdrop-blur-md border border-fuchsia-500/50 rounded-xl p-6 shadow-[0_0_20px_rgba(217,70,239,0.2)] flex flex-col items-center">
      <div className="w-full flex items-center justify-between mb-6">
        <div className="flex items-center gap-2 text-fuchsia-400">
          <Music size={20} className={isPlaying ? "animate-pulse" : ""} />
          <span className="font-semibold tracking-wider text-sm uppercase">Now Playing</span>
        </div>
        <div className="flex gap-1">
          {[1, 2, 3].map((i) => (
            <div 
              key={i} 
              className={`w-1.5 bg-fuchsia-500 rounded-full transition-all duration-150 ${isPlaying ? 'animate-bounce' : 'h-1'}`}
              style={{ height: isPlaying ? `${Math.random() * 16 + 8}px` : '4px', animationDelay: `${i * 0.15}s` }}
            />
          ))}
        </div>
      </div>

      <div className="text-center mb-6 w-full">
        <h3 className="text-xl font-bold text-cyan-300 drop-shadow-[0_0_8px_rgba(6,182,212,0.8)] truncate">
          {currentTrack.title}
        </h3>
        <p className="text-gray-400 text-sm mt-1">{currentTrack.artist}</p>
      </div>

      <div className="flex items-center justify-center gap-6 mb-6">
        <button 
          onClick={playPrev}
          className="text-gray-400 hover:text-cyan-400 transition-colors drop-shadow-[0_0_5px_rgba(6,182,212,0)] hover:drop-shadow-[0_0_8px_rgba(6,182,212,0.8)]"
        >
          <SkipBack size={28} />
        </button>
        
        <button 
          onClick={togglePlay}
          className="w-14 h-14 flex items-center justify-center bg-gray-800 border-2 border-cyan-400 rounded-full text-cyan-400 hover:bg-cyan-400/10 transition-all shadow-[0_0_15px_rgba(6,182,212,0.4)] hover:shadow-[0_0_25px_rgba(6,182,212,0.6)]"
        >
          {isPlaying ? <Pause size={28} /> : <Play size={28} className="ml-1" />}
        </button>
        
        <button 
          onClick={playNext}
          className="text-gray-400 hover:text-cyan-400 transition-colors drop-shadow-[0_0_5px_rgba(6,182,212,0)] hover:drop-shadow-[0_0_8px_rgba(6,182,212,0.8)]"
        >
          <SkipForward size={28} />
        </button>
      </div>

      <div className="w-full flex items-center gap-3">
        <button 
          onClick={() => setIsMuted(!isMuted)}
          className="text-gray-400 hover:text-fuchsia-400 transition-colors"
        >
          {isMuted || volume === 0 ? <VolumeX size={20} /> : <Volume2 size={20} />}
        </button>
        <input 
          type="range" 
          min="0" 
          max="1" 
          step="0.01" 
          value={isMuted ? 0 : volume}
          onChange={(e) => {
            setVolume(parseFloat(e.target.value));
            if (isMuted) setIsMuted(false);
          }}
          className="w-full h-1.5 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-fuchsia-500"
        />
      </div>

      <audio 
        ref={audioRef} 
        src={currentTrack.url} 
        onEnded={handleEnded}
      />
    </div>
  );
}
