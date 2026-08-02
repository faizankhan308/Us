import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Lock, Calendar } from 'lucide-react';

export default function Landing({ onUnlock }) {
  const [date, setDate] = useState('');
  const [error, setError] = useState('');
  const [isLocked, setIsLocked] = useState(true);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Normalize string format (e.g. replacing dots/dashes with slashes, removing spaces)
    const normalizedDate = date.trim().replace(/[-.]/g, '/');

    if (normalizedDate === '05/08/2005') {
      setIsLocked(false);
      setTimeout(() => {
        onUnlock();
      }, 1000);
    } else {
      setError("Oops... That's not my birthday 🤭 Try again ❤️");
      // Clear error after some time or on keypress
    }
  };

  return (
    <AnimatePresence>
      {isLocked && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-love-blush p-4 overflow-hidden"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          {/* Floating background hearts and glitters */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30">
            {[...Array(28)].map((_, i) => {
              const symbols = ['❤️', '💖', '✨', '⭐', '💕', '✨', '🌸', '✨'];
              const symbol = symbols[i % symbols.length];
              return (
                <motion.div
                  key={i}
                  className="absolute text-love-300 pointer-events-none"
                  style={{
                    top: `${Math.random() * 100}%`,
                    left: `${Math.random() * 100}%`,
                    fontSize: `${Math.random() * 20 + 12}px`
                  }}
                  animate={{
                    y: [0, -35, 0],
                    scale: [1, 1.2, 1],
                    rotate: [0, 15, -15, 0],
                  }}
                  transition={{
                    duration: Math.random() * 6 + 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  {symbol}
                </motion.div>
              );
            })}
          </div>

          <motion.div 
            className="relative w-full max-w-md bg-white border border-love-100 p-8 rounded-3xl shadow-xl text-center z-10"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            {/* Stamp/Heart Icon Top */}
            <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-white border border-love-100 p-4 rounded-full shadow-md">
              <div className="bg-love-100 p-3 rounded-full">
                <Heart className="w-8 h-8 text-love-500 fill-love-400 animate-pulse" />
              </div>
            </div>

            <div className="mt-8 mb-6">
              <h1 className="font-handwritten text-5xl text-love-500 mb-2">Hello, Beautiful ❤️</h1>
              <p className="text-slate-500 text-sm font-cozy">
                I built a special secret scrapbook for you. To unlock it, please answer:
              </p>
              <p className="text-love-500 font-bold text-lg mt-3 font-serifPlay">
                What is your boyfriend's birthday? 🎂
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="relative">
                <Calendar className="absolute left-4 top-1/2 transform -translate-y-1/2 text-love-300 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Enter his birthday (DD/MM/YYYY)"
                  value={date}
                  onChange={(e) => {
                    setDate(e.target.value);
                    if (error) setError('');
                  }}
                  className="w-full pl-12 pr-4 py-3 rounded-full border border-love-200 focus:outline-none focus:ring-2 focus:ring-love-300 bg-love-50/50 text-slate-700 text-center font-semibold text-lg placeholder-slate-400 transition-all duration-300"
                />
              </div>

              <AnimatePresence>
                {error && (
                  <motion.div
                    className="text-love-500 text-sm font-medium"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0, x: [0, -10, 10, -10, 10, 0] }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.4 }}
                  >
                    {error}
                  </motion.div>
                )}
              </AnimatePresence>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-love-400 to-love-500 hover:from-love-500 hover:to-love-600 text-white font-semibold py-3 px-6 rounded-full shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
              >
                <Lock className="w-4 h-4" />
                <span>Open Memory Scrapbook</span>
              </button>
            </form>

            <div className="mt-6 text-slate-400 text-xs font-cozy">
              Hint: Enter in DD/MM/YYYY format (e.g. 05/08/2005)
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
