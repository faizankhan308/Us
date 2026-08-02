import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Smile, Sparkles, Shield, Flame, Coffee } from 'lucide-react';

const reasons = [
  {
    id: 1,
    icon: Smile,
    title: 'Your Smile',
    desc: 'How it instantly brightens my dark days and fills my heart with joy.',
  },
  {
    id: 2,
    icon: Shield,
    title: 'How Safe You Feel',
    desc: 'Being wrapped in your warm hugs is my favorite place in the entire world.',
  },
  {
    id: 3,
    icon: Coffee,
    title: 'Cozy Adventures',
    desc: 'Sharing simple things like warm coffees, sunsets, and long walks with you.',
  },
  {
    id: 4,
    icon: Sparkles,
    title: 'Your Kindness',
    desc: 'The beautiful way you treat people, and the gentle, sweet love you show me.',
  },
  {
    id: 5,
    icon: Flame,
    title: 'Your Passion',
    desc: 'How dedicated you are to your dreams, inspiring me to be the best version of myself.',
  },
  {
    id: 6,
    icon: Heart,
    title: 'Your Infinite Support',
    desc: 'You are my biggest cheerleader, holding my hand through every high and low.',
  }
];

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
};

export default function Reasons() {
  return (
    <section className="py-20 px-4 md:px-8 bg-[#fdfbf7]">
      <div className="max-w-5xl mx-auto space-y-12">
        <div className="text-center space-y-3">
          <Heart className="w-8 h-8 text-love-400 mx-auto fill-love-200" />
          <h2 className="font-handwritten text-5xl md:text-6xl text-love-500 font-bold">
            Reasons Why I Love You
          </h2>
          <p className="font-cozy text-slate-500 text-sm max-w-md mx-auto">
            Just a few of the thousands of little things that make me fall in love with you more and more every single day.
          </p>
        </div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-50px' }}
        >
          {reasons.map((item) => {
            const IconComponent = item.icon;
            return (
              <motion.div
                key={item.id}
                variants={itemVariants}
                className="bg-white p-6 rounded-2xl border border-love-100/30 hover:border-love-300 shadow-xs hover:shadow-lg transition-all duration-300 group hover:-translate-y-1 flex flex-col gap-4 text-left"
              >
                <div className="bg-love-50 group-hover:bg-love-100/60 p-3 rounded-full w-fit transition-colors duration-300">
                  <IconComponent className="w-6 h-6 text-love-500 fill-love-200/40" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-serifPlay font-bold text-lg text-slate-800 group-hover:text-love-600 transition-colors duration-300">
                    {item.title}
                  </h3>
                  <p className="font-cozy text-sm text-slate-500 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
