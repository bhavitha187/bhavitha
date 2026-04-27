import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Github, Mic2, Gamepad2 } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-bg-dark text-white font-sans flex flex-col overflow-hidden border-8 border-[#111] relative">
      <div className="scanline-overlay"></div>
      
      {/* Header Section */}
      <header className="relative z-10 flex justify-between items-center px-10 py-6 border-b border-white/5 bg-bg-dark/50 backdrop-blur-xl">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-brand-cyan rounded-sm rotate-45 flex items-center justify-center shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-transform hover:rotate-90 duration-500">
            <div className="w-4 h-4 bg-black rounded-full"></div>
          </div>
          <div>
            <h1 className="text-2xl font-black tracking-tighter italic leading-none">SYNTH<span className="text-brand-cyan">SNAKE</span> <span className="text-[10px] not-italic opacity-30">v1.0</span></h1>
            <p className="text-[10px] uppercase tracking-[0.3em] text-white/40 font-mono">Neural Audio-Reactive Engine</p>
          </div>
        </div>
        
        <div className="flex items-center gap-8">
          <div className="hidden md:flex flex-col items-end">
            <span className="block text-[10px] text-white/30 uppercase tracking-widest">Session Rank</span>
            <span className="text-xl font-mono text-brand-cyan">A-0042</span>
          </div>
          <div className="h-10 w-[1px] bg-white/10 hidden md:block"></div>
          <button className="px-6 py-2 border border-brand-cyan/50 text-brand-cyan text-xs tracking-widest uppercase hover:bg-brand-cyan/10 transition-all font-bold">
            Exit Program
          </button>
        </div>
      </header>

      {/* Main Grid Layout */}
      <main className="relative z-10 flex-1 grid grid-cols-12 gap-8 p-8 overflow-hidden items-stretch">
        
        {/* Left Sidebar: Tracks Library */}
        <aside className="col-span-12 lg:col-span-3 flex flex-col gap-6">
          <div className="bg-white/5 p-6 rounded-2xl border border-white/10 flex-1 overflow-hidden flex flex-col">
            <h2 className="text-xs font-bold text-white/50 uppercase tracking-widest mb-6 flex items-center gap-2">
              <span className="w-1 h-1 bg-brand-cyan rounded-full animate-pulse"></span>
              Neural Playlists
            </h2>
            <div className="flex-1 overflow-y-auto space-y-4 pr-2 custom-scrollbar">
              {[
                { id: '01', title: 'Neon Pulse', time: '03:42', active: true },
                { id: '02', title: 'Digital Drift', time: '04:15', active: false },
                { id: '03', title: 'Static Echoes', time: '02:58', active: false },
                { id: '04', title: 'Core Leak', time: '05:12', active: false },
              ].map((track) => (
                <div 
                  key={track.id}
                  className={`group cursor-pointer flex items-center gap-4 p-3 rounded-xl border transition-all ${
                    track.active 
                      ? 'bg-brand-cyan/10 border-brand-cyan/20' 
                      : 'hover:bg-white/5 border-transparent hover:border-white/10'
                  }`}
                >
                  <div className={`w-10 h-10 flex items-center justify-center rounded-lg transition-colors ${
                    track.active ? 'bg-brand-cyan' : 'bg-white/10'
                  }`}>
                    <span className={`font-bold ${track.active ? 'text-black' : 'text-white/40'}`}>{track.id}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-bold truncate ${track.active ? 'text-white' : 'text-white/70'}`}>{track.title}</p>
                    <p className={`text-[10px] font-mono italic uppercase ${track.active ? 'text-brand-cyan' : 'text-white/30'}`}>{track.time} / Gen</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-[#1a1a20] to-black rounded-2xl border border-white/5 p-6 h-48 relative overflow-hidden flex flex-col justify-between">
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-brand-cyan via-transparent to-transparent animate-pulse"></div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-white/30">Live Visualizer</h3>
            <div className="flex items-end gap-1 h-20 mb-2">
              {[0.4, 0.6, 0.8, 1, 0.8, 0.6, 0.4].map((h, i) => (
                <motion.div 
                  key={i}
                  animate={{ height: [`${h*100}%`, `${(1-h)*100}%`, `${h*100}%`] }}
                  transition={{ duration: 1 + i*0.1, repeat: Infinity }}
                  className="flex-1 bg-brand-cyan shadow-[0_0_10px_rgba(6,182,212,0.3)] rounded-t-sm" 
                  style={{ opacity: 0.4 + h*0.6 }}
                />
              ))}
            </div>
          </div>
        </aside>

        {/* Center Section: Snake Game */}
        <section className="col-span-12 lg:col-span-6 flex flex-col h-full min-h-[500px]">
          <div className="flex-1 bg-[#050505] rounded-3xl border-4 border-white/5 relative overflow-hidden flex items-center justify-center">
            <SnakeGame />
            
            {/* Overlay HUD */}
            <div className="absolute top-6 left-6 flex items-center gap-4">
              <div className="bg-black/80 px-4 py-2 border border-white/10 rounded-full flex items-center gap-3">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-ping"></div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-white/60">System Stable</span>
              </div>
            </div>
          </div>
        </section>

        {/* Right Sidebar: Music & Stats */}
        <aside className="col-span-12 lg:col-span-3 flex flex-col gap-6">
          <MusicPlayer />

          <div className="bg-surface p-6 rounded-2xl border border-white/5 flex-1 relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-xs font-bold text-white/50 uppercase tracking-widest mb-6">Device Mapping</h2>
              <div className="grid grid-cols-2 gap-4">
                {['W', 'A', 'S', 'D'].map((key) => (
                  <div key={key} className="flex flex-col items-center gap-2 p-4 border border-white/5 bg-white/[0.02] rounded-xl hover:bg-white/[0.05] transition-colors group">
                    <span className={`text-xl font-bold transition-colors ${key === 'A' ? 'text-brand-cyan' : 'text-white/40'}`}>{key}</span>
                    <span className="text-[8px] text-white/30 uppercase tracking-[0.2em]">{key === 'W' ? 'Up' : key === 'A' ? 'Left' : key === 'S' ? 'Down' : 'Right'}</span>
                  </div>
                ))}
              </div>
              <p className="mt-8 text-[10px] text-white/20 italic leading-relaxed font-mono">
                * Terminal speed scaled via BPM Sync. Use [SPACE] to pause buffer.
              </p>
            </div>
            {/* Background geometric flare */}
            <div className="absolute top-[-50px] right-[-50px] w-32 h-32 bg-brand-cyan/5 blur-3xl rounded-full" />
          </div>
        </aside>
      </main>

      {/* Visual flare overlay (global) */}
      <div className="pointer-events-none absolute inset-0 bg-transparent opacity-20"></div>
      
      <footer className="fixed bottom-0 left-0 right-0 p-6 flex justify-between items-center pointer-events-none z-20">
        <div className="text-[9px] font-mono text-white/20 tracking-[0.2em] uppercase">
          Build v0.8.4 | AIS-NEON-CORE
        </div>
        <div className="text-[9px] font-mono text-white/20 tracking-[0.2em] uppercase text-right">
          © 2024 CYBER_VOICE LABS
        </div>
      </footer>

      <style dangerouslySetInnerHTML={{ __html: `
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(6,182,212,0.3); }
      `}} />
    </div>
  );
}

