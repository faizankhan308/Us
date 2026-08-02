import React from 'react';
import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="py-12 px-4 border-t border-love-100 bg-[#fdfbf7] text-center space-y-2">
      <div className="flex items-center justify-center gap-1.5 text-slate-500 font-cozy text-sm">
        <span>Made with</span>
        <Heart className="w-4 h-4 text-love-500 fill-love-400 animate-pulse" />
        <span>by Your Boyfriend</span>
      </div>
      <p className="font-cozy text-[10px] text-slate-400 uppercase tracking-widest">
        © {new Date().getFullYear()} — All My Love For You
      </p>
    </footer>
  );
}
