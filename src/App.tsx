/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Music, Gamepad2, Layers } from 'lucide-react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  return (
    <div className="min-h-screen bg-dark-surface flex flex-col items-center relative overflow-hidden selection:bg-neon-cyan/30">
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20">
        <div className="absolute top-[10%] left-[5%] w-[40%] h-[40%] bg-neon-cyan blur-[120px] rounded-full mix-blend-screen animate-pulse"></div>
        <div className="absolute bottom-[20%] right-[10%] w-[50%] h-[50%] bg-neon-magenta blur-[150px] rounded-full mix-blend-screen animate-pulse animation-delay-2000"></div>
      </div>

      {/* Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none" 
        style={{ 
          backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`,
          backgroundSize: '40px 40px' 
        }}
      ></div>

      {/* Header */}
      <header className="relative z-10 w-full px-8 py-6 flex justify-between items-center max-w-7xl">
        <div className="flex items-center gap-3">
          <div className="bg-neon-cyan p-2 rounded-lg shadow-[0_0_15px_rgba(0,255,255,0.5)]">
            <Layers className="text-black" size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-glow-cyan">NEON RHYTHM</h1>
            <p className="text-[10px] text-zinc-500 font-mono tracking-widest uppercase">Hybrid Gameplay v1.0</p>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-xs font-mono tracking-widest text-zinc-500 uppercase">
          <a href="#" className="hover:text-neon-cyan transition-colors border-b border-transparent hover:border-neon-cyan pb-1">Archive</a>
          <a href="#" className="hover:text-neon-magenta transition-colors border-b border-transparent hover:border-neon-magenta pb-1">Stats</a>
          <a href="#" className="text-white border-b border-white pb-1">Mainframe</a>
        </nav>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            <span className="text-[10px] font-mono tracking-tighter">SERVER_LINKED</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 flex flex-col lg:flex-row items-center justify-center gap-12 p-8 w-full max-w-7xl">
        {/* Left Column: Game Info / Stats */}
        <div className="hidden xl:flex flex-col gap-8 w-64">
           <div className="glass-panel p-6 rounded-2xl">
              <Gamepad2 className="text-neon-cyan mb-4" size={24} />
              <h4 className="text-sm font-bold mb-2 uppercase tracking-wide">Controls</h4>
              <ul className="text-xs text-zinc-400 space-y-2 font-mono">
                <li>&uarr; MOVE UP</li>
                <li>&darr; MOVE DOWN</li>
                <li>&larr; MOVE LEFT</li>
                <li>&rarr; MOVE RIGHT</li>
              </ul>
           </div>
           <div className="glass-panel p-6 rounded-2xl">
              <Music className="text-neon-magenta mb-4" size={24} />
              <h4 className="text-sm font-bold mb-2 uppercase tracking-wide">Sync Audio</h4>
              <p className="text-xs text-zinc-400 leading-relaxed font-mono">
                SNAKE SPEED INCREASES WITH RHYTHM. SCORE BIG TO UNLOCK EXCLUSIVE NEON MODS.
              </p>
           </div>
        </div>

        {/* Center: The Game */}
        <div className="flex-1 flex justify-center">
          <SnakeGame />
        </div>

        {/* Right Column: Music Player */}
        <div className="w-full lg:w-auto lg:min-w-[380px]">
          <MusicPlayer />
        </div>
      </main>

      {/* Footer / Status Bar */}
      <footer className="relative z-10 w-full px-8 py-4 border-t border-white/5 bg-black/40 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-[10px] font-mono text-zinc-600 uppercase tracking-[0.2em]">
          <span>&copy; 2026 NEON_RHYTHM_LABS</span>
          <div className="flex gap-6">
            <span>SYS_READY</span>
            <span>LATENCY: 14MS</span>
            <span>BUILD: B-882</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

