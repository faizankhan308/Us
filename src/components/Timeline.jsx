import React from 'react';
import { motion } from 'framer-motion';
import { Heart, MessageCircle, PhoneCall, MapPin } from 'lucide-react';

const timelineEvents = [
  {
    id: 1,
    icon: MessageCircle,
    title: 'Our First Chat',
    date: '28 December 2025',
    desc: 'How it all started. A simple hello that turned into hours of endless texting, sharing stories, and laughing at the silliest things.',
    align: 'left',
  },
  {
    id: 2,
    icon: PhoneCall,
    title: 'Our First Call',
    date: '28 December 2025',
    desc: 'Hearing your voice for the first time. I remember how nervous I was, but within minutes, your laughter made me feel completely at home.',
    align: 'right',
  },
  {
    id: 3,
    icon: MapPin,
    title: 'Our First Meeting',
    date: '6 June 2026',
    desc: 'The magical day we finally met in person. Seeing you walk towards me, the warm hug, and the absolute sparkle in your eyes.',
    align: 'left',
  }
];

export default function Timeline() {
  return (
    <section className="py-20 px-4 md:px-8 bg-love-blush/20 relative overflow-hidden">
      {/* Decorative vertical line in the background */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-love-300"
            style={{
              top: `${Math.random() * 80 + 10}%`,
              left: `${Math.random() * 90 + 5}%`,
              fontSize: '12px'
            }}
            animate={{
              y: [0, -10, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: Math.random() * 4 + 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            ❤️
          </motion.div>
        ))}
      </div>

      <div className="max-w-4xl mx-auto space-y-16 z-10 relative">
        <div className="text-center space-y-3">
          <Heart className="w-8 h-8 text-love-400 mx-auto fill-love-200" />
          <h2 className="font-handwritten text-5xl md:text-6xl text-love-500 font-bold">
            Our Love Story
          </h2>
          <p className="font-cozy text-slate-500 text-sm max-w-md mx-auto">
            A small timeline of the beautiful moments that shaped our journey together.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative border-l-2 border-love-200 md:border-l-0 md:before:absolute md:before:left-1/2 md:before:top-0 md:before:bottom-0 md:before:w-0.5 md:before:bg-love-200 space-y-12">
          {timelineEvents.map((event, idx) => {
            const Icon = event.icon;
            const isLeft = event.align === 'left';
            return (
              <div key={event.id} className="relative flex flex-col md:flex-row items-start md:items-center">
                {/* Timeline Icon dot */}
                <div className="absolute -left-2.5 md:left-1/2 md:transform md:-translate-x-1/2 bg-[#fdfbf7] p-1.5 rounded-full border-2 border-love-300 z-10">
                  <div className="bg-love-100 p-1.5 rounded-full text-love-500">
                    <Icon className="w-4 h-4" />
                  </div>
                </div>

                {/* Timeline Content */}
                <div className={`w-full md:w-1/2 pl-8 md:pl-0 ${isLeft ? 'md:pr-12 md:text-right' : 'md:pl-12 md:ml-auto'}`}>
                  <motion.div
                    className="bg-white p-6 rounded-2xl shadow-sm border border-love-100/30 relative hover:shadow-md transition-shadow duration-300"
                    initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                  >
                    {/* Tiny visual bubble for scrapbook note */}
                    <div className={`hidden md:block absolute top-6 w-3 h-3 bg-white border-b border-r border-love-100/30 transform rotate-45 ${isLeft ? '-right-1.5 border-t border-l border-b-0 border-r-0' : '-left-1.5 border-b border-l border-t-0 border-r-0'}`} />

                    <span className="font-cozy text-xs font-semibold text-love-400 bg-love-50 px-3 py-1 rounded-full uppercase tracking-wider">
                      {event.date}
                    </span>
                    <h3 className="font-serifPlay font-bold text-xl text-slate-800 mt-3">
                      {event.title}
                    </h3>
                    <p className="font-cozy text-sm text-slate-500 mt-2 leading-relaxed">
                      {event.desc}
                    </p>
                  </motion.div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
