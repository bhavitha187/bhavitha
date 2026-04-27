import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, SkipForward, SkipBack, Music, Volume2 } from 'lucide-react';
import { TRACKS } from '../constants';

const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(e => console.error("Playback failed", e));
      }
      setIsPlaying(!isPlaying);
    }
  };

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  useEffect(() => {
    if (isPlaying && audioRef.current) {
      audioRef.current.play().catch(e => console.error("Playback failed on track change", e));
    }
  }, [currentTrackIndex, isPlaying]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateProgress = () => {
      const p = (audio.currentTime / audio.duration) * 100;
      setProgress(p || 0);
    };

    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('ended', nextTrack);
    return () => {
      audio.removeEventListener('timeupdate', updateProgress);
      audio.removeEventListener('ended', nextTrack);
    };
  }, []);

  return (
    <div className="w-full max-w-md p-6 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl overflow-hidden relative group">
      {/* Neural Glow */}
      <motion.div
        animate={{ 
          backgroundColor: '#06b6d4',
          opacity: isPlaying ? [0.03, 0.08, 0.03] : 0.02 
        }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute inset-0 blur-3xl -z-10"
      />

      <div className="flex flex-col gap-6">
        <div className="flex items-center gap-6">
          {/* Square Cover as per design */}
          <motion.div
            key={currentTrack.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="w-16 h-16 bg-white/10 rounded-xl flex items-center justify-center relative overflow-hidden border border-white/10"
          >
             <Music size={24} className="text-brand-cyan/40" />
             <div className="absolute inset-0 bg-gradient-to-tr from-black/40 to-transparent" />
            
            {isPlaying && (
              <div className="absolute bottom-1 right-1 flex gap-0.5 items-end h-4">
                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{ height: ['20%', '80%', '40%'] }}
                    transition={{ repeat: Infinity, duration: 0.6, delay: i * 0.2 }}
                    className="w-1 bg-brand-cyan/60 rounded-full"
                  />
                ))}
              </div>
            )}
          </motion.div>

          <div className="flex-1 min-w-0">
            <p className="text-[10px] text-brand-cyan font-mono tracking-widest uppercase mb-1">Now Streaming</p>
            <h3 className="text-sm font-bold text-white truncate uppercase">{currentTrack.title}</h3>
            <p className="text-[10px] text-white/40 font-mono italic">{currentTrack.artist}</p>
          </div>
        </div>

        {/* Neural Progress Bar */}
        <div className="space-y-1 mt-2">
          <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-brand-cyan shadow-[0_0_8px_rgba(6,182,212,0.5)]"
              animate={{ width: `${progress}%` }}
              transition={{ type: 'spring', bounce: 0, duration: 0.2 }}
            />
          </div>
          <div className="flex justify-between text-[8px] font-mono text-white/20 uppercase tracking-tighter">
            <span>{audioRef.current ? Math.floor(audioRef.current.currentTime / 60) + ':' + Math.floor(audioRef.current.currentTime % 60).toString().padStart(2, '0') : '0:00'}</span>
            <span>{audioRef.current && !isNaN(audioRef.current.duration) ? Math.floor(audioRef.current.duration / 60) + ':' + Math.floor(audioRef.current.duration % 60).toString().padStart(2, '0') : '3:42'}</span>
          </div>
        </div>

        {/* Controls: Minimal and Industrial */}
        <div className="flex items-center justify-center gap-10">
          <button onClick={prevTrack} className="text-white/30 hover:text-brand-cyan transition-colors">
            <SkipBack size={20} fill="currentColor" />
          </button>
          
          <button
            onClick={togglePlay}
            className="w-14 h-14 rounded-full flex items-center justify-center bg-white text-black hover:scale-110 active:scale-95 transition-all shadow-xl"
          >
            {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-0.5" />}
          </button>

          <button onClick={nextTrack} className="text-white/30 hover:text-brand-cyan transition-colors">
            <SkipForward size={20} fill="currentColor" />
          </button>
        </div>
      </div>

      <audio ref={audioRef} src={currentTrack.url} />
    </div>
  );
};

export default MusicPlayer;
