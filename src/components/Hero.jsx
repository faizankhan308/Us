import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function Hero() {
  const [hearts, setHearts] = useState([]);

  // Generate floating hearts and glitters occasionally
  useEffect(() => {
    const symbols = ['❤️', '💖', '✨', '⭐', '💕', '✨', '🌸', '✨'];
    const interval = setInterval(() => {
      setHearts((prevHearts) => [
        ...prevHearts,
        {
          id: Date.now() + Math.random(),
          left: Math.random() * 100, // random percentage horizontal
          scale: Math.random() * 0.7 + 0.5,
          duration: Math.random() * 6 + 6,
          symbol: symbols[Math.floor(Math.random() * symbols.length)],
        },
      ]);
    }, 600);

    return () => clearInterval(interval);
  }, []);

  // Clean up elements that have floated off-screen
  useEffect(() => {
    const cleanInterval = setInterval(() => {
      setHearts((prevHearts) =>
        prevHearts.filter((heart) => Date.now() - heart.id < 14000)
      );
    }, 5000);

    return () => clearInterval(cleanInterval);
  }, []);

  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center pt-24 pb-12 px-4 overflow-hidden bg-love-blush/30">
      {/* Floating Hearts & Glitters Layer */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {hearts.map((heart) => (
          <motion.div
            key={heart.id}
            className="absolute text-love-400/80 pointer-events-none"
            style={{
              left: `${heart.left}%`,
              bottom: `-50px`,
            }}
            initial={{ y: 0, opacity: 0, scale: heart.scale }}
            animate={{
              y: '-110vh',
              opacity: [0, 0.8, 0.8, 0],
              x: [0, Math.sin(heart.id) * 40, 0, Math.sin(heart.id) * -40, 0],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: heart.duration,
              ease: 'linear',
            }}
          >
            {heart.symbol}
          </motion.div>
        ))}
      </div>

      <div className="max-w-4xl mx-auto text-center z-10 space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="space-y-3"
        >
          <span className="inline-block bg-love-200/50 text-love-600 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider font-cozy uppercase">
            Happy Birthday My Love ❤️
          </span>
          <h1 className="font-handwritten text-7xl md:text-8xl text-love-500 font-bold leading-tight pt-2">
            My Favorite Person
          </h1>
          <p className="font-serifPlay text-lg md:text-xl text-slate-600 italic max-w-xl mx-auto">
            "Every day with you is my new favorite memory. Today is all about celebrating you."
          </p>
        </motion.div>

        {/* Polaroid Style Hero Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, rotate: -2 }}
          animate={{ opacity: 1, scale: 1, rotate: -1.5 }}
          transition={{ duration: 1.2, delay: 0.4, ease: 'easeOut' }}
          className="relative max-w-md mx-auto bg-white p-4 pb-12 shadow-xl border border-love-100 rounded-lg hover:rotate-0 hover:scale-[1.02] transition-all duration-500 cursor-pointer"
        >
          <div className="relative overflow-hidden rounded bg-love-50 aspect-[4/5] md:aspect-square">
            <img
              src="/hero_couple.png"
              alt="Our Story"
              className="w-full h-full object-cover object-center"
            />
            {/* Elegant vignette */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent pointer-events-none" />
          </div>
          <div className="mt-6 text-center">
            <p className="font-handwritten text-4xl text-love-500">
              You & Me, Always ❤️
            </p>
            <p className="font-cozy text-xs text-slate-400 mt-1 uppercase tracking-widest">
              August 7, 2026
            </p>
          </div>

          {/* Cute tape decoration on top */}
          <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-32 h-8 bg-love-200/40 backdrop-blur-xs -rotate-3 border-x border-love-300/20" />
        </motion.div>
      </div>

      {/* Decorative Wave Separator */}
      <div className="absolute bottom-0 left-0 right-0 h-16 pointer-events-none bg-gradient-to-t from-[#fdfbf7] to-transparent" />
    </section>
  );
}
