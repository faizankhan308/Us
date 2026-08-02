import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn, Heart } from 'lucide-react';

const memories = [
  {
    id: 1,
    src: '/picnic.png',
    caption: 'Our first picnic date 🌸',
    date: '14 Sept 2024',
    skew: 'polaroid-skew-1',
  },
  {
    id: 2,
    src: '/coffee.png',
    caption: 'Warm coffee & endless talks ☕',
    date: '28 Oct 2024',
    skew: 'polaroid-skew-2',
  },
  {
    id: 3,
    src: '/sunset.png',
    caption: 'Chasing sunsets together 🌅',
    date: '05 Nov 2024',
    skew: 'polaroid-skew-3',
  },
  {
    id: 4,
    src: '/stargazing.png',
    caption: 'Wishing on shooting stars ✨',
    date: '12 Dec 2024',
    skew: 'polaroid-skew-4',
  },
  {
    id: 5,
    src: '/beach.png',
    caption: 'Walking along the shore 🌊',
    date: '22 Jan 2025',
    skew: 'polaroid-skew-1',
  },
  {
    id: 6,
    src: '/winter.png',
    caption: 'Cozy winter hot cocoa ❄️',
    date: '14 Feb 2025',
    skew: 'polaroid-skew-3',
  },
  {
    id: 7,
    src: '/handholding.png',
    caption: 'My favorite hand to hold 🤝',
    date: '02 Mar 2025',
    skew: 'polaroid-skew-2',
  },
  {
    id: 8,
    src: '/hero_couple.png',
    caption: 'Simply you and me ❤️',
    date: '18 Apr 2025',
    skew: 'polaroid-skew-4',
  },
  {
    id: 9,
    src: '/picnic.png',
    caption: 'Laughter under the trees 🌳',
    date: '25 May 2025',
    skew: 'polaroid-skew-2',
  },
  {
    id: 10,
    src: '/coffee.png',
    caption: 'Rainy afternoon coffee shop dates 🌧️',
    date: '12 Jun 2025',
    skew: 'polaroid-skew-1',
  },
  {
    id: 11,
    src: '/sunset.png',
    caption: 'The sky was painted in pink 🎨',
    date: '04 Jul 2025',
    skew: 'polaroid-skew-4',
  },
  {
    id: 12,
    src: '/stargazing.png',
    caption: 'Dreaming of our future 🌌',
    date: '19 Aug 2025',
    skew: 'polaroid-skew-3',
  },
  {
    id: 13,
    src: '/beach.png',
    caption: 'Windy hair & happy smiles 😊',
    date: '07 Sep 2025',
    skew: 'polaroid-skew-2',
  },
  {
    id: 14,
    src: '/winter.png',
    caption: 'Fireplace warmth and your hugs 🔥',
    date: '25 Dec 2025',
    skew: 'polaroid-skew-1',
  },
  {
    id: 15,
    src: '/handholding.png',
    caption: 'In your hands, I am safe 🔒',
    date: '14 Jan 2026',
    skew: 'polaroid-skew-4',
  },
  {
    id: 16,
    src: '/hero_couple.png',
    caption: 'Forever to go with you 💍',
    date: '14 Feb 2026',
    skew: 'polaroid-skew-3',
  }
];

export default function Gallery() {
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  return (
    <section className="py-20 px-4 md:px-8 bg-[#fdfbf7]">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="text-center space-y-3">
          <Heart className="w-8 h-8 text-love-400 mx-auto fill-love-200" />
          <h2 className="font-handwritten text-5xl md:text-6xl text-love-500 font-bold">
            Our Scrapbook of Memories
          </h2>
          <p className="font-cozy text-slate-500 text-sm max-w-md mx-auto">
            A small collection of our favorite milestones, adventures, and cute moments we've shared.
          </p>
        </div>

        {/* Pinterest-like Scrapbook Grid */}
        <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-6 space-y-6">
          {memories.map((photo) => (
            <motion.div
              key={photo.id}
              onClick={() => setSelectedPhoto(photo)}
              className={`break-inside-avoid relative bg-white p-4 pb-8 rounded shadow-md border border-love-100/30 cursor-pointer overflow-hidden group hover:shadow-xl hover:scale-[1.03] transition-all duration-300 ${photo.skew}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6 }}
            >
              {/* Tap decoration on top */}
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-20 h-6 bg-love-200/20 -rotate-1 border-x border-love-300/10 pointer-events-none" />

              <div className="relative overflow-hidden aspect-[4/5] bg-love-50 rounded">
                <img
                  src={photo.src}
                  alt={photo.caption}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Overlay Zoom Icon */}
                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300">
                  <div className="bg-white/80 p-2 rounded-full backdrop-blur-xs">
                    <ZoomIn className="w-5 h-5 text-love-500" />
                  </div>
                </div>
              </div>

              <div className="mt-4 text-center">
                <p className="font-handwritten text-2xl text-slate-700 leading-snug">
                  {photo.caption}
                </p>
                <p className="font-cozy text-[10px] text-slate-400 mt-1 uppercase tracking-widest">
                  {photo.date}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedPhoto(null)}
              className="absolute top-6 right-6 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-3 rounded-full transition-all duration-300"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Polaroid Container */}
            <motion.div
              className="bg-white p-4 pb-12 rounded-lg max-w-lg w-full shadow-2xl relative"
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()} // stop close on clicking modal
            >
              {/* Washi Tape */}
              <div className="absolute -top-5 left-1/2 transform -translate-x-1/2 w-32 h-8 bg-love-200/50 backdrop-blur-xs -rotate-2 border-x border-love-300/10" />

              <div className="overflow-hidden bg-love-50 rounded aspect-[4/5]">
                <img
                  src={selectedPhoto.src}
                  alt={selectedPhoto.caption}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="mt-6 text-center">
                <p className="font-handwritten text-4xl text-love-500 leading-snug px-4">
                  {selectedPhoto.caption}
                </p>
                <p className="font-cozy text-xs text-slate-400 mt-2 uppercase tracking-widest">
                  Captured on: {selectedPhoto.date}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
