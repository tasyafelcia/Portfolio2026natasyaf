import React from 'react';
import { cn } from '@/lib/utils';
import { NoiseTexture } from './NoiseTexture';
import { CardBunny } from './CardBunny';

interface MetalCardProps {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean; // Kept for API compatibility, but standardized style
  showBunny?: boolean;
  onClick?: () => void;
}

export const MetalCard = ({ children, className = "", showBunny = false, onClick }: MetalCardProps) => {
  return (
    <div 
      onClick={onClick}
      className={cn(
        // Outer Wrapper (The "Hole" or Container)
        "nev-wrapper rounded-[2rem] p-[4px]", // Increased radius and padding for Cards
        onClick && "cursor-pointer transition-transform hover:-translate-y-1 active:scale-[0.99]",
        className
      )}
    >
      {/* Inner Surface (The Card Itself) */}
      <div className="nev-surface w-full h-full rounded-[calc(2rem-4px)] relative overflow-hidden bg-card">
        
        {showBunny && <CardBunny duration={15} />}
        
        <div className="hidden md:block opacity-[0.02] pointer-events-none absolute inset-0 z-0 mix-blend-multiply dark:mix-blend-overlay">
           <NoiseTexture />
        </div>

        <div className="relative z-10 p-6 md:p-8 h-full">
          {children}
        </div>
      </div>
    </div>
  );
};
