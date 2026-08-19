import React from 'react';
import { motion } from 'framer-motion';
import { Camera, Heart, Bookmark } from 'lucide-react';

export default function PolaroidCard({ member, rotation = 'rotate-1' }) {
  return (
    <motion.div
      whileHover={{ y: -8, rotate: 0, scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={`bg-vintage-card p-4 pb-6 rounded-sm shadow-polaroid border border-vintage-border transform ${rotation} max-w-sm w-full mx-auto relative group`}
    >
      {/* Top Push Pin Graphic */}
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
        <div className="w-5 h-5 rounded-full bg-vintage-red shadow-md flex items-center justify-center border border-white">
          <div className="w-1.5 h-1.5 rounded-full bg-white/70"></div>
        </div>
      </div>

      {/* Photo Frame Container */}
      <div className="relative overflow-hidden aspect-[4/3] bg-vintage-darkroom rounded-sm mb-4 border border-black/10">
        <img
          src={member.photo}
          alt={member.name}
          className="w-full h-full object-cover filter contrast-[1.05] sepia-[0.15] group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-sm text-amber-200 text-[10px] font-mono px-2 py-0.5 rounded flex items-center gap-1 border border-amber-500/30">
          <Camera className="w-3 h-3 text-amber-400" />
          {member.favoriteCamera}
        </div>
      </div>

      {/* Polaroid Caption Area */}
      <div className="px-2">
        <div className="flex items-center justify-between">
          <h3 className="font-serif text-xl font-bold text-vintage-charcoal">{member.name}</h3>
          <span className="text-xs font-mono text-vintage-red bg-vintage-red/10 px-2 py-0.5 rounded font-semibold">
            Educator
          </span>
        </div>
        <p className="text-xs font-mono text-vintage-sepia font-semibold mt-0.5">{member.role}</p>
        <p className="text-xs text-vintage-charcoal/80 mt-2 leading-relaxed italic line-clamp-3">
          {member.bio}
        </p>

        <div className="mt-3 pt-3 border-t border-vintage-border/70 flex items-center justify-between text-[11px] font-mono text-vintage-charcoal/60">
          <span className="truncate pr-2">{member.favoriteQuote}</span>
        </div>
      </div>
    </motion.div>
  );
}
