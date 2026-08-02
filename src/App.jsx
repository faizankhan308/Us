import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Landing from './components/Landing';
import Hero from './components/Hero';
import LoveLetter from './components/LoveLetter';
import Reasons from './components/Reasons';
import Timeline from './components/Timeline';
import MusicPlayer from './components/MusicPlayer';
import Surprise from './components/Surprise';
import Footer from './components/Footer';

function App() {
  const [isUnlocked, setIsUnlocked] = useState(false);

  return (
    <div className="min-h-screen bg-[#fdfbf7] relative">
      <AnimatePresence mode="wait">
        {!isUnlocked ? (
          <Landing key="landing" onUnlock={() => setIsUnlocked(true)} />
        ) : (
          <motion.div
            key="main-content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="flex flex-col min-h-screen"
          >
            {/* Header / Top Logo branding */}
            <header className="fixed top-0 left-0 right-0 z-30 bg-[#fdfbf7]/60 backdrop-blur-md border-b border-love-100/30 px-6 py-4 flex items-center justify-between">
              <span className="font-handwritten text-3xl text-love-500 font-bold">
                August 7th ✨
              </span>
              <div className="flex items-center gap-1.5 text-love-400 bg-love-50 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider font-cozy">
                <span>Made for You</span>
                <span>❤️</span>
              </div>
            </header>

            <main className="flex-grow">
              <Hero />
              <LoveLetter />
              <Reasons />
              <Timeline />
              <Surprise />
            </main>

            <Footer />
            <MusicPlayer />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
