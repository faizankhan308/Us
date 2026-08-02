import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gift, Heart, Sparkles, X } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function Surprise() {
  const [isRevealed, setIsRevealed] = useState(false);

  const handleSurpriseClick = () => {
    setIsRevealed(true);
    
    // Confetti explosion
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };

    function randomInRange(min, max) {
      return Math.random() * (max - min) + min;
    }

    const interval = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      // since particles fall down, animate a bit higher than random
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);
  };

  return (
    <section className="py-24 px-4 text-center bg-love-blush/10 relative overflow-hidden flex flex-col items-center justify-center">
      {/* Decorative Hearts */}
      <div className="absolute top-1/4 left-10 text-love-200 text-3xl animate-bounce pointer-events-none">💝</div>
      <div className="absolute bottom-1/4 right-10 text-love-200 text-3xl animate-bounce pointer-events-none" style={{ animationDelay: '1s' }}>🎁</div>

      <div className="max-w-xl space-y-8 z-10">
        <div className="space-y-3">
          <Gift className="w-10 h-10 text-love-500 mx-auto animate-wiggle" />
          <h2 className="font-handwritten text-5xl text-love-500 font-bold">
            One Last Surprise...
          </h2>
          <p className="font-cozy text-slate-500 text-sm max-w-sm mx-auto">
            I saved the best for last. Click below to open your birthday surprise!
          </p>
        </div>

        <button
          onClick={handleSurpriseClick}
          className="relative group bg-gradient-to-r from-love-400 via-love-500 to-love-600 text-white font-semibold py-4 px-8 rounded-full shadow-lg hover:shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center gap-2 mx-auto"
        >
          <Sparkles className="w-5 h-5 animate-pulse" />
          <span className="text-lg">Open Your Surprise ❤️</span>
          {/* Subtle pulse ring */}
          <div className="absolute -inset-1.5 rounded-full border-2 border-love-300 opacity-0 group-hover:opacity-40 animate-ping pointer-events-none" />
        </button>
      </div>

      {/* Surprise Revealed Modal overlay */}
      <AnimatePresence>
        {isRevealed && (
          <motion.div
            className="fixed inset-0 bg-black/70 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Surprise Card Container */}
            <motion.div
              className="bg-[#fffefb] border-2 border-love-100 p-8 md:p-12 rounded-3xl max-w-lg w-full text-center shadow-2xl relative"
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 30 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            >
              {/* Confetti Ribbon Overlay */}
              <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-40 h-12 bg-love-200/50 backdrop-blur-xs -rotate-2 border-x border-love-300/10 pointer-events-none rounded-sm" />

              <button
                onClick={() => setIsRevealed(false)}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 bg-slate-100 hover:bg-slate-200 p-1.5 rounded-full transition-colors duration-300"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-6">
                <div className="inline-block bg-love-100 p-4 rounded-full">
                  <Heart className="w-12 h-12 text-love-500 fill-love-400 animate-pulse" />
                </div>

                <h3 className="font-handwritten text-6xl text-love-500 font-bold leading-tight">
                  Happy Birthday, My Whole World!
                </h3>

                <p className="font-cozy text-slate-600 leading-relaxed">
                  I hope today brings you endless smiles, warmth, and the sweet reminder of how incredibly loved you are. You deserve all the stars in the night sky.
                </p>

                {/* Couple image inside card */}
                <div className="relative overflow-hidden rounded-xl border border-love-100/50 max-w-[280px] mx-auto shadow-sm">
                  <img
                    src="/hero_couple.png"
                    alt="Happy Birthday My Love"
                    className="w-full h-auto"
                  />
                </div>

                <div className="pt-4 font-handwritten text-4xl text-love-500">
                  I Love You to the Moon and Back 🌙❤️
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => setIsRevealed(false)}
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-love-400 to-love-500 hover:from-love-500 hover:to-love-600 text-white font-semibold py-2.5 px-6 rounded-full shadow-sm hover:shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 text-sm font-cozy"
                  >
                    Return to Main Page
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
