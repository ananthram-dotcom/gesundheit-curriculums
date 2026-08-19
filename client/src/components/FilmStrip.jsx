import React from 'react';

export default function FilmStrip({ className = '' }) {
  return (
    <div className={`w-full bg-vintage-filmDark text-white py-3 overflow-hidden shadow-inner border-y border-vintage-charcoal relative ${className}`}>
      {/* Top Sprocket Holes */}
      <div className="flex justify-between items-center px-2 mb-2">
        {Array.from({ length: 24 }).map((_, i) => (
          <div key={`top-${i}`} className="w-3 h-4 bg-vintage-card rounded-sm border border-black/40 shadow-inner opacity-85"></div>
        ))}
      </div>

      {/* Film Reel Label / Text */}
      <div className="flex justify-between items-center px-6 text-xs font-mono tracking-widest text-amber-200/70 uppercase select-none">
        <span>GESUNDHEIT 35MM FILM SAFETY CODE #400</span>
        <span className="hidden md:inline">EXP 12/2028 — GRAIN ISO 400 — ANALOG QUALITY</span>
        <span>FRAME 24A</span>
      </div>

      {/* Bottom Sprocket Holes */}
      <div className="flex justify-between items-center px-2 mt-2">
        {Array.from({ length: 24 }).map((_, i) => (
          <div key={`bot-${i}`} className="w-3 h-4 bg-vintage-card rounded-sm border border-black/40 shadow-inner opacity-85"></div>
        ))}
      </div>
    </div>
  );
}
