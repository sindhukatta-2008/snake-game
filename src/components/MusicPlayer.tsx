import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, SkipForward, SkipBack, Music, Volume2, Repeat, Shuffle } from 'lucide-react';
import { Track } from '../types';

const DUMMY_TRACKS: Track[] = [
  {
    id: '1',
    title: 'Neon Dreams',
    artist: 'SynthWave AI',
    genre: 'Synthwave',
    duration: 184,
    coverUrl: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=300&h=300&auto=format&fit=crop',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', // Placeholder audio
  },
  {
    id: '2',
    title: 'Cyber Runner',
    artist: 'Digital Spirit',
    genre: 'Electronic',
    duration: 212,
    coverUrl: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=300&h=300&auto=format&fit=crop',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
  },
  {
    id: '3',
    title: 'Void Horizon',
    artist: 'Stellar Drift',
    genre: 'Ambient',
    duration: 345,
    coverUrl: 'https://images.unsplash.com/photo-1633167606207-d840b5070fc2?q=80&w=300&h=300&auto=format&fit=crop',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  
  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play().catch(console.error);
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
    setProgress(0);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
    setProgress(0);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="glass-panel rounded-3xl p-6 w-full max-w-md mx-auto shadow-2xl relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-32 h-32 bg-neon-magenta/20 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-32 h-32 bg-neon-cyan/20 blur-3xl"></div>

      <div className="relative z-10">
        <div className="flex items-center gap-6 mb-8">
          <div className="relative group shrink-0">
            <div className="absolute -inset-2 bg-gradient-to-tr from-neon-cyan to-neon-magenta opacity-40 blur opacity-0 group-hover:opacity-100 transition duration-500"></div>
            <img 
              src={currentTrack.coverUrl} 
              alt={currentTrack.title}
              className="w-24 h-24 rounded-2xl object-cover border border-white/10 relative z-10 shadow-xl"
            />
          </div>
          
          <div className="flex flex-col min-w-0">
            <span className="text-xs text-neon-cyan font-bold tracking-widest uppercase mb-1">{currentTrack.genre}</span>
            <h3 className="text-xl font-bold text-white truncate leading-tight mb-1">{currentTrack.title}</h3>
            <p className="text-sm text-zinc-400 truncate">{currentTrack.artist}</p>
          </div>
        </div>

        {/* Visualizer Mockup */}
        <div className="flex items-end justify-between h-8 gap-0.5 mb-6 px-1">
          {Array.from({ length: 40 }).map((_, i) => (
            <motion.div
              key={i}
              animate={{ 
                height: isPlaying ? [10, Math.random() * 24 + 4, 10] : 4
              }}
              transition={{ 
                duration: 0.5 + Math.random(),
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="w-1 bg-gradient-to-t from-neon-cyan to-neon-magenta rounded-full opacity-60"
            />
          ))}
        </div>

        {/* Progress Bar */}
        <div className="space-y-2 mb-8">
          <div className="relative h-1.5 w-full bg-white/10 rounded-full overflow-hidden cursor-pointer group">
            <motion.div 
              className="absolute left-0 top-0 h-full bg-gradient-to-r from-neon-cyan to-neon-magenta glow-cyan"
              animate={{ width: `${progress}%` }}
              transition={{ type: "spring", bounce: 0, duration: 0.2 }}
            />
          </div>
          <div className="flex justify-between text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
            <span>{formatTime(audioRef.current?.currentTime || 0)}</span>
            <span>{formatTime(currentTrack.duration)}</span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between">
          <button className="text-zinc-500 hover:text-white transition-colors">
            <Shuffle size={18} />
          </button>
          
          <div className="flex items-center gap-6">
            <button 
              onClick={handlePrev}
              className="p-2 text-white hover:text-neon-cyan transition-colors active:scale-90"
            >
              <SkipBack fill="currentColor" size={24} />
            </button>
            
            <button 
              onClick={() => setIsPlaying(!isPlaying)}
              className="w-14 h-14 bg-white text-black rounded-full flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-lg shadow-white/10"
            >
              {isPlaying ? <Pause fill="currentColor" /> : <Play fill="currentColor" className="ml-1" />}
            </button>
            
            <button 
              onClick={handleNext}
              className="p-2 text-white hover:text-neon-magenta transition-colors active:scale-90"
            >
              <SkipForward fill="currentColor" size={24} />
            </button>
          </div>

          <button className="text-zinc-500 hover:text-white transition-colors">
            <Repeat size={18} />
          </button>
        </div>

        <audio 
          ref={audioRef}
          src={currentTrack.audioUrl}
          onTimeUpdate={handleTimeUpdate}
          onEnded={handleNext}
        />
      </div>
    </div>
  );
}
