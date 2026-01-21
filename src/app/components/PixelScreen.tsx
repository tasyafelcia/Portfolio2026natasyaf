import React, { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

export function PixelScreen() {
  // A small grid simulation
  const ROWS = 24;
  const COLS = 32;
  const [activePixels, setActivePixels] = useState<Set<number>>(new Set());

  useEffect(() => {
    // Randomly toggle pixels to simulate activity
    const interval = setInterval(() => {
      setActivePixels(prev => {
        const next = new Set(prev);
        // Toggle a random number of pixels
        const changes = Math.floor(Math.random() * 10) + 5;
        for (let i = 0; i < changes; i++) {
            const idx = Math.floor(Math.random() * (ROWS * COLS));
            if (next.has(idx)) {
                next.delete(idx);
            } else {
                next.add(idx);
            }
        }
        return next;
      });
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-full bg-black/90 relative overflow-hidden flex flex-wrap content-start">
        {Array.from({ length: ROWS * COLS }).map((_, i) => (
            <div 
                key={i} 
                className={cn(
                    "w-[3.125%] h-[4.16%] transition-colors duration-300", // 100/32 = 3.125%, 100/24 = 4.16%
                    activePixels.has(i) 
                        ? "bg-primary/80 shadow-[0_0_2px_rgba(244,126,37,0.8)]" 
                        : "bg-transparent"
                )}
            />
        ))}
        {/* CRT Scanline Overlay */}
        <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-10 bg-[length:100%_2px,3px_100%]" />
    </div>
  );
}
