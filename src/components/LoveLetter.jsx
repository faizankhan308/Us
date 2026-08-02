import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MailOpen, Heart } from 'lucide-react';

const letterContent = `My dearest love,

Today, I want to celebrate not just the day you were born, but the incredible person you are. From the moment you entered my life, you've made it warmer, brighter, and infinitely more beautiful. 

Thank you for your warm hugs, your gentle smile, and the sweet way you make me laugh. I love the way you listen, the way you care, and the cozy comfort I feel whenever we hold hands.

You are my favorite place to be, my partner in adventure, and my sweet home. I hope today brings you as much happiness, joy, and peace as you bring to my heart every single day. 

Happy Birthday, my darling. Here is to a lifetime of sharing coffee dates, sunsets, cozy winter nights, and all the beautiful memories we have yet to create.

With all my love, always,
❤️ Your Boyfriend`;

export default function LoveLetter() {
  const [isOpen, setIsOpen] = useState(false);
  const [typedText, setTypedText] = useState('');
  const [isTypingComplete, setIsTypingComplete] = useState(false);
  const letterRef = useRef(null);

  useEffect(() => {
    if (!isOpen) {
      setTypedText('');
      setIsTypingComplete(false);
      return;
    }

    let index = 0;
    const interval = setInterval(() => {
      setTypedText((prev) => prev + letterContent[index]);
      index++;
      if (index >= letterContent.length - 1) {
        clearInterval(interval);
        setIsTypingComplete(true);
      }
    }, 25); // Typing speed in ms

    return () => clearInterval(interval);
  }, [isOpen]);

  // Scroll letter into view when opened
  useEffect(() => {
    if (isOpen && letterRef.current) {
      letterRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [isOpen]);

  return (
    <section className="py-20 px-4 md:px-8 bg-love-blush/20 relative overflow-hidden flex flex-col items-center">
      {/* Decorative floral backgrounds */}
      <div className="absolute top-10 left-10 w-24 h-24 bg-love-200/20 rounded-full blur-xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-32 h-32 bg-love-200/20 rounded-full blur-xl pointer-events-none" />

      <div className="max-w-2xl w-full text-center space-y-8 z-10">
        <div className="space-y-2">
          <Heart className="w-8 h-8 text-love-400 mx-auto fill-love-200 animate-pulse" />
          <h2 className="font-handwritten text-5xl text-love-500 font-bold">
            A Letter For You
          </h2>
          <p className="font-cozy text-slate-500 text-sm">
            Click the envelope below to open your love letter.
          </p>
        </div>

        {/* Envelope & Letter Container */}
        <div className="relative flex flex-col items-center justify-center py-6 min-h-[300px]">
          <AnimatePresence mode="wait">
            {!isOpen ? (
              <motion.div
                key="envelope"
                onClick={() => setIsOpen(true)}
                className="cursor-pointer bg-white p-8 rounded-2xl shadow-lg border border-love-100/50 flex flex-col items-center gap-4 hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-300 w-64 text-center"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ duration: 0.4 }}
              >
                <div className="bg-love-100/60 p-4 rounded-full">
                  <Mail className="w-12 h-12 text-love-500" />
                </div>
                <div>
                  <span className="font-cozy text-sm font-semibold text-slate-600">Open Envelope</span>
                  <p className="font-handwritten text-lg text-love-400 mt-1">To: My Love ❤️</p>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="letter"
                ref={letterRef}
                className="w-full max-w-lg bg-[#fffdfa] border border-love-100 p-8 rounded-3xl shadow-xl relative overflow-hidden"
                initial={{ scale: 0.95, opacity: 0, y: 30 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 30 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
              >
                {/* Washi Tape Top Corner */}
                <div className="absolute top-2 right-4 w-16 h-6 bg-love-200/30 rotate-12 border-x border-love-300/10 pointer-events-none" />
                
                {/* Close Letter */}
                <button
                  onClick={() => setIsOpen(false)}
                  className="absolute top-4 right-4 bg-love-100 hover:bg-love-200 text-love-600 rounded-full p-1.5 transition-all duration-300"
                >
                  <MailOpen className="w-4 h-4" />
                </button>

                {/* Letter Content Styled like Lined Paper */}
                <div className="relative font-cozy text-left text-slate-700 leading-loose text-sm whitespace-pre-wrap pl-4 pr-2 border-l border-love-200/40 min-h-[300px]">
                  {/* Subtle red margin line */}
                  <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-red-200/50" />
                  
                  {typedText}
                  
                  {/* Blinking typing cursor */}
                  {!isTypingComplete && (
                    <motion.span
                      className="inline-block w-1.5 h-4 bg-love-400 ml-0.5"
                      animate={{ opacity: [1, 0, 1] }}
                      transition={{ duration: 0.8, repeat: Infinity }}
                    />
                  )}
                </div>

                <div className="mt-8 text-center">
                  <Heart className="w-6 h-6 text-love-400 mx-auto fill-love-200" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
