import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Music, Play, Pause, Volume2, VolumeX } from 'lucide-react';

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef(null);

  // We use a beautiful, soothing, soft royalty free piano track
  const audioUrl = "https://www.no-copyright-music.com/wp-content/uploads/2021/09/OnAPianoCloud.mp3";

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(err => {
        console.log("Audio play failed: ", err);
      });
    }
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    audioRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  useEffect(() => {
    // Automatically play the music on mount (after user unlocks the page)
    if (audioRef.current) {
      audioRef.current.play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch(err => {
          console.log("Autoplay was blocked or failed:", err);
        });
    }
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-40">
      {/* Hidden audio element */}
      <audio
        ref={audioRef}
        src={audioUrl}
        loop
        preload="auto"
      />

      <motion.div
        className="bg-white/80 backdrop-blur-md border border-love-100 p-3 rounded-full shadow-lg flex items-center gap-3 hover:shadow-xl transition-all duration-300"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
      >
        {/* Spinning Vinyl Record Disk */}
        <motion.div
          className="w-10 h-10 rounded-full bg-slate-800 border-2 border-love-300 flex items-center justify-center relative overflow-hidden"
          animate={{ rotate: isPlaying ? 360 : 0 }}
          transition={{
            duration: 4,
            repeat: isPlaying ? Infinity : 0,
            ease: 'linear',
          }}
        >
          {/* Label inner circle */}
          <div className="w-4 h-4 rounded-full bg-love-200 flex items-center justify-center">
            <div className="w-1.5 h-1.5 rounded-full bg-[#fdfbf7]" />
          </div>
        </motion.div>

        {/* Title and Controls */}
        <div className="flex items-center gap-2 pr-2">
          <button
            onClick={togglePlay}
            className="w-8 h-8 rounded-full bg-love-500 hover:bg-love-600 text-white flex items-center justify-center transition-all duration-200 active:scale-95 shadow-sm"
          >
            {isPlaying ? (
              <Pause className="w-4 h-4 fill-white text-white" />
            ) : (
              <Play className="w-4 h-4 fill-white text-white ml-0.5" />
            )}
          </button>

          <button
            onClick={toggleMute}
            className="w-8 h-8 rounded-full hover:bg-love-50 text-slate-500 flex items-center justify-center transition-all duration-200"
          >
            {isMuted ? (
              <VolumeX className="w-4 h-4" />
            ) : (
              <Volume2 className="w-4 h-4" />
            )}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
