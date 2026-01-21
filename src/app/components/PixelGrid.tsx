import React from 'react';
import { motion } from 'motion/react';
import { NoiseTexture } from './NoiseTexture';

interface PixelGridProps {
  isDark?: boolean;
}

export const PixelGrid = ({ isDark }: PixelGridProps) => {
  // Vibrant Palette for visual interest
  const vibrantPalette = [
    "#1E90FF", // Dodger Blue
    "#F47E25", // Orange
    "#FF4500", // Red Orange
    "#FFD700", // Gold
    "#333333", // Dark Grey anchor
  ];

  return (
    <div className="relative mx-auto md:ml-auto w-64 h-64">
      {/* Animated Grid - Active on all devices, optimized for mobile (no blur) */}
      <div className="hidden md:grid grid-cols-8 gap-1 w-full h-full">
      {Array.from({ length: 64 }).map((_, i) => {
        const duration = 2 + Math.random() * 2; 
        const delay = Math.random() * 2; 
        
        const colorCycle = [
          vibrantPalette[Math.floor(Math.random() * vibrantPalette.length)],
          vibrantPalette[Math.floor(Math.random() * vibrantPalette.length)],
          vibrantPalette[Math.floor(Math.random() * vibrantPalette.length)],
          vibrantPalette[Math.floor(Math.random() * vibrantPalette.length)]
        ];

        return (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{
              opacity: [0.3, 1, 0.3],
              scale: [0.85, 1, 0.85],
              backgroundColor: colorCycle,
            }}
            transition={{
              duration: duration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: delay,
              times: [0, 0.5, 1] 
            }}
            className="rounded-[2px] shadow-sm md:backdrop-blur-sm"
          />
        );
      })}
      </div>
      
      {/* Floating Badge - Vibrant Metal */}
      <motion.div 
        initial={{ y: 10, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="hidden md:flex absolute -bottom-6 -left-6 neuro-card px-4 py-2 rounded-lg items-center gap-2 overflow-hidden shadow-lg border border-border"
      >
        <div className="hidden md:block opacity-10">
           <NoiseTexture />
        </div>
        <div className="w-2 h-2 bg-[#F47E25] rounded-full animate-pulse relative z-10 shadow-[0_0_8px_rgba(244,126,37,0.8)]" />
        <span className="relative z-10 text-xs font-mono font-medium tracking-tighter text-foreground">
          SYSTEMS_ACTIVE.EXE
        </span>
      </motion.div>
    </div>
  );
};
